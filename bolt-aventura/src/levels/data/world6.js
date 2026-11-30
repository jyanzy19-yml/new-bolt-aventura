// Mundo 6: Vaporwave / Las Vegas — Ilusão (6 fases individualizadas com mecânica assinatura: Decks Holográficos Pulsantes e Passarelas Neon)
export const WORLD_6_LEVELS = [
  {
    "world_id": "W6",
    "level_id": "W6-L1",
    "title": "W6-L1 · Avenida Sintética",
    "narrative_role": "Mundo 6 (Vaporwave / Las Vegas — Ilusão): Introdução do mundo, sua mecânica assinatura e os dois primeiros arquétipos locais.",
    "primary_objective": "Domine a mecânica do setor e alcance o Portal Temporal.",
    "secondary_objectives": [
      "Recupere o Registro de Vaporwave / Las Vegas #1",
      "Alcance Rank S concluindo em até 65s com baixo dano"
    ],
    "mechanics_introduced": [
      "w6_neon_roller",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "par_time_sec": 100,
    "bounds": {
      "width": 4872,
      "height": 620
    },
    "spawn": {
      "x": 64,
      "y": 410
    },
    "solids": [
      {
        "x": 0,
        "y": 460,
        "w": 440,
        "h": 160
      },
      {
        "x": 440,
        "y": 399,
        "w": 201,
        "h": 221
      },
      {
        "x": 641,
        "y": 340,
        "w": 211,
        "h": 280
      },
      {
        "x": 852,
        "y": 360,
        "w": 157,
        "h": 260
      },
      {
        "x": 1320,
        "y": 360,
        "w": 233,
        "h": 260
      },
      {
        "x": 2503,
        "y": 340,
        "w": 314,
        "h": 280
      },
      {
        "x": 2817,
        "y": 340,
        "w": 890,
        "h": 280
      },
      {
        "x": 3707,
        "y": 340,
        "w": 545,
        "h": 280
      },
      {
        "x": 4252,
        "y": 340,
        "w": 600,
        "h": 280
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4852,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 2907,
        "y": 255,
        "w": 130,
        "h": 14
      },
      {
        "x": 3057,
        "y": 170,
        "w": 130,
        "h": 14
      },
      {
        "x": 3257,
        "y": 170,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1071,
        "y": 352,
        "w": 96,
        "h": 16,
        "rangeX": 91,
        "rangeY": 24,
        "speed": 1.25
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W6_L1_phasi_1",
        "kind": "phasing",
        "x": 1705,
        "y": 385,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0
      },
      {
        "id": "sp_W6_L1_phasi_2",
        "kind": "phasing",
        "x": 1972,
        "y": 351,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0.9
      },
      {
        "id": "sp_W6_L1_phasi_3",
        "kind": "phasing",
        "x": 2266,
        "y": 357,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 1.8
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1009,
        "y": 556,
        "w": 311,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1553,
        "y": 556,
        "w": 152,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1817,
        "y": 556,
        "w": 155,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2084,
        "y": 556,
        "w": 182,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2378,
        "y": 556,
        "w": 125,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3136,
        "y": 324,
        "w": 68,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3312,
        "y": 324,
        "w": 68,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3503,
        "y": 324,
        "w": 69,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3980,
        "y": 248,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.2
      }
    ],
    "enemies": [
      {
        "id": "en_W6_L1_1",
        "archetypeId": "w6_holo_dealer",
        "x": 735,
        "y": 300,
        "patrolWidth": 141
      },
      {
        "id": "en_W6_L1_2",
        "archetypeId": "w6_neon_roller",
        "x": 946,
        "y": 324,
        "patrolWidth": 87
      },
      {
        "id": "en_W6_L1_3",
        "archetypeId": "w6_neon_roller",
        "x": 3626,
        "y": 304,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L1_4",
        "archetypeId": "w6_holo_dealer",
        "x": 4145,
        "y": 300,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L1_5",
        "archetypeId": "w6_holo_dealer",
        "x": 2765,
        "y": 300,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W6_L1_1",
        "x": 1420,
        "y": 306
      },
      {
        "id": "CP_W6_L1_2",
        "x": 2643,
        "y": 286
      },
      {
        "id": "CP_W6_L1_3",
        "x": 2895,
        "y": 286
      },
      {
        "id": "CP_W6_L1_4",
        "x": 3775,
        "y": 286
      }
    ],
    "npcs": [
      {
        "id": "npc_w6_l1",
        "name": "Operador de Palco (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Aqui decks holográficos desaparecem em compasso enquanto esteiras neon aceleram seu passo.",
          "Crupiês Holográficos se teleportam antes de disparar — responda rápido com o Laser Nexo!"
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W6_L1_1",
        "kind": "crystal",
        "x": 541,
        "y": 351,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_2",
        "kind": "crystal",
        "x": 747,
        "y": 292,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_3",
        "kind": "crystal",
        "x": 931,
        "y": 312,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_4",
        "kind": "crystal",
        "x": 1079,
        "y": 260,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_5",
        "kind": "crystal",
        "x": 1136,
        "y": 237,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_6",
        "kind": "crystal",
        "x": 1193,
        "y": 237,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_7",
        "kind": "crystal",
        "x": 1250,
        "y": 260,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_8",
        "kind": "crystal",
        "x": 1761,
        "y": 333,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_9",
        "kind": "crystal",
        "x": 2028,
        "y": 299,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_10",
        "kind": "crystal",
        "x": 2322,
        "y": 305,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_11",
        "kind": "crystal",
        "x": 2972,
        "y": 215,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_12",
        "kind": "crystal",
        "x": 3122,
        "y": 130,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_13",
        "kind": "crystal",
        "x": 3277,
        "y": 130,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_14",
        "kind": "crystal",
        "x": 3337,
        "y": 106,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_15",
        "kind": "crystal",
        "x": 3397,
        "y": 130,
        "value": 1
      },
      {
        "id": "cryst_W6_L1_16",
        "kind": "crystal",
        "x": 4040,
        "y": 296,
        "value": 1
      },
      {
        "id": "item_W6_L1_heal_2",
        "kind": "heal",
        "x": 1540,
        "y": 326,
        "amount": 35
      },
      {
        "id": "item_W6_L1_heal_x",
        "kind": "heal",
        "x": 2763,
        "y": 306,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W6_L1",
        "name": "Registro de Vaporwave / Las Vegas #1",
        "lore": "Registro Ilusão #1 (provisório): A avenida neon projeta fachadas impecáveis para ocultar as fendas temporais.",
        "x": 3337,
        "y": 126
      }
    ],
    "events": [
      "clear_W6-L1"
    ],
    "audio": {
      "world": "W6",
      "isBoss": false
    },
    "visual_theme": "W6",
    "goalPortal": {
      "x": 4732,
      "y": 272,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W6-L1.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W6_palm",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 782,
        "y": 260
      },
      {
        "kind": "W6_palm",
        "x": 1371,
        "y": 280
      },
      {
        "kind": "W6_sign",
        "x": 3794,
        "y": 260
      },
      {
        "kind": "W6_palm",
        "x": 4132,
        "y": 260
      },
      {
        "kind": "W6_palm",
        "x": 2589,
        "y": 260
      },
      {
        "kind": "W6_palm",
        "x": 3633,
        "y": 260
      },
      {
        "kind": "W6_sign",
        "x": 2889,
        "y": 260
      },
      {
        "kind": "W6_sign",
        "x": 893,
        "y": 280
      },
      {
        "kind": "W6_palm",
        "x": 4017,
        "y": 260
      }
    ]
  },
  {
    "world_id": "W6",
    "level_id": "W6-L2",
    "title": "W6-L2 · Cassino de Espelhos",
    "narrative_role": "Mundo 6 (Vaporwave / Las Vegas — Ilusão): Expansão do vocabulário espacial com plataformas especiais, hazards e 3º arquétipo.",
    "primary_objective": "Atravesse as defesas expandidas e encontre a rota opcional do escudo.",
    "secondary_objectives": [
      "Recupere o Registro de Vaporwave / Las Vegas #2",
      "Alcance Rank S concluindo em até 75s com baixo dano"
    ],
    "mechanics_introduced": [
      "w6_holo_dealer",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "par_time_sec": 110,
    "bounds": {
      "width": 5732,
      "height": 620
    },
    "spawn": {
      "x": 64,
      "y": 410
    },
    "solids": [
      {
        "x": 0,
        "y": 460,
        "w": 440,
        "h": 160
      },
      {
        "x": 440,
        "y": 460,
        "w": 326,
        "h": 160
      },
      {
        "x": 1110,
        "y": 460,
        "w": 285,
        "h": 160
      },
      {
        "x": 1395,
        "y": 460,
        "w": 1023,
        "h": 160
      },
      {
        "x": 2772,
        "y": 460,
        "w": 266,
        "h": 160
      },
      {
        "x": 3038,
        "y": 460,
        "w": 507,
        "h": 160
      },
      {
        "x": 4260,
        "y": 451,
        "w": 249,
        "h": 169
      },
      {
        "x": 4509,
        "y": 451,
        "w": 603,
        "h": 169
      },
      {
        "x": 5112,
        "y": 451,
        "w": 600,
        "h": 169
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5712,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 1485,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 1635,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 1785,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 1985,
        "y": 205,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 828,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 124,
        "rangeY": -12,
        "speed": 1.31
      },
      {
        "x": 2480,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 134,
        "rangeY": 0,
        "speed": 1.31
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W6_L2_phasi_1",
        "kind": "phasing",
        "x": 3689,
        "y": 437,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0
      },
      {
        "id": "sp_W6_L2_phasi_2",
        "kind": "phasing",
        "x": 3990,
        "y": 439,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0.9
      }
    ],
    "energyGates": [
      {
        "x": 3338,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.81
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 766,
        "y": 556,
        "w": 344,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1761,
        "y": 444,
        "w": 63,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1965,
        "y": 444,
        "w": 79,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2418,
        "y": 556,
        "w": 354,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3545,
        "y": 556,
        "w": 144,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3801,
        "y": 556,
        "w": 189,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4102,
        "y": 556,
        "w": 158,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4720,
        "y": 359,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 0.7
      },
      {
        "x": 4901,
        "y": 359,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.4
      }
    ],
    "enemies": [
      {
        "id": "en_W6_L2_1",
        "archetypeId": "w6_synth_disc",
        "x": 5024,
        "y": 321,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L2_2",
        "archetypeId": "w6_synth_disc",
        "x": 3617,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L2_3",
        "archetypeId": "w6_synth_disc",
        "x": 938,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L2_4",
        "archetypeId": "w6_synth_disc",
        "x": 3896,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L2_5",
        "archetypeId": "w6_neon_roller",
        "x": 4403,
        "y": 415,
        "patrolWidth": 179
      },
      {
        "id": "en_W6_L2_6",
        "archetypeId": "w6_holo_dealer",
        "x": 3393,
        "y": 420,
        "patrolWidth": 150
      },
      {
        "id": "en_W6_L2_7",
        "archetypeId": "w6_synth_disc",
        "x": 721,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L2_8",
        "archetypeId": "w6_synth_disc",
        "x": 2595,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L2_9",
        "archetypeId": "w6_synth_disc",
        "x": 4181,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L2_10",
        "archetypeId": "w6_holo_dealer",
        "x": 1347,
        "y": 420,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W6_L2_1",
        "x": 1236,
        "y": 406
      },
      {
        "id": "CP_W6_L2_2",
        "x": 1473,
        "y": 406
      },
      {
        "id": "CP_W6_L2_3",
        "x": 2888,
        "y": 406
      },
      {
        "id": "CP_W6_L2_4",
        "x": 3275,
        "y": 406
      },
      {
        "id": "CP_W6_L2_5",
        "x": 4577,
        "y": 397
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W6_L2_1",
        "kind": "crystal",
        "x": 500,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_2",
        "kind": "crystal",
        "x": 569,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_3",
        "kind": "crystal",
        "x": 637,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_4",
        "kind": "crystal",
        "x": 706,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_5",
        "kind": "crystal",
        "x": 836,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_6",
        "kind": "crystal",
        "x": 904,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_7",
        "kind": "crystal",
        "x": 972,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_8",
        "kind": "crystal",
        "x": 1040,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_9",
        "kind": "crystal",
        "x": 1550,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_10",
        "kind": "crystal",
        "x": 1700,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_11",
        "kind": "crystal",
        "x": 1850,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_12",
        "kind": "crystal",
        "x": 2005,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_13",
        "kind": "crystal",
        "x": 2065,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_14",
        "kind": "crystal",
        "x": 2125,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_15",
        "kind": "crystal",
        "x": 2488,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_16",
        "kind": "crystal",
        "x": 2559,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_17",
        "kind": "crystal",
        "x": 2631,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_18",
        "kind": "crystal",
        "x": 2702,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_19",
        "kind": "crystal",
        "x": 3258,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_20",
        "kind": "crystal",
        "x": 3418,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_21",
        "kind": "crystal",
        "x": 3745,
        "y": 385,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_22",
        "kind": "crystal",
        "x": 4046,
        "y": 387,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_23",
        "kind": "crystal",
        "x": 4780,
        "y": 407,
        "value": 1
      },
      {
        "id": "cryst_W6_L2_24",
        "kind": "crystal",
        "x": 4961,
        "y": 407,
        "value": 1
      },
      {
        "id": "item_W6_L2_heal_2",
        "kind": "heal",
        "x": 1356,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W6_L2_heal_x",
        "kind": "heal",
        "x": 1593,
        "y": 426,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W6_L2",
        "name": "Registro de Vaporwave / Las Vegas #2",
        "lore": "Registro Ilusão #2 (provisório): Plataformas holográficas obedecem a pulsos sincronizados — confie no contorno luminoso.",
        "x": 2065,
        "y": 161
      }
    ],
    "events": [
      "clear_W6-L2"
    ],
    "audio": {
      "world": "W6",
      "isBoss": false
    },
    "visual_theme": "W6",
    "goalPortal": {
      "x": 5592,
      "y": 383,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W6-L2.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W6_palm",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 2353,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 3188,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 5033,
        "y": 371
      },
      {
        "kind": "W6_sign",
        "x": 3379,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 1459,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 4364,
        "y": 371
      },
      {
        "kind": "W6_palm",
        "x": 4562,
        "y": 371
      },
      {
        "kind": "W6_palm",
        "x": 607,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 4826,
        "y": 371
      },
      {
        "kind": "W6_sign",
        "x": 2977,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 2862,
        "y": 380
      }
    ]
  },
  {
    "world_id": "W6",
    "level_id": "W6-L3",
    "title": "W6-L3 · Passarela Holográfica",
    "narrative_role": "Mundo 6 (Vaporwave / Las Vegas — Ilusão): Exploração vertical com chave de acesso, comporta trancada, relíquia elevada e 4º arquétipo.",
    "primary_objective": "Encontre a Chave de Acesso nas rotas elevadas para destravar a comporta e avançar.",
    "secondary_objectives": [
      "Recupere o Registro de Vaporwave / Las Vegas #3",
      "Alcance Rank S concluindo em até 85s com baixo dano"
    ],
    "mechanics_introduced": [
      "w6_synth_disc",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "par_time_sec": 125,
    "bounds": {
      "width": 6518,
      "height": 620
    },
    "spawn": {
      "x": 64,
      "y": 410
    },
    "solids": [
      {
        "x": 0,
        "y": 460,
        "w": 440,
        "h": 160
      },
      {
        "x": 440,
        "y": 460,
        "w": 334,
        "h": 160
      },
      {
        "x": 774,
        "y": 460,
        "w": 566,
        "h": 160
      },
      {
        "x": 2360,
        "y": 500,
        "w": 250,
        "h": 120
      },
      {
        "x": 2610,
        "y": 500,
        "w": 1003,
        "h": 120
      },
      {
        "x": 3949,
        "y": 500,
        "w": 243,
        "h": 120
      },
      {
        "x": 4192,
        "y": 500,
        "w": 575,
        "h": 120
      },
      {
        "x": 4767,
        "y": 500,
        "w": 518,
        "h": 120
      },
      {
        "x": 5646,
        "y": 500,
        "w": 252,
        "h": 120
      },
      {
        "x": 5898,
        "y": 500,
        "w": 600,
        "h": 120
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6498,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6040,
        "y": 0,
        "w": 40,
        "h": 370
      }
    ],
    "oneWay": [
      {
        "x": 2700,
        "y": 415,
        "w": 130,
        "h": 14
      },
      {
        "x": 2850,
        "y": 330,
        "w": 130,
        "h": 14
      },
      {
        "x": 3000,
        "y": 245,
        "w": 130,
        "h": 14
      },
      {
        "x": 3200,
        "y": 245,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 3675,
        "y": 492,
        "w": 96,
        "h": 16,
        "rangeX": 116,
        "rangeY": 16,
        "speed": 1.36
      },
      {
        "x": 5347,
        "y": 492,
        "w": 96,
        "h": 16,
        "rangeX": 141,
        "rangeY": -12,
        "speed": 1.36
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W6_L3_phasi_1",
        "kind": "phasing",
        "x": 1506,
        "y": 455,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0
      },
      {
        "id": "sp_W6_L3_phasi_2",
        "kind": "phasing",
        "x": 1818,
        "y": 477,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0.9
      },
      {
        "id": "sp_W6_L3_phasi_3",
        "kind": "phasing",
        "x": 2084,
        "y": 493,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 1.8
      },
      {
        "id": "sp_W6_L3_conv_4",
        "kind": "conveyor",
        "x": 4320,
        "y": 488,
        "w": 306,
        "h": 12,
        "surfaceSpeed": -123
      }
    ],
    "energyGates": [
      {
        "x": 5017,
        "y": 388,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.72
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W6_L3",
        "keyId": "KEY_W6_L3",
        "x": 6048,
        "y": 370,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 972,
        "y": 368,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 2.4
      },
      {
        "x": 1142,
        "y": 368,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.2
      },
      {
        "x": 1340,
        "y": 556,
        "w": 166,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1618,
        "y": 556,
        "w": 200,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1930,
        "y": 556,
        "w": 154,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2196,
        "y": 556,
        "w": 164,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2970,
        "y": 484,
        "w": 75,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3199,
        "y": 484,
        "w": 63,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3613,
        "y": 556,
        "w": 336,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4700,
        "y": 484,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5285,
        "y": 556,
        "w": 361,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W6_L3_1",
        "archetypeId": "w6_holo_dealer",
        "x": 3501,
        "y": 460,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L3_2",
        "archetypeId": "w6_synth_disc",
        "x": 3781,
        "y": 370,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L3_3",
        "archetypeId": "w6_synth_disc",
        "x": 5771,
        "y": 370,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L3_4",
        "archetypeId": "w6_jackpot_bouncer",
        "x": 5218,
        "y": 454,
        "patrolWidth": 150
      },
      {
        "id": "en_W6_L3_5",
        "archetypeId": "w6_neon_roller",
        "x": 829,
        "y": 424,
        "patrolWidth": 90
      },
      {
        "id": "en_W6_L3_6",
        "archetypeId": "w6_holo_dealer",
        "x": 1236,
        "y": 420,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L3_7",
        "archetypeId": "w6_synth_disc",
        "x": 1423,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L3_8",
        "archetypeId": "w6_synth_disc",
        "x": 5466,
        "y": 370,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L3_9",
        "archetypeId": "w6_holo_dealer",
        "x": 4047,
        "y": 460,
        "patrolWidth": 173
      },
      {
        "id": "en_W6_L3_10",
        "archetypeId": "w6_synth_disc",
        "x": 2278,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L3_11",
        "archetypeId": "w6_holo_dealer",
        "x": 4689,
        "y": 460,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L3_12",
        "archetypeId": "w6_synth_disc",
        "x": 1718,
        "y": 330,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W6_L3_1",
        "x": 1040,
        "y": 406
      },
      {
        "id": "CP_W6_L3_2",
        "x": 2468,
        "y": 446
      },
      {
        "id": "CP_W6_L3_3",
        "x": 2688,
        "y": 446
      },
      {
        "id": "CP_W6_L3_4",
        "x": 4260,
        "y": 446
      },
      {
        "id": "CP_W6_L3_5",
        "x": 5009,
        "y": 446
      }
    ],
    "npcs": [
      {
        "id": "npc_w6_l3",
        "name": "Operador de Palco (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Você está na metade de Vaporwave / Las Vegas. O tema 'Ilusão' deste setor recompensa quem explora as rotas superiores.",
          "Colete os Registros de Memória e fortaleça sua leitura para o Guardião em W6-L6."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W6_L3_1",
        "kind": "crystal",
        "x": 1032,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_2",
        "kind": "crystal",
        "x": 1202,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_3",
        "kind": "crystal",
        "x": 1562,
        "y": 403,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_4",
        "kind": "crystal",
        "x": 1874,
        "y": 425,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_5",
        "kind": "crystal",
        "x": 2140,
        "y": 441,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_6",
        "kind": "crystal",
        "x": 2765,
        "y": 375,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_7",
        "kind": "crystal",
        "x": 2915,
        "y": 290,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_8",
        "kind": "crystal",
        "x": 3065,
        "y": 205,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_9",
        "kind": "crystal",
        "x": 3220,
        "y": 205,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_10",
        "kind": "crystal",
        "x": 3280,
        "y": 181,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_11",
        "kind": "crystal",
        "x": 3340,
        "y": 205,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_12",
        "kind": "crystal",
        "x": 3683,
        "y": 400,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_13",
        "kind": "crystal",
        "x": 3748,
        "y": 377,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_14",
        "kind": "crystal",
        "x": 3814,
        "y": 377,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_15",
        "kind": "crystal",
        "x": 3879,
        "y": 400,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_16",
        "kind": "crystal",
        "x": 4320,
        "y": 434,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_17",
        "kind": "crystal",
        "x": 4422,
        "y": 408,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_18",
        "kind": "crystal",
        "x": 4524,
        "y": 408,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_19",
        "kind": "crystal",
        "x": 4626,
        "y": 434,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_20",
        "kind": "crystal",
        "x": 4937,
        "y": 460,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_21",
        "kind": "crystal",
        "x": 5097,
        "y": 460,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_22",
        "kind": "crystal",
        "x": 5355,
        "y": 400,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_23",
        "kind": "crystal",
        "x": 5429,
        "y": 377,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_24",
        "kind": "crystal",
        "x": 5502,
        "y": 377,
        "value": 1
      },
      {
        "id": "cryst_W6_L3_25",
        "kind": "crystal",
        "x": 5576,
        "y": 400,
        "value": 1
      },
      {
        "id": "item_W6_L3_heal_5",
        "kind": "heal",
        "x": 1160,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W6_L3_heal_x",
        "kind": "heal",
        "x": 2588,
        "y": 466,
        "amount": 35
      },
      {
        "id": "item_KEY_W6_L3",
        "kind": "key",
        "keyId": "KEY_W6_L3",
        "x": 3060,
        "y": 205
      }
    ],
    "secrets": [
      {
        "id": "SEC_W6_L3",
        "name": "Registro de Vaporwave / Las Vegas #3",
        "lore": "Registro Ilusão #3 (provisório): Passarelas rolantes aceleram quem domina o ritmo das luzes.",
        "x": 3280,
        "y": 201
      }
    ],
    "events": [
      "clear_W6-L3"
    ],
    "audio": {
      "world": "W6",
      "isBoss": false
    },
    "visual_theme": "W6",
    "goalPortal": {
      "x": 6378,
      "y": 432,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W6-L3.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W6_palm",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 4043,
        "y": 420
      },
      {
        "kind": "W6_palm",
        "x": 4287,
        "y": 420
      },
      {
        "kind": "W6_palm",
        "x": 5733,
        "y": 420
      },
      {
        "kind": "W6_sign",
        "x": 1257,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 4690,
        "y": 420
      },
      {
        "kind": "W6_sign",
        "x": 2688,
        "y": 420
      },
      {
        "kind": "W6_sign",
        "x": 3548,
        "y": 420
      },
      {
        "kind": "W6_palm",
        "x": 5168,
        "y": 420
      },
      {
        "kind": "W6_palm",
        "x": 2434,
        "y": 420
      },
      {
        "kind": "W6_sign",
        "x": 820,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 4848,
        "y": 420
      },
      {
        "kind": "W6_sign",
        "x": 5057,
        "y": 420
      },
      {
        "kind": "W6_sign",
        "x": 1127,
        "y": 380
      }
    ]
  },
  {
    "world_id": "W6",
    "level_id": "W6-L4",
    "title": "W6-L4 · Circuito de Neon",
    "narrative_role": "Mundo 6 (Vaporwave / Las Vegas — Ilusão): Combinação de plataformas especiais do mundo, portões temporizados e todos os 5 arquétipos.",
    "primary_objective": "Sincronize Dash, plataformas especiais e arsenal para cruzar o setor combinado.",
    "secondary_objectives": [
      "Recupere o Registro de Vaporwave / Las Vegas #4",
      "Alcance Rank S concluindo em até 90s com baixo dano"
    ],
    "mechanics_introduced": [
      "w6_jackpot_bouncer",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "par_time_sec": 125,
    "bounds": {
      "width": 6529,
      "height": 620
    },
    "spawn": {
      "x": 64,
      "y": 410
    },
    "solids": [
      {
        "x": 0,
        "y": 460,
        "w": 440,
        "h": 160
      },
      {
        "x": 440,
        "y": 417,
        "w": 183,
        "h": 203
      },
      {
        "x": 623,
        "y": 366,
        "w": 167,
        "h": 254
      },
      {
        "x": 790,
        "y": 358,
        "w": 202,
        "h": 262
      },
      {
        "x": 992,
        "y": 358,
        "w": 575,
        "h": 262
      },
      {
        "x": 1921,
        "y": 358,
        "w": 278,
        "h": 262
      },
      {
        "x": 2199,
        "y": 358,
        "w": 824,
        "h": 262
      },
      {
        "x": 3023,
        "y": 358,
        "w": 557,
        "h": 262
      },
      {
        "x": 3580,
        "y": 358,
        "w": 579,
        "h": 262
      },
      {
        "x": 4159,
        "y": 358,
        "w": 664,
        "h": 262
      },
      {
        "x": 4823,
        "y": 358,
        "w": 488,
        "h": 262
      },
      {
        "x": 5613,
        "y": 358,
        "w": 296,
        "h": 262
      },
      {
        "x": 5909,
        "y": 358,
        "w": 600,
        "h": 262
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6509,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 2289,
        "y": 273,
        "w": 130,
        "h": 14
      },
      {
        "x": 2439,
        "y": 188,
        "w": 130,
        "h": 14
      },
      {
        "x": 2639,
        "y": 188,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1629,
        "y": 350,
        "w": 96,
        "h": 16,
        "rangeX": 134,
        "rangeY": -24,
        "speed": 1.42
      },
      {
        "x": 5373,
        "y": 350,
        "w": 96,
        "h": 16,
        "rangeX": 82,
        "rangeY": -12,
        "speed": 1.42
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W6_L4_conv_1",
        "kind": "conveyor",
        "x": 1104,
        "y": 346,
        "w": 258,
        "h": 12,
        "surfaceSpeed": -128
      },
      {
        "id": "sp_W6_L4_conv_2",
        "kind": "conveyor",
        "x": 4294,
        "y": 346,
        "w": 286,
        "h": 12,
        "surfaceSpeed": 128
      }
    ],
    "energyGates": [
      {
        "x": 3344,
        "y": 246,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.25
      },
      {
        "x": 5022,
        "y": 246,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.46
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1436,
        "y": 342,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1567,
        "y": 556,
        "w": 354,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2491,
        "y": 342,
        "w": 63,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2652,
        "y": 342,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3783,
        "y": 266,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 2.8
      },
      {
        "x": 3956,
        "y": 266,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 2.9
      },
      {
        "x": 4677,
        "y": 342,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5311,
        "y": 556,
        "w": 302,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W6_L4_1",
        "archetypeId": "w6_holo_dealer",
        "x": 3654,
        "y": 318,
        "patrolWidth": 90
      },
      {
        "id": "en_W6_L4_2",
        "archetypeId": "w6_synth_disc",
        "x": 5462,
        "y": 228,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L4_3",
        "archetypeId": "w6_synth_disc",
        "x": 1744,
        "y": 228,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L4_4",
        "archetypeId": "w6_synth_disc",
        "x": 4732,
        "y": 228,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L4_5",
        "archetypeId": "w6_neon_roller",
        "x": 2927,
        "y": 322,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L4_6",
        "archetypeId": "w6_jackpot_bouncer",
        "x": 3450,
        "y": 312,
        "patrolWidth": 150
      },
      {
        "id": "en_W6_L4_7",
        "archetypeId": "w6_holo_dealer",
        "x": 931,
        "y": 318,
        "patrolWidth": 132
      },
      {
        "id": "en_W6_L4_8",
        "archetypeId": "w6_jackpot_bouncer",
        "x": 730,
        "y": 320,
        "patrolWidth": 97
      },
      {
        "id": "en_W6_L4_9",
        "archetypeId": "w6_holo_dealer",
        "x": 1521,
        "y": 318,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L4_10",
        "archetypeId": "w6_jackpot_bouncer",
        "x": 5255,
        "y": 312,
        "patrolWidth": 150
      },
      {
        "id": "en_W6_L4_11",
        "archetypeId": "w6_holo_dealer",
        "x": 4074,
        "y": 318,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L4_12",
        "archetypeId": "w6_mirage_hopper",
        "x": 2258,
        "y": 326,
        "patrolWidth": 130
      },
      {
        "id": "en_W6_L4_13",
        "archetypeId": "w6_mirage_hopper",
        "x": 5663,
        "y": 326,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W6_L4_1",
        "x": 1060,
        "y": 304
      },
      {
        "id": "CP_W6_L4_2",
        "x": 2043,
        "y": 304
      },
      {
        "id": "CP_W6_L4_3",
        "x": 3285,
        "y": 304
      },
      {
        "id": "CP_W6_L4_4",
        "x": 4227,
        "y": 304
      },
      {
        "id": "CP_W6_L4_5",
        "x": 5050,
        "y": 304
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W6_L4_1",
        "kind": "crystal",
        "x": 532,
        "y": 369,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_2",
        "kind": "crystal",
        "x": 707,
        "y": 318,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_3",
        "kind": "crystal",
        "x": 891,
        "y": 310,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_4",
        "kind": "crystal",
        "x": 1104,
        "y": 292,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_5",
        "kind": "crystal",
        "x": 1190,
        "y": 266,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_6",
        "kind": "crystal",
        "x": 1276,
        "y": 266,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_7",
        "kind": "crystal",
        "x": 1362,
        "y": 292,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_8",
        "kind": "crystal",
        "x": 1637,
        "y": 258,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_9",
        "kind": "crystal",
        "x": 1708,
        "y": 235,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_10",
        "kind": "crystal",
        "x": 1780,
        "y": 235,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_11",
        "kind": "crystal",
        "x": 1851,
        "y": 258,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_12",
        "kind": "crystal",
        "x": 2354,
        "y": 233,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_13",
        "kind": "crystal",
        "x": 2504,
        "y": 148,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_14",
        "kind": "crystal",
        "x": 2659,
        "y": 148,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_15",
        "kind": "crystal",
        "x": 2719,
        "y": 124,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_16",
        "kind": "crystal",
        "x": 2779,
        "y": 148,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_17",
        "kind": "crystal",
        "x": 3264,
        "y": 318,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_18",
        "kind": "crystal",
        "x": 3424,
        "y": 318,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_19",
        "kind": "crystal",
        "x": 3843,
        "y": 314,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_20",
        "kind": "crystal",
        "x": 4016,
        "y": 314,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_21",
        "kind": "crystal",
        "x": 4294,
        "y": 292,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_22",
        "kind": "crystal",
        "x": 4389,
        "y": 266,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_23",
        "kind": "crystal",
        "x": 4485,
        "y": 266,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_24",
        "kind": "crystal",
        "x": 4580,
        "y": 292,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_25",
        "kind": "crystal",
        "x": 4942,
        "y": 318,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_26",
        "kind": "crystal",
        "x": 5102,
        "y": 318,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_27",
        "kind": "crystal",
        "x": 5381,
        "y": 258,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_28",
        "kind": "crystal",
        "x": 5435,
        "y": 235,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_29",
        "kind": "crystal",
        "x": 5489,
        "y": 235,
        "value": 1
      },
      {
        "id": "cryst_W6_L4_30",
        "kind": "crystal",
        "x": 5543,
        "y": 258,
        "value": 1
      },
      {
        "id": "item_W6_L4_heal_5",
        "kind": "heal",
        "x": 1180,
        "y": 324,
        "amount": 35
      },
      {
        "id": "item_W6_L4_heal_x",
        "kind": "heal",
        "x": 2163,
        "y": 324,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W6_L4",
        "name": "Registro de Vaporwave / Las Vegas #4",
        "lore": "Registro Ilusão #4 (provisório): O Arquiteto usou este mundo como laboratório de realidades simuladas.",
        "x": 2719,
        "y": 144
      }
    ],
    "events": [
      "clear_W6-L4"
    ],
    "audio": {
      "world": "W6",
      "isBoss": false
    },
    "visual_theme": "W6",
    "goalPortal": {
      "x": 6389,
      "y": 290,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W6-L4.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W6_palm",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 1994,
        "y": 278
      },
      {
        "kind": "W6_palm",
        "x": 1480,
        "y": 278
      },
      {
        "kind": "W6_palm",
        "x": 4930,
        "y": 278
      },
      {
        "kind": "W6_sign",
        "x": 4194,
        "y": 278
      },
      {
        "kind": "W6_palm",
        "x": 898,
        "y": 278
      },
      {
        "kind": "W6_sign",
        "x": 3666,
        "y": 278
      },
      {
        "kind": "W6_palm",
        "x": 4560,
        "y": 278
      },
      {
        "kind": "W6_palm",
        "x": 4686,
        "y": 278
      },
      {
        "kind": "W6_sign",
        "x": 2323,
        "y": 278
      },
      {
        "kind": "W6_palm",
        "x": 5756,
        "y": 278
      },
      {
        "kind": "W6_palm",
        "x": 2960,
        "y": 278
      },
      {
        "kind": "W6_palm",
        "x": 4026,
        "y": 278
      },
      {
        "kind": "W6_palm",
        "x": 673,
        "y": 286
      }
    ]
  },
  {
    "world_id": "W6",
    "level_id": "W6-L5",
    "title": "W6-L5 · Cobertura da Miragem",
    "narrative_role": "Mundo 6 (Vaporwave / Las Vegas — Ilusão): Clímax local de preparação antes do Guardião, com comporta de segurança, escudo tático e ritmo alto.",
    "primary_objective": "Recupere a Chave da Fortaleza, rompa as defesas e libere a Câmara do Guardião.",
    "secondary_objectives": [
      "Recupere o Registro de Vaporwave / Las Vegas #5",
      "Alcance Rank S concluindo em até 100s com baixo dano"
    ],
    "mechanics_introduced": [
      "w6_mirage_hopper",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "par_time_sec": 160,
    "bounds": {
      "width": 8570,
      "height": 620
    },
    "spawn": {
      "x": 64,
      "y": 410
    },
    "solids": [
      {
        "x": 0,
        "y": 460,
        "w": 440,
        "h": 160
      },
      {
        "x": 440,
        "y": 460,
        "w": 461,
        "h": 160
      },
      {
        "x": 901,
        "y": 460,
        "w": 557,
        "h": 160
      },
      {
        "x": 1774,
        "y": 460,
        "w": 271,
        "h": 160
      },
      {
        "x": 3310,
        "y": 385,
        "w": 292,
        "h": 235
      },
      {
        "x": 3956,
        "y": 385,
        "w": 244,
        "h": 235
      },
      {
        "x": 4200,
        "y": 385,
        "w": 558,
        "h": 235
      },
      {
        "x": 4758,
        "y": 385,
        "w": 621,
        "h": 235
      },
      {
        "x": 5379,
        "y": 385,
        "w": 1005,
        "h": 235
      },
      {
        "x": 6384,
        "y": 385,
        "w": 544,
        "h": 235
      },
      {
        "x": 6928,
        "y": 385,
        "w": 1022,
        "h": 235
      },
      {
        "x": 7950,
        "y": 385,
        "w": 600,
        "h": 235
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 8550,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 8092,
        "y": 0,
        "w": 40,
        "h": 255
      }
    ],
    "oneWay": [
      {
        "x": 5469,
        "y": 300,
        "w": 130,
        "h": 14
      },
      {
        "x": 5619,
        "y": 215,
        "w": 130,
        "h": 14
      },
      {
        "x": 5769,
        "y": 130,
        "w": 130,
        "h": 14
      },
      {
        "x": 5969,
        "y": 130,
        "w": 160,
        "h": 14
      },
      {
        "x": 7018,
        "y": 300,
        "w": 130,
        "h": 14
      },
      {
        "x": 7168,
        "y": 215,
        "w": 130,
        "h": 14
      },
      {
        "x": 7318,
        "y": 130,
        "w": 130,
        "h": 14
      },
      {
        "x": 7518,
        "y": 130,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1520,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 96,
        "rangeY": -24,
        "speed": 1.47
      },
      {
        "x": 3664,
        "y": 377,
        "w": 96,
        "h": 16,
        "rangeX": 134,
        "rangeY": -12,
        "speed": 1.47
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W6_L5_phasi_1",
        "kind": "phasing",
        "x": 2227,
        "y": 432,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0
      },
      {
        "id": "sp_W6_L5_phasi_2",
        "kind": "phasing",
        "x": 2487,
        "y": 415,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0.9
      },
      {
        "id": "sp_W6_L5_phasi_3",
        "kind": "phasing",
        "x": 2746,
        "y": 382,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 1.8
      },
      {
        "id": "sp_W6_L5_phasi_4",
        "kind": "phasing",
        "x": 3057,
        "y": 399,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 2.7
      },
      {
        "id": "sp_W6_L5_conv_5",
        "kind": "conveyor",
        "x": 4886,
        "y": 373,
        "w": 240,
        "h": 12,
        "surfaceSpeed": -132
      }
    ],
    "energyGates": [
      {
        "x": 1195,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.55
      },
      {
        "x": 6655,
        "y": 273,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.66
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W6_L5",
        "keyId": "KEY_W6_L5",
        "x": 8100,
        "y": 255,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 1458,
        "y": 556,
        "w": 316,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2045,
        "y": 556,
        "w": 182,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2339,
        "y": 556,
        "w": 148,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2599,
        "y": 556,
        "w": 147,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2858,
        "y": 556,
        "w": 199,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3169,
        "y": 556,
        "w": 141,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3602,
        "y": 556,
        "w": 354,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4395,
        "y": 293,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 2.4
      },
      {
        "x": 4563,
        "y": 293,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 2.3
      },
      {
        "x": 5187,
        "y": 369,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5711,
        "y": 369,
        "w": 72,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5954,
        "y": 369,
        "w": 78,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 7300,
        "y": 369,
        "w": 66,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 7503,
        "y": 369,
        "w": 59,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 7748,
        "y": 369,
        "w": 73,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W6_L5_1",
        "archetypeId": "w6_holo_dealer",
        "x": 1328,
        "y": 420,
        "patrolWidth": 150
      },
      {
        "id": "en_W6_L5_2",
        "archetypeId": "w6_mirage_hopper",
        "x": 4141,
        "y": 353,
        "patrolWidth": 174
      },
      {
        "id": "en_W6_L5_3",
        "archetypeId": "w6_holo_dealer",
        "x": 4642,
        "y": 345,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L5_4",
        "archetypeId": "w6_synth_disc",
        "x": 2136,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L5_5",
        "archetypeId": "w6_holo_dealer",
        "x": 7838,
        "y": 345,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L5_6",
        "archetypeId": "w6_synth_disc",
        "x": 1616,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L5_7",
        "archetypeId": "w6_holo_dealer",
        "x": 5294,
        "y": 345,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L5_8",
        "archetypeId": "w6_jackpot_bouncer",
        "x": 6306,
        "y": 339,
        "patrolWidth": 100
      },
      {
        "id": "en_W6_L5_9",
        "archetypeId": "w6_jackpot_bouncer",
        "x": 4813,
        "y": 339,
        "patrolWidth": 80
      },
      {
        "id": "en_W6_L5_10",
        "archetypeId": "w6_mirage_hopper",
        "x": 767,
        "y": 428,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L5_11",
        "archetypeId": "w6_synth_disc",
        "x": 2413,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L5_12",
        "archetypeId": "w6_synth_disc",
        "x": 2958,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L5_13",
        "archetypeId": "w6_synth_disc",
        "x": 3779,
        "y": 255,
        "patrolWidth": 180
      },
      {
        "id": "en_W6_L5_14",
        "archetypeId": "w6_neon_roller",
        "x": 6821,
        "y": 349,
        "patrolWidth": 150
      },
      {
        "id": "en_W6_L5_15",
        "archetypeId": "w6_synth_disc",
        "x": 3553,
        "y": 255,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W6_L5_1",
        "x": 969,
        "y": 406
      },
      {
        "id": "CP_W6_L5_2",
        "x": 1893,
        "y": 406
      },
      {
        "id": "CP_W6_L5_3",
        "x": 3439,
        "y": 331
      },
      {
        "id": "CP_W6_L5_4",
        "x": 4268,
        "y": 331
      },
      {
        "id": "CP_W6_L5_5",
        "x": 5457,
        "y": 331
      },
      {
        "id": "CP_W6_L5_6",
        "x": 6452,
        "y": 331
      },
      {
        "id": "CP_W6_L5_7",
        "x": 7006,
        "y": 331
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W6_L5_1",
        "kind": "crystal",
        "x": 500,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_2",
        "kind": "crystal",
        "x": 614,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_3",
        "kind": "crystal",
        "x": 727,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_4",
        "kind": "crystal",
        "x": 841,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_5",
        "kind": "crystal",
        "x": 1115,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_6",
        "kind": "crystal",
        "x": 1275,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_7",
        "kind": "crystal",
        "x": 1528,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_8",
        "kind": "crystal",
        "x": 1587,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_9",
        "kind": "crystal",
        "x": 1645,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_10",
        "kind": "crystal",
        "x": 1704,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_11",
        "kind": "crystal",
        "x": 2283,
        "y": 380,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_12",
        "kind": "crystal",
        "x": 2543,
        "y": 363,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_13",
        "kind": "crystal",
        "x": 2802,
        "y": 330,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_14",
        "kind": "crystal",
        "x": 3113,
        "y": 347,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_15",
        "kind": "crystal",
        "x": 3672,
        "y": 285,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_16",
        "kind": "crystal",
        "x": 3743,
        "y": 262,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_17",
        "kind": "crystal",
        "x": 3815,
        "y": 262,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_18",
        "kind": "crystal",
        "x": 3886,
        "y": 285,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_19",
        "kind": "crystal",
        "x": 4455,
        "y": 341,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_20",
        "kind": "crystal",
        "x": 4623,
        "y": 341,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_21",
        "kind": "crystal",
        "x": 4886,
        "y": 319,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_22",
        "kind": "crystal",
        "x": 4966,
        "y": 293,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_23",
        "kind": "crystal",
        "x": 5046,
        "y": 293,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_24",
        "kind": "crystal",
        "x": 5126,
        "y": 319,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_25",
        "kind": "crystal",
        "x": 5534,
        "y": 260,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_26",
        "kind": "crystal",
        "x": 5684,
        "y": 175,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_27",
        "kind": "crystal",
        "x": 5834,
        "y": 90,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_28",
        "kind": "crystal",
        "x": 5989,
        "y": 90,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_29",
        "kind": "crystal",
        "x": 6049,
        "y": 66,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_30",
        "kind": "crystal",
        "x": 6109,
        "y": 90,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_31",
        "kind": "crystal",
        "x": 6575,
        "y": 345,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_32",
        "kind": "crystal",
        "x": 6735,
        "y": 345,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_33",
        "kind": "crystal",
        "x": 7083,
        "y": 260,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_34",
        "kind": "crystal",
        "x": 7233,
        "y": 175,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_35",
        "kind": "crystal",
        "x": 7383,
        "y": 90,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_36",
        "kind": "crystal",
        "x": 7538,
        "y": 90,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_37",
        "kind": "crystal",
        "x": 7598,
        "y": 66,
        "value": 1
      },
      {
        "id": "cryst_W6_L5_38",
        "kind": "crystal",
        "x": 7658,
        "y": 90,
        "value": 1
      },
      {
        "id": "item_W6_L5_heal_6",
        "kind": "heal",
        "x": 1089,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W6_L5_heal_x",
        "kind": "heal",
        "x": 2013,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_KEY_W6_L5",
        "kind": "key",
        "keyId": "KEY_W6_L5",
        "x": 5829,
        "y": 90
      },
      {
        "id": "shield_W6_L5",
        "kind": "shield",
        "x": 5679,
        "y": 175
      }
    ],
    "secrets": [
      {
        "id": "SEC_W6_L5",
        "name": "Registro de Vaporwave / Las Vegas #5",
        "lore": "Registro Ilusão #5 (provisório): O Prisma de Neon comanda o palco final onde está o Fragmento da Ilusão.",
        "x": 7598,
        "y": 86
      }
    ],
    "events": [
      "clear_W6-L5"
    ],
    "audio": {
      "world": "W6",
      "isBoss": false
    },
    "visual_theme": "W6",
    "goalPortal": {
      "x": 8430,
      "y": 317,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W6-L5.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W6_palm",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 4818,
        "y": 305
      },
      {
        "kind": "W6_palm",
        "x": 3538,
        "y": 305
      },
      {
        "kind": "W6_palm",
        "x": 6458,
        "y": 305
      },
      {
        "kind": "W6_palm",
        "x": 1867,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 1280,
        "y": 380
      },
      {
        "kind": "W6_sign",
        "x": 986,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 7881,
        "y": 305
      },
      {
        "kind": "W6_sign",
        "x": 4296,
        "y": 305
      },
      {
        "kind": "W6_sign",
        "x": 7054,
        "y": 305
      },
      {
        "kind": "W6_palm",
        "x": 682,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 4079,
        "y": 305
      },
      {
        "kind": "W6_palm",
        "x": 4677,
        "y": 305
      },
      {
        "kind": "W6_palm",
        "x": 1119,
        "y": 380
      },
      {
        "kind": "W6_palm",
        "x": 5489,
        "y": 305
      },
      {
        "kind": "W6_sign",
        "x": 6579,
        "y": 305
      }
    ]
  },
  {
    "world_id": "W6",
    "level_id": "W6-L6",
    "title": "W6-L6 · Palco do Guardião da Ilusão",
    "narrative_role": "Encontro culminante de Vaporwave / Las Vegas: derrote o Guardião para recuperar o Fragmento de Ilusão e abrir o próximo mundo.",
    "primary_objective": "Derrote o Guardião de Vaporwave / Las Vegas e recupere o Fragmento de Ilusão.",
    "secondary_objectives": [
      "Leia os telegraphs do Guardião",
      "Explore a janela de vulnerabilidade (+40% dano)"
    ],
    "mechanics_introduced": [
      "Encontro de Guardião: boss_w6_guardian"
    ],
    "mechanics_combined": [
      "Movimento evasivo + Dash",
      "Contra-ataque em vulnerabilidade",
      "Decks Holográficos Pulsantes e Passarelas Neon"
    ],
    "par_time_sec": 110,
    "bounds": {
      "width": 1120,
      "height": 600
    },
    "spawn": {
      "x": 100,
      "y": 410
    },
    "solids": [
      {
        "x": 0,
        "y": 470,
        "w": 1120,
        "h": 130
      },
      {
        "x": 0,
        "y": 0,
        "w": 24,
        "h": 600
      },
      {
        "x": 1096,
        "y": 0,
        "w": 24,
        "h": 600
      }
    ],
    "oneWay": [],
    "moving": [
      {
        "x": 180,
        "y": 395,
        "w": 100,
        "h": 14,
        "rangeX": 0,
        "rangeY": -95,
        "speed": 1.55
      },
      {
        "x": 840,
        "y": 300,
        "w": 100,
        "h": 14,
        "rangeX": 0,
        "rangeY": 95,
        "speed": 1.55
      }
    ],
    "specialPlatforms": [
      {
        "id": "b_w6_holo",
        "kind": "phasing",
        "x": 465,
        "y": 285,
        "w": 190,
        "h": 16,
        "period": 4,
        "solidDuration": 2.5,
        "offset": 0
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [],
    "enemies": [],
    "checkpoints": [
      {
        "id": "CP_W6_L6_ARENA",
        "x": 110,
        "y": 416
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "item_W6_boss_heal",
        "kind": "heal",
        "x": 548,
        "y": 235,
        "amount": 40
      },
      {
        "id": "item_W6_boss_shield",
        "kind": "shield",
        "x": 225,
        "y": 325
      }
    ],
    "secrets": [],
    "events": [
      "boss_defeated_W6",
      "fragment_FRAG_ILUSAO"
    ],
    "granted_fragment": "FRAG_ILUSAO",
    "audio": {
      "world": "W6",
      "isBoss": true
    },
    "visual_theme": "W6",
    "goalPortal": {
      "x": 1015,
      "y": 402,
      "unlocked": false
    },
    "boss": {
      "id": "boss_w6_guardian",
      "x": 820,
      "y": 385,
      "arena": {
        "minX": 36,
        "maxX": 1084,
        "floorY": 470
      }
    },
    "completion_criteria": "Derrotar boss_w6_guardian e atravessar o portal com o Fragmento de Ilusão.",
    "qa_criteria": [
      "Arena dedicada com enquadramento Boss Framing da câmera",
      "3 fases de escalada funcionais",
      "Portal destrava ao derrotar o Guardião e desbloqueia cosmético do mundo"
    ],
    "props": [
      {
        "kind": "W6_palm",
        "x": 64,
        "y": 390
      },
      {
        "kind": "W6_sign",
        "x": 972,
        "y": 390
      },
      {
        "kind": "W6_sign",
        "x": 370,
        "y": 390
      },
      {
        "kind": "W6_palm",
        "x": 690,
        "y": 390
      }
    ]
  }
];
