// Mundo 7: Natal / Nova York Futurista — Equilíbrio (6 fases individualizadas com mecânica assinatura: Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos)
export const WORLD_7_LEVELS = [
  {
    "world_id": "W7",
    "level_id": "W7-L1",
    "title": "W7-L1 · Estação Aurora",
    "narrative_role": "Mundo 7 (Natal / Nova York Futurista — Equilíbrio): Introdução do mundo, sua mecânica assinatura e os dois primeiros arquétipos locais.",
    "primary_objective": "Domine a mecânica do setor e alcance o Portal Temporal.",
    "secondary_objectives": [
      "Recupere o Registro de Natal / Nova York Futurista #1",
      "Alcance Rank S concluindo em até 65s com baixo dano"
    ],
    "mechanics_introduced": [
      "w7_cryo_trooper",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "par_time_sec": 75,
    "bounds": {
      "width": 3715,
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
        "y": 410,
        "w": 195,
        "h": 210
      },
      {
        "x": 635,
        "y": 363,
        "w": 151,
        "h": 257
      },
      {
        "x": 786,
        "y": 354,
        "w": 215,
        "h": 266
      },
      {
        "x": 1001,
        "y": 354,
        "w": 873,
        "h": 266
      },
      {
        "x": 2177,
        "y": 354,
        "w": 262,
        "h": 266
      },
      {
        "x": 2439,
        "y": 354,
        "w": 656,
        "h": 266
      },
      {
        "x": 3095,
        "y": 354,
        "w": 600,
        "h": 266
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 3695,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 1091,
        "y": 269,
        "w": 130,
        "h": 14
      },
      {
        "x": 1241,
        "y": 184,
        "w": 130,
        "h": 14
      },
      {
        "x": 1441,
        "y": 184,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1936,
        "y": 346,
        "w": 96,
        "h": 16,
        "rangeX": 83,
        "rangeY": -24,
        "speed": 1.28
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W7_L1_ice_1",
        "kind": "ice",
        "x": 2559,
        "y": 344,
        "w": 408,
        "h": 10,
        "frictionScale": 0.24
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1321,
        "y": 338,
        "w": 56,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1491,
        "y": 338,
        "w": 56,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1874,
        "y": 556,
        "w": 303,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3037,
        "y": 338,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W7_L1_1",
        "archetypeId": "w7_cryo_trooper",
        "x": 1803,
        "y": 314,
        "patrolWidth": 100
      },
      {
        "id": "en_W7_L1_2",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 1062,
        "y": 306,
        "patrolWidth": 130
      },
      {
        "id": "en_W7_L1_3",
        "archetypeId": "w7_cryo_trooper",
        "x": 725,
        "y": 323,
        "patrolWidth": 81
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W7_L1_1",
        "x": 877,
        "y": 300
      },
      {
        "id": "CP_W7_L1_2",
        "x": 2291,
        "y": 300
      },
      {
        "id": "CP_W7_L1_3",
        "x": 2507,
        "y": 300
      }
    ],
    "npcs": [
      {
        "id": "npc_w7_l1",
        "name": "Guia da Aurora (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "As plataformas cobertas de gelo têm menor atrito — antecipe suas freadas e use o Dash para estabilizar!",
          "Recupere o sétimo fragmento no Pináculo para liberar o acesso final ao Arquiteto."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W7_L1_1",
        "kind": "crystal",
        "x": 538,
        "y": 362,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_2",
        "kind": "crystal",
        "x": 711,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_3",
        "kind": "crystal",
        "x": 894,
        "y": 306,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_4",
        "kind": "crystal",
        "x": 1156,
        "y": 229,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_5",
        "kind": "crystal",
        "x": 1306,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_6",
        "kind": "crystal",
        "x": 1461,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_7",
        "kind": "crystal",
        "x": 1521,
        "y": 120,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_8",
        "kind": "crystal",
        "x": 1581,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_9",
        "kind": "crystal",
        "x": 1944,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_10",
        "kind": "crystal",
        "x": 1998,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_11",
        "kind": "crystal",
        "x": 2053,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_12",
        "kind": "crystal",
        "x": 2107,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_13",
        "kind": "crystal",
        "x": 2579,
        "y": 292,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_14",
        "kind": "crystal",
        "x": 2702,
        "y": 273,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_15",
        "kind": "crystal",
        "x": 2824,
        "y": 273,
        "value": 1
      },
      {
        "id": "cryst_W7_L1_16",
        "kind": "crystal",
        "x": 2947,
        "y": 292,
        "value": 1
      },
      {
        "id": "item_W7_L1_heal_2",
        "kind": "heal",
        "x": 997,
        "y": 320,
        "amount": 35
      },
      {
        "id": "item_W7_L1_heal_x",
        "kind": "heal",
        "x": 2411,
        "y": 320,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W7_L1",
        "name": "Registro de Natal / Nova York Futurista #1",
        "lore": "Registro Equilíbrio #1 (provisório): Neve e luzes festivas resistem nos arranha-céus suspensos da Estação Aurora.",
        "x": 1521,
        "y": 140
      }
    ],
    "events": [
      "clear_W7-L1"
    ],
    "audio": {
      "world": "W7",
      "isBoss": false
    },
    "visual_theme": "W7",
    "goalPortal": {
      "x": 3575,
      "y": 286,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W7-L1.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W7_tree",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 2483,
        "y": 274
      },
      {
        "kind": "W7_tree",
        "x": 1066,
        "y": 274
      },
      {
        "kind": "W7_tree",
        "x": 2241,
        "y": 274
      },
      {
        "kind": "W7_tree",
        "x": 2741,
        "y": 274
      },
      {
        "kind": "W7_tree",
        "x": 696,
        "y": 283
      },
      {
        "kind": "W7_lamp",
        "x": 1798,
        "y": 274
      },
      {
        "kind": "W7_tree",
        "x": 2932,
        "y": 274
      },
      {
        "kind": "W7_tree",
        "x": 910,
        "y": 274
      },
      {
        "kind": "W7_tree",
        "x": 2368,
        "y": 274
      }
    ]
  },
  {
    "world_id": "W7",
    "level_id": "W7-L2",
    "title": "W7-L2 · Viadutos Nevados",
    "narrative_role": "Mundo 7 (Natal / Nova York Futurista — Equilíbrio): Expansão do vocabulário espacial com plataformas especiais, hazards e 3º arquétipo.",
    "primary_objective": "Atravesse as defesas expandidas e encontre a rota opcional do escudo.",
    "secondary_objectives": [
      "Recupere o Registro de Natal / Nova York Futurista #2",
      "Alcance Rank S concluindo em até 75s com baixo dano"
    ],
    "mechanics_introduced": [
      "w7_nutcracker_vanguard",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "par_time_sec": 90,
    "bounds": {
      "width": 4654,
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
        "w": 213,
        "h": 203
      },
      {
        "x": 653,
        "y": 363,
        "w": 162,
        "h": 257
      },
      {
        "x": 1145,
        "y": 363,
        "w": 282,
        "h": 257
      },
      {
        "x": 1427,
        "y": 363,
        "w": 619,
        "h": 257
      },
      {
        "x": 2399,
        "y": 363,
        "w": 235,
        "h": 257
      },
      {
        "x": 2634,
        "y": 363,
        "w": 893,
        "h": 257
      },
      {
        "x": 3527,
        "y": 363,
        "w": 507,
        "h": 257
      },
      {
        "x": 4034,
        "y": 363,
        "w": 600,
        "h": 257
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4634,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 2724,
        "y": 278,
        "w": 130,
        "h": 14
      },
      {
        "x": 2874,
        "y": 193,
        "w": 130,
        "h": 14
      },
      {
        "x": 3074,
        "y": 193,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 877,
        "y": 355,
        "w": 96,
        "h": 16,
        "rangeX": 110,
        "rangeY": 0,
        "speed": 1.34
      },
      {
        "x": 2108,
        "y": 355,
        "w": 96,
        "h": 16,
        "rangeX": 133,
        "rangeY": 0,
        "speed": 1.34
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W7_L2_ice_1",
        "kind": "ice",
        "x": 1547,
        "y": 353,
        "w": 380,
        "h": 10,
        "frictionScale": 0.24
      }
    ],
    "energyGates": [
      {
        "x": 3756,
        "y": 251,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.89
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 815,
        "y": 556,
        "w": 330,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1997,
        "y": 347,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2046,
        "y": 556,
        "w": 353,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2946,
        "y": 347,
        "w": 77,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3158,
        "y": 347,
        "w": 77,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W7_L2_1",
        "archetypeId": "w7_cryo_trooper",
        "x": 2522,
        "y": 323,
        "patrolWidth": 165
      },
      {
        "id": "en_W7_L2_2",
        "archetypeId": "w7_aurora_drone",
        "x": 1488,
        "y": 233,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L2_3",
        "archetypeId": "w7_cryo_trooper",
        "x": 752,
        "y": 323,
        "patrolWidth": 92
      },
      {
        "id": "en_W7_L2_4",
        "archetypeId": "w7_aurora_drone",
        "x": 2223,
        "y": 233,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L2_5",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 3455,
        "y": 315,
        "patrolWidth": 100
      },
      {
        "id": "en_W7_L2_6",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 3875,
        "y": 315,
        "patrolWidth": 150
      },
      {
        "id": "en_W7_L2_7",
        "archetypeId": "w7_aurora_drone",
        "x": 980,
        "y": 233,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W7_L2_1",
        "x": 1269,
        "y": 309
      },
      {
        "id": "CP_W7_L2_2",
        "x": 1720,
        "y": 309
      },
      {
        "id": "CP_W7_L2_3",
        "x": 2712,
        "y": 309
      },
      {
        "id": "CP_W7_L2_4",
        "x": 3595,
        "y": 309
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W7_L2_1",
        "kind": "crystal",
        "x": 547,
        "y": 369,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_2",
        "kind": "crystal",
        "x": 734,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_3",
        "kind": "crystal",
        "x": 885,
        "y": 263,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_4",
        "kind": "crystal",
        "x": 948,
        "y": 240,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_5",
        "kind": "crystal",
        "x": 1012,
        "y": 240,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_6",
        "kind": "crystal",
        "x": 1075,
        "y": 263,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_7",
        "kind": "crystal",
        "x": 1567,
        "y": 301,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_8",
        "kind": "crystal",
        "x": 1680,
        "y": 282,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_9",
        "kind": "crystal",
        "x": 1794,
        "y": 282,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_10",
        "kind": "crystal",
        "x": 1907,
        "y": 301,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_11",
        "kind": "crystal",
        "x": 2116,
        "y": 263,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_12",
        "kind": "crystal",
        "x": 2187,
        "y": 240,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_13",
        "kind": "crystal",
        "x": 2258,
        "y": 240,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_14",
        "kind": "crystal",
        "x": 2329,
        "y": 263,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_15",
        "kind": "crystal",
        "x": 2789,
        "y": 238,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_16",
        "kind": "crystal",
        "x": 2939,
        "y": 153,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_17",
        "kind": "crystal",
        "x": 3094,
        "y": 153,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_18",
        "kind": "crystal",
        "x": 3154,
        "y": 129,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_19",
        "kind": "crystal",
        "x": 3214,
        "y": 153,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_20",
        "kind": "crystal",
        "x": 3676,
        "y": 323,
        "value": 1
      },
      {
        "id": "cryst_W7_L2_21",
        "kind": "crystal",
        "x": 3836,
        "y": 323,
        "value": 1
      },
      {
        "id": "item_W7_L2_heal_2",
        "kind": "heal",
        "x": 1389,
        "y": 329,
        "amount": 35
      },
      {
        "id": "item_W7_L2_heal_x",
        "kind": "heal",
        "x": 1840,
        "y": 329,
        "amount": 35
      },
      {
        "id": "shield_W7_L2",
        "kind": "shield",
        "x": 2784,
        "y": 238
      }
    ],
    "secrets": [
      {
        "id": "SEC_W7_L2",
        "name": "Registro de Natal / Nova York Futurista #2",
        "lore": "Registro Equilíbrio #2 (provisório): Superfícies geladas ampliam o deslize — use pulos curtos e Dash para controlar paradas.",
        "x": 3154,
        "y": 149
      }
    ],
    "events": [
      "clear_W7-L2"
    ],
    "audio": {
      "world": "W7",
      "isBoss": false
    },
    "visual_theme": "W7",
    "goalPortal": {
      "x": 4514,
      "y": 295,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W7-L2.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W7_tree",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 1283,
        "y": 283
      },
      {
        "kind": "W7_tree",
        "x": 2720,
        "y": 283
      },
      {
        "kind": "W7_tree",
        "x": 2540,
        "y": 283
      },
      {
        "kind": "W7_tree",
        "x": 3961,
        "y": 283
      },
      {
        "kind": "W7_lamp",
        "x": 3582,
        "y": 283
      },
      {
        "kind": "W7_lamp",
        "x": 722,
        "y": 283
      },
      {
        "kind": "W7_lamp",
        "x": 1823,
        "y": 283
      },
      {
        "kind": "W7_tree",
        "x": 3454,
        "y": 283
      },
      {
        "kind": "W7_tree",
        "x": 3749,
        "y": 283
      },
      {
        "kind": "W7_tree",
        "x": 1483,
        "y": 283
      },
      {
        "kind": "W7_lamp",
        "x": 1633,
        "y": 283
      }
    ]
  },
  {
    "world_id": "W7",
    "level_id": "W7-L3",
    "title": "W7-L3 · Arranha-Céus de Cristal",
    "narrative_role": "Mundo 7 (Natal / Nova York Futurista — Equilíbrio): Exploração vertical com chave de acesso, comporta trancada, relíquia elevada e 4º arquétipo.",
    "primary_objective": "Encontre a Chave de Acesso nas rotas elevadas para destravar a comporta e avançar.",
    "secondary_objectives": [
      "Recupere o Registro de Natal / Nova York Futurista #3",
      "Alcance Rank S concluindo em até 85s com baixo dano"
    ],
    "mechanics_introduced": [
      "w7_aurora_drone",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "par_time_sec": 95,
    "bounds": {
      "width": 4976,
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
        "y": 411,
        "w": 188,
        "h": 209
      },
      {
        "x": 628,
        "y": 371,
        "w": 168,
        "h": 249
      },
      {
        "x": 796,
        "y": 371,
        "w": 554,
        "h": 249
      },
      {
        "x": 1350,
        "y": 371,
        "w": 820,
        "h": 249
      },
      {
        "x": 2493,
        "y": 371,
        "w": 287,
        "h": 249
      },
      {
        "x": 2780,
        "y": 371,
        "w": 637,
        "h": 249
      },
      {
        "x": 3417,
        "y": 448,
        "w": 204,
        "h": 172
      },
      {
        "x": 3621,
        "y": 486,
        "w": 166,
        "h": 134
      },
      {
        "x": 4102,
        "y": 486,
        "w": 254,
        "h": 134
      },
      {
        "x": 4356,
        "y": 486,
        "w": 600,
        "h": 134
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4956,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4498,
        "y": 0,
        "w": 40,
        "h": 356
      }
    ],
    "oneWay": [
      {
        "x": 1440,
        "y": 286,
        "w": 130,
        "h": 14
      },
      {
        "x": 1590,
        "y": 201,
        "w": 130,
        "h": 14
      },
      {
        "x": 1790,
        "y": 201,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 2232,
        "y": 363,
        "w": 96,
        "h": 16,
        "rangeX": 103,
        "rangeY": 24,
        "speed": 1.39
      },
      {
        "x": 3849,
        "y": 478,
        "w": 96,
        "h": 16,
        "rangeX": 95,
        "rangeY": -24,
        "speed": 1.39
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W7_L3_ice_1",
        "kind": "ice",
        "x": 2900,
        "y": 361,
        "w": 341,
        "h": 10,
        "frictionScale": 0.24
      }
    ],
    "energyGates": [
      {
        "x": 1032,
        "y": 259,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.7
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W7_L3",
        "keyId": "KEY_W7_L3",
        "x": 4506,
        "y": 356,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 1625,
        "y": 355,
        "w": 58,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1821,
        "y": 355,
        "w": 57,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2007,
        "y": 355,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2170,
        "y": 556,
        "w": 323,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3311,
        "y": 355,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3787,
        "y": 556,
        "w": 315,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W7_L3_1",
        "archetypeId": "w7_cryo_trooper",
        "x": 2871,
        "y": 331,
        "patrolWidth": 70
      },
      {
        "id": "en_W7_L3_2",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 4268,
        "y": 438,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L3_3",
        "archetypeId": "w7_metro_striker",
        "x": 2332,
        "y": 241,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L3_4",
        "archetypeId": "w7_metro_striker",
        "x": 3480,
        "y": 318,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L3_5",
        "archetypeId": "w7_aurora_drone",
        "x": 3945,
        "y": 356,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L3_6",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 2098,
        "y": 323,
        "patrolWidth": 100
      },
      {
        "id": "en_W7_L3_7",
        "archetypeId": "w7_cryo_trooper",
        "x": 1250,
        "y": 331,
        "patrolWidth": 150
      },
      {
        "id": "en_W7_L3_8",
        "archetypeId": "w7_cryo_trooper",
        "x": 746,
        "y": 331,
        "patrolWidth": 98
      },
      {
        "id": "en_W7_L3_9",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 2648,
        "y": 323,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W7_L3_1",
        "x": 1056,
        "y": 317
      },
      {
        "id": "CP_W7_L3_2",
        "x": 1428,
        "y": 317
      },
      {
        "id": "CP_W7_L3_3",
        "x": 3082,
        "y": 317
      },
      {
        "id": "CP_W7_L3_4",
        "x": 3687,
        "y": 432
      }
    ],
    "npcs": [
      {
        "id": "npc_w7_l3",
        "name": "Guia da Aurora (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Você está na metade de Natal / Nova York Futurista. O tema 'Equilíbrio' deste setor recompensa quem explora as rotas superiores.",
          "Colete os Registros de Memória e fortaleça sua leitura para o Guardião em W7-L6."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W7_L3_1",
        "kind": "crystal",
        "x": 534,
        "y": 363,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_2",
        "kind": "crystal",
        "x": 712,
        "y": 323,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_3",
        "kind": "crystal",
        "x": 952,
        "y": 331,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_4",
        "kind": "crystal",
        "x": 1112,
        "y": 331,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_5",
        "kind": "crystal",
        "x": 1505,
        "y": 246,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_6",
        "kind": "crystal",
        "x": 1655,
        "y": 161,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_7",
        "kind": "crystal",
        "x": 1810,
        "y": 161,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_8",
        "kind": "crystal",
        "x": 1870,
        "y": 137,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_9",
        "kind": "crystal",
        "x": 1930,
        "y": 161,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_10",
        "kind": "crystal",
        "x": 2240,
        "y": 271,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_11",
        "kind": "crystal",
        "x": 2301,
        "y": 248,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_12",
        "kind": "crystal",
        "x": 2362,
        "y": 248,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_13",
        "kind": "crystal",
        "x": 2423,
        "y": 271,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_14",
        "kind": "crystal",
        "x": 2920,
        "y": 309,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_15",
        "kind": "crystal",
        "x": 3020,
        "y": 290,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_16",
        "kind": "crystal",
        "x": 3121,
        "y": 290,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_17",
        "kind": "crystal",
        "x": 3221,
        "y": 309,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_18",
        "kind": "crystal",
        "x": 3519,
        "y": 400,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_19",
        "kind": "crystal",
        "x": 3704,
        "y": 438,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_20",
        "kind": "crystal",
        "x": 3857,
        "y": 386,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_21",
        "kind": "crystal",
        "x": 3915,
        "y": 363,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_22",
        "kind": "crystal",
        "x": 3974,
        "y": 363,
        "value": 1
      },
      {
        "id": "cryst_W7_L3_23",
        "kind": "crystal",
        "x": 4032,
        "y": 386,
        "value": 1
      },
      {
        "id": "item_W7_L3_heal_5",
        "kind": "heal",
        "x": 1176,
        "y": 337,
        "amount": 35
      },
      {
        "id": "item_W7_L3_heal_x",
        "kind": "heal",
        "x": 1548,
        "y": 337,
        "amount": 35
      },
      {
        "id": "item_KEY_W7_L3",
        "kind": "key",
        "keyId": "KEY_W7_L3",
        "x": 1650,
        "y": 161
      }
    ],
    "secrets": [
      {
        "id": "SEC_W7_L3",
        "name": "Registro de Natal / Nova York Futurista #3",
        "lore": "Registro Equilíbrio #3 (provisório): Todos os mecanismos encontrados na jornada convergem nos arranha-céus finais.",
        "x": 1870,
        "y": 157
      }
    ],
    "events": [
      "clear_W7-L3"
    ],
    "audio": {
      "world": "W7",
      "isBoss": false
    },
    "visual_theme": "W7",
    "goalPortal": {
      "x": 4836,
      "y": 418,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W7-L3.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W7_tree",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 3527,
        "y": 368
      },
      {
        "kind": "W7_tree",
        "x": 2697,
        "y": 291
      },
      {
        "kind": "W7_lamp",
        "x": 2880,
        "y": 291
      },
      {
        "kind": "W7_lamp",
        "x": 1384,
        "y": 291
      },
      {
        "kind": "W7_lamp",
        "x": 1257,
        "y": 291
      },
      {
        "kind": "W7_tree",
        "x": 4209,
        "y": 406
      },
      {
        "kind": "W7_lamp",
        "x": 684,
        "y": 291
      },
      {
        "kind": "W7_lamp",
        "x": 2054,
        "y": 291
      },
      {
        "kind": "W7_tree",
        "x": 892,
        "y": 291
      },
      {
        "kind": "W7_tree",
        "x": 3205,
        "y": 291
      },
      {
        "kind": "W7_lamp",
        "x": 3658,
        "y": 406
      },
      {
        "kind": "W7_lamp",
        "x": 3064,
        "y": 291
      },
      {
        "kind": "W7_tree",
        "x": 1031,
        "y": 291
      }
    ]
  },
  {
    "world_id": "W7",
    "level_id": "W7-L4",
    "title": "W7-L4 · Linha Expressa Temporal",
    "narrative_role": "Mundo 7 (Natal / Nova York Futurista — Equilíbrio): Combinação de plataformas especiais do mundo, portões temporizados e todos os 5 arquétipos.",
    "primary_objective": "Sincronize Dash, plataformas especiais e arsenal para cruzar o setor combinado.",
    "secondary_objectives": [
      "Recupere o Registro de Natal / Nova York Futurista #4",
      "Alcance Rank S concluindo em até 90s com baixo dano"
    ],
    "mechanics_introduced": [
      "w7_metro_striker",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "par_time_sec": 105,
    "bounds": {
      "width": 5515,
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
        "y": 401,
        "w": 162,
        "h": 219
      },
      {
        "x": 602,
        "y": 343,
        "w": 180,
        "h": 277
      },
      {
        "x": 782,
        "y": 347,
        "w": 206,
        "h": 273
      },
      {
        "x": 988,
        "y": 353,
        "w": 162,
        "h": 267
      },
      {
        "x": 1150,
        "y": 353,
        "w": 507,
        "h": 267
      },
      {
        "x": 2020,
        "y": 353,
        "w": 286,
        "h": 267
      },
      {
        "x": 2306,
        "y": 353,
        "w": 664,
        "h": 267
      },
      {
        "x": 2970,
        "y": 353,
        "w": 852,
        "h": 267
      },
      {
        "x": 3822,
        "y": 353,
        "w": 481,
        "h": 267
      },
      {
        "x": 4626,
        "y": 353,
        "w": 269,
        "h": 267
      },
      {
        "x": 4895,
        "y": 353,
        "w": 600,
        "h": 267
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5495,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 3060,
        "y": 268,
        "w": 130,
        "h": 14
      },
      {
        "x": 3210,
        "y": 183,
        "w": 130,
        "h": 14
      },
      {
        "x": 3410,
        "y": 183,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1719,
        "y": 345,
        "w": 96,
        "h": 16,
        "rangeX": 143,
        "rangeY": 0,
        "speed": 1.45
      },
      {
        "x": 4365,
        "y": 345,
        "w": 96,
        "h": 16,
        "rangeX": 103,
        "rangeY": 0,
        "speed": 1.45
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W7_L4_ice_1",
        "kind": "ice",
        "x": 2426,
        "y": 343,
        "w": 399,
        "h": 10,
        "frictionScale": 0.24
      }
    ],
    "energyGates": [
      {
        "x": 1359,
        "y": 241,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.41
      },
      {
        "x": 4104,
        "y": 241,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.9
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1657,
        "y": 556,
        "w": 363,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2895,
        "y": 337,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3261,
        "y": 337,
        "w": 69,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3450,
        "y": 337,
        "w": 60,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4303,
        "y": 556,
        "w": 323,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W7_L4_1",
        "archetypeId": "w7_chrono_sentinel",
        "x": 4672,
        "y": 311,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L4_2",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 1506,
        "y": 305,
        "patrolWidth": 150
      },
      {
        "id": "en_W7_L4_3",
        "archetypeId": "w7_metro_striker",
        "x": 1839,
        "y": 223,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L4_4",
        "archetypeId": "w7_metro_striker",
        "x": 4465,
        "y": 223,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L4_5",
        "archetypeId": "w7_chrono_sentinel",
        "x": 865,
        "y": 305,
        "patrolWidth": 136
      },
      {
        "id": "en_W7_L4_6",
        "archetypeId": "w7_cryo_trooper",
        "x": 2358,
        "y": 313,
        "patrolWidth": 70
      },
      {
        "id": "en_W7_L4_7",
        "archetypeId": "w7_chrono_sentinel",
        "x": 4230,
        "y": 311,
        "patrolWidth": 150
      },
      {
        "id": "en_W7_L4_8",
        "archetypeId": "w7_cryo_trooper",
        "x": 3727,
        "y": 313,
        "patrolWidth": 100
      },
      {
        "id": "en_W7_L4_9",
        "archetypeId": "w7_cryo_trooper",
        "x": 721,
        "y": 303,
        "patrolWidth": 110
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W7_L4_1",
        "x": 1052,
        "y": 299
      },
      {
        "id": "CP_W7_L4_2",
        "x": 2146,
        "y": 299
      },
      {
        "id": "CP_W7_L4_3",
        "x": 3048,
        "y": 299
      },
      {
        "id": "CP_W7_L4_4",
        "x": 4046,
        "y": 299
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W7_L4_1",
        "kind": "crystal",
        "x": 521,
        "y": 353,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_2",
        "kind": "crystal",
        "x": 692,
        "y": 295,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_3",
        "kind": "crystal",
        "x": 885,
        "y": 299,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_4",
        "kind": "crystal",
        "x": 1069,
        "y": 305,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_5",
        "kind": "crystal",
        "x": 1279,
        "y": 313,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_6",
        "kind": "crystal",
        "x": 1439,
        "y": 313,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_7",
        "kind": "crystal",
        "x": 1727,
        "y": 253,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_8",
        "kind": "crystal",
        "x": 1801,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_9",
        "kind": "crystal",
        "x": 1876,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_10",
        "kind": "crystal",
        "x": 1950,
        "y": 253,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_11",
        "kind": "crystal",
        "x": 2446,
        "y": 291,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_12",
        "kind": "crystal",
        "x": 2566,
        "y": 272,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_13",
        "kind": "crystal",
        "x": 2685,
        "y": 272,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_14",
        "kind": "crystal",
        "x": 2805,
        "y": 291,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_15",
        "kind": "crystal",
        "x": 3125,
        "y": 228,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_16",
        "kind": "crystal",
        "x": 3275,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_17",
        "kind": "crystal",
        "x": 3430,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_18",
        "kind": "crystal",
        "x": 3490,
        "y": 119,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_19",
        "kind": "crystal",
        "x": 3550,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_20",
        "kind": "crystal",
        "x": 4024,
        "y": 313,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_21",
        "kind": "crystal",
        "x": 4184,
        "y": 313,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_22",
        "kind": "crystal",
        "x": 4373,
        "y": 253,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_23",
        "kind": "crystal",
        "x": 4434,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_24",
        "kind": "crystal",
        "x": 4495,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W7_L4_25",
        "kind": "crystal",
        "x": 4556,
        "y": 253,
        "value": 1
      },
      {
        "id": "item_W7_L4_heal_5",
        "kind": "heal",
        "x": 1172,
        "y": 319,
        "amount": 35
      },
      {
        "id": "item_W7_L4_heal_x",
        "kind": "heal",
        "x": 2266,
        "y": 319,
        "amount": 35
      },
      {
        "id": "shield_W7_L4",
        "kind": "shield",
        "x": 3120,
        "y": 228
      }
    ],
    "secrets": [
      {
        "id": "SEC_W7_L4",
        "name": "Registro de Natal / Nova York Futurista #4",
        "lore": "Registro Equilíbrio #4 (provisório): NEXO confirma: com o sétimo fragmento, o portal ao Núcleo da Eternidade abrirá.",
        "x": 3490,
        "y": 139
      }
    ],
    "events": [
      "clear_W7-L4"
    ],
    "audio": {
      "world": "W7",
      "isBoss": false
    },
    "visual_theme": "W7",
    "goalPortal": {
      "x": 5375,
      "y": 285,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W7-L4.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W7_tree",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 4024,
        "y": 273
      },
      {
        "kind": "W7_tree",
        "x": 1310,
        "y": 273
      },
      {
        "kind": "W7_lamp",
        "x": 1544,
        "y": 273
      },
      {
        "kind": "W7_lamp",
        "x": 868,
        "y": 267
      },
      {
        "kind": "W7_lamp",
        "x": 3079,
        "y": 273
      },
      {
        "kind": "W7_tree",
        "x": 3698,
        "y": 273
      },
      {
        "kind": "W7_tree",
        "x": 670,
        "y": 263
      },
      {
        "kind": "W7_tree",
        "x": 3866,
        "y": 273
      },
      {
        "kind": "W7_tree",
        "x": 2155,
        "y": 273
      },
      {
        "kind": "W7_tree",
        "x": 4736,
        "y": 273
      },
      {
        "kind": "W7_lamp",
        "x": 2383,
        "y": 273
      },
      {
        "kind": "W7_tree",
        "x": 4180,
        "y": 273
      },
      {
        "kind": "W7_tree",
        "x": 1039,
        "y": 273
      }
    ]
  },
  {
    "world_id": "W7",
    "level_id": "W7-L5",
    "title": "W7-L5 · Observatório do Equilíbrio",
    "narrative_role": "Mundo 7 (Natal / Nova York Futurista — Equilíbrio): Clímax local de preparação antes do Guardião, com comporta de segurança, escudo tático e ritmo alto.",
    "primary_objective": "Recupere a Chave da Fortaleza, rompa as defesas e libere a Câmara do Guardião.",
    "secondary_objectives": [
      "Recupere o Registro de Natal / Nova York Futurista #5",
      "Alcance Rank S concluindo em até 100s com baixo dano"
    ],
    "mechanics_introduced": [
      "w7_chrono_sentinel",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "par_time_sec": 130,
    "bounds": {
      "width": 6631,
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
        "w": 301,
        "h": 160
      },
      {
        "x": 1082,
        "y": 460,
        "w": 300,
        "h": 160
      },
      {
        "x": 1382,
        "y": 460,
        "w": 1031,
        "h": 160
      },
      {
        "x": 2413,
        "y": 460,
        "w": 304,
        "h": 160
      },
      {
        "x": 2967,
        "y": 460,
        "w": 305,
        "h": 160
      },
      {
        "x": 3637,
        "y": 460,
        "w": 231,
        "h": 160
      },
      {
        "x": 3868,
        "y": 460,
        "w": 561,
        "h": 160
      },
      {
        "x": 4429,
        "y": 460,
        "w": 1003,
        "h": 160
      },
      {
        "x": 5432,
        "y": 460,
        "w": 579,
        "h": 160
      },
      {
        "x": 6011,
        "y": 460,
        "w": 600,
        "h": 160
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6611,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6153,
        "y": 0,
        "w": 40,
        "h": 330
      }
    ],
    "oneWay": [
      {
        "x": 1472,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 1622,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 1772,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 1972,
        "y": 205,
        "w": 160,
        "h": 14
      },
      {
        "x": 2753,
        "y": 320,
        "w": 190,
        "h": 14
      },
      {
        "x": 4519,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 4669,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 4819,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 5019,
        "y": 205,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 803,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 121,
        "rangeY": 16,
        "speed": 1.5
      },
      {
        "x": 3334,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 145,
        "rangeY": -12,
        "speed": 1.5
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W7_L5_bounce_1",
        "kind": "bounce",
        "x": 2641,
        "y": 446,
        "w": 56,
        "h": 14,
        "launchSpeed": 690
      }
    ],
    "energyGates": [
      {
        "x": 4164,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.35
      },
      {
        "x": 5681,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.26
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W7_L5",
        "keyId": "KEY_W7_L5",
        "x": 6161,
        "y": 330,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 741,
        "y": 556,
        "w": 341,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1747,
        "y": 444,
        "w": 64,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1977,
        "y": 444,
        "w": 69,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2717,
        "y": 556,
        "w": 250,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3272,
        "y": 556,
        "w": 365,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4771,
        "y": 444,
        "w": 59,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4997,
        "y": 444,
        "w": 72,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W7_L5_1",
        "archetypeId": "w7_cryo_trooper",
        "x": 5375,
        "y": 420,
        "patrolWidth": 100
      },
      {
        "id": "en_W7_L5_2",
        "archetypeId": "w7_chrono_sentinel",
        "x": 2327,
        "y": 418,
        "patrolWidth": 100
      },
      {
        "id": "en_W7_L5_3",
        "archetypeId": "w7_aurora_drone",
        "x": 2842,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L5_4",
        "archetypeId": "w7_cryo_trooper",
        "x": 4357,
        "y": 420,
        "patrolWidth": 150
      },
      {
        "id": "en_W7_L5_5",
        "archetypeId": "w7_aurora_drone",
        "x": 912,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L5_6",
        "archetypeId": "w7_aurora_drone",
        "x": 3455,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L5_7",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 1453,
        "y": 412,
        "patrolWidth": 130
      },
      {
        "id": "en_W7_L5_8",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 5914,
        "y": 412,
        "patrolWidth": 150
      },
      {
        "id": "en_W7_L5_9",
        "archetypeId": "w7_cryo_trooper",
        "x": 3815,
        "y": 420,
        "patrolWidth": 161
      },
      {
        "id": "en_W7_L5_10",
        "archetypeId": "w7_nutcracker_vanguard",
        "x": 2669,
        "y": 412,
        "patrolWidth": 180
      },
      {
        "id": "en_W7_L5_11",
        "archetypeId": "w7_chrono_sentinel",
        "x": 3219,
        "y": 418,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W7_L5_1",
        "x": 1215,
        "y": 406
      },
      {
        "id": "CP_W7_L5_2",
        "x": 2548,
        "y": 406
      },
      {
        "id": "CP_W7_L5_3",
        "x": 3103,
        "y": 406
      },
      {
        "id": "CP_W7_L5_4",
        "x": 4507,
        "y": 406
      },
      {
        "id": "CP_W7_L5_5",
        "x": 5500,
        "y": 406
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W7_L5_1",
        "kind": "crystal",
        "x": 500,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_2",
        "kind": "crystal",
        "x": 560,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_3",
        "kind": "crystal",
        "x": 621,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_4",
        "kind": "crystal",
        "x": 681,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_5",
        "kind": "crystal",
        "x": 811,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_6",
        "kind": "crystal",
        "x": 878,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_7",
        "kind": "crystal",
        "x": 945,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_8",
        "kind": "crystal",
        "x": 1012,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_9",
        "kind": "crystal",
        "x": 1537,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_10",
        "kind": "crystal",
        "x": 1687,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_11",
        "kind": "crystal",
        "x": 1837,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_12",
        "kind": "crystal",
        "x": 1992,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_13",
        "kind": "crystal",
        "x": 2052,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_14",
        "kind": "crystal",
        "x": 2112,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_15",
        "kind": "crystal",
        "x": 2783,
        "y": 278,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_16",
        "kind": "crystal",
        "x": 2848,
        "y": 260,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_17",
        "kind": "crystal",
        "x": 2913,
        "y": 278,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_18",
        "kind": "crystal",
        "x": 3342,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_19",
        "kind": "crystal",
        "x": 3417,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_20",
        "kind": "crystal",
        "x": 3492,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_21",
        "kind": "crystal",
        "x": 3567,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_22",
        "kind": "crystal",
        "x": 4084,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_23",
        "kind": "crystal",
        "x": 4244,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_24",
        "kind": "crystal",
        "x": 4584,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_25",
        "kind": "crystal",
        "x": 4734,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_26",
        "kind": "crystal",
        "x": 4884,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_27",
        "kind": "crystal",
        "x": 5039,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_28",
        "kind": "crystal",
        "x": 5099,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_29",
        "kind": "crystal",
        "x": 5159,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_30",
        "kind": "crystal",
        "x": 5601,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W7_L5_31",
        "kind": "crystal",
        "x": 5761,
        "y": 420,
        "value": 1
      },
      {
        "id": "item_W7_L5_heal_6",
        "kind": "heal",
        "x": 1335,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W7_L5_heal_x",
        "kind": "heal",
        "x": 2668,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_KEY_W7_L5",
        "kind": "key",
        "keyId": "KEY_W7_L5",
        "x": 1832,
        "y": 165
      }
    ],
    "secrets": [
      {
        "id": "SEC_W7_L5",
        "name": "Registro de Natal / Nova York Futurista #5",
        "lore": "Registro Equilíbrio #5 (provisório): O Titã da Aurora é o último guardião antes do confronto com o Arquiteto.",
        "x": 5099,
        "y": 161
      }
    ],
    "events": [
      "clear_W7-L5"
    ],
    "audio": {
      "world": "W7",
      "isBoss": false
    },
    "visual_theme": "W7",
    "goalPortal": {
      "x": 6491,
      "y": 392,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W7-L5.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W7_tree",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 3728,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 1483,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 3022,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 5312,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 4103,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 5894,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 1317,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 4355,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 1124,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 2616,
        "y": 380
      },
      {
        "kind": "W7_lamp",
        "x": 2303,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 5651,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 4550,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 3958,
        "y": 380
      },
      {
        "kind": "W7_tree",
        "x": 3200,
        "y": 380
      }
    ]
  },
  {
    "world_id": "W7",
    "level_id": "W7-L6",
    "title": "W7-L6 · Pináculo do Guardião do Equilíbrio",
    "narrative_role": "Encontro culminante de Natal / Nova York Futurista: derrote o Guardião para recuperar o Fragmento de Equilíbrio e abrir o próximo mundo.",
    "primary_objective": "Derrote o Guardião de Natal / Nova York Futurista e recupere o Fragmento de Equilíbrio.",
    "secondary_objectives": [
      "Leia os telegraphs do Guardião",
      "Explore a janela de vulnerabilidade (+40% dano)"
    ],
    "mechanics_introduced": [
      "Encontro de Guardião: boss_w7_guardian"
    ],
    "mechanics_combined": [
      "Movimento evasivo + Dash",
      "Contra-ataque em vulnerabilidade",
      "Superfícies Congeladas de Baixo Atrito e Síntese dos Mundos"
    ],
    "par_time_sec": 115,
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
    "oneWay": [
      {
        "x": 160,
        "y": 370,
        "w": 175,
        "h": 14
      },
      {
        "x": 785,
        "y": 370,
        "w": 175,
        "h": 14
      },
      {
        "x": 450,
        "y": 275,
        "w": 220,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 380,
        "y": 350,
        "w": 96,
        "h": 14,
        "rangeX": 260,
        "rangeY": 0,
        "speed": 1.45
      }
    ],
    "specialPlatforms": [
      {
        "id": "b_w7_ice",
        "kind": "ice",
        "x": 380,
        "y": 460,
        "w": 360,
        "h": 10,
        "frictionScale": 0.28
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [],
    "enemies": [],
    "checkpoints": [
      {
        "id": "CP_W7_L6_ARENA",
        "x": 110,
        "y": 416
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "item_W7_boss_heal",
        "kind": "heal",
        "x": 548,
        "y": 235,
        "amount": 40
      },
      {
        "id": "item_W7_boss_shield",
        "kind": "shield",
        "x": 225,
        "y": 325
      }
    ],
    "secrets": [],
    "events": [
      "boss_defeated_W7",
      "fragment_FRAG_EQUILIBRIO"
    ],
    "granted_fragment": "FRAG_EQUILIBRIO",
    "audio": {
      "world": "W7",
      "isBoss": true
    },
    "visual_theme": "W7",
    "goalPortal": {
      "x": 1015,
      "y": 402,
      "unlocked": false
    },
    "boss": {
      "id": "boss_w7_guardian",
      "x": 820,
      "y": 385,
      "arena": {
        "minX": 36,
        "maxX": 1084,
        "floorY": 470
      }
    },
    "completion_criteria": "Derrotar boss_w7_guardian e atravessar o portal com o Fragmento de Equilíbrio.",
    "qa_criteria": [
      "Arena dedicada com enquadramento Boss Framing da câmera",
      "3 fases de escalada funcionais",
      "Portal destrava ao derrotar o Guardião e desbloqueia cosmético do mundo"
    ],
    "props": [
      {
        "kind": "W7_tree",
        "x": 64,
        "y": 390
      },
      {
        "kind": "W7_lamp",
        "x": 972,
        "y": 390
      },
      {
        "kind": "W7_lamp",
        "x": 370,
        "y": 390
      },
      {
        "kind": "W7_tree",
        "x": 690,
        "y": 390
      }
    ]
  }
];
