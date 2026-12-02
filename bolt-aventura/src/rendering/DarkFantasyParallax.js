import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../core/constants.js';

/**
 * Sistema de Cenário Dark Fantasy em Camadas Independentes (100% PNG Pixel Art 32-bit, 0% esticamento).
 * Camada 7 (primeiro plano obstrutivo) removida a pedido do design estilo Apple Knight 2,
 * substituída por vinheta escura fraca com degradê suave nas 4 bordas (WorldArt.drawForegroundVignette).
 *
 *  - Camada 1: Céu noturno com nebulosa e constelações (0.04x)
 *  - Camada 2: Lua gigante com anéis e estrelas brilhantes (0.07x)
 *  - Camada 3: Nuvens volumétricas em 3 profundidades (0.11x / 0.19x / 0.28x)
 *  - Camada 4: Montanhas, ilhas flutuantes e cachoeiras luminosas (0.24x)
 *  - Camada 5: Castelo Catedral Gótico Monumental e muralhas (0.38x)
 *  - Camada 6: Vilarejo medieval e ruínas próximas em visão frontal 2D (0.58x — ZERO pontes!)
 *  - Camada 8: Terreno sólido unificado, plataformas esculpidas, torres verticais e pontes jogáveis (1.00x com física)
 */
export const DARK_FANTASY_BIOMES = Object.freeze({
  'W4-L1': {
    id: 'cursed_forest',
    name: 'Floresta Amaldiçoada · Reino das Sombras',
    sky: 'df_sky_shadow_realm',
    moonStars: 'df_moon_blue_giant',
    mountains: 'df_mountains_floating_islands',
    castles: 'df_castles_skyline',
    nearBuildings: 'df_near_medieval_village',
    defaultBridge: 'wood',
    mistRgb: '48, 22, 92'
  },
  'W4-L2': {
    id: 'soul_valley_bridge',
    name: 'Vale das Almas · Ponte das Lanternas',
    sky: 'df_sky_soul_valley',
    moonStars: 'df_moon_crescent',
    mountains: 'df_mountains_frozen_peaks',
    castles: 'df_castles_skyline',
    nearBuildings: 'df_near_medieval_village',
    defaultBridge: 'stone',
    mistRgb: '42, 26, 98'
  },
  'W4-L3': {
    id: 'forgotten_dungeons',
    name: 'Masmorras Esquecidas · Catacumbas de Obsidiana',
    sky: 'df_sky_forgotten_dungeon',
    moonStars: 'df_moon_crimson',
    mountains: 'df_mountains_frozen_peaks',
    castles: 'df_castle_blood_citadel',
    nearBuildings: 'df_near_medieval_village',
    defaultBridge: 'chain',
    mistRgb: '58, 18, 66'
  },
  'W4-L4': {
    id: 'abandoned_castle_ruins',
    name: 'Castelo Abandonado · Bastilha dos Espinhos',
    sky: 'df_sky_abandoned_castle',
    moonStars: 'df_moon_crimson',
    mountains: 'df_mountains_floating_islands',
    castles: 'df_castle_blood_citadel',
    nearBuildings: 'df_near_medieval_village',
    defaultBridge: 'chain',
    mistRgb: '64, 18, 62'
  },
  'W4-L5': {
    id: 'floating_islands_eclipse',
    name: 'Reino das Ilhas Flutuantes · Torre do Eclipse',
    sky: 'df_sky_floating_islands',
    moonStars: 'df_moon_eclipse',
    mountains: 'df_mountains_floating_islands',
    castles: 'df_castles_skyline',
    nearBuildings: 'df_near_medieval_village',
    defaultBridge: 'floating',
    mistRgb: '56, 22, 98'
  },
  'W4-L6': {
    id: 'dark_king_fortress',
    name: 'Fortaleza do Rei das Trevas · Altar do Medo',
    sky: 'df_sky_dark_king_fortress',
    moonStars: 'df_moon_crimson',
    mountains: 'df_mountains_frozen_peaks',
    castles: 'df_castle_altar_cathedral',
    nearBuildings: 'df_near_medieval_village',
    defaultBridge: 'chain',
    mistRgb: '68, 16, 48'
  }
});

export const DARK_FANTASY_PARALLAX_SPEEDS = Object.freeze({
  sky: 0.04,
  moonStars: 0.07,
  cloudsFar: 0.11,
  cloudsMid: 0.19,
  cloudsNear: 0.28,
  mountainsIslands: 0.24,
  castles: 0.38,
  nearBuildings: 0.58,
  playablePlatforms: 1.0
});

const PLAYABLE_ASSET_MAP = Object.freeze({
  stone_voxel: 'df_plat_stone_voxel',
  floating: 'df_plat_floating_crystal',
  wood: 'df_bridge_wood_plank',
  stone: 'df_bridge_stone_arch',
  chain: 'df_bridge_chain_suspended',
  stairs: 'df_plat_stone_stairs'
});

const _mistGradCache = new Map();

