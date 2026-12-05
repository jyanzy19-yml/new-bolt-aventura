import { DARK_FANTASY_BIOME_CATALOG, getDarkFantasyBiomeSpec } from '../worlds/dark_fantasy/DarkFantasyBiomeRegistry.js';
import { DARK_FANTASY_PARALLAX_SPEEDS as _DF_PARALLAX_SPEEDS, renderDarkFantasyEnvironment } from '../worlds/dark_fantasy/DarkFantasyParallaxRenderer.js';

export const DARK_FANTASY_BIOMES = DARK_FANTASY_BIOME_CATALOG;
export const DARK_FANTASY_PARALLAX_SPEEDS = _DF_PARALLAX_SPEEDS;

const PLAYABLE_ASSET_MAP = Object.freeze({
  stone_voxel: 'df_plat_stone_voxel',
  floating: 'df_plat_floating_crystal',
  wood: 'df_bridge_wood_plank',
  stone: 'df_bridge_stone_arch',
  chain: 'df_bridge_chain_suspended',
  stairs: 'df_plat_stone_stairs',
  roof_balcony: 'df_arch_roof_balcony',
  forest_branch: 'df_arch_forest_branch',
  library_shelf: 'df_arch_library_shelf',
  forge_catwalk: 'df_arch_forge_catwalk',
  eclipse_float: 'df_arch_eclipse_float',
  df_elevator: 'df_arch_elevator',
  aqueduct_arch: 'df_arch_aqueduct',
  alpine_ledge: 'df_arch_alpine_ledge',
  imperial_balcony: 'df_arch_imperial_balcony',
  hollow_trunk: 'df_arch_hollow_trunk',
  alberia_balcony: 'df_arch_alberia_balcony',
  oniria_float: 'df_arch_oniria_float',
  drakoria_rampart: 'df_arch_drakoria_rampart'
});

const ARCH_FALLBACK_MAP = Object.freeze({
  roof_balcony: 'df_bridge_wood_plank',
  forest_branch: 'df_bridge_wood_plank',
  library_shelf: 'df_plat_stone_voxel',
  forge_catwalk: 'df_bridge_chain_suspended',
  eclipse_float: 'df_plat_floating_crystal',
  df_elevator: 'df_plat_floating_crystal',
  aqueduct_arch: 'df_bridge_stone_arch',
  alpine_ledge: 'df_plat_stone_voxel',
  imperial_balcony: 'df_bridge_stone_arch',
  hollow_trunk: 'df_bridge_wood_plank',
  alberia_balcony: 'df_bridge_stone_arch',
  oniria_float: 'df_plat_floating_crystal',
  drakoria_rampart: 'df_bridge_chain_suspended'
});

export function getDarkFantasyBiome(levelId = 'W4-L1') {
  return getDarkFantasyBiomeSpec(levelId);
}

export function drawDarkFantasyBackgroundLayers(ctx, camera, time, assets, levelId = 'W4-L1', lowParticleMode = false) {
  return renderDarkFantasyEnvironment(ctx, camera, time, assets, levelId, lowParticleMode);
}

export function drawDarkFantasyPlayableStructure(ctx, plat, assets, levelId = 'W4-L1') {
  if (!assets?.get || !plat) return false;
  const biome = getDarkFantasyBiomeSpec(levelId);
  const style = plat.playableStyle || biome.bridgeMaterial || 'stone_voxel';
  const isBridge = style === 'stone' || style === 'wood' || style === 'chain';
  const biomeBridge = isBridge && biome.bridgeAssetId ? assets.get(biome.bridgeAssetId) : null;
  const img = biomeBridge || assets.get(PLAYABLE_ASSET_MAP[style]) || assets.get(ARCH_FALLBACK_MAP[style] || PLAYABLE_ASSET_MAP.stone_voxel);
  if (!img || !img.width || !img.height) return false;
  const px = Math.round(plat.x), py = Math.round(plat.y), pw = Math.round(plat.w), natRatio = img.height / img.width;
  if (style === 'stone' || style === 'wood' || style === 'chain') {
    const offRatio = style === 'stone' ? 0.340 : (style === 'wood' ? 0.399 : 0.413);
    const tileW = Math.min(pw, 184), drawH = Math.round(tileW * natRatio), topOffset = Math.round(drawH * offRatio);
    for (let tx = px; tx < px + pw; tx += tileW) {
      const segW = Math.min(tileW, px + pw - tx);
      ctx.drawImage(img, 0, 0, Math.max(10, Math.round((segW / tileW) * img.width)), img.height, Math.round(tx), py - topOffset, Math.ceil(segW), drawH);
    }
    return true;
  }
  const drawH = Math.round(pw * natRatio);
  const yOff = style === 'stairs' ? -Math.round(drawH * 0.34) : (style === 'roof_balcony' ? -Math.round(drawH * 0.24) : (style === 'alberia_balcony' ? -Math.round(drawH * 0.46) : (style === 'drakoria_rampart' ? -Math.round(drawH * 0.14) : 0)));
  ctx.drawImage(img, px, py + yOff, pw, drawH);
  return true;
}
