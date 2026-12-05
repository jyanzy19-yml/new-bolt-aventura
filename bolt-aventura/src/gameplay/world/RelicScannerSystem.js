import { RELICS_48 } from '../../systems/RelicAndMarketCatalog.js';
import { WORLD_IDS, WORLD_LEVEL_COUNTS } from '../../core/constants.js';

function buildStageRelicAssignment() {
  const stageIds = [];
  for (const wid of WORLD_IDS) {
    const count = WORLD_LEVEL_COUNTS[wid] || 6;
    for (let i = 1; i <= count; i++) stageIds.push(`${wid}-L${i}`);
  }
  const map = new Map();
  stageIds.forEach((lid, idx) => {
    const rel = RELICS_48[idx];
    if (rel) map.set(lid, rel);
  });
  return map;
}

const STAGE_RELIC_MAP = buildStageRelicAssignment();

export function getRelicForStage(levelId) {
  return STAGE_RELIC_MAP.get(levelId) || null;
}

export class RelicScannerSystem {
  constructor() {
    this.active = false;
    this.levelId = null;
    this.stageRelic = null; // { relic, x, y, w, h, collected, scanProgress, burstTimer }
    this.time = 0;
    this._prompt = null;
  }

  load(level, progressState = null) {
    this.active = false;
    this.levelId = level?.level_id || null;
    this.stageRelic = null;
    this.time = 0;
    this._prompt = null;
    if (!level || level.isSanctuary || level.isEcosHub || level.level_id === 'TUTORIAL' || level.level_id === 'FINAL-ARCHITECT') return;

    const relic = getRelicForStage(level.level_id);
    if (!relic) return;

    const unlocked = new Set(progressState?.unlocked_relics || []);
    const solids = (level.solids || []).filter((s) => s.y > 0 && s.w >= 120);
    const oneWays = (level.oneWay || []).filter((o) => o.w >= 90);
    // Posiciona em plataforma elevada ou trecho de exploração (68% da fase, ou arena em chefes)
    let rx = Math.round((level.spawn?.x || 120) + 320);
    let ry = Math.round((level.spawn?.y || 400) - 44);
    if (level.boss && solids.length) {
      const s = solids[0];
      rx = Math.round(s.x + Math.min(s.w - 64, Math.max(48, s.w * 0.22)));
      ry = Math.round(s.y - 46);
    } else if (oneWays.length >= 2) {
      const ow = oneWays[Math.floor(oneWays.length * 0.68)];
      rx = Math.round(ow.x + ow.w * 0.5 - 20);
      ry = Math.round(ow.y - 46);
    } else if (solids.length) {
      const s = solids[Math.min(solids.length - 1, Math.floor(solids.length * 0.68))];
      rx = Math.round(s.x + s.w * 0.5 - 20);
      ry = Math.round(s.y - 46);
    }

    this.active = true;
    this.stageRelic = {
      relic,
      x: rx,
      y: ry,
      w: 40,
      h: 40,
      collected: unlocked.has(relic.id),
      scanTimer: 0,
      burstTimer: 0
    };
  }

  getContextualPrompt() {
    return (this.active && this.stageRelic && !this.stageRelic.collected) ? this._prompt : null;
  }

  tryScanOrCollect(player, { progress, nexo, banter, audio, particles, cinematic, ui } = {}) {
    if (!this.active || !this.stageRelic || this.stageRelic.collected || !player) return false;
    const sr = this.stageRelic;
    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;
    const dist = Math.hypot(px - (sr.x + 20), py - (sr.y + 20));
    if (dist > 96) return false;

    sr.collected = true;
    sr.burstTimer = 1.1;
    player.animator?.triggerReaction?.('examine_relic', 1.0);
    const isNew = progress?.recordRelicDiscovered?.(sr.relic.id, 15);
    audio?.playSfx?.('collect');
    particles?.burst?.(sr.x + 20, sr.y + 20, { count: 22, color: '#fbbf24', speed: 185 });
    cinematic?.showDiscoveryBanner?.(sr.relic.name, `${sr.relic.category} · ${sr.relic.origin}`, '#fbbf24');
    banter?.onRelicScanned?.(sr.relic, nexo);
    ui?.showToast?.(
      isNew
        ? `🏺 Relíquia escaneada: ${sr.relic.name} (+15 ◈ · Exibida no Museu!)`
        : `🏺 Relíquia já catalogada: ${sr.relic.name}`,
      3200
    );
    return true;
  }

  update(dt, player, ctxDeps = {}) {
    if (!this.active || !this.stageRelic || !player) return;
    this.time += dt;
    this._prompt = null;
    const sr = this.stageRelic;
    if (sr.burstTimer > 0) sr.burstTimer = Math.max(0, sr.burstTimer - dt);
    if (sr.collected) return;

    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;
    const dist = Math.hypot(px - (sr.x + 20), py - (sr.y + 20));
    if (dist < 165) {
      sr.scanTimer = Math.min(1.0, sr.scanTimer + dt * 1.4);
      this._prompt = { icon: '🔍', label: `INT · Escanear Relíquia: ${sr.relic.name}` };
      if (player.onGround && Math.abs(player.vx) < 12) {
        player.animator?.setAmbientReaction?.('curious_inspect');
      }
    } else {
      sr.scanTimer = Math.max(0, sr.scanTimer - dt * 1.2);
    }

    // Coleta direta ao tocar no objeto físico da relíquia
    if (dist < 42) {
      this.tryScanOrCollect(player, ctxDeps);
    }
  }

  render(ctx, camera, time, assets) {
    if (!this.active || !this.stageRelic || !ctx || !camera) return;
    const sr = this.stageRelic;
    if (sr.collected && sr.burstTimer <= 0) return;
    if (!camera.isVisible(sr.x - 48, sr.y - 48, sr.w + 96, sr.h + 96)) return;

    const t = time || this.time;
    const relicSheet = assets?.get?.('ecos_relics_4x48');
    const vfxSheet = assets?.get?.('ecos_ui_vfx');
    const bob = Math.round(Math.sin(t * 3.4) * 4);

    // Anel holográfico do Scanner NEXO quando BOLT se aproxima ou ao coletar
    if (vfxSheet && vfxSheet.width >= 512) {
      if (sr.burstTimer > 0) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, sr.burstTimer);
        ctx.drawImage(vfxSheet, 256, 256, 256, 128, sr.x - 44, sr.y - 24, 128, 64);
        ctx.restore();
      } else if (!sr.collected && sr.scanTimer > 0.05) {
        ctx.save();
        ctx.globalAlpha = 0.45 + 0.45 * sr.scanTimer;
        ctx.drawImage(vfxSheet, 0, 256, 256, 128, sr.x - 36, sr.y - 12 + bob, 112, 56);
        ctx.restore();
      }
    }

    if (!sr.collected && relicSheet && relicSheet.width >= 256) {
      const fc = Math.floor(t * 5) % 4;
      ctx.drawImage(relicSheet, fc * 64, sr.relic.row * 64, 64, 64, sr.x, sr.y + bob, sr.w, sr.h);
    }
  }
}
