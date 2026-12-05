import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../../core/constants.js';

/**
 * Eventos Ambientais de Criaturas Colossais ao Fundo & Silhuetas Cinematográficas de Primeiro Plano (RC87).
 * - Obrigatório: Dragão Colossal atravessando as nuvens, projetando sombra dinâmica sobre o cenário e
 *   desaparecendo atrás das montanhas (`W4-L11` Drakoria e avistamento distante em `W4-L7` Aurelion).
 * - Máquinas/Titã Anão operando ao fundo (`W4-L3` Arvand, `W4-L8` Ignis), Navio Voador (`W4-L4`, `W4-L6`),
 *   Baleia Celeste (`W4-L10` Oníria) e Vigia do Horizonte (`W4-L9` Noctheria, `W4-L12` Eclipsia).
 * - Desempenho Android: 1 entidade colossal ativa por fase (zero alocação por frame).
 */
export const W4_COLOSSAL_EVENT_MAP = Object.freeze({
  'W4-L1':  { kind: 'airship',       col: 0, row: 1, label: 'Galeão Arcano cruzando os céus de Eldoria',       yBase: 76,  speed: 26,  scale: 0.72, shadow: false, period: 38 },
  'W4-L2':  { kind: 'watcher',       col: 3, row: 1, label: 'Silhueta Antiga observando além da floresta',     yBase: 196, speed: 4,   scale: 0.96, shadow: false, period: 44 },
  'W4-L3':  { kind: 'titan',         col: 1, row: 1, label: 'Titã Mecânico Anão operando nas profundezas',     yBase: 184, speed: 6,   scale: 1.05, shadow: false, period: 40 },
  'W4-L4':  { kind: 'airship',       col: 0, row: 1, label: 'Navio Voador atravessando a costa de Aquária',    yBase: 64,  speed: 32,  scale: 0.85, shadow: true,  period: 34 },
  'W4-L5':  { kind: 'sky_whale',     col: 2, row: 1, label: 'Baleia Astral visível pelos vitrais arcanos',     yBase: 86,  speed: 22,  scale: 0.78, shadow: false, period: 42 },
  'W4-L6':  { kind: 'airship',       col: 0, row: 1, label: 'Frota Celeste de Albéria sob o pôr do sol',       yBase: 68,  speed: 34,  scale: 0.88, shadow: true,  period: 32 },
  'W4-L7':  { kind: 'dragon_flyover',col: 0, row: 0, label: 'Dragão Ancestral cruzando os picos de Aurelion',  yBase: 66,  speed: 68,  scale: 0.95, shadow: true,  period: 28 },
  'W4-L8':  { kind: 'titan',         col: 1, row: 1, label: 'Colosso de Forja despertando nas cavernas',       yBase: 170, speed: 8,   scale: 1.15, shadow: false, period: 36 },
  'W4-L9':  { kind: 'watcher',       col: 3, row: 1, label: 'Vigia do Horizonte entre as torres de Noctheria', yBase: 180, speed: 5,   scale: 1.08, shadow: false, period: 38 },
  'W4-L10': { kind: 'sky_whale',     col: 2, row: 1, label: 'Baleia Estelar nadando entre as ilhas de Oníria', yBase: 74,  speed: 28,  scale: 1.06, shadow: true,  period: 30 },
  'W4-L11': { kind: 'dragon_flyover',col: 0, row: 0, label: 'DRAGÃO COLOSSAL cruzando as nuvens de Drakoria!', yBase: 54,  speed: 82,  scale: 1.24, shadow: true,  period: 24 },
  'W4-L12': { kind: 'watcher',       col: 3, row: 1, label: 'Colosso do Eclipse vigiando o Castelo de Malakor',yBase: 164, speed: 4,   scale: 1.18, shadow: false, period: 42 }
});

