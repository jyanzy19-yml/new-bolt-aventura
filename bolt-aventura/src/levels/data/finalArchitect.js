export const FINAL_ARCHITECT_LEVEL = {
  world_id: 'FINAL',
  level_id: 'FINAL-ARCHITECT',
  title: 'Núcleo da Eternidade — Confronto Final: O Arquiteto',
  narrative_role: 'Clímax da campanha: com os sete fragmentos reunidos, BOLT e NEXO enfrentam o Arquiteto para restaurar o equilíbrio dos universos.',
  primary_objective: 'Derrote o Arquiteto e acesse o Núcleo da Eternidade restaurado.',
  secondary_objectives: ['Sobreviva às 3 fases do Arquiteto', 'Aproveite as janelas de vulnerabilidade para dano +40%'],
  mechanics_introduced: ['Confronto de clímax em 3 fases combinando padrões dos 7 mundos'],
  mechanics_combined: ['Dash defensivo', 'Plataformas móveis e molas luminosas', 'Troca tática de arsenal'],
  par_time_sec: 110,
  bounds: { width: 1200, height: 600 },
  spawn: { x: 110, y: 410 },
  solids: [
    { x: 0, y: 470, w: 1200, h: 130 },
    { x: 0, y: 0, w: 28, h: 600 },
    { x: 1172, y: 0, w: 28, h: 600 }
  ],
  oneWay: [
    { x: 180, y: 360, w: 170, h: 14 },
    { x: 850, y: 360, w: 170, h: 14 },
    { x: 495, y: 265, w: 210, h: 14 }
  ],
  moving: [
    { x: 380, y: 320, w: 96, h: 14, rangeX: 340, rangeY: 0, speed: 1.3 }
  ],
  specialPlatforms: [
    { id: 'final_bounce_l', kind: 'bounce', x: 115, y: 456, w: 54, h: 14, launchSpeed: 680 },
    { id: 'final_bounce_r', kind: 'bounce', x: 1030, y: 456, w: 54, h: 14, launchSpeed: 680 }
  ],
  energyGates: [],
  lockedDoors: [],
  props: [
    { kind: 'FINAL_monolith', x: 68, y: 390 },
    { kind: 'FINAL_conduit', x: 350, y: 390 },
    { kind: 'FINAL_conduit', x: 780, y: 390 },
    { kind: 'FINAL_monolith', x: 1050, y: 390 }
  ],
  hazards: [
    { x: 40, y: 454, w: 60, h: 16, kind: 'spikes', damage: 16 },
    { x: 1100, y: 454, w: 60, h: 16, kind: 'spikes', damage: 16 }
  ],
  enemies: [],
  checkpoints: [
    { id: 'CP_FINAL_ENTRY', x: 140, y: 416 }
  ],
  npcs: [],
  items: [
    { id: 'item_final_heal_1', kind: 'heal', x: 585, y: 230, amount: 45 },
    { id: 'item_final_shield_1', kind: 'shield', x: 250, y: 326 }
  ],
  secrets: [],
  events: ['architect_defeated', 'campaign_finale'],
  audio: { world: 'FINAL', isBoss: true },
  visual_theme: 'FINAL',
  goalPortal: { x: 1080, y: 402, unlocked: false },
  boss: {
    id: 'boss_final_architect',
    x: 860,
    y: 380,
    arena: { minX: 40, maxX: 1160, floorY: 470 }
  },
  completion_criteria: 'Derrotar o Arquiteto (3 fases) e atravessar o portal do Núcleo da Eternidade.',
  qa_criteria: ['Arena justa para touch', 'Telegraphs claros em todas as 3 fases', 'Desbloqueio da skin secreta e créditos']
};
