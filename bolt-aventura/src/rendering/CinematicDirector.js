import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../core/constants.js';
import { traceRoundedRect } from './CanvasPrimitives.js';

// Direção cinematográfica em tempo real:
// - Cartões de entrada de região (não bloqueiam o controle)
// - Enquadramento dramático na entrada de Guardiões (letterbox + zoom suave + holofote)
// - Florescimento radiante ao recuperar um Fragmento Dimensional
// - Raios de luz volumétricos sutis por universo (desligados em modo econômico Android)
export class CinematicDirector {
  constructor() {
    this.letterboxRatio = 0; // 0..1
    this.targetLetterbox = 0;
    this.banner = null; // { kicker, title, subtitle, color, timer, maxTimer }
    this.flourishTimer = 0;
    this.flourishColor = '#ffca28';
    this.fragmentShowcase = null;
  }

  reset() {
    this.letterboxRatio = 0;
    this.targetLetterbox = 0;
    this.banner = null;
    this.flourishTimer = 0;
    this.fragmentShowcase = null;
  }

  showRegionCard(theme, envLabel = '') {
    if (!theme) return;
    this.banner = {
      kicker: `UNIVERSO · ${(theme.themeWord || '').toUpperCase()}`,
      title: theme.name || 'CYBERCORE',
      subtitle: envLabel ? `Estado ambiental: ${envLabel}` : '',
      color: theme.accent || '#00e5ff',
      timer: 2.6,
      maxTimer: 2.6
    };
    this.targetLetterbox = 0.45;
  }

  showBossEntrance(bossDef, camera = null) {
    if (!bossDef) return;
    this.banner = {
      kicker: 'CONFRONTO DE GUARDIÃO',
      title: bossDef.name,
      subtitle: `Protegendo: ${bossDef.fragmentName}`,
      color: bossDef.color || '#ff4d6d',
      timer: 2.4,
      maxTimer: 2.4
    };
    this.targetLetterbox = 1.0;
    camera?.triggerCinematicFocus?.({ duration: 1.5, zoom: 1.05 });
  }

  showFragmentFlourish(fragmentName, color = '#ffca28', { worldId = 'W1', isNew = true } = {}) {
    this.flourishTimer = 3.2; this.flourishColor = color;
    this.fragmentShowcase = { worldId: worldId || 'W1', fragmentName: fragmentName || 'Fragmento do Núcleo', color, isNew: Boolean(isNew), timer: 4.8, maxTimer: 4.8 };
    this.banner = null; this.targetLetterbox = 0.65;
  }

  showDiscoveryBanner(title, subtitle, color = '#00e5ff') {
    this.banner = {
      kicker: '★ DESCOBERTA AMBIENTAL',
      title,
      subtitle,
      color,
      timer: 2.8,
      maxTimer: 2.8
    };
  }

  update(dt) {
    if (this.banner) {
      this.banner.timer -= dt;
      if (this.banner.timer <= 0) {
        this.banner = null;
        this.targetLetterbox = 0;
      }
    } else if (!this.fragmentShowcase) {
      this.targetLetterbox = 0;
    }

    if (this.flourishTimer > 0) this.flourishTimer = Math.max(0, this.flourishTimer - dt);
    if (this.fragmentShowcase) { this.fragmentShowcase.timer -= dt; if (this.fragmentShowcase.timer <= 0) { this.fragmentShowcase = null; this.targetLetterbox = 0; } }

    const blend = Math.min(1, dt * 6.5);
    this.letterboxRatio += (this.targetLetterbox - this.letterboxRatio) * blend;
    if (Math.abs(this.letterboxRatio) < 0.01 && this.targetLetterbox === 0) {
      this.letterboxRatio = 0;
    }
  }

