import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../../core/constants.js';
import { getDarkFantasyBiomeSpec } from './DarkFantasyBiomeRegistry.js';

export const DARK_FANTASY_PARALLAX_SPEEDS = Object.freeze({
  sky: 0.04,
  moonStars: 0.07,
  cloudsFar: 0.10,
  cloudsMid: 0.15,
  cloudsNear: 0.20,
  mountainsIslands: 0.24,
  castles: 0.38,
  nearBuildings: 0.58,
  playablePlatforms: 1.0
});

const _mistCache = new Map();
function getMistBand(ctx, key, yTop, yBot, rgbStr, a0, a1, a2) {
  const k = `${key}:${yTop}:${yBot}:${rgbStr}`;
  let g = _mistCache.get(k);
  if (!g) {
    g = ctx.createLinearGradient(0, yTop, 0, yBot);
    g.addColorStop(0, `rgba(${rgbStr}, ${a0})`);
    g.addColorStop(0.55, `rgba(${rgbStr}, ${a1})`);
    g.addColorStop(1, `rgba(${rgbStr}, ${a2})`);
    _mistCache.set(k, g);
  }
  return g;
}

function drawNaturalTiled(ctx, img, scrollX, drawY, alpha = 1) {
  if (!img || !img.width || !img.height) return false;
  const w = LOGICAL_WIDTH;
  const h = Math.round(w * (img.height / img.width));
  const shift = Math.floor(((scrollX % w) + w) % w);
  const y = Math.round(drawY);
  const prev = ctx.globalAlpha;
  if (alpha < 1) ctx.globalAlpha = alpha;
  ctx.drawImage(img, -shift, y, w, h);
  ctx.drawImage(img, w - shift, y, w, h);
  if (alpha < 1) ctx.globalAlpha = prev;
  return true;
}

/**
 * Renderizador consciente do tipo de ambiente:
 * - EXTERIOR: Céu -> TODAS as Nuvens -> Lua Zero-Halo NA FRENTE das Nuvens -> Montanhas -> Cenário do Bioma.
 * - SUBTERRÂNEO (Reino Anão / Criptas): ZERO céu, ZERO nuvens, ZERO lua! Teto abobadado completo + salão subterrâneo.
 * - INTERIOR (Palácio): Céu/Nuvens/Lua visíveis APENAS atrás das janelas/rosácea partidas.
 */