function getAtmosphericMistBand(ctx, key, yTop, yBot, rgbStr, alphaTop, alphaMid, alphaBot) {
  const k = `${key}:${yTop}:${yBot}:${rgbStr}`;
  let g = _mistGradCache.get(k);
  if (!g) {
    g = ctx.createLinearGradient(0, yTop, 0, yBot);
    g.addColorStop(0, `rgba(${rgbStr}, ${alphaTop})`);
    g.addColorStop(0.55, `rgba(${rgbStr}, ${alphaMid})`);
    g.addColorStop(1, `rgba(${rgbStr}, ${alphaBot})`);
    _mistGradCache.set(k, g);
  }
  return g;
}

export function getDarkFantasyBiome(levelId = 'W4-L1') {
  return DARK_FANTASY_BIOMES[levelId] || DARK_FANTASY_BIOMES['W4-L1'];
}

function drawNaturalTiledLayer(ctx, img, scrollX, drawY, alpha = 1) {
  if (!img || !img.width || !img.height) return false;
  const w = LOGICAL_WIDTH;
  const h = Math.round(w * (img.height / img.width));
  const shift = Math.floor(((scrollX % w) + w) % w);
  const y = Math.round(drawY);
  const prevAlpha = ctx.globalAlpha;
  if (alpha < 1) ctx.globalAlpha = alpha;
  ctx.drawImage(img, -shift, y, w, h);
  ctx.drawImage(img, w - shift, y, w, h);
  if (alpha < 1) ctx.globalAlpha = prevAlpha;
  return true;
}

/**
 * Renderiza Camadas 1 a 6 do cenário Dark Fantasy com resposta vertical fluida
 * para fases verticais de múltiplos andares (inspiração Apple Knight 2).
 */
export function drawDarkFantasyBackgroundLayers(ctx, camera, time, assets, levelId = 'W4-L1', lowParticleMode = false) {
  if (!assets?.get) return false;
  const biome = getDarkFantasyBiome(levelId);
  const skyImg = assets.get(biome.sky);
  if (!skyImg) return false;

  const cx = camera?.x || 0;
  const cy = camera?.y || 0;
  const maxCamY = Math.max(1, (camera?.bounds?.height || 1480) - LOGICAL_HEIGHT);
  // Progresso vertical normalizado [0 = topo das torres / céu, 1 = base / muralhas e criptas]
  const yNorm = Math.max(0, Math.min(1, cy / maxCamY));
  const t = time || 0;
  const isBossArena = levelId === 'W4-L6';

  // CAMADA 1 — CÉU NOTURNO (0.04x, 960x540 exato)
  drawNaturalTiledLayer(ctx, skyImg, cx * DARK_FANTASY_PARALLAX_SPEEDS.sky, 0, 1);

  // CAMADA 2 — LUA GIGANTE COM ANÉIS E ESTRELAS (0.07x, sobe suavemente ao descer nas masmorras)
  const moonImg = assets.get(biome.moonStars);
  if (moonImg) {
    const moonY = Math.round((1 - yNorm) * 18 - 18);
    drawNaturalTiledLayer(ctx, moonImg, cx * DARK_FANTASY_PARALLAX_SPEEDS.moonStars, moonY, 1);
  }

  // CAMADA 3a/3b — NUVENS VOLUMÉTRICAS PIXEL ART (0.11x / 0.19x)
  const cFar = assets.get('df_clouds_far');
  const cMid = assets.get('df_clouds_mid');
  const cNear = assets.get('df_clouds_near_mist');
  if (cFar) {
    drawNaturalTiledLayer(ctx, cFar, cx * DARK_FANTASY_PARALLAX_SPEEDS.cloudsFar + t * 3.5, 42 + Math.round((1 - yNorm) * 34), 0.78);
  }
  if (cMid && !lowParticleMode) {
    drawNaturalTiledLayer(ctx, cMid, cx * DARK_FANTASY_PARALLAX_SPEEDS.cloudsMid + t * 7.5, 88 + Math.round((1 - yNorm) * 48), 0.90);
  }

  // CAMADA 4 — MONTANHAS, ILHAS FLUTUANTES E CACHOEIRAS (0.24x)
  if (!isBossArena) {
    const mountImg = assets.get(biome.mountains);
    if (mountImg) {
      const mH = Math.round(LOGICAL_WIDTH * (mountImg.height / mountImg.width));
      const mY = LOGICAL_HEIGHT - mH + 22 + Math.round((1 - yNorm) * 68);
      drawNaturalTiledLayer(ctx, mountImg, cx * DARK_FANTASY_PARALLAX_SPEEDS.mountainsIslands, mY, 0.96);
    }

    if (typeof ctx.createLinearGradient === 'function') {
      ctx.fillStyle = getAtmosphericMistBand(ctx, 'm45', 250, 460, biome.mistRgb || '48, 22, 92', 0.0, 0.20, 0.08);
      ctx.fillRect(0, 250, LOGICAL_WIDTH, 210);
    }
  }

  // CAMADA 5 — CASTELO CATEDRAL MONUMENTAL E MURALHAS (0.38x)
  const castlesImg = assets.get(biome.castles);
  if (castlesImg) {
    if (isBossArena) {
      const by = Math.max(-20, 160 - Math.round(cy * 0.14));
      drawNaturalTiledLayer(ctx, castlesImg, cx * 0.20, by, 0.96);
    } else {
      const cH = Math.round(LOGICAL_WIDTH * (castlesImg.height / castlesImg.width));
      const cY = LOGICAL_HEIGHT - cH + 34 + Math.round((1 - yNorm) * 96);
      drawNaturalTiledLayer(ctx, castlesImg, cx * DARK_FANTASY_PARALLAX_SPEEDS.castles, cY, 0.98);
    }
  }

  // CAMADA 3c — NÉVOA SUSPENSA SUTIL ENTRE CASTELO E VILAREJO
  if (cNear && !lowParticleMode) {
    drawNaturalTiledLayer(ctx, cNear, cx * DARK_FANTASY_PARALLAX_SPEEDS.cloudsNear + t * 11, 300 + Math.round((1 - yNorm) * 76), 0.44);
  }
  if (!isBossArena && typeof ctx.createLinearGradient === 'function') {
    ctx.fillStyle = getAtmosphericMistBand(ctx, 'm56', 320, 540, biome.mistRgb || '48, 22, 92', 0.0, 0.18, 0.30);
    ctx.fillRect(0, 320, LOGICAL_WIDTH, 220);
  }

  // CAMADA 6 — VILAREJO MEDIEVAL E RUÍNAS PRÓXIMAS (0.58x — ZERO PONTES!)
  if (!isBossArena) {
    const nearImg = assets.get(biome.nearBuildings);
    if (nearImg) {
      const nH = Math.round(LOGICAL_WIDTH * (nearImg.height / nearImg.width));
      const nY = LOGICAL_HEIGHT - nH + 46 + Math.round((1 - yNorm) * 138);
      drawNaturalTiledLayer(ctx, nearImg, cx * DARK_FANTASY_PARALLAX_SPEEDS.nearBuildings, nY, 0.95);
    }
  }

  // Véu de separação sutil entre fundo decorativo e estruturas jogáveis
  if (typeof ctx.createLinearGradient === 'function') {
    ctx.fillStyle = getAtmosphericMistBand(ctx, 'm68', 390, 540, '10, 7, 24', 0.0, 0.18, 0.32);
    ctx.fillRect(0, 390, LOGICAL_WIDTH, 150);
  }

  return true;
}

