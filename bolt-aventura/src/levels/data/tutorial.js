export const TUTORIAL_LEVEL = {
  world_id: 'W1',
  level_id: 'TUTORIAL',
  title: 'Despertar — Treinamento Interativo com NEXO',
  narrative_role: 'Após a abertura cinematográfica, BOLT calibra movimentação, salto, pulo duplo, obstáculos, combate e habilidades de NEXO em Cybercore.',
  primary_objective: 'Conclua as 7 etapas de calibração com NEXO e acesse o Portal Temporal.',
  secondary_objectives: ['Execute cada ação solicitada por NEXO', 'Colete os Cristais Crono e o Registro de Calibração'],
  mechanics_introduced: [
    'Etapa 1: Movimentação horizontal',
    'Etapa 2: Pulo simples em desnível',
    'Etapa 3: Pulo duplo sobre vão',
    'Etapa 4: Obstáculos e Dash (ADR-001)',
    'Etapa 5: Combate e troca de armas',
    'Etapa 6: Habilidade Pulso Crono de NEXO',
    'Etapa 7: Conclusão e abertura do Portal'
  ],
  mechanics_combined: ['Salto + Pulo Duplo', 'Desvio de laser + Dash', 'Pulso Crono NEXO + disparo'],
  par_time_sec: 75,
  bounds: { width: 3120, height: 600 },
  spawn: { x: 64, y: 412 },
  solids: [
    { x: 0, y: 460, w: 560, h: 140 },
    { x: 560, y: 385, w: 430, h: 215 },
    { x: 990, y: 520, w: 175, h: 80 },
    { x: 1165, y: 375, w: 755, h: 225 },
    { x: 1920, y: 430, w: 1200, h: 170 },
    { x: 0, y: 0, w: 20, h: 600 },
    { x: 3100, y: 0, w: 20, h: 600 }
  ],
  oneWay: [
    { x: 210, y: 375, w: 130, h: 14 },
    { x: 640, y: 295, w: 140, h: 14 },
    { x: 1470, y: 280, w: 130, h: 14 },
    { x: 2060, y: 330, w: 160, h: 14 },
    { x: 2630, y: 335, w: 150, h: 14 }
  ],
  moving: [],
  specialPlatforms: [
    { id: 'tut_bounce_safe', kind: 'bounce', x: 1035, y: 506, w: 84, h: 14, launchSpeed: 640 }
  ],
  energyGates: [
    { id: 'tut_gate_1', x: 435, y: 330, w: 20, h: 130, isTutorialControlled: true, isOpen: false },
    { id: 'tut_gate_2', x: 855, y: 255, w: 20, h: 130, isTutorialControlled: true, isOpen: false },
    { id: 'tut_gate_3', x: 1365, y: 245, w: 20, h: 130, isTutorialControlled: true, isOpen: false },
    { id: 'tut_gate_4', x: 1900, y: 245, w: 20, h: 130, isTutorialControlled: true, isOpen: false },
    { id: 'tut_gate_5', x: 2455, y: 300, w: 20, h: 130, isTutorialControlled: true, isOpen: false },
    { id: 'tut_gate_6', x: 2865, y: 300, w: 20, h: 130, isTutorialControlled: true, isOpen: false }
  ],
  lockedDoors: [],
  props: [
    { kind: 'W1_server', x: 120, y: 380 },
    { kind: 'W1_pylon', x: 390, y: 380 },
    { kind: 'W1_server', x: 770, y: 305 },
    { kind: 'W1_pylon', x: 1290, y: 295 },
    { kind: 'W1_server', x: 1960, y: 350 },
    { kind: 'W1_pylon', x: 2790, y: 350 },
    { kind: 'W1_server', x: 2945, y: 350 }
  ],
  hazards: [
    { x: 1555, y: 255, w: 18, h: 120, kind: 'pulse_laser', period: 3.2, activeDuration: 1.1, offset: 0.2, damage: 15 }
  ],
  enemies: [
    { id: 'tut_target_1', archetypeId: 'w1_patrol_bot', x: 2260, y: 388, patrolWidth: 120 }
  ],
  checkpoints: [
    { id: 'CP_TUT_1', x: 1935, y: 376 }
  ],
  npcs: [
    {
      id: 'npc_tut_mentor',
      name: 'Instrutor Orion',
      x: 165,
      y: 416,
      w: 34,
      h: 44,
      status: 'CANON',
      blessing: { kind: 'crystals', amount: 8, label: '+8 Cristais de Boas-Vindas!' },
      blessingGranted: false,
      lines: [
        'Bem-vindo ao Pátio de Calibração, BOLT! Explore tanto as passarelas altas quanto os corredores baixos.',
        'Dica de veterano: segure BAIXO no ar + DASH para executar a Queda Sísmica e quebrar caixas e escudos!'
      ]
    }
  ],
  items: [
    { id: 'tut_c1', kind: 'crystal', x: 240, y: 420, value: 1 },
    { id: 'tut_c2', kind: 'crystal', x: 695, y: 260, value: 1 },
    { id: 'tut_c3', kind: 'crystal', x: 1030, y: 315, value: 1 },
    { id: 'tut_c4', kind: 'crystal', x: 1080, y: 295, value: 1 },
    { id: 'tut_c5', kind: 'crystal', x: 1130, y: 315, value: 1 },
    { id: 'tut_shield', kind: 'shield', x: 1650, y: 340 },
    { id: 'item_tut_heal', kind: 'heal', x: 2130, y: 295, amount: 35 },
    { id: 'tut_c6', kind: 'crystal', x: 2680, y: 390, value: 1 }
  ],
  secrets: [
    {
      id: 'SEC_TUT_1',
      name: 'Registro de Calibração NEXO',
      lore: 'Log inicial de NEXO: conexão sincronizada com a unidade BOLT após o Grande Colapso. Sete sinais de fragmento detectados.',
      x: 2810,
      y: 390
    }
  ],
  events: ['tutorial_complete'],
  audio: { world: 'W1', isBoss: false },
  visual_theme: 'W1',
  goalPortal: { x: 3010, y: 362, unlocked: false },
  boss: null,
  completion_criteria: 'Cumprir as 7 etapas do tutorial interativo e atravessar o Portal Temporal.',
  qa_criteria: [
    'Etapa 1: Movimentação exigida',
    'Etapa 2: Pulo exigido',
    'Etapa 3: Pulo Duplo exigido',
    'Etapa 4: Obstáculo + Dash exigidos',
    'Etapa 5: Combate exigido',
    'Etapa 6: Habilidade NEXO exigida',
    'Etapa 7: Conclusão e salvamento'
  ]
};
