import { WORLD_IDS } from '../core/constants.js';
import { CAMPAIGN_WORLDS } from '../levels/LevelRegistry.js';
import { WORLD_THEMES } from '../levels/WorldThemes.js';
import { ENEMY_ARCHETYPES } from '../gameplay/enemies/EnemyArchetypes.js';
import { BOSS_DEFS } from '../gameplay/enemies/BossSystem.js';
import { WORLD_INTROS, BOSS_DIALOGUES } from '../narrative/StoryData.js';
import { getWorldNpcTemplates } from '../gameplay/npcs/NpcCatalog.js';
import { WORLD_ENVIRONMENT_SPECS } from '../worlds/WorldEnvironments.js';
import { WORLD_PUZZLES } from '../gameplay/puzzles/WorldPuzzleSystem.js';
import { EXPEDITION_MISSIONS } from '../systems/ExpeditionSystem.js';
import { WORLD_CONSEQUENCE_DEFS } from '../systems/EnvironmentalState.js';
import { HIDDEN_STORIES } from '../systems/HiddenStoriesCatalog.js';
import { WORLD_SET_PIECES } from '../systems/WorldMomentsSystem.js';
import { WORLD_MUSICAL_IDENTITIES, BOSS_MUSICAL_IDENTITIES } from '../audio/AdaptiveMusicEngine.js';

/**
 * Fachada unificada de domínio para os 7 universos de BOLT · AVENTURA (Camada de Composição `app/`).
 * Agrega em um contrato de leitura coeso todos os ativos lógicos de cada universo
 * sem duplicar dados e preservando a arquitetura em camadas (DAG estrito sem ciclos entre domínios).
 */
function buildWorldDomain(worldId) {
  const worldEntry = CAMPAIGN_WORLDS.find((w) => w.id === worldId) || null;
  const theme = WORLD_THEMES[worldId] || null;
  const enemies = Object.values(ENEMY_ARCHETYPES).filter((e) => e.world === worldId);
  const boss = theme?.bossId ? (BOSS_DEFS[theme.bossId] || null) : null;
  const bossDialogues = boss ? (BOSS_DIALOGUES[boss.id] || null) : null;
  const worldIntro = WORLD_INTROS[worldId] || null;
  const npcs = getWorldNpcTemplates(worldId);
  const environment = WORLD_ENVIRONMENT_SPECS[worldId] || null;
  const puzzle = WORLD_PUZZLES[worldId] || null;
  const expeditions = EXPEDITION_MISSIONS.filter((m) => m.worldId === worldId);
  const consequences = WORLD_CONSEQUENCE_DEFS[worldId] || null;
  const hiddenStories = HIDDEN_STORIES.filter((s) => s.worldId === worldId);
  const setPiece = WORLD_SET_PIECES[worldId] || null;
  const music = WORLD_MUSICAL_IDENTITIES[worldId] || null;
  const bossMusic = boss ? (BOSS_MUSICAL_IDENTITIES[boss.id] || null) : null;

  return Object.freeze({
    id: worldId,
    name: worldEntry?.name || theme?.name || worldId,
    themeWord: worldEntry?.themeWord || theme?.themeWord || '',
    theme,
    levels: worldEntry?.levels || [],
    enemies,
    boss,
    bossDialogues,
    worldIntro,
    npcs,
    environment,
    puzzle,
    expeditions,
    consequences,
    hiddenStories,
    setPiece,
    music,
    bossMusic
  });
}

const DOMAIN_MAP = new Map(WORLD_IDS.map((wid) => [wid, buildWorldDomain(wid)]));

export function getWorldDomain(worldId) {
  return DOMAIN_MAP.get(worldId) || null;
}

export function getAllWorldDomains() {
  return WORLD_IDS.map((wid) => DOMAIN_MAP.get(wid));
}

/**
 * Audita a paridade estrutural obrigatória dos 7 universos.
 */
export function auditWorldDomainCompleteness() {
  const issues = [];
  for (const wid of WORLD_IDS) {
    const d = DOMAIN_MAP.get(wid);
    if (!d) { issues.push(`${wid}: domínio ausente`); continue; }
    const expectedLevels = wid === 'W4' ? 9 : 6; // W4 Dark Fantasy tem 9 fases (rc78)
    if (d.levels.length !== expectedLevels) issues.push(`${wid}: esperado ${expectedLevels} fases, encontrado ${d.levels.length}`);
    if (d.enemies.length < 5) issues.push(`${wid}: esperado >= 5 arquétipos, encontrado ${d.enemies.length}`);
    if (!d.boss) issues.push(`${wid}: guardião ausente`);
    if (!d.bossDialogues?.intro || !d.bossDialogues?.victory) issues.push(`${wid}: diálogos de guardião incompletos`);
    if (!d.worldIntro) issues.push(`${wid}: introdução narrativa ausente`);
    if (!d.npcs || d.npcs.length < 2) issues.push(`${wid}: esperado >= 2 templates de NPC`);
    if (!d.environment) issues.push(`${wid}: especificação ambiental ausente`);
    if (!d.puzzle) issues.push(`${wid}: puzzle exclusivo ausente`);
    if (d.expeditions.length < 2) issues.push(`${wid}: esperado >= 2 expedições`);
    if (!d.consequences) issues.push(`${wid}: consequências ambientais ausentes`);
    if (d.hiddenStories.length < 2) issues.push(`${wid}: esperado >= 2 histórias escondidas`);
    if (!d.setPiece) issues.push(`${wid}: momento especial (set-piece) ausente`);
    if (!d.music || !d.bossMusic) issues.push(`${wid}: identidade musical incompleta`);
  }
  return { ok: issues.length === 0, worldCount: DOMAIN_MAP.size, issues };
}