// Silhuetas de primeiro plano por bioma (colunas 0..3 da linha 0 de `df_foreground_landmarks.png`)
const FOREGROUND_STYLE_BY_STAGE = Object.freeze({
  'W4-L1':  { col: 0, edge: 'top',    alpha: 0.42 }, // Galho musgoso
  'W4-L2':  { col: 0, edge: 'top',    alpha: 0.48 }, // Galhos da floresta
  'W4-L3':  { col: 1, edge: 'top',    alpha: 0.46 }, // Correntes de ferro anãs
  'W4-L4':  { col: 2, edge: 'bottom', alpha: 0.40 }, // Arco de pedra com hera
  'W4-L5':  { col: 2, edge: 'bottom', alpha: 0.42 }, // Colunas góticas
  'W4-L6':  { col: 0, edge: 'top',    alpha: 0.36 }, // Ramagens suspensas
  'W4-L7':  { col: 3, edge: 'bottom', alpha: 0.42 }, // Rochas alpinas
  'W4-L8':  { col: 1, edge: 'top',    alpha: 0.50 }, // Correntes da forja
  'W4-L9':  { col: 2, edge: 'bottom', alpha: 0.46 }, // Ruínas crepusculares
  'W4-L10': { col: 0, edge: 'top',    alpha: 0.35 }, // Ramos luminosos
  'W4-L11': { col: 3, edge: 'bottom', alpha: 0.48 }, // Rochedo vulcânico
  'W4-L12': { col: 1, edge: 'top',    alpha: 0.46 }  // Correntes de Eclipsia
});

export class DarkFantasyColossalEvents {
  constructor() {
    this.active = false;
    this.levelId = null;
    this.spec = null;
    this.elapsed = 0;
    this.screenX = -320;
    this.screenY = 80;
    this.visible = false;
    this.shadowAlpha = 0;
    this.shadowCenterX = 0;
    this._roarPlayedInCycle = false;
    this._lastCycle = -1;
    this._announced = false;
  }

  load(levelId) {
    this.levelId = levelId || null;
    this.spec = (levelId && W4_COLOSSAL_EVENT_MAP[levelId]) || null;
    this.active = Boolean(this.spec);
    this.elapsed = 3.2; // Inicia em breve para o jogador vivenciar o evento naturalmente
    this.visible = false;
    this.shadowAlpha = 0;
    this._roarPlayedInCycle = false;
    this._lastCycle = -1;
    this._announced = false;
  }

  isEventVisible() {
    return Boolean(this.active && this.visible);
  }

  getActiveLabel() {
    return this.visible && this.spec ? this.spec.label : null;
  }

  update(dt, { audio = null, onFirstSighting = null } = {}) {
    if (!this.active || !this.spec) return;
    this.elapsed += dt;
    const sp = this.spec;
    const cycle = Math.floor(this.elapsed / sp.period);
    if (cycle !== this._lastCycle) {
      this._lastCycle = cycle;
      this._roarPlayedInCycle = false;
    }
    const localT = this.elapsed - cycle * sp.period;

    if (sp.kind === 'dragon_flyover' || sp.kind === 'airship' || sp.kind === 'sky_whale') {
      const startX = -260;
      const endX = LOGICAL_WIDTH + 280;
      const travelSec = (endX - startX) / sp.speed;
      if (localT >= 2.0 && localT <= 2.0 + travelSec) {
        const u = (localT - 2.0) / travelSec;
        this.visible = true;
        this.screenX = startX + u * (endX - startX);
        // Dragão sobe pelas nuvens no início e mergulha suavemente atrás das montanhas ao sair!
        const arcY = sp.kind === 'dragon_flyover'
          ? Math.sin(u * Math.PI) * -28 + (u > 0.72 ? (u - 0.72) * 195 : 0)
          : Math.sin(this.elapsed * 0.9) * 12;
        this.screenY = sp.yBase + arcY;
        this.shadowCenterX = this.screenX + 120 * sp.scale;
        this.shadowAlpha = sp.shadow ? Math.sin(u * Math.PI) * (sp.kind === 'dragon_flyover' ? 0.30 : 0.14) : 0;

        if (!this._roarPlayedInCycle && u >= 0.18 && sp.kind === 'dragon_flyover') {
          this._roarPlayedInCycle = true;
          audio?.playSfx?.('w4_roar');
        }
        if (!this._announced && u >= 0.14) {
          this._announced = true;
          onFirstSighting?.(sp);
        }
      } else {
        this.visible = false;
        this.shadowAlpha = 0;
      }
    } else {
      // Titã Mecânico ou Vigia do Horizonte: movimento lento majestoso ao fundo
      this.visible = true;
      this.screenX = 520 + Math.sin(this.elapsed * 0.16) * 90;
      this.screenY = sp.yBase + Math.sin(this.elapsed * 0.65) * 6;
      this.shadowAlpha = 0;
      if (!this._announced && this.elapsed >= 5.0) {
        this._announced = true;
        onFirstSighting?.(sp);
      }
    }
  }

