/**
 * Registro Mestre dos 9 Níveis Oficiais do Universo 4 — Dark Fantasy (70% Fantasia Medieval Mágica · 30% Dark Fantasy).
 * Define estritamente tipo ambiental ('exterior' | 'subterranean' | 'interior'), proibindo céu aberto/nuvens/lua
 * em regiões 100% subterrâneas (Arvand e câmaras profundas de Ignis).
 */
export const DARK_FANTASY_BIOME_CATALOG = Object.freeze({
  'W4-L1': {
    id: 'eldoria',
    folder: '01_eldoria',
    name: 'Eldoria · Vila dos Antigos Reinos',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: true, hasVaultedCeiling: false,
    sky: 'df_sky_shadow_realm', stageMoon: 'df_stage_w4_l1_moon', fallbackMoon: 'df_moon_blue_giant',
    mountains: 'df_mountains_floating_islands', stageScene: 'df_stage_w4_l1_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: 'df_near_medieval_village', tilesetId: 'w4_tiles_village', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 0, bridgeMaterial: 'wood', bridgeAssetId: 'df_bridge_village',
    moonXFrac: 0.72, moonYBase: 34, showNearVillage: false, mistRgb: '64, 38, 88',
    palette: ['#64748b', '#78350f', '#881337', '#f59e0b', '#38bdf8']
  },
  'W4-L2': {
    id: 'sylvandor',
    folder: '02_sylvandor',
    name: 'Sylvandor · Floresta dos Cristais',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: true, hasVaultedCeiling: false,
    sky: 'df_sky_soul_valley', stageMoon: 'df_stage_w4_l2_moon', fallbackMoon: 'df_moon_crescent',
    mountains: 'df_mountains_frozen_peaks', stageScene: 'df_stage_w4_l2_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: 'df_near_medieval_village', tilesetId: 'w4_tiles_swamp', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 1, bridgeMaterial: 'wood', bridgeAssetId: 'df_bridge_swamp',
    moonXFrac: 0.50, moonYBase: 28, showNearVillage: false, mistRgb: '20, 72, 64',
    palette: ['#10b981', '#38bdf8', '#8b5cf6', '#78350f', '#fbbf24']
  },
  'W4-L3': {
    id: 'arvand',
    folder: '03_arvand',
    name: 'Arvand · Reino Subterrâneo',
    environmentType: 'subterranean',
    allowSky: false, allowClouds: false, allowMoon: false, allowDayNight: false, hasVaultedCeiling: true,
    sky: 'df_sky_forgotten_dungeon', stageMoon: null, fallbackMoon: null,
    mountains: null, stageScene: 'df_stage_w4_l3_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: null, tilesetId: 'w4_tiles_dwarven', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 3, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_dwarven',
    moonXFrac: 0.50, moonYBase: 0, showNearVillage: false, mistRgb: '18, 48, 72',
    palette: ['#1d4ed8', '#2dd4bf', '#64748b', '#7c3aed', '#ca8a04']
  },
  'W4-L4': {
    id: 'aquaria',
    folder: '04_aquaria',
    name: 'Aquária · Cidade das Águas',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: true, hasVaultedCeiling: false,
    sky: 'df_sky_soul_valley', stageMoon: 'df_stage_w4_l4_moon', fallbackMoon: 'df_moon_crescent',
    mountains: 'df_mountains_floating_islands', stageScene: 'df_stage_w4_l4_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: null, tilesetId: 'w4_tiles_aquaria', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_aquaria',
    moonXFrac: 0.68, moonYBase: 30, showNearVillage: false, mistRgb: '14, 64, 96',
    palette: ['#1e40af', '#22d3ee', '#cbd5e1', '#14b8a6', '#eab308']
  },
  'W4-L5': {
    id: 'valtherion',
    folder: '05_valtherion',
    name: 'Valtherion · Palácio dos Magos',
    environmentType: 'interior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: false, hasVaultedCeiling: true,
    sky: 'df_sky_forgotten_dungeon', stageMoon: 'df_stage_w4_l5_moon', fallbackMoon: 'df_moon_eclipse',
    mountains: null, stageScene: 'df_stage_w4_l5_scene', fallbackScene: 'df_castle_altar_cathedral',
    nearBuildings: null, tilesetId: 'w4_tiles_valtherion', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_valtherion',
    moonXFrac: 0.50, moonYBase: 64, showNearVillage: false, mistRgb: '48, 28, 96',
    palette: ['#7c3aed', '#3b82f6', '#1e3a8a', '#ca8a04', '#cbd5e1']
  },
  'W4-L6': {
    id: 'aurelion',
    folder: '06_aurelion',
    name: 'Aurelion · Cidade das Montanhas',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: true, hasVaultedCeiling: false,
    sky: 'df_sky_floating_islands', stageMoon: 'df_stage_w4_l6_moon', fallbackMoon: 'df_moon_blue_giant',
    mountains: 'df_mountains_frozen_peaks', stageScene: 'df_stage_w4_l6_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: null, tilesetId: 'w4_tiles_aurelion', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_aurelion',
    moonXFrac: 0.50, moonYBase: 24, showNearVillage: false, mistRgb: '42, 58, 104',
    palette: ['#64748b', '#38bdf8', '#e2e8f0', '#8b5cf6', '#facc15']
  },
  'W4-L7': {
    id: 'ignis',
    folder: '07_ignis',
    name: 'Ignis · Forja dos Encantamentos',
    environmentType: 'subterranean',
    allowSky: false, allowClouds: false, allowMoon: false, allowDayNight: false, hasVaultedCeiling: true,
    sky: 'df_sky_abandoned_castle', stageMoon: null, fallbackMoon: null,
    mountains: null, stageScene: 'df_stage_w4_l7_scene', fallbackScene: 'df_castle_blood_citadel',
    nearBuildings: null, tilesetId: 'w4_tiles_ignis', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 3, bridgeMaterial: 'chain', bridgeAssetId: 'df_bridge_ignis',
    moonXFrac: 0.50, moonYBase: 0, showNearVillage: false, mistRgb: '82, 28, 16',
    palette: ['#991b1b', '#b45309', '#f97316', '#1e293b', '#facc15']
  },
  'W4-L8': {
    id: 'noctheria',
    folder: '08_noctheria',
    name: 'Noctheria · Reino do Crepúsculo',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: true, hasVaultedCeiling: false,
    sky: 'df_sky_abandoned_castle', stageMoon: 'df_stage_w4_l8_moon', fallbackMoon: 'df_moon_crimson',
    mountains: 'df_mountains_floating_islands', stageScene: 'df_stage_w4_l8_scene', fallbackScene: 'df_castle_blood_citadel',
    nearBuildings: null, tilesetId: 'w4_tiles_warfield', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 0, bridgeMaterial: 'chain', bridgeAssetId: 'df_bridge_warfield',
    moonXFrac: 0.72, moonYBase: 28, showNearVillage: false, mistRgb: '72, 18, 56',
    palette: ['#881337', '#7e22ce', '#0f172a', '#64748b', '#1e3a8a', '#ca8a04']
  },
  'W4-L9': {
    id: 'eclipsia',
    folder: '09_eclipsia',
    name: 'Eclipsia · Castelo de MALAKOR',
    environmentType: 'interior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: false, hasVaultedCeiling: true,
    sky: 'df_sky_dark_king_fortress', stageMoon: 'df_stage_w4_l9_moon', fallbackMoon: 'df_moon_crimson',
    mountains: null, stageScene: 'df_stage_w4_l9_scene', fallbackScene: 'df_castle_altar_cathedral',
    nearBuildings: null, tilesetId: 'w4_tiles_monastery', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_monastery',
    moonXFrac: 0.50, moonYBase: 86, showNearVillage: false, mistRgb: '64, 14, 58',
    palette: ['#090612', '#7c3aed', '#cbd5e1', '#1e3a8a', '#a21caf']
  }
});

export const DARK_FANTASY_SUB_BIOMES = Object.freeze({
  ashen_catacombs: {
    id: 'ashen_catacombs', folder: '07_ashen_catacombs', name: 'Criptas das Cinzas',
    environmentType: 'subterranean', allowSky: false, allowClouds: false, allowMoon: false, allowDayNight: false, hasVaultedCeiling: true,
    stageScene: 'df_subbiome_ashen_catacombs'
  },
  eclipse_spires: {
    id: 'eclipse_spires', folder: '08_eclipse_spires', name: 'Torreões da Vigília',
    environmentType: 'exterior', allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: true, hasVaultedCeiling: false,
    stageScene: 'df_subbiome_eclipse_spires', stageMoon: 'df_stage_w4_l5_moon'
  }
});

export function getDarkFantasyBiomeSpec(levelId = 'W4-L1') {
  return DARK_FANTASY_BIOME_CATALOG[levelId] || DARK_FANTASY_BIOME_CATALOG['W4-L1'];
}

export function isSubterraneanBiome(levelId = 'W4-L1') {
  const b = getDarkFantasyBiomeSpec(levelId);
  return b.environmentType === 'subterranean' || !b.allowSky;
}