/**
 * Renderiza Camada 8 — Estruturas Jogáveis Unificadas de Dark Fantasy (proporção 1:1 nativa, ZERO esticamento).
 */
export function drawDarkFantasyPlayableStructure(ctx, plat, assets, levelId = 'W4-L1') {
  if (!assets?.get || !plat) return false;
  const biome = getDarkFantasyBiome(levelId);
  const style = plat.playableStyle || biome.defaultBridge || 'stone_voxel';
  const imgKey = PLAYABLE_ASSET_MAP[style] || PLAYABLE_ASSET_MAP.stone_voxel;
  const img = assets.get(imgKey);
  if (!img || !img.width || !img.height) return false;

  const px = Math.round(plat.x);
  const py = Math.round(plat.y);
  const pw = Math.round(plat.w);
  const natRatio = img.height / img.width;

  if (style === 'stone') {
    const tileW = Math.min(pw, 184);
    const drawH = Math.round(tileW * natRatio);
    const topOffset = Math.round(drawH * 0.340);
    for (let tx = px; tx < px + pw; tx += tileW) {
      const segW = Math.min(tileW, px + pw - tx);
      const srcW = Math.max(10, Math.round((segW / tileW) * img.width));
      ctx.drawImage(img, 0, 0, srcW, img.height, Math.round(tx), py - topOffset, Math.ceil(segW), drawH);
    }
    return true;
  }

  if (style === 'wood') {
    const tileW = Math.min(pw, 184);
    const drawH = Math.round(tileW * natRatio);
    const topOffset = Math.round(drawH * 0.399);
    for (let tx = px; tx < px + pw; tx += tileW) {
      const segW = Math.min(tileW, px + pw - tx);
      const srcW = Math.max(10, Math.round((segW / tileW) * img.width));
      ctx.drawImage(img, 0, 0, srcW, img.height, Math.round(tx), py - topOffset, Math.ceil(segW), drawH);
    }
    return true;
  }

  if (style === 'chain') {
    const tileW = Math.min(pw, 184);
    const drawH = Math.round(tileW * natRatio);
    const topOffset = Math.round(drawH * 0.413);
    for (let tx = px; tx < px + pw; tx += tileW) {
      const segW = Math.min(tileW, px + pw - tx);
      const srcW = Math.max(10, Math.round((segW / tileW) * img.width));
      ctx.drawImage(img, 0, 0, srcW, img.height, Math.round(tx), py - topOffset, Math.ceil(segW), drawH);
    }
    return true;
  }

  if (style === 'stairs') {
    const drawH = Math.round(pw * natRatio);
    const topOffset = Math.round(drawH * 0.34);
    ctx.drawImage(img, px, py - topOffset, pw, drawH);
    return true;
  }

  const drawH = Math.round(pw * natRatio);
  ctx.drawImage(img, px, py, pw, drawH);
  return true;
}
