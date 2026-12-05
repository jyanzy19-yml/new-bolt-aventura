/**
 * Registro Mestre dos 12 Níveis Oficiais do Universo 4 — Dark Fantasy (70% Fantasia Medieval Mágica · 30% Dark Fantasy).
 * - Cada um dos 10 biomas com abertura celeste possui céu exclusivo (`assets/dark_fantasy/skies/`) e família própria
 *   de nuvens em parallax (`assets/dark_fantasy/skies/clouds/`).
 * - Biomas 100% subterrâneos (`W4-L3 Arvand` e `W4-L8 Ignis`) proíbem estritamente céu aberto, nuvens e lua.
 */
export const DARK_FANTASY_BIOME_CATALOG = Object.freeze({
  'W4-L1': {
    id: 'eldoria',
    folder: '01_eldoria',
    name: 'Eldoria · Vila dos Duendes',
    environmentType: 'exterior',
    timeOfDay: 'day',
    allowSky: true, allowClouds: true, allowSun: true, allowMoon: false, allowDayNight: false, hasVaultedCeiling: false,
    sky: 'df_sky_eldoria_village', cloudsFar: 'df_clouds_eldoria', cloudsMid: 'df_clouds_eldoria',
    stageSun: 'df_celestial_sun_golden', stageMoon: null, fallbackMoon: null,
    mountains: 'df_mountains_floating_islands', stageScene: 'df_stage_w4_l1_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: 'df_near_medieval_village', tilesetId: 'w4_tiles_village', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 0, bridgeMaterial: 'wood', bridgeAssetId: 'df_bridge_village',
    moonXFrac: 0.72, moonYBase: 28, showNearVillage: false, mistRgb: '64, 38, 88',
    palette: ['#22c55e', '#78350f', '#b45309', '#991b1b', '#38bdf8']
  },
  'W4-L2': {
    id: 'sylvandor',
    folder: '02_sylvandor',
    name: 'Sylvandor · Floresta Mística',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: true, hasVaultedCeiling: false,
    sky: 'df_sky_sylvandor_forest', cloudsFar: 'df_clouds_sylvandor', cloudsMid: 'df_clouds_sylvandor',
    stageMoon: 'df_stage_w4_l2_moon', fallbackMoon: 'df_moon_crescent',
    mountains: 'df_mountains_frozen_peaks', stageScene: 'df_stage_w4_l2_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: 'df_near_medieval_village', tilesetId: 'w4_tiles_swamp', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 1, bridgeMaterial: 'wood', bridgeAssetId: 'df_bridge_swamp',
    moonXFrac: 0.50, moonYBase: 24, showNearVillage: false, mistRgb: '20, 72, 64',
    palette: ['#10b981', '#14b8a6', '#eab308', '#1e3a8a', '#f472b6']
  },
  'W4-L3': {
    id: 'arvand',
    folder: '03_arvand',
    name: 'Arvand · Reino Subterrâneo',
    environmentType: 'subterranean',
    allowSky: false, allowClouds: false, allowMoon: false, allowDayNight: false, hasVaultedCeiling: true,
    sky: 'df_sky_forgotten_dungeon', cloudsFar: null, cloudsMid: null,
    stageMoon: null, fallbackMoon: null,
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
    sky: 'df_sky_aquaria_coast', cloudsFar: 'df_clouds_aquaria', cloudsMid: 'df_clouds_aquaria',
    stageMoon: 'df_stage_w4_l4_moon', fallbackMoon: 'df_moon_crescent',
    mountains: 'df_mountains_floating_islands', stageScene: 'df_stage_w4_l4_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: null, tilesetId: 'w4_tiles_aquaria', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_aquaria',
    moonXFrac: 0.68, moonYBase: 26, showNearVillage: false, mistRgb: '14, 64, 96',
    palette: ['#1e40af', '#22d3ee', '#cbd5e1', '#14b8a6', '#eab308']
  },
  'W4-L5': {
    id: 'valtherion',
    folder: '05_valtherion',
    name: 'Valtherion · Palácio dos Magos e Elfos',
    environmentType: 'interior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: false, hasVaultedCeiling: true,
    sky: 'df_sky_valtherion_arcane', cloudsFar: 'df_clouds_valtherion', cloudsMid: 'df_clouds_valtherion',
    stageMoon: 'df_stage_w4_l5_moon', fallbackMoon: 'df_moon_eclipse',
    mountains: null, stageScene: 'df_stage_w4_l5_scene', fallbackScene: 'df_castle_altar_cathedral',
    nearBuildings: null, tilesetId: 'w4_tiles_valtherion', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_valtherion',
    moonXFrac: 0.50, moonYBase: 64, showNearVillage: false, mistRgb: '48, 28, 96',
    palette: ['#f8fafc', '#1d4ed8', '#10b981', '#eab308', '#7c3aed']
  },
  'W4-L6': {
    id: 'alberia',
    folder: '06_alberia',
    name: 'Albéria · Cidade Branca do Poente',
    environmentType: 'exterior',
    timeOfDay: 'day',
    allowSky: true, allowClouds: true, allowSun: true, allowMoon: false, allowDayNight: false, hasVaultedCeiling: false,
    sky: 'df_sky_alberia_sunset', cloudsFar: 'df_clouds_alberia', cloudsMid: 'df_clouds_alberia',
    stageSun: 'df_celestial_sun_golden', stageMoon: null, fallbackMoon: null,
    mountains: null, stageScene: 'df_stage_w4_l6_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: null, tilesetId: 'w4_tiles_alberia', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_alberia',
    moonXFrac: 0.50, moonYBase: 28, showNearVillage: false, mistRgb: '194, 98, 72',
    palette: ['#fffbeb', '#f59e0b', '#fb7185', '#f97316', '#818cf8']
  },
  'W4-L7': {
    id: 'aurelion',
    folder: '07_aurelion',
    name: 'Aurelion · Cidade das Montanhas Gigantes',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: false, hasVaultedCeiling: false,
    sky: 'df_sky_aurelion_alpine', cloudsFar: 'df_clouds_aurelion', cloudsMid: 'df_clouds_aurelion',
    stageMoon: 'df_stage_w4_l7_moon', fallbackMoon: 'df_moon_blue_giant',
    mountains: 'df_mountains_frozen_peaks', stageScene: 'df_stage_w4_l7_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: null, tilesetId: 'w4_tiles_aurelion', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_aurelion',
    moonXFrac: 0.50, moonYBase: 20, showNearVillage: false, mistRgb: '16, 36, 48',
    palette: ['#0f172a', '#15803d', '#334155', '#2dd4bf', '#f59e0b']
  },
  'W4-L8': {
    id: 'ignis',
    folder: '08_ignis',
    name: 'Ignis · Forja dos Encantamentos',
    environmentType: 'subterranean',
    allowSky: false, allowClouds: false, allowMoon: false, allowDayNight: false, hasVaultedCeiling: true,
    sky: 'df_sky_abandoned_castle', cloudsFar: null, cloudsMid: null,
    stageMoon: null, fallbackMoon: null,
    mountains: null, stageScene: 'df_stage_w4_l8_scene', fallbackScene: 'df_castle_blood_citadel',
    nearBuildings: null, tilesetId: 'w4_tiles_ignis', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 3, bridgeMaterial: 'chain', bridgeAssetId: 'df_bridge_ignis',
    moonXFrac: 0.50, moonYBase: 0, showNearVillage: false, mistRgb: '92, 34, 14',
    palette: ['#ea580c', '#f59e0b', '#b45309', '#dc2626', '#38bdf8']
  },
  'W4-L9': {
    id: 'noctheria',
    folder: '09_noctheria',
    name: 'Noctheria · Reino do Crepúsculo',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: true, hasVaultedCeiling: false,
    sky: 'df_sky_noctheria_twilight', cloudsFar: 'df_clouds_noctheria', cloudsMid: 'df_clouds_noctheria',
    stageMoon: 'df_stage_w4_l9_moon', fallbackMoon: 'df_moon_crimson',
    mountains: 'df_mountains_floating_islands', stageScene: 'df_stage_w4_l9_scene', fallbackScene: 'df_castle_blood_citadel',
    nearBuildings: null, tilesetId: 'w4_tiles_warfield', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 0, bridgeMaterial: 'chain', bridgeAssetId: 'df_bridge_warfield',
    moonXFrac: 0.72, moonYBase: 24, showNearVillage: false, mistRgb: '72, 18, 56',
    palette: ['#1e1b4b', '#312e81', '#0f766e', '#a855f7', '#f472b6', '#eab308']
  },
  'W4-L10': {
    id: 'oniria',
    folder: '10_oniria',
    name: 'Oníria · Reino dos Sonhos',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: false, allowDayNight: false, hasVaultedCeiling: false,
    sky: 'df_sky_oniria_dream', cloudsFar: 'df_clouds_oniria', cloudsMid: 'df_clouds_oniria',
    stageMoon: null, fallbackMoon: null,
    mountains: null, stageScene: 'df_stage_w4_l10_scene', fallbackScene: 'df_castles_skyline',
    nearBuildings: null, tilesetId: 'w4_tiles_oniria', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_oniria',
    moonXFrac: 0.50, moonYBase: 28, showNearVillage: false, mistRgb: '14, 28, 64',
    palette: ['#0f172a', '#1d4ed8', '#22d3ee', '#cbd5e1', '#eab308']
  },
  'W4-L11': {
    id: 'drakoria',
    folder: '11_drakoria',
    name: 'Drakoria · Reino dos Castelos e Dragões',
    environmentType: 'exterior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: true, hasVaultedCeiling: false,
    sky: 'df_sky_drakoria_dragon', cloudsFar: 'df_clouds_drakoria', cloudsMid: 'df_clouds_drakoria',
    stageMoon: 'df_stage_w4_l11_moon', fallbackMoon: 'df_moon_crimson',
    mountains: 'df_mountains_frozen_peaks', stageScene: 'df_stage_w4_l11_scene', fallbackScene: 'df_castle_blood_citadel',
    nearBuildings: null, tilesetId: 'w4_tiles_drakoria', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 3, bridgeMaterial: 'chain', bridgeAssetId: 'df_bridge_drakoria',
    moonXFrac: 0.72, moonYBase: 24, showNearVillage: false, mistRgb: '84, 24, 24',
    palette: ['#991b1b', '#eab308', '#b45309', '#1e3a8a', '#10b981']
  },
  'W4-L12': {
    id: 'eclipsia',
    folder: '12_eclipsia',
    name: 'Eclipsia · Castelo de MALAKOR',
    environmentType: 'interior',
    allowSky: true, allowClouds: true, allowMoon: true, allowDayNight: false, hasVaultedCeiling: true,
    sky: 'df_sky_eclipsia_eclipse', cloudsFar: 'df_clouds_eclipsia', cloudsMid: 'df_clouds_eclipsia',
    stageMoon: 'df_stage_w4_l12_moon', fallbackMoon: 'df_moon_crimson',
    mountains: null, stageScene: 'df_stage_w4_l12_scene', fallbackScene: 'df_castle_altar_cathedral',
    nearBuildings: null, tilesetId: 'w4_tiles_monastery', fallbackTilesetId: 'w4_medieval_tileset',
    biomeSubtileCol: 2, bridgeMaterial: 'stone', bridgeAssetId: 'df_bridge_monastery',
    moonXFrac: 0.50, moonYBase: 86, showNearVillage: false, mistRgb: '64, 14, 58',
    palette: ['#3b0764', '#0f172a', '#be123c', '#ca8a04', '#e879f9', '#22d3ee']
  }
});

export const DARK_FANTASY_SUB_BIOMES = Object.freeze({
  ashen_catacombs: {
    id: 'ashen_catacombs', folder: 'sub_biomes/ashen_catacombs', name: 'Criptas das Cinzas',
    environmentType: 'subterranean', allowSky: false, allowClouds: false, allowMoon: false, allowDayNight: false, hasVaultedCeiling: true,
    stageScene: 'df_subbiome_ashen_catacombs'
  },
  eclipse_spires: {
    id: 'eclipse_spires', folder: 'sub_biomes/eclipse_spires', name: 'Torreões da Vigília',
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
