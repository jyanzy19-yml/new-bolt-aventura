// Sistema Climático Dinâmico com Sprites 32-bit Dedicadas (`weather_rain_snow_16f.png`)
// Chuva fina, tempestade com relâmpago distante, garoa neon (Cybercore/Vaporwave),
// chuva costeira/noturna (Aquária/Noctheria/Aurelion) e nevasca leve (Natal/NY).
// Zero alocação por frame (pooling fixo para Android) + respeito automático a reduceEffects.

export const STAGE_WEATHER_PROFILES = Object.freeze({
  'W1-L2':  { kind: 'neon_rain', label: 'GAROA NEON',         intensity: 0.72, windVx: -70,  fallVy: 460, hudIconCol: 2, tint: 'rgba(6, 36, 52, 0.14)' },
  'W1-L4':  { kind: 'neon_rain', label: 'TEMPESTADE DE DADOS',intensity: 0.92, windVx: -110, fallVy: 520, hudIconCol: 2, lightning: true, tint: 'rgba(8, 32, 58, 0.18)' },
  'W3-L1':  { kind: 'rain',      label: 'CHUVA NOIR',         intensity: 0.78, windVx: -85,  fallVy: 470, hudIconCol: 0, tint: 'rgba(12, 18, 34, 0.16)' },
  'W3-L3':  { kind: 'storm',     label: 'TEMPESTADE NOIR',    intensity: 0.96, windVx: -135, fallVy: 560, hudIconCol: 1, lightning: true, tint: 'rgba(10, 14, 28, 0.22)' },
  'W3-L5':  { kind: 'rain',      label: 'CHUVA DOS COFRES',   intensity: 0.68, windVx: -65,  fallVy: 440, hudIconCol: 0, tint: 'rgba(12, 18, 32, 0.14)' },
  'W4-L2':  { kind: 'rain',      label: 'CHUVA DA FLORESTA',  intensity: 0.62, windVx: -55,  fallVy: 410, hudIconCol: 0, tint: 'rgba(10, 26, 30, 0.12)' },
  'W4-L4':  { kind: 'rain',      label: 'CHUVA COSTEIRA',     intensity: 0.80, windVx: -95,  fallVy: 480, hudIconCol: 0, tint: 'rgba(8, 24, 46, 0.15)' },
  'W4-L7':  { kind: 'storm',     label: 'CHUVA ALPINA',       intensity: 0.85, windVx: -120, fallVy: 520, hudIconCol: 1, lightning: true, tint: 'rgba(10, 18, 38, 0.18)' },
  'W4-L9':  { kind: 'storm',     label: 'TORMENTA CREPUSCULAR',intensity: 0.92, windVx: -125, fallVy: 540, hudIconCol: 1, lightning: true, tint: 'rgba(14, 14, 38, 0.20)' },
  'W4-L11': { kind: 'storm',     label: 'TEMPESTADE DRACÔNICA',intensity: 0.82, windVx: -105, fallVy: 500, hudIconCol: 1, lightning: true, tint: 'rgba(26, 10, 20, 0.16)' },
  'W5-L3':  { kind: 'rain',      label: 'GAROA DO POENTE',    intensity: 0.58, windVx: -50,  fallVy: 400, hudIconCol: 0, tint: 'rgba(32, 22, 14, 0.10)' },
  'W6-L2':  { kind: 'neon_rain', label: 'CHUVA SYNTHWAVE',    intensity: 0.76, windVx: -80,  fallVy: 470, hudIconCol: 2, tint: 'rgba(30, 10, 44, 0.14)' },
  'W6-L4':  { kind: 'neon_rain', label: 'TEMPESTADE NEON',    intensity: 0.90, windVx: -115, fallVy: 520, hudIconCol: 2, lightning: true, tint: 'rgba(26, 8, 42, 0.18)' },
  'W7-L1':  { kind: 'snow',      label: 'NEVASCA DE NATAL',   intensity: 0.74, windVx: -32,  fallVy: 95,  hudIconCol: 3, tint: 'rgba(18, 32, 54, 0.10)' },
  'W7-L3':  { kind: 'snow',      label: 'NEVASCA AURORA',     intensity: 0.88, windVx: -48,  fallVy: 115, hudIconCol: 3, tint: 'rgba(14, 30, 52, 0.12)' },
  'W7-L5':  { kind: 'snow',      label: 'VENTANIA GLACIAL',   intensity: 0.95, windVx: -68,  fallVy: 135, hudIconCol: 3, tint: 'rgba(12, 26, 48, 0.14)' }
});

