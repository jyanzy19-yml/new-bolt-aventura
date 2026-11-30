import { TUTORIAL_LEVEL } from './data/tutorial.js';
import { WORLD_1_LEVELS } from './data/world1.js';
import { WORLD_2_LEVELS } from './data/world2.js';
import { WORLD_3_LEVELS } from './data/world3.js';
import { WORLD_4_LEVELS } from './data/world4.js';
import { WORLD_5_LEVELS } from './data/world5.js';
import { WORLD_6_LEVELS } from './data/world6.js';
import { WORLD_7_LEVELS } from './data/world7.js';
import { FINAL_ARCHITECT_LEVEL } from './data/finalArchitect.js';
import { validateLevelData } from './LevelSchema.js';

export const CAMPAIGN_WORLDS = Object.freeze([
  { id: 'W1', name: 'Cybercore', themeWord: 'Origem', levels: WORLD_1_LEVELS },
  { id: 'W2', name: 'Egito Futurista', themeWord: 'Memória', levels: WORLD_2_LEVELS },
  { id: 'W3', name: 'Cidade dos Segredos', themeWord: 'Verdade', levels: WORLD_3_LEVELS },
  { id: 'W4', name: 'Dark Fantasy', themeWord: 'Medo', levels: WORLD_4_LEVELS },
  { id: 'W5', name: 'Reino Medieval do Pôr do Sol', themeWord: 'Luz', levels: WORLD_5_LEVELS },
  { id: 'W6', name: 'Vaporwave / Las Vegas', themeWord: 'Ilusão', levels: WORLD_6_LEVELS },
  { id: 'W7', name: 'Natal / Nova York Futurista', themeWord: 'Equilíbrio', levels: WORLD_7_LEVELS }
]);

export const ALL_LEVELS = Object.freeze([
  TUTORIAL_LEVEL,
  ...WORLD_1_LEVELS,
  ...WORLD_2_LEVELS,
  ...WORLD_3_LEVELS,
  ...WORLD_4_LEVELS,
  ...WORLD_5_LEVELS,
  ...WORLD_6_LEVELS,
  ...WORLD_7_LEVELS,
  FINAL_ARCHITECT_LEVEL
]);

const LEVEL_MAP = new Map(ALL_LEVELS.map((lvl) => [lvl.level_id, lvl]));

export function getLevelOrder() {
  return ALL_LEVELS.map((lvl) => lvl.level_id);
}

export function getLevelById(levelId) {
  const level = LEVEL_MAP.get(levelId);
  if (!level) return null;
  const check = validateLevelData(level);
  if (!check.valid) {
    throw new Error(`Invalid level data for ${levelId}: ${check.errors.join(', ')}`);
  }
  return level;
}
