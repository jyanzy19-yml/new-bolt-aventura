export const TUTORIAL_LEVEL = {
  world_id: 'W1',
  level_id: 'TUTORIAL',
  title: 'Despertar — Treinamento com NEXO',
  narrative_role: 'Contexto pós-Grande Colapso: BOLT desperta, conecta-se a NEXO e calibra movimento, salto duplo, Dash e combate.',
  primary_objective: 'Conclua o percurso de calibração e acesse o Portal Temporal.',
  secondary_objectives: ['Converse com o Robô Mensageiro (provisório)', 'Colete o Registro Oculto de Calibração e os Cristais Crono'],
  mechanics_introduced: ['Movimento horizontal', 'Salto e Pulo Duplo', 'Dash (ADR-001)', 'Troca de armas e disparo', 'Escudo de Sobrecarga'],
  mechanics_combined: ['Salto + Dash sobre vão', 'Combate contra sentinela'],
  par_time_sec: 55,
  bounds: { width: 2240, height: 600 },
  spawn: { x: 64, y: 400 },
  solids: [
    { x: 0, y: 460, w: 540, h: 140 },
    { x: 630, y: 460, w: 380, h: 140 },
    { x: 1120, y: 430, w: 420, h: 170 },
    { x: 1650, y: 460, w: 590, h: 140 },
    { x: 0, y: 0, w: 20, h: 600 },
    { x: 2220, y: 0, w: 20, h: 600 }
  ],
  oneWay: [
    { x: 280, y: 370, w: 140, h: 14 },
    { x: 740, y: 350, w: 150, h: 14 },
    { x: 1260, y: 315, w: 160, h: 14 }
  ],
  moving: [
    { x: 1550, y: 390, w: 92, h: 16, rangeX: 0, rangeY: -70, speed: 1.5 }
  ],
  specialPlatforms: [
    { id: 'tut_conv_1', kind: 'conveyor', x: 1710, y: 448, w: 130, h: 14, surfaceSpeed: 95 }
  ],
  energyGates: [],
  lockedDoors: [],
  props: [
    { kind: 'W1_server', x: 110, y: 380 },
    { kind: 'W1_pylon', x: 455, y: 380 },
    { kind: 'W1_server', x: 675, y: 380 },
    { kind: 'W1_pylon', x: 1445, y: 350 },
    { kind: 'W1_server', x: 1960, y: 380 }
  ],
  hazards: [
    { x: 540, y: 540, w: 90, h: 60, kind: 'plasma', damage: 20 },
    { x: 1010, y: 540, w: 110, h: 60, kind: 'plasma', damage: 20 }
  ],
  enemies: [
    { id: 'tut_target_1', archetypeId: 'w1_patrol_bot', x: 1240, y: 385, patrolWidth: 110 },
    { id: 'tut_drone_1', archetypeId: 'w1_hover_drone', x: 1860, y: 320, patrolWidth: 120 }
  ],
  checkpoints: [
    { id: 'CP_TUT_1', x: 1150, y: 376 }
  ],
  npcs: [
    {
      id: 'npc_tut_messenger',
      name: 'Robô Mensageiro (Provisório)',
      x: 190,
      y: 416,
      status: 'PROVISIONAL',
      lines: [
        'Sistemas de BOLT detectados! Use A/D ou os botões direcionais para se mover e ESPAÇO/PULO para saltar.',
        'Pressione PULO no ar para o Pulo Duplo e SHIFT/DASH para cruzar o vão à frente com segurança.',
        'Atire com J/TIRO e alterne entre Pistola Crono, Tríplice Prisma e Laser Nexo com Q/ARMA. Colete o Escudo azul na plataforma superior!'
      ]
    }
  ],
  items: [
    { id: 'tut_c1', kind: 'crystal', x: 565, y: 390, value: 1 },
    { id: 'tut_c2', kind: 'crystal', x: 595, y: 378, value: 1 },
    { id: 'tut_c3', kind: 'crystal', x: 1045, y: 375, value: 1 },
    { id: 'tut_c4', kind: 'crystal', x: 1080, y: 365, value: 1 },
    { id: 'tut_shield', kind: 'shield', x: 340, y: 336 },
    { id: 'item_tut_heal', kind: 'heal', x: 1320, y: 280, amount: 35 }
  ],
  secrets: [
    {
      id: 'SEC_TUT_1',
      name: 'Registro de Calibração NEXO',
      lore: 'Log inicial de NEXO (provisório): conexão sincronizada com a unidade BOLT após o Grande Colapso. Sete sinais de fragmento detectados.',
      x: 800,
      y: 315
    }
  ],
  events: ['tutorial_complete'],
  audio: { world: 'W1', isBoss: false },
  visual_theme: 'W1',
  goalPortal: { x: 2100, y: 392, unlocked: true },
  boss: null,
  completion_criteria: 'Alcançar o portal de saída no final do setor de calibração.',
  qa_criteria: ['Validar movimento', 'Validar pulo duplo', 'Validar Dash', 'Validar disparo e troca de armas', 'Validar checkpoint, escudo e interação NPC']
};