const MAX_DROPS = 56;
const MAX_SPLASHES = 24;

export class WeatherSystem {
  constructor() {
    this.active = false;
    this.profile = null;
    this.levelId = null;
    this.time = 0;
    this.lightningAlpha = 0;
    this.lightningTimer = 4.2;
    this.lightningX = 480;
    this.solids = [];
    this.puddles = [];

    // Pools pré-alocados (zero GC por frame no Android)
    this._drops = Array.from({ length: MAX_DROPS }, (_, idx) => ({
      x: (idx * 73) % 1080,
      y: (idx * 47) % 600,
      depth: 0.65 + (idx % 4) * 0.14,
      phase: idx * 0.41
    }));
    this._splashes = Array.from({ length: MAX_SPLASHES }, () => ({
      active: false, x: 0, y: 0, age: 0, maxAge: 0.32
    }));
    this._splashCursor = 0;
  }

  load(level, qualityMode = 'high') {
    this.levelId = level?.level_id || null;
    this.profile = (this.levelId && STAGE_WEATHER_PROFILES[this.levelId]) || null;
    this.active = Boolean(this.profile);
    this.time = 0;
    this.lightningAlpha = 0;
    this.lightningTimer = 3.5;
    this.solids = [];
    this.puddles = [];
    this._qualityMode = qualityMode;
    for (const s of this._splashes) s.active = false;
    if (!this.active || !level) return;

    this.solids = (level.solids || []).filter((s) => s.y > 0 && s.w >= 96);
    if (this.profile.kind !== 'snow') {
      const step = Math.max(1, Math.floor(this.solids.length / 10));
      for (let i = 0; i < this.solids.length; i += step) {
        const s = this.solids[i];
        if (s.w < 160) continue;
        this.puddles.push({
          x: Math.round(s.x + s.w * 0.35),
          y: Math.round(s.y),
          w: Math.min(86, Math.round(s.w * 0.28)),
          phase: i * 0.9
        });
      }
    }
  }

  isRaining() {
    return Boolean(this.active && this.profile && this.profile.kind !== 'snow');
  }

  getHudWeatherState() {
    if (!this.active || !this.profile) return null;
    return {
      kind: this.profile.kind,
      label: this.profile.label,
      iconCol: this.profile.hudIconCol
    };
  }

  _findFloorY(worldX, prevY, currY) {
    for (let i = 0; i < this.solids.length; i++) {
      const s = this.solids[i];
      if (worldX >= s.x + 6 && worldX <= s.x + s.w - 6 && prevY <= s.y + 4 && currY >= s.y) {
        return s.y;
      }
    }
    return null;
  }

  _spawnSplash(worldX, worldY) {
    const slot = this._splashes[this._splashCursor];
    this._splashCursor = (this._splashCursor + 1) % MAX_SPLASHES;
    slot.active = true;
    slot.x = worldX;
    slot.y = worldY;
    slot.age = 0;
    slot.maxAge = 0.28;
  }