  renderAtmosphereRays(ctx, theme, time, lowParticleMode = false) {
    if (lowParticleMode || !ctx || !theme) return;
    ctx.save();
    const sway = Math.sin(time * 0.45) * 28;
    ctx.fillStyle = theme.accent || '#00e5ff';
    ctx.globalAlpha = 0.045;
    for (let i = 0; i < 3; i++) {
      const topX = 180 + i * 290 + sway;
      ctx.beginPath();
      ctx.moveTo(topX, 0);
      ctx.lineTo(topX + 64, 0);
      ctx.lineTo(topX - 60, LOGICAL_HEIGHT);
      ctx.lineTo(topX - 135, LOGICAL_HEIGHT);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  renderOverlay(ctx, time, assets = null) {
    if (!ctx) return;
    ctx.save();

    // Florescimento radiante ao recuperar fragmento
    if (this.flourishTimer > 0) {
      const a = Math.min(0.32, (this.flourishTimer / 2.2) * 0.34);
      const grad = ctx.createRadialGradient(
        LOGICAL_WIDTH * 0.5, LOGICAL_HEIGHT * 0.45, 24,
        LOGICAL_WIDTH * 0.5, LOGICAL_HEIGHT * 0.45, 360
      );
      grad.addColorStop(0, this.flourishColor);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.globalAlpha = a;
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      ctx.globalAlpha = 1;
    }

    // Barras cinematográficas suaves (letterbox)
    if (this.letterboxRatio > 0.01) {
      const barH = Math.round(28 * this.letterboxRatio);
      ctx.fillStyle = 'rgba(4, 8, 18, 0.88)';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, barH);
      ctx.fillRect(0, LOGICAL_HEIGHT - barH, LOGICAL_WIDTH, barH);
    }

    // Cartão cinematográfico central-superior (não interfere na visão de BOLT nem nos controles touch)
    if (this.banner) {
      const b = this.banner;
      const elapsed = b.maxTimer - b.timer;
      const fadeIn = Math.min(1, elapsed / 0.28);
      const fadeOut = Math.min(1, b.timer / 0.38);
      const alpha = Math.max(0, Math.min(1, Math.min(fadeIn, fadeOut)));

      ctx.globalAlpha = alpha;
      const cardW = 430;
      const cardH = b.subtitle ? 64 : 48;
      const cx = (LOGICAL_WIDTH - cardW) * 0.5;
      const cy = 92;

      ctx.fillStyle = 'rgba(6, 14, 30, 0.86)';
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 1.6;
      traceRoundedRect(ctx, cx, cy, cardW, cardH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = b.color;
      ctx.font = '800 10px monospace';
      ctx.fillText(b.kicker, LOGICAL_WIDTH * 0.5, cy + 16);

      ctx.fillStyle = '#f8fafc';
      ctx.font = '900 16px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(b.title, LOGICAL_WIDTH * 0.5, cy + 36);

      if (b.subtitle) {
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
        ctx.fillText(b.subtitle, LOGICAL_WIDTH * 0.5, cy + 53);
      }
      ctx.textAlign = 'left';
    }

    if (this.fragmentShowcase) {
      const fs = this.fragmentShowcase, elapsed = fs.maxTimer - fs.timer, pop = Math.min(1, elapsed / 0.35);
      const scalePop = pop < 1 ? (0.4 + 0.72 * Math.sin(pop * Math.PI * 0.62)) : 1.0;
      const alpha = Math.max(0, Math.min(1, Math.min(pop * 1.4, Math.min(1, fs.timer / 0.45))));
      const cx = LOGICAL_WIDTH * 0.5, iconCy = 76;
      ctx.save(); ctx.globalAlpha = alpha;
      ctx.save(); ctx.translate(cx, iconCy); ctx.rotate((time || 0) * 0.85); ctx.fillStyle = fs.color || '#ffca28';
      for (let i = 0; i < 10; i++) { ctx.globalAlpha = alpha * (i % 2 === 0 ? 0.24 : 0.14); ctx.beginPath(); ctx.moveTo(0, 0); const a0 = (i / 10) * Math.PI * 2; ctx.lineTo(Math.cos(a0) * 76, Math.sin(a0) * 76); ctx.lineTo(Math.cos(a0 + 0.16) * 76, Math.sin(a0 + 0.16) * 76); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      const halo = ctx.createRadialGradient(cx, iconCy, 6, cx, iconCy, 56); halo.addColorStop(0, fs.color || '#ffca28'); halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = alpha * 0.85; ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, iconCy, 56, 0, Math.PI * 2); ctx.fill();
      const worldRowMap = { W1: 0, W2: 1, W3: 2, W4: 3, W5: 4, W6: 5, W7: 6, FINAL: 7 };
      const fragSheet = assets?.get?.('world_fragments_anim'); const sz = Math.round(78 * scalePop); const bobY = Math.round(Math.sin((time || 0) * 4.5) * 4);
      ctx.globalAlpha = alpha;
      if (fragSheet && fragSheet.width >= 512) ctx.drawImage(fragSheet, (Math.floor((time || 0) * 8) % 8) * 64, (worldRowMap[fs.worldId] ?? 0) * 64, 64, 64, Math.round(cx - sz * 0.5), Math.round(iconCy - sz * 0.5 + bobY), sz, sz);
      const pillW = 368, pillH = 44, px = Math.round(cx - pillW * 0.5), py = 124;
      ctx.fillStyle = 'rgba(8, 12, 30, 0.90)'; ctx.strokeStyle = fs.color || '#ffca28'; ctx.lineWidth = 2;
      traceRoundedRect(ctx, px, py, pillW, pillH, 10); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = fs.color || '#ffca28'; ctx.font = '800 10px ui-monospace, monospace';
      ctx.fillText(fs.isNew ? '◆ FRAGMENTO CONQUISTADO E REGISTRADO ◆' : '◆ FRAGMENTO DO MUNDO JÁ CONQUISTADO ◆', cx, py + 15);
      ctx.fillStyle = '#ffffff'; ctx.font = '900 15px "Segoe UI", system-ui, sans-serif'; ctx.fillText(fs.fragmentName, cx, py + 34);
      ctx.restore();
    }
    ctx.restore();
  }
}