  /**
   * Renderiza a criatura colossal na camada de fundo cinematográfico (entre céu/nuvens e plataformas).
   */
  renderBackground(ctx, assets, time = 0, { reduceEffects = false } = {}) {
    if (!this.active || !this.visible || !this.spec) return;
    const sheet = assets?.get?.('df_colossal_events');
    if (!sheet || sheet.width < 1024) return;
    const sp = this.spec;
    const drawW = Math.round(256 * sp.scale);
    const drawH = Math.round(256 * sp.scale);
    const col = sp.kind === 'dragon_flyover' ? (Math.floor((time || this.elapsed) * 6.5) % 4) : sp.col;
    const row = sp.row;

    ctx.save();
    ctx.globalAlpha = sp.kind === 'dragon_flyover' ? 0.92 : (sp.kind === 'watcher' ? 0.66 : 0.84);
    ctx.drawImage(sheet, col * 256, row * 256, 256, 256, Math.round(this.screenX), Math.round(this.screenY), drawW, drawH);

    // Neblina atmosférica suave integrando a criatura distante ao horizonte
    if (!reduceEffects && sp.kind === 'dragon_flyover' && this.screenX > LOGICAL_WIDTH * 0.64) {
      const fade = Math.min(0.65, (this.screenX - LOGICAL_WIDTH * 0.64) / 300);
      ctx.globalAlpha = fade;
      ctx.fillStyle = '#1a1126';
      ctx.fillRect(Math.round(this.screenX), Math.round(this.screenY + drawH * 0.45), drawW, Math.round(drawH * 0.55));
    }
    ctx.restore();
  }

  /**
   * Projeta a sombra dinâmica do Dragão Colossal / Navio Voador sobre o ambiente jogável (não invasivo).
   */
  renderGroundShadowOverlay(ctx, { reduceEffects = false } = {}) {
    if (!this.active || !this.visible || this.shadowAlpha <= 0.01 || reduceEffects) return;
    ctx.save();
    const grad = ctx.createRadialGradient(
      this.shadowCenterX, LOGICAL_HEIGHT * 0.58, 24,
      this.shadowCenterX, LOGICAL_HEIGHT * 0.58, 280
    );
    grad.addColorStop(0, `rgba(6, 4, 16, ${this.shadowAlpha.toFixed(3)})`);
    grad.addColorStop(0.65, `rgba(6, 4, 16, ${(this.shadowAlpha * 0.45).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(6, 4, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.restore();
  }

  /**
   * Renderiza silhuetas sutis de primeiro plano (parallax 1.14x) nas bordas superior/inferior para profundidade cinematográfica.
   */
  renderForegroundDepth(ctx, camera, assets, { lowParticleMode = false, reduceEffects = false } = {}) {
    if (!this.active || lowParticleMode || reduceEffects || !camera) return;
    const sheet = assets?.get?.('df_foreground_landmarks');
    if (!sheet || sheet.width < 512) return;
    const cfg = FOREGROUND_STYLE_BY_STAGE[this.levelId];
    if (!cfg) return;

    const spacing = 740;
    const parallaxX = (camera.x || 0) * 1.14;
    const firstIdx = Math.floor((parallaxX - 180) / spacing);
    const lastIdx = Math.ceil((parallaxX + LOGICAL_WIDTH + 180) / spacing);

    ctx.save();
    ctx.globalAlpha = cfg.alpha;
    for (let i = firstIdx; i <= lastIdx; i++) {
      const sx = Math.round(i * spacing - parallaxX);
      const sy = cfg.edge === 'top' ? -14 : (LOGICAL_HEIGHT - 96);
      ctx.drawImage(sheet, cfg.col * 128, 0, 128, 128, sx, sy, 128, 118);
    }
    ctx.restore();
  }
}
