export const LOGICAL_WIDTH = 960;
export const LOGICAL_HEIGHT = 540;
export const FIXED_DT = 1 / 60;
export const MAX_FRAME_DELTA = 0.05; // 50ms clamp after resume/background
export const MAX_SIM_STEPS = 4;      // Spiral-of-death guard
export const DEFAULT_MAX_DPR = 2;
export const MAX_PARTICLES = 220;
export const MAX_PROJECTILES = 96;
export const MAX_FLOATING_TEXTS = 32;

export const HIT_STOP_KILL_SEC = 0.04;
export const HIT_STOP_BOSS_PHASE_SEC = 0.065;

export const GAME_STATES = Object.freeze({
  BOOT: 'boot',
  MENU: 'menu',
  CUTSCENE: 'cutscene',
  LOADING: 'loading',
  PLAYING: 'playing',
  PAUSED: 'paused',
  DIALOGUE: 'dialogue',
  VICTORY: 'victory',
  DEFEAT: 'defeat',
  CREDITS: 'credits'
});

export const ACTIONS = Object.freeze({
  LEFT: 'left',
  RIGHT: 'right',
  DOWN: 'down',
  JUMP: 'jump',
  DASH: 'dash',
  SHOOT: 'shoot',
  WEAPON: 'weapon',
  WEAPON_1: 'weapon_1',
  WEAPON_2: 'weapon_2',
  WEAPON_3: 'weapon_3',
  NEXO: 'nexo',
  INTERACT: 'interact',
  PAUSE: 'pause'
});

export const WORLD_IDS = Object.freeze(['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7']);

/** Fonte única de verdade das contagens da campanha (W4 Dark Fantasy = 12 fases; demais = 6). */
export const WORLD_LEVEL_COUNTS = Object.freeze({
  W1: 6, W2: 6, W3: 6, W4: 12, W5: 6, W6: 6, W7: 6
});

export const TOTAL_CAMPAIGN_LEVELS = Object.values(WORLD_LEVEL_COUNTS).reduce((acc, n) => acc + n, 0);
export const TOTAL_ALL_LEVELS = TOTAL_CAMPAIGN_LEVELS + 2;
export const WORLD_CHEST_COUNTS = Object.freeze({
  W1: 5, W2: 5, W3: 5, W4: 33, W5: 5, W6: 5, W7: 5
});
export const TOTAL_CAMPAIGN_CHESTS = Object.values(WORLD_CHEST_COUNTS).reduce((acc, n) => acc + n, 0);

export function getWorldLevelCount(worldId) {
  return WORLD_LEVEL_COUNTS[worldId] || 6;
}

/** Fase do chefe de cada mundo: W4 (Dark Fantasy, 12 fases) → W4-L12; os demais → L6. */
export function getWorldBossLevelId(worldId) {
  return `${worldId}-L${getWorldLevelCount(worldId)}`;
}

export function isWorldBossLevelId(levelId) {
  return WORLD_IDS.some((wid) => getWorldBossLevelId(wid) === levelId);
}

export const SAVE_SCHEMA_VERSION = 4;
export const SAVE_SLOT_IDS = Object.freeze([1, 2, 3]);
export const CAMPAIGN_ID = 'main';
export const TUTORIAL_LEVEL_ID = 'TUTORIAL';
export const FINAL_BOSS_LEVEL_ID = 'FINAL-ARCHITECT';