  update(dt, camera, { reduceEffects = false } = {}) {
    if (!this.active || !this.profile || !camera) return;
    this.time += dt;
    const p = this.profile;
    const activeCount = Math.max(10, Math.round(MAX_DROPS * p.intensity * (reduceEffects ? 0.35 : (this._qualityMode === 'low' ? 0.6 : 1))));
    const vw = camera.width || 960;
    const vh = camera.height || 540;

    for (let i = 0; i < activeCount; i++) {
      const d = this._drops[i];
      const prevWorldY = camera.y + d.y;
      d.x += p.windVx * d.depth * dt;
      d.y += p.fallVy * d.depth * dt;
      if (p.kind === 'snow') d.x += Math.sin(this.time * 2.2 + d.phase) * 22 * dt;

      const worldX = camera.x + d.x;
      const worldY = camera.y + d.y;
      if (p.kind !== 'snow' && d.depth >= 0.78) {
        const hitY = this._findFloorY(worldX, prevWorldY, worldY);
        if (hitY !== null) {
          this._spawnSplash(worldX, hitY);
          d.y = -24 - (i * 19) % 80;
          d.x = ((d.x + vw + 140) % (vw + 160)) - 40;
          continue;
        }
      }
      if (d.y > vh + 24) {
        d.y = -28;
        d.x = ((i * 89 + Math.floor(this.time * 130)) % (vw + 160)) - 40;
      }
      if (d.x < -80) d.x += vw + 160;
      if (d.x > vw + 80) d.x -= vw + 160;
    }

    for (let i = 0; i < MAX_SPLASHES; i++) {
      const sp = this._splashes[i];
      if (!sp.active) continue;
      sp.age += dt;
      if (sp.age >= sp.maxAge) sp.active = false;
    }

    if (p.lightning && !reduceEffects) {
      if (this.lightningAlpha > 0) {
        this.lightningAlpha = Math.max(0, this.lightningAlpha - dt * 2.8);
      }
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningAlpha = 0.24;
        this.lightningX = 160 + ((Math.floor(this.time * 97) % 640));
        this.lightningTimer = 5.5 + (Math.floor(this.time * 13) % 5);
      }
    } else {
      this.lightningAlpha = 0;
    }
  }

  renderWorld(ctx, camera, assets, { reduceEffects = false } = {}) {
    if (!this.active || !this.profile || !camera) return;
    const sheet = assets?.get?.('vfx_weather_rain_snow');
    if (!sheet || sheet.width < 256) return;

    // 1. Poças brilhantes e respingos no topo das plataformas sólidas (espaço de mundo)
    if (this.profile.kind !== 'snow') {
      ctx.save();
      for (const pd of this.puddles) {
        if (!camera.isVisible(pd.x - 10, pd.y - 8, pd.w + 20, 16)) continue;
        const pulse = 0.24 + 0.14 * Math.sin(this.time * 4.5 + pd.phase);
        ctx.fillStyle = this.profile.kind === 'neon_rain'
          ? `rgba(45, 212, 191, ${pulse.toFixed(2)})`
          : `rgba(125, 211, 252, ${pulse.toFixed(2)})`;
        ctx.fillRect(pd.x, pd.y - 2, pd.w, 3);
      }
      for (let i = 0; i < MAX_SPLASHES; i++) {
        const sp = this._splashes[i];
        if (!sp.active || !camera.isVisible(sp.x - 20, sp.y - 24, 40, 32)) continue;
        const fCol = Math.min(3, Math.floor((sp.age / sp.maxAge) * 4));
        const row = this.profile.kind === 'neon_rain' ? 1 : 0;
        ctx.drawImage(sheet, fCol * 64, row * 64 + 30, 64, 34, Math.round(sp.x - 18), Math.round(sp.y - 18), 36, 20);
      }
      ctx.restore();
    }

    // 2. Camadas de chuva / chuva neon / neve com sprites dedicadas
    const p = this.profile;
    const activeCount = Math.max(10, Math.round(MAX_DROPS * p.intensity * (reduceEffects ? 0.35 : (this._qualityMode === 'low' ? 0.6 : 1))));
    const row = p.kind === 'snow' ? 3 : (p.kind === 'neon_rain' ? 1 : 0);
    const clipH = p.kind === 'snow' ? 64 : 36;
    ctx.save();
    for (let i = 0; i < activeCount; i++) {
      const d = this._drops[i];
      const fCol = (i + Math.floor(this.time * 12)) % 4;
      const dw = Math.round((p.kind === 'snow' ? 34 : 38) * d.depth);
      const dh = Math.round((p.kind === 'snow' ? 34 : 28) * d.depth);
      ctx.globalAlpha = p.kind === 'snow' ? 0.85 : (0.52 + 0.34 * d.depth);
      ctx.drawImage(sheet, fCol * 64, row * 64, 64, clipH, Math.round(camera.x + d.x), Math.round(camera.y + d.y), dw, dh);
    }
    ctx.restore();
  }

  renderScreenOverlay(ctx, assets, { reduceEffects = false } = {}) {
    if (!this.active || !this.profile) return;
    ctx.save();
    if (this.profile.tint) {
      ctx.fillStyle = this.profile.tint;
      ctx.fillRect(0, 0, 960, 540);
    }
    if (this.lightningAlpha > 0.01 && !reduceEffects) {
      const sheet = assets?.get?.('vfx_weather_rain_snow');
      if (sheet && sheet.width >= 256) {
        const lCol = Math.floor(this.time * 16) % 4;
        ctx.globalAlpha = Math.min(0.85, this.lightningAlpha * 3.2);
        ctx.drawImage(sheet, lCol * 64, 128, 64, 64, Math.round(this.lightningX), 18, 96, 120);
      }
      ctx.globalAlpha = this.lightningAlpha;
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(0, 0, 960, 540);
    }
    ctx.restore();
  }
}
