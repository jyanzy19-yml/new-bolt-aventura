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

/** Fase do chefe de cada mundo: W4 (Dark Fantasy) tem 9 fases e o chefe MALAKOR fica em W4-L9; os demais em L6. */
export function getWorldBossLevelId(worldId) {
  return worldId === 'W4' ? 'W4-L9' : `${worldId}-L6`;
}
export function isWorldBossLevelId(levelId) {
  return WORLD_IDS.some((wid) => getWorldBossLevelId(wid) === levelId);
}

export const SAVE_SCHEMA_VERSION = 3;
export const SAVE_SLOT_IDS = Object.freeze([1, 2, 3]);
export const CAMPAIGN_ID = 'main';
export const TUTORIAL_LEVEL_ID = 'TUTORIAL';
export const FINAL_BOSS_LEVEL_ID = 'FINAL-ARCHITECT';
