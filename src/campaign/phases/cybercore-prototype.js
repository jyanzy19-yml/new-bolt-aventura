/** Test-only room data. This is not campaign phase W1-P1. */
export const CYBERCORE_PROTOTYPE_PHASE = Object.freeze({
  id: 'cybercore-prototype',
  worldId: 'cybercore',
  type: 'prototype',
  title: 'Cybercore — Área de teste',
  bounds: { width: 1370, height: 540 },
  playerSpawn: { x: 80, y: 374 },
  platforms: [
    { id: 'ground-west', x: 0, y: 420, width: 760, height: 80, kind: 'ground' },
    { id: 'ground-east', x: 850, y: 420, width: 520, height: 80, kind: 'ground' },
    { id: 'platform-01', x: 280, y: 330, width: 130, height: 18, oneWay: true },
    { id: 'platform-02', x: 520, y: 270, width: 150, height: 18, oneWay: true },
    { id: 'platform-03', x: 760, y: 350, width: 100, height: 18, oneWay: true },
    { id: 'platform-04', x: 1030, y: 300, width: 160, height: 18, oneWay: true },
  ],
  enemySpawns: [
    { id: 'patrol-target-01', type: 'cybercore-patrol-prototype', x: 470, y: 380 },
  ],
  checkpoints: [
    { id: 'checkpoint-prototype-01', x: 690, y: 380, width: 24, height: 40, respawn: { x: 660, y: 374 } },
  ],
});
