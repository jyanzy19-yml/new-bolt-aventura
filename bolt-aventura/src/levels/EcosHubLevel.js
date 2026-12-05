// Hub Central Explorável ("Ecos dos Sete Universos" — RC89):
// Refúgio entre os 7 universos em espaço 2D contínuo (3200x540) com 8 setores:
// 1. Praça Central · 2. Câmara dos 7 Portais · 3. Oficina de Lira · 4. Museu dos 7 Universos
// 5. Mercado Dimensional · 6. Observatório · 7. Jardim da Reconstrução · 8. Área de Treinamento

import { ECOS_HUB_LEVEL_ID, ECOS_HUB_SECTORS } from '../config/EcosHubData.js';

export { ECOS_HUB_LEVEL_ID, ECOS_HUB_SECTORS };

export function createEcosHubLevel() {
  return {
    world_id: 'W4',
    level_id: ECOS_HUB_LEVEL_ID,
    isEcosHub: true,
    title: 'Hub Central — Ecos dos Sete Universos',
    narrative_role: 'Refúgio vivo onde habitantes, comerciantes e memórias dos sete universos se reencontram.',
    primary_objective: 'Explore os 8 setores do Hub Central, converse com NPCs, visite a Oficina e o Museu, ou entre por um Portal.',
    secondary_objectives: [],
    mechanics_introduced: ['hub_ecos_exploravel'],
    mechanics_combined: ['Exploração', 'Diálogos & Missões', 'Relíquias & Portais'],
    par_time_sec: 180,
    bounds: { width: 3200, height: 540 },
    spawn: { x: 150, y: 422 },
    solids: [
      { x: 0, y: 0, w: 20, h: 540 },
      { x: 3180, y: 0, w: 20, h: 540 },
      { x: 0, y: 470, w: 3200, h: 70 }
    ],
    oneWay: [
      { x: 1020, y: 356, w: 180, h: 14 },
      { x: 2320, y: 356, w: 180, h: 14 },
      { x: 3000, y: 364, w: 140, h: 14 }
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
    goalPortal: { x: 3110, y: 402, unlocked: true },
    audio: { music: 'W4', ambient: 'W4' },
    visual_theme: 'W4',
    completion_criteria: { exploreOrEnterPortal: true },
    qa_criteria: { ecosHub: true }
  };
}