export function renderDarkFantasyEnvironment(ctx, camera, time, assets, levelId = 'W4-L1', lowParticleMode = false) {
  if (!assets?.get) return false;
  const biome = getDarkFantasyBiomeSpec(levelId);
  const cx = camera?.x || 0;
  const cy = camera?.y || 0;
  const t = time || 0;
  const maxCamY = Math.max(1, (camera?.bounds?.height || 1950) - LOGICAL_HEIGHT);
  const yNorm = Math.max(0, Math.min(1, cy / maxCamY));

  // SUBTERRÂNEO (100% fechado — NUNCA desenha céu, nuvens ou lua!)
  if (biome.environmentType === 'subterranean') {
    if (typeof ctx.fillRect === 'function') {
      ctx.fillStyle = '#0c0814';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    }
    const cavScene = assets.get(biome.stageScene) || assets.get(biome.fallbackScene);
    if (!cavScene) return false;
    drawNaturalTiled(ctx, cavScene, cx * DARK_FANTASY_PARALLAX_SPEEDS.castles, 0, 1.0);
    if (typeof ctx.createLinearGradient === 'function') {
      ctx.fillStyle = getMistBand(ctx, 'sub_ceil', 0, 96, '6, 4, 14', 0.42, 0.14, 0.0);
      ctx.fillRect(0, 0, LOGICAL_WIDTH, 96);
      ctx.fillStyle = getMistBand(ctx, 'sub_bot', 392, 540, '12, 6, 16', 0.0, 0.16, 0.28);
      ctx.fillRect(0, 392, LOGICAL_WIDTH, 148);
    }
    return true;
  }

  // EXTERIOR ou INTERIOR COM ABERTURAS
  const skyImg = assets.get(biome.sky);
  if (!skyImg) return false;
  const isLockedBossArena = Boolean(camera?.bossArenaLock);
  const isBossInterior = biome.environmentType === 'interior' && (isLockedBossArena || (camera?.bounds?.width || 0) <= 1600);

  // 1. Céu
  drawNaturalTiled(ctx, skyImg, cx * DARK_FANTASY_PARALLAX_SPEEDS.sky, 0, 1);

  // 2. Camadas de Nuvens exclusivas do bioma em parallax duplo (SEMPRE atrás da Lua e atrás do Cenário!)
  if (biome.allowClouds) {
    const cFar = (biome.cloudsFar ? assets.get(biome.cloudsFar) : null) || assets.get('df_clouds_far');
    const cMid = (biome.cloudsMid ? assets.get(biome.cloudsMid) : null) || assets.get('df_clouds_mid');
    const cNear = assets.get('df_clouds_near_mist');
    if (cFar) drawNaturalTiled(ctx, cFar, cx * DARK_FANTASY_PARALLAX_SPEEDS.cloudsFar + t * 3.8, 12 + Math.round((1 - yNorm) * 32), 0.84);
    if (cMid && !lowParticleMode) drawNaturalTiled(ctx, cMid, cx * DARK_FANTASY_PARALLAX_SPEEDS.cloudsMid + t * 7.6 + 340, 74 + Math.round((1 - yNorm) * 44), 0.76);
    if (cNear && !lowParticleMode && !biome.cloudsFar) drawNaturalTiled(ctx, cNear, cx * DARK_FANTASY_PARALLAX_SPEEDS.cloudsNear + t * 10.0, 194 + Math.round((1 - yNorm) * 62), 0.44);
  }

  // 3A. Sol Dourado Radiante para cenários DIURNOS / ENTARDECER (NUNCA lua em fases de dia!)
  if (biome.allowSun && !biome.allowMoon) {
    const sunImg = assets.get(biome.stageSun || 'df_celestial_sun_golden');
    if (sunImg && sunImg.width) {
      const sSize = 204;
      const sx = Math.round(LOGICAL_WIDTH * (biome.moonXFrac || 0.68) - sSize * 0.5);
      const sy = Math.round((biome.moonYBase || 26) + (1 - yNorm) * 14);
      ctx.drawImage(sunImg, sx, sy, sSize, sSize);
    }
  }

  // 3B. Lua / Eclipse Zero-Halo NA FRENTE das Nuvens (APENAS em fases noturnas/crepusculares!)
  if (biome.allowMoon) {
    const stageMoon = biome.stageMoon ? assets.get(biome.stageMoon) : null;
    if (stageMoon && stageMoon.width) {
      const mSize = isBossInterior ? 204 : 192;
      const pShift = isBossInterior ? 0 : Math.round(((cx * DARK_FANTASY_PARALLAX_SPEEDS.moonStars) % (LOGICAL_WIDTH + mSize)));
      let mx = isBossInterior
        ? Math.round(LOGICAL_WIDTH * 0.5 - mSize * 0.5)
        : Math.round(LOGICAL_WIDTH * biome.moonXFrac - mSize * 0.5 - pShift * 0.22);
      if (!isBossInterior && mx < -mSize) mx += LOGICAL_WIDTH + mSize;
      const my = isBossInterior ? biome.moonYBase : Math.round(biome.moonYBase + (1 - yNorm) * 14);
      ctx.drawImage(stageMoon, mx, my, mSize, mSize);
    } else if (biome.fallbackMoon) {
      const fbMoon = assets.get(biome.fallbackMoon);
      if (fbMoon) drawNaturalTiled(ctx, fbMoon, cx * DARK_FANTASY_PARALLAX_SPEEDS.moonStars, Math.round((1 - yNorm) * 16 - 14), 1);
    }
  }

  // 4. Montanhas distantes (apenas biomas externos com horizonte aberto)
  if (!isBossInterior && biome.mountains && levelId !== 'W4-L3') {
    const mountImg = assets.get(biome.mountains);
    if (mountImg) {
      const mH = Math.round(LOGICAL_WIDTH * (mountImg.height / mountImg.width));
      drawNaturalTiled(ctx, mountImg, cx * DARK_FANTASY_PARALLAX_SPEEDS.mountainsIslands, LOGICAL_HEIGHT - mH + 26 + Math.round((1 - yNorm) * 64), 0.90);
    }
  }

  // 5. Cenário monumental exclusivo do bioma (sobreposto às nuvens!)
  const stageScene = assets.get(biome.stageScene) || assets.get(biome.fallbackScene);
  if (stageScene) {
    const sH = Math.round(LOGICAL_WIDTH * (stageScene.height / stageScene.width));
    if (isBossInterior) {
      ctx.drawImage(stageScene, 0, Math.round(LOGICAL_HEIGHT - sH), LOGICAL_WIDTH, sH);
    } else {
      drawNaturalTiled(ctx, stageScene, cx * DARK_FANTASY_PARALLAX_SPEEDS.castles, LOGICAL_HEIGHT - sH + Math.round((1 - yNorm) * 64), 1.0);
    }
  }

  if (typeof ctx.createLinearGradient === 'function') {
    ctx.fillStyle = getMistBand(ctx, 'm68', 392, 540, '10, 6, 24', 0.0, 0.16, 0.28);
    ctx.fillRect(0, 392, LOGICAL_WIDTH, 148);
  }
  return true;
}
