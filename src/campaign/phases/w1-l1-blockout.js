/** W1-L1 geometry blockout derived from the approved level blueprint; dimensions are provisional. */
export const W1_L1_BLOCKOUT = Object.freeze({
  id: 'W1-L1', worldId: 'cybercore', type: 'blockout', title: 'Despertar entre Ruínas',
  bounds: { width: 1900, height: 540, deathY: 650 }, playerSpawn: { x: 80, y: 374 },
  sections: [
    { id: 'awakening-chamber', startX: 0, endX: 380, designRole: 'safe movement introduction' },
    { id: 'collapsed-corridor', startX: 380, endX: 800, designRole: 'moderate gaps and jump practice' },
    { id: 'open-courtyard', startX: 800, endX: 1250, designRole: 'short vertical traversal and jump combination' },
    { id: 'maintenance-shelter', startX: 1250, endX: 1900, designRole: 'first synchronization point' },
  ],
  platforms: [
    { id: 'awakening-floor', x: 0, y: 420, width: 380, height: 80, kind: 'ground' },
    { id: 'corridor-floor-west', x: 420, y: 420, width: 140, height: 80, kind: 'ground' },
    { id: 'corridor-step-01', x: 450, y: 350, width: 100, height: 18, oneWay: true },
    { id: 'corridor-floor-east', x: 600, y: 420, width: 200, height: 80, kind: 'ground' },
    { id: 'courtyard-floor', x: 800, y: 420, width: 420, height: 80, kind: 'ground' },
    { id: 'courtyard-step-01', x: 900, y: 340, width: 120, height: 18, oneWay: true },
    { id: 'courtyard-step-02', x: 1050, y: 280, width: 120, height: 18, oneWay: true },
    { id: 'courtyard-step-03', x: 1170, y: 220, width: 100, height: 18, oneWay: true },
    { id: 'shelter-floor', x: 1250, y: 420, width: 650, height: 80, kind: 'ground' },
  ],
  enemySpawns: [
    { id: 'w1-l1-maintenance-unit-prototype-01', type: 'cybercore-patrol-prototype',
      x: 940, y: 300, speed: 40, patrolDistance: 30, contactDamage: 1, maxHealth: 2,
      role: 'optional-low-introduction', canonicalArchetype: false },
  ],
  tutorialPrompts: [
    { id: 'tutorial-move', triggerX: 0, text: 'MOVA-SE COM A/D OU ◀/▶' },
    { id: 'tutorial-interact', triggerX: 260, text: 'INTERAGIR: APROXIME-SE E PRESSIONE E OU INTERAGIR' },
    { id: 'tutorial-jump', triggerX: 390, text: 'PULAR: USE ESPAÇO OU O BOTÃO PULAR' },
    { id: 'tutorial-variable-jump', triggerX: 600, text: 'ALTURA VARIÁVEL: SOLTE O BOTÃO PARA UM SALTO MAIS CURTO' },
    { id: 'tutorial-double-jump', triggerX: 850, text: 'PULO DUPLO: PRESSIONE PULAR NOVAMENTE NO AR' },
  ],
  interactables: [
    { id: 'w1-l1-interaction-anchor-01', x: 300, y: 380, width: 28, height: 40,
      action: 'interact', once: true, contentStatus: 'placeholder', canonical: false },
  ],
  narrativeTriggers: [
    { id: 'w1-l1-nexo-fragmented-signal-01', x: 190, y: 374, width: 40, height: 46,
      event: 'nexo-fragmented-signal', contentStatus: 'dialogue-pending' },
  ],
  checkpoints: [
    { id: 'cybercore_w1_l1_sync_checkpoint', x: 1600, y: 380, width: 24, height: 40, respawn: { x: 1560, y: 374 } },
  ],
  designStatus: 'BLOCKOUT_PROVISIONAL',
  pendingSystems: ['interaction-content', 'diagnostic-secret', 'nexo-dialogue', 'narrative-completion'],
});
