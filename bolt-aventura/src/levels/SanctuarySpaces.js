// Espaços Complementares 2D Exploráveis (RC88):
// - SANCTUARY-MUSEUM: Museu dos Sete Universos (vitrines, astrolábio, púlpito dos Cronistas)
// - SANCTUARY-GARDEN: Jardim de Espécies Dimensionais (estufa botânica, lago de lótus e criaturas vivas)
// Mantidos separados de ALL_LEVELS para preservar 100% das 50 fases oficiais da campanha principal.

export const SANCTUARY_SPACE_IDS = Object.freeze({
  MUSEUM: 'SANCTUARY-MUSEUM',
  GARDEN: 'SANCTUARY-GARDEN'
});

function buildSanctuaryLevel({ id, title, role, visualTheme, spawnX = 140 }) {
  return {
    world_id: 'W4',
    level_id: id,
    isSanctuary: true,
    title,
    narrative_role: role,
    primary_objective: 'Explore livremente, interaja com INT e atravesse o Portal à esquerda/direita para retornar ao Hub.',
    secondary_objectives: [],
    mechanics_introduced: ['exploracao_santuario'],
    mechanics_combined: ['Caminhada', 'Interação INT'],
    par_time_sec: 120,
    bounds: { width: 1920, height: 540 },
    spawn: { x: spawnX, y: 422 },
    solids: [
      { x: 0, y: 0, w: 20, h: 540 },
      { x: 1900, y: 0, w: 20, h: 540 },
      { x: 0, y: 470, w: 1920, h: 70 }
    ],
    oneWay: [
      { x: 520, y: 348, w: 260, h: 14 },
      { x: 1140, y: 348, w: 260, h: 14 }
    ],
    moving: [],
    specialPlatforms: [],
    energyGates: [],
    lockedDoors: [],
    props: [],
    hazards: [],
    enemies: [],
    checkpoints: [],
    npcs: [],
    items: [],
    secrets: [],
    events: [],
    goalPortal: { x: 1810, y: 402, unlocked: true },
    audio: { music: 'W4', ambient: 'W4' },
    visual_theme: visualTheme,
    completion_criteria: { reachPortal: true },
    qa_criteria: { sanctuary: true }
  };
}

export const SANCTUARY_LEVELS = Object.freeze({
  [SANCTUARY_SPACE_IDS.MUSEUM]: buildSanctuaryLevel({
    id: SANCTUARY_SPACE_IDS.MUSEUM,
    title: 'Museu dos Sete Universos',
    role: 'Salão explorável dedicado às memórias, fragmentos, relíquias e histórias dos sete mundos.',
    visualTheme: 'W4'
  }),
  [SANCTUARY_SPACE_IDS.GARDEN]: buildSanctuaryLevel({
    id: SANCTUARY_SPACE_IDS.GARDEN,
    title: 'Jardim de Espécies Dimensionais',
    role: 'Estufa viva onde espécies neutras e raras descobertas durante a jornada descansam e interagem.',
    visualTheme: 'W4'
  })
});

export function getSanctuarySpaceById(levelId) {
  return SANCTUARY_LEVELS[levelId] || null;
}

export function isSanctuarySpaceId(levelId) {
  return Boolean(levelId && SANCTUARY_LEVELS[levelId]);
}
