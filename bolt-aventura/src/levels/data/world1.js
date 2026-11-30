// Mundo 1: Cybercore — Origem (6 fases individualizadas com mecânica assinatura: Esteiras Energéticas e Portões Temporizados)
export const WORLD_1_LEVELS = [
  {
    "world_id": "W1",
    "level_id": "W1-L1",
    "title": "W1-L1 · Ruínas do Despertar",
    "narrative_role": "Mundo 1 (Cybercore — Origem): Introdução do mundo, sua mecânica assinatura e os dois primeiros arquétipos locais.",
    "primary_objective": "Domine a mecânica do setor e alcance o Portal Temporal.",
    "secondary_objectives": [
      "Recupere o Registro de Cybercore #1",
      "Alcance Rank S concluindo em até 65s com baixo dano"
    ],
    "mechanics_introduced": [
      "w1_patrol_bot",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "par_time_sec": 85,
    "bounds": {
      "width": 4124,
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
        "y": 404,
        "w": 189,
        "h": 216
      },
      {
        "x": 629,
        "y": 345,
        "w": 163,
        "h": 275
      },
      {
        "x": 792,
        "y": 343,
        "w": 152,
        "h": 277
      },
      {
        "x": 944,
        "y": 343,
        "w": 543,
        "h": 277
      },
      {
        "x": 1487,
        "y": 343,
        "w": 606,
        "h": 277
      },
      {
        "x": 2093,
        "y": 343,
        "w": 843,
        "h": 277
      },
      {
        "x": 3271,
        "y": 343,
        "w": 233,
        "h": 277
      },
      {
        "x": 3504,
        "y": 343,
        "w": 600,
        "h": 277
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4104,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 2183,
        "y": 258,
        "w": 130,
        "h": 14
      },
      {
        "x": 2333,
        "y": 173,
        "w": 130,
        "h": 14
      },
      {
        "x": 2533,
        "y": 173,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 2998,
        "y": 335,
        "w": 96,
        "h": 16,
        "rangeX": 115,
        "rangeY": 16,
        "speed": 1.1
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W1_L1_conv_1",
        "kind": "conveyor",
        "x": 1091,
        "y": 331,
        "w": 295,
        "h": 12,
        "surfaceSpeed": 100
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1450,
        "y": 327,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1790,
        "y": 251,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1
      },
      {
        "x": 2404,
        "y": 327,
        "w": 80,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2555,
        "y": 327,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2936,
        "y": 556,
        "w": 335,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L1_1",
        "archetypeId": "w1_patrol_bot",
        "x": 1395,
        "y": 309,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L1_2",
        "archetypeId": "w1_patrol_bot",
        "x": 3409,
        "y": 309,
        "patrolWidth": 163
      },
      {
        "id": "en_W1_L1_3",
        "archetypeId": "w1_patrol_bot",
        "x": 2040,
        "y": 309,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L1_4",
        "archetypeId": "w1_patrol_bot",
        "x": 844,
        "y": 309,
        "patrolWidth": 82
      },
      {
        "id": "en_W1_L1_5",
        "archetypeId": "w1_arc_rusher",
        "x": 1575,
        "y": 311,
        "patrolWidth": 90
      },
      {
        "id": "en_W1_L1_6",
        "archetypeId": "w1_arc_rusher",
        "x": 2860,
        "y": 311,
        "patrolWidth": 100
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L1_1",
        "x": 1012,
        "y": 289
      },
      {
        "id": "CP_W1_L1_2",
        "x": 1773,
        "y": 289
      },
      {
        "id": "CP_W1_L1_3",
        "x": 2171,
        "y": 289
      }
    ],
    "npcs": [
      {
        "id": "npc_w1_l1",
        "name": "Técnico de Rede (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Os circuitos e esteiras de Cybercore ainda operam após o Grande Colapso.",
          "Inimigos com escudo frontal reduzem tiros comuns — use o Laser Nexo ou o Dash para flanquear!"
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W1_L1_1",
        "kind": "crystal",
        "x": 535,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_2",
        "kind": "crystal",
        "x": 711,
        "y": 297,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_3",
        "kind": "crystal",
        "x": 868,
        "y": 295,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_4",
        "kind": "crystal",
        "x": 1091,
        "y": 277,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_5",
        "kind": "crystal",
        "x": 1189,
        "y": 251,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_6",
        "kind": "crystal",
        "x": 1288,
        "y": 251,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_7",
        "kind": "crystal",
        "x": 1386,
        "y": 277,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_8",
        "kind": "crystal",
        "x": 1850,
        "y": 299,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_9",
        "kind": "crystal",
        "x": 2248,
        "y": 218,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_10",
        "kind": "crystal",
        "x": 2398,
        "y": 133,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_11",
        "kind": "crystal",
        "x": 2553,
        "y": 133,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_12",
        "kind": "crystal",
        "x": 2613,
        "y": 109,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_13",
        "kind": "crystal",
        "x": 2673,
        "y": 133,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_14",
        "kind": "crystal",
        "x": 3006,
        "y": 243,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_15",
        "kind": "crystal",
        "x": 3071,
        "y": 220,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_16",
        "kind": "crystal",
        "x": 3136,
        "y": 220,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_17",
        "kind": "crystal",
        "x": 3201,
        "y": 243,
        "value": 1
      },
      {
        "id": "item_W1_L1_heal_2",
        "kind": "heal",
        "x": 1132,
        "y": 309,
        "amount": 35
      },
      {
        "id": "item_W1_L1_heal_x",
        "kind": "heal",
        "x": 1893,
        "y": 309,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L1",
        "name": "Registro de Cybercore #1",
        "lore": "Registro Cybercore #1 (provisório): Os reatores de origem foram desligados na hora exata do Grande Colapso.",
        "x": 2613,
        "y": 129
      }
    ],
    "events": [
      "clear_W1-L1"
    ],
    "audio": {
      "world": "W1",
      "isBoss": false
    },
    "visual_theme": "W1",
    "goalPortal": {
      "x": 3984,
      "y": 275,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W1-L1.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W1_server",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 1356,
        "y": 263
      },
      {
        "kind": "W1_pylon",
        "x": 2208,
        "y": 263
      },
      {
        "kind": "W1_pylon",
        "x": 1041,
        "y": 263
      },
      {
        "kind": "W1_server",
        "x": 3343,
        "y": 263
      },
      {
        "kind": "W1_pylon",
        "x": 1525,
        "y": 263
      },
      {
        "kind": "W1_pylon",
        "x": 704,
        "y": 265
      },
      {
        "kind": "W1_pylon",
        "x": 2827,
        "y": 263
      },
      {
        "kind": "W1_pylon",
        "x": 837,
        "y": 263
      },
      {
        "kind": "W1_pylon",
        "x": 1765,
        "y": 263
      }
    ]
  },
  {
    "world_id": "W1",
    "level_id": "W1-L2",
    "title": "W1-L2 · Condutos de Energia",
    "narrative_role": "Mundo 1 (Cybercore — Origem): Expansão do vocabulário espacial com plataformas especiais, hazards e 3º arquétipo.",
    "primary_objective": "Atravesse as defesas expandidas e encontre a rota opcional do escudo.",
    "secondary_objectives": [
      "Recupere o Registro de Cybercore #2",
      "Alcance Rank S concluindo em até 75s com baixo dano"
    ],
    "mechanics_introduced": [
      "w1_arc_rusher",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "par_time_sec": 105,
    "bounds": {
      "width": 5343,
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
        "w": 207,
        "h": 209
      },
      {
        "x": 647,
        "y": 354,
        "w": 209,
        "h": 266
      },
      {
        "x": 856,
        "y": 354,
        "w": 835,
        "h": 266
      },
      {
        "x": 2040,
        "y": 354,
        "w": 275,
        "h": 266
      },
      {
        "x": 2315,
        "y": 354,
        "w": 544,
        "h": 266
      },
      {
        "x": 3214,
        "y": 354,
        "w": 303,
        "h": 266
      },
      {
        "x": 3517,
        "y": 354,
        "w": 609,
        "h": 266
      },
      {
        "x": 4126,
        "y": 354,
        "w": 597,
        "h": 266
      },
      {
        "x": 4723,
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
        "x": 5323,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 946,
        "y": 269,
        "w": 130,
        "h": 14
      },
      {
        "x": 1096,
        "y": 184,
        "w": 130,
        "h": 14
      },
      {
        "x": 1296,
        "y": 184,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1753,
        "y": 346,
        "w": 96,
        "h": 16,
        "rangeX": 129,
        "rangeY": 24,
        "speed": 1.16
      },
      {
        "x": 2921,
        "y": 346,
        "w": 96,
        "h": 16,
        "rangeX": 135,
        "rangeY": 24,
        "speed": 1.16
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W1_L2_conv_1",
        "kind": "conveyor",
        "x": 3637,
        "y": 342,
        "w": 299,
        "h": 12,
        "surfaceSpeed": 105
      }
    ],
    "energyGates": [
      {
        "x": 4442,
        "y": 242,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.73
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1168,
        "y": 338,
        "w": 69,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1336,
        "y": 338,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1503,
        "y": 338,
        "w": 72,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1691,
        "y": 556,
        "w": 349,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2587,
        "y": 262,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 2.9
      },
      {
        "x": 2859,
        "y": 556,
        "w": 355,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4012,
        "y": 338,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L2_1",
        "archetypeId": "w1_hover_drone",
        "x": 1866,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_2",
        "archetypeId": "w1_patrol_bot",
        "x": 1566,
        "y": 320,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L2_3",
        "archetypeId": "w1_patrol_bot",
        "x": 4053,
        "y": 320,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L2_4",
        "archetypeId": "w1_patrol_bot",
        "x": 2411,
        "y": 320,
        "patrolWidth": 90
      },
      {
        "id": "en_W1_L2_5",
        "archetypeId": "w1_hover_drone",
        "x": 2760,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_6",
        "archetypeId": "w1_arc_rusher",
        "x": 4572,
        "y": 322,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L2_7",
        "archetypeId": "w1_hover_drone",
        "x": 3037,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_8",
        "archetypeId": "w1_arc_rusher",
        "x": 3614,
        "y": 322,
        "patrolWidth": 80
      },
      {
        "id": "en_W1_L2_9",
        "archetypeId": "w1_hover_drone",
        "x": 806,
        "y": 224,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L2_1",
        "x": 934,
        "y": 300
      },
      {
        "id": "CP_W1_L2_2",
        "x": 2161,
        "y": 300
      },
      {
        "id": "CP_W1_L2_3",
        "x": 3349,
        "y": 300
      },
      {
        "id": "CP_W1_L2_4",
        "x": 4194,
        "y": 300
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W1_L2_1",
        "kind": "crystal",
        "x": 544,
        "y": 363,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_2",
        "kind": "crystal",
        "x": 752,
        "y": 306,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_3",
        "kind": "crystal",
        "x": 1011,
        "y": 229,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_4",
        "kind": "crystal",
        "x": 1161,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_5",
        "kind": "crystal",
        "x": 1316,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_6",
        "kind": "crystal",
        "x": 1376,
        "y": 120,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_7",
        "kind": "crystal",
        "x": 1436,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_8",
        "kind": "crystal",
        "x": 1761,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_9",
        "kind": "crystal",
        "x": 1831,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_10",
        "kind": "crystal",
        "x": 1900,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_11",
        "kind": "crystal",
        "x": 1970,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_12",
        "kind": "crystal",
        "x": 2647,
        "y": 310,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_13",
        "kind": "crystal",
        "x": 2929,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_14",
        "kind": "crystal",
        "x": 3001,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_15",
        "kind": "crystal",
        "x": 3072,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_16",
        "kind": "crystal",
        "x": 3144,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_17",
        "kind": "crystal",
        "x": 3637,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_18",
        "kind": "crystal",
        "x": 3737,
        "y": 262,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_19",
        "kind": "crystal",
        "x": 3836,
        "y": 262,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_20",
        "kind": "crystal",
        "x": 3936,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_21",
        "kind": "crystal",
        "x": 4362,
        "y": 314,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_22",
        "kind": "crystal",
        "x": 4522,
        "y": 314,
        "value": 1
      },
      {
        "id": "item_W1_L2_heal_2",
        "kind": "heal",
        "x": 1054,
        "y": 320,
        "amount": 35
      },
      {
        "id": "item_W1_L2_heal_x",
        "kind": "heal",
        "x": 2281,
        "y": 320,
        "amount": 35
      },
      {
        "id": "shield_W1_L2",
        "kind": "shield",
        "x": 1006,
        "y": 229
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L2",
        "name": "Registro de Cybercore #2",
        "lore": "Registro Cybercore #2 (provisório): Esquemas de manutenção mostram um protótipo compacto compatível com NEXO.",
        "x": 1376,
        "y": 140
      }
    ],
    "events": [
      "clear_W1-L2"
    ],
    "audio": {
      "world": "W1",
      "isBoss": false
    },
    "visual_theme": "W1",
    "goalPortal": {
      "x": 5203,
      "y": 286,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W1-L2.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W1_server",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 2355,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 3344,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 4553,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 729,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 926,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 3583,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 4285,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 2795,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 1590,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 3894,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 4014,
        "y": 274
      }
    ]
  },
  {
    "world_id": "W1",
    "level_id": "W1-L3",
    "title": "W1-L3 · Torres de Transmissão",
    "narrative_role": "Mundo 1 (Cybercore — Origem): Exploração vertical com chave de acesso, comporta trancada, relíquia elevada e 4º arquétipo.",
    "primary_objective": "Encontre a Chave de Acesso nas rotas elevadas para destravar a comporta e avançar.",
    "secondary_objectives": [
      "Recupere o Registro de Cybercore #3",
      "Alcance Rank S concluindo em até 85s com baixo dano"
    ],
    "mechanics_introduced": [
      "w1_hover_drone",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "par_time_sec": 105,
    "bounds": {
      "width": 5556,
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
        "x": 616,
        "y": 427,
        "w": 285,
        "h": 193
      },
      {
        "x": 901,
        "y": 427,
        "w": 634,
        "h": 193
      },
      {
        "x": 1535,
        "y": 427,
        "w": 1036,
        "h": 193
      },
      {
        "x": 2571,
        "y": 427,
        "w": 586,
        "h": 193
      },
      {
        "x": 3534,
        "y": 427,
        "w": 239,
        "h": 193
      },
      {
        "x": 3773,
        "y": 427,
        "w": 513,
        "h": 193
      },
      {
        "x": 4606,
        "y": 427,
        "w": 330,
        "h": 193
      },
      {
        "x": 4936,
        "y": 427,
        "w": 600,
        "h": 193
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5536,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5078,
        "y": 0,
        "w": 40,
        "h": 297
      }
    ],
    "oneWay": [
      {
        "x": 1625,
        "y": 342,
        "w": 130,
        "h": 14
      },
      {
        "x": 1775,
        "y": 257,
        "w": 130,
        "h": 14
      },
      {
        "x": 1925,
        "y": 172,
        "w": 130,
        "h": 14
      },
      {
        "x": 2125,
        "y": 172,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 3219,
        "y": 419,
        "w": 96,
        "h": 16,
        "rangeX": 157,
        "rangeY": 0,
        "speed": 1.21
      },
      {
        "x": 4348,
        "y": 419,
        "w": 96,
        "h": 16,
        "rangeX": 100,
        "rangeY": 0,
        "speed": 1.21
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W1_L3_conv_1",
        "kind": "conveyor",
        "x": 2720,
        "y": 415,
        "w": 314,
        "h": 12,
        "surfaceSpeed": 110
      }
    ],
    "energyGates": [
      {
        "x": 4008,
        "y": 315,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.39
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W1_L3",
        "keyId": "KEY_W1_L3",
        "x": 5086,
        "y": 297,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 440,
        "y": 556,
        "w": 176,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1218,
        "y": 335,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 0.2
      },
      {
        "x": 1883,
        "y": 411,
        "w": 59,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2126,
        "y": 411,
        "w": 55,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2366,
        "y": 411,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3099,
        "y": 411,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3157,
        "y": 556,
        "w": 377,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4286,
        "y": 556,
        "w": 320,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L3_1",
        "archetypeId": "w1_aegis_unit",
        "x": 4181,
        "y": 385,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L3_2",
        "archetypeId": "w1_aegis_unit",
        "x": 2510,
        "y": 385,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L3_3",
        "archetypeId": "w1_patrol_bot",
        "x": 1463,
        "y": 393,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L3_4",
        "archetypeId": "w1_arc_rusher",
        "x": 4705,
        "y": 395,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_5",
        "archetypeId": "w1_hover_drone",
        "x": 815,
        "y": 297,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_6",
        "archetypeId": "w1_arc_rusher",
        "x": 1682,
        "y": 395,
        "patrolWidth": 130
      },
      {
        "id": "en_W1_L3_7",
        "archetypeId": "w1_hover_drone",
        "x": 3346,
        "y": 297,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_8",
        "archetypeId": "w1_aegis_unit",
        "x": 3108,
        "y": 385,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L3_9",
        "archetypeId": "w1_aegis_unit",
        "x": 1006,
        "y": 385,
        "patrolWidth": 90
      },
      {
        "id": "en_W1_L3_10",
        "archetypeId": "w1_hover_drone",
        "x": 4446,
        "y": 297,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L3_1",
        "x": 1201,
        "y": 373
      },
      {
        "id": "CP_W1_L3_2",
        "x": 2639,
        "y": 373
      },
      {
        "id": "CP_W1_L3_3",
        "x": 3637,
        "y": 373
      },
      {
        "id": "CP_W1_L3_4",
        "x": 4013,
        "y": 373
      }
    ],
    "npcs": [
      {
        "id": "npc_w1_l3",
        "name": "Técnico de Rede (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Você está na metade de Cybercore. O tema 'Origem' deste setor recompensa quem explora as rotas superiores.",
          "Colete os Registros de Memória e fortaleça sua leitura para o Guardião em W1-L6."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W1_L3_1",
        "kind": "crystal",
        "x": 420,
        "y": 363,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_2",
        "kind": "crystal",
        "x": 528,
        "y": 323,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_3",
        "kind": "crystal",
        "x": 636,
        "y": 363,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_4",
        "kind": "crystal",
        "x": 1278,
        "y": 383,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_5",
        "kind": "crystal",
        "x": 1690,
        "y": 302,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_6",
        "kind": "crystal",
        "x": 1840,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_7",
        "kind": "crystal",
        "x": 1990,
        "y": 132,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_8",
        "kind": "crystal",
        "x": 2145,
        "y": 132,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_9",
        "kind": "crystal",
        "x": 2205,
        "y": 108,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_10",
        "kind": "crystal",
        "x": 2265,
        "y": 132,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_11",
        "kind": "crystal",
        "x": 2720,
        "y": 361,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_12",
        "kind": "crystal",
        "x": 2825,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_13",
        "kind": "crystal",
        "x": 2929,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_14",
        "kind": "crystal",
        "x": 3034,
        "y": 361,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_15",
        "kind": "crystal",
        "x": 3227,
        "y": 327,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_16",
        "kind": "crystal",
        "x": 3306,
        "y": 304,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_17",
        "kind": "crystal",
        "x": 3385,
        "y": 304,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_18",
        "kind": "crystal",
        "x": 3464,
        "y": 327,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_19",
        "kind": "crystal",
        "x": 3928,
        "y": 387,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_20",
        "kind": "crystal",
        "x": 4088,
        "y": 387,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_21",
        "kind": "crystal",
        "x": 4356,
        "y": 327,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_22",
        "kind": "crystal",
        "x": 4416,
        "y": 304,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_23",
        "kind": "crystal",
        "x": 4476,
        "y": 304,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_24",
        "kind": "crystal",
        "x": 4536,
        "y": 327,
        "value": 1
      },
      {
        "id": "item_W1_L3_heal_5",
        "kind": "heal",
        "x": 1321,
        "y": 393,
        "amount": 35
      },
      {
        "id": "item_W1_L3_heal_x",
        "kind": "heal",
        "x": 2759,
        "y": 393,
        "amount": 35
      },
      {
        "id": "item_KEY_W1_L3",
        "kind": "key",
        "keyId": "KEY_W1_L3",
        "x": 1985,
        "y": 132
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L3",
        "name": "Registro de Cybercore #3",
        "lore": "Registro Cybercore #3 (provisório): As torres de transmissão captaram ecos simultâneos de seis outros mundos.",
        "x": 2205,
        "y": 128
      }
    ],
    "events": [
      "clear_W1-L3"
    ],
    "audio": {
      "world": "W1",
      "isBoss": false
    },
    "visual_theme": "W1",
    "goalPortal": {
      "x": 5416,
      "y": 359,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W1-L3.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W1_server",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 998,
        "y": 347
      },
      {
        "kind": "W1_server",
        "x": 793,
        "y": 347
      },
      {
        "kind": "W1_server",
        "x": 3632,
        "y": 347
      },
      {
        "kind": "W1_server",
        "x": 4645,
        "y": 347
      },
      {
        "kind": "W1_server",
        "x": 1417,
        "y": 347
      },
      {
        "kind": "W1_pylon",
        "x": 2613,
        "y": 347
      },
      {
        "kind": "W1_server",
        "x": 4118,
        "y": 347
      },
      {
        "kind": "W1_server",
        "x": 3860,
        "y": 347
      },
      {
        "kind": "W1_pylon",
        "x": 4790,
        "y": 347
      },
      {
        "kind": "W1_pylon",
        "x": 1565,
        "y": 347
      },
      {
        "kind": "W1_server",
        "x": 2465,
        "y": 347
      },
      {
        "kind": "W1_pylon",
        "x": 3027,
        "y": 347
      },
      {
        "kind": "W1_pylon",
        "x": 681,
        "y": 347
      }
    ]
  },
  {
    "world_id": "W1",
    "level_id": "W1-L4",
    "title": "W1-L4 · Linha de Montagem Ativa",
    "narrative_role": "Mundo 1 (Cybercore — Origem): Combinação de plataformas especiais do mundo, portões temporizados e todos os 5 arquétipos.",
    "primary_objective": "Sincronize Dash, plataformas especiais e arsenal para cruzar o setor combinado.",
    "secondary_objectives": [
      "Recupere o Registro de Cybercore #4",
      "Alcance Rank S concluindo em até 90s com baixo dano"
    ],
    "mechanics_introduced": [
      "w1_aegis_unit",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "par_time_sec": 120,
    "bounds": {
      "width": 6099,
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
        "w": 348,
        "h": 160
      },
      {
        "x": 788,
        "y": 460,
        "w": 557,
        "h": 160
      },
      {
        "x": 1345,
        "y": 460,
        "w": 1000,
        "h": 160
      },
      {
        "x": 2345,
        "y": 460,
        "w": 619,
        "h": 160
      },
      {
        "x": 3356,
        "y": 460,
        "w": 299,
        "h": 160
      },
      {
        "x": 3655,
        "y": 460,
        "w": 564,
        "h": 160
      },
      {
        "x": 4602,
        "y": 460,
        "w": 254,
        "h": 160
      },
      {
        "x": 4856,
        "y": 460,
        "w": 623,
        "h": 160
      },
      {
        "x": 5479,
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
        "x": 6079,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 1435,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 1585,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 1735,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 1935,
        "y": 205,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 3026,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 172,
        "rangeY": 0,
        "speed": 1.27
      },
      {
        "x": 4281,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 163,
        "rangeY": 0,
        "speed": 1.27
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W1_L4_conv_1",
        "kind": "conveyor",
        "x": 4977,
        "y": 448,
        "w": 261,
        "h": 12,
        "surfaceSpeed": -114
      }
    ],
    "energyGates": [
      {
        "x": 1042,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.25
      },
      {
        "x": 3963,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.12
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1683,
        "y": 444,
        "w": 70,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1911,
        "y": 444,
        "w": 66,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2655,
        "y": 368,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.9
      },
      {
        "x": 2964,
        "y": 556,
        "w": 392,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4219,
        "y": 556,
        "w": 383,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 5331,
        "y": 444,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L4_1",
        "archetypeId": "w1_hover_drone",
        "x": 3160,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_2",
        "archetypeId": "w1_hover_drone",
        "x": 4411,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_3",
        "archetypeId": "w1_arc_rusher",
        "x": 1453,
        "y": 428,
        "patrolWidth": 130
      },
      {
        "id": "en_W1_L4_4",
        "archetypeId": "w1_pulse_turret",
        "x": 2878,
        "y": 430,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L4_5",
        "archetypeId": "w1_pulse_turret",
        "x": 3564,
        "y": 430,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_6",
        "archetypeId": "w1_patrol_bot",
        "x": 4713,
        "y": 426,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_7",
        "archetypeId": "w1_arc_rusher",
        "x": 4112,
        "y": 428,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L4_8",
        "archetypeId": "w1_arc_rusher",
        "x": 2229,
        "y": 428,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L4_9",
        "archetypeId": "w1_hover_drone",
        "x": 5360,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_10",
        "archetypeId": "w1_arc_rusher",
        "x": 1258,
        "y": 428,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L4_11",
        "archetypeId": "w1_patrol_bot",
        "x": 731,
        "y": 426,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L4_1",
        "x": 1050,
        "y": 406
      },
      {
        "id": "CP_W1_L4_2",
        "x": 2413,
        "y": 406
      },
      {
        "id": "CP_W1_L4_3",
        "x": 2638,
        "y": 406
      },
      {
        "id": "CP_W1_L4_4",
        "x": 3920,
        "y": 406
      },
      {
        "id": "CP_W1_L4_5",
        "x": 4924,
        "y": 406
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W1_L4_1",
        "kind": "crystal",
        "x": 500,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_2",
        "kind": "crystal",
        "x": 576,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_3",
        "kind": "crystal",
        "x": 652,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_4",
        "kind": "crystal",
        "x": 728,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_5",
        "kind": "crystal",
        "x": 962,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_6",
        "kind": "crystal",
        "x": 1122,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_7",
        "kind": "crystal",
        "x": 1500,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_8",
        "kind": "crystal",
        "x": 1650,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_9",
        "kind": "crystal",
        "x": 1800,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_10",
        "kind": "crystal",
        "x": 1955,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_11",
        "kind": "crystal",
        "x": 2015,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_12",
        "kind": "crystal",
        "x": 2075,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_13",
        "kind": "crystal",
        "x": 2715,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_14",
        "kind": "crystal",
        "x": 3034,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_15",
        "kind": "crystal",
        "x": 3118,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_16",
        "kind": "crystal",
        "x": 3202,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_17",
        "kind": "crystal",
        "x": 3286,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_18",
        "kind": "crystal",
        "x": 3883,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_19",
        "kind": "crystal",
        "x": 4043,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_20",
        "kind": "crystal",
        "x": 4289,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_21",
        "kind": "crystal",
        "x": 4370,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_22",
        "kind": "crystal",
        "x": 4451,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_23",
        "kind": "crystal",
        "x": 4532,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_24",
        "kind": "crystal",
        "x": 4977,
        "y": 394,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_25",
        "kind": "crystal",
        "x": 5064,
        "y": 368,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_26",
        "kind": "crystal",
        "x": 5151,
        "y": 368,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_27",
        "kind": "crystal",
        "x": 5238,
        "y": 394,
        "value": 1
      },
      {
        "id": "item_W1_L4_heal_5",
        "kind": "heal",
        "x": 1170,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W1_L4_heal_x",
        "kind": "heal",
        "x": 2533,
        "y": 426,
        "amount": 35
      },
      {
        "id": "shield_W1_L4",
        "kind": "shield",
        "x": 1645,
        "y": 250
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L4",
        "name": "Registro de Cybercore #4",
        "lore": "Registro Cybercore #4 (provisório): As linhas industriais entraram em protocolo autônomo de contenção.",
        "x": 2015,
        "y": 161
      }
    ],
    "events": [
      "clear_W1-L4"
    ],
    "audio": {
      "world": "W1",
      "isBoss": false
    },
    "visual_theme": "W1",
    "goalPortal": {
      "x": 5959,
      "y": 392,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W1-L4.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W1_server",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 879,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 4639,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 1449,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 4901,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 5370,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 4093,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 2396,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 3816,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 1040,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 5017,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 1214,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 3419,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 689,
        "y": 380
      }
    ]
  },
  {
    "world_id": "W1",
    "level_id": "W1-L5",
    "title": "W1-L5 · Cidadela do Núcleo",
    "narrative_role": "Mundo 1 (Cybercore — Origem): Clímax local de preparação antes do Guardião, com comporta de segurança, escudo tático e ritmo alto.",
    "primary_objective": "Recupere a Chave da Fortaleza, rompa as defesas e libere a Câmara do Guardião.",
    "secondary_objectives": [
      "Recupere o Registro de Cybercore #5",
      "Alcance Rank S concluindo em até 100s com baixo dano"
    ],
    "mechanics_introduced": [
      "w1_pulse_turret",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "par_time_sec": 130,
    "bounds": {
      "width": 6714,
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
        "y": 412,
        "w": 164,
        "h": 208
      },
      {
        "x": 604,
        "y": 367,
        "w": 186,
        "h": 253
      },
      {
        "x": 790,
        "y": 354,
        "w": 168,
        "h": 266
      },
      {
        "x": 958,
        "y": 354,
        "w": 900,
        "h": 266
      },
      {
        "x": 2200,
        "y": 354,
        "w": 296,
        "h": 266
      },
      {
        "x": 2496,
        "y": 354,
        "w": 495,
        "h": 266
      },
      {
        "x": 2991,
        "y": 354,
        "w": 559,
        "h": 266
      },
      {
        "x": 3906,
        "y": 354,
        "w": 251,
        "h": 266
      },
      {
        "x": 4157,
        "y": 354,
        "w": 557,
        "h": 266
      },
      {
        "x": 4714,
        "y": 354,
        "w": 872,
        "h": 266
      },
      {
        "x": 5586,
        "y": 354,
        "w": 508,
        "h": 266
      },
      {
        "x": 6094,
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
        "x": 6694,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6236,
        "y": 0,
        "w": 40,
        "h": 224
      }
    ],
    "oneWay": [
      {
        "x": 1048,
        "y": 269,
        "w": 130,
        "h": 14
      },
      {
        "x": 1198,
        "y": 184,
        "w": 130,
        "h": 14
      },
      {
        "x": 1398,
        "y": 184,
        "w": 160,
        "h": 14
      },
      {
        "x": 4804,
        "y": 269,
        "w": 130,
        "h": 14
      },
      {
        "x": 4954,
        "y": 184,
        "w": 130,
        "h": 14
      },
      {
        "x": 5154,
        "y": 184,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1920,
        "y": 346,
        "w": 96,
        "h": 16,
        "rangeX": 122,
        "rangeY": 16,
        "speed": 1.32
      },
      {
        "x": 3612,
        "y": 346,
        "w": 96,
        "h": 16,
        "rangeX": 136,
        "rangeY": 16,
        "speed": 1.32
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W1_L5_conv_1",
        "kind": "conveyor",
        "x": 3103,
        "y": 342,
        "w": 221,
        "h": 12,
        "surfaceSpeed": 119
      }
    ],
    "energyGates": [
      {
        "x": 2717,
        "y": 242,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.98
      },
      {
        "x": 5837,
        "y": 242,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.73
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W1_L5",
        "keyId": "KEY_W1_L5",
        "x": 6244,
        "y": 224,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 1258,
        "y": 338,
        "w": 55,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1477,
        "y": 338,
        "w": 58,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1683,
        "y": 338,
        "w": 63,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1858,
        "y": 556,
        "w": 342,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3414,
        "y": 338,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3550,
        "y": 556,
        "w": 356,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4352,
        "y": 262,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.5
      },
      {
        "x": 4519,
        "y": 262,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 0.6
      },
      {
        "x": 5015,
        "y": 338,
        "w": 57,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5219,
        "y": 338,
        "w": 77,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5406,
        "y": 338,
        "w": 66,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L5_1",
        "archetypeId": "w1_hover_drone",
        "x": 3446,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_2",
        "archetypeId": "w1_hover_drone",
        "x": 2029,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_3",
        "archetypeId": "w1_hover_drone",
        "x": 4268,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_4",
        "archetypeId": "w1_pulse_turret",
        "x": 4792,
        "y": 324,
        "patrolWidth": 130
      },
      {
        "id": "en_W1_L5_5",
        "archetypeId": "w1_hover_drone",
        "x": 3728,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_6",
        "archetypeId": "w1_arc_rusher",
        "x": 5969,
        "y": 322,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L5_7",
        "archetypeId": "w1_patrol_bot",
        "x": 850,
        "y": 320,
        "patrolWidth": 98
      },
      {
        "id": "en_W1_L5_8",
        "archetypeId": "w1_aegis_unit",
        "x": 4053,
        "y": 312,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_9",
        "archetypeId": "w1_pulse_turret",
        "x": 5470,
        "y": 324,
        "patrolWidth": 100
      },
      {
        "id": "en_W1_L5_10",
        "archetypeId": "w1_hover_drone",
        "x": 1778,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_11",
        "archetypeId": "w1_pulse_turret",
        "x": 2863,
        "y": 324,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L5_12",
        "archetypeId": "w1_aegis_unit",
        "x": 3072,
        "y": 312,
        "patrolWidth": 80
      },
      {
        "id": "en_W1_L5_13",
        "archetypeId": "w1_pulse_turret",
        "x": 4615,
        "y": 324,
        "patrolWidth": 100
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L5_1",
        "x": 1036,
        "y": 300
      },
      {
        "id": "CP_W1_L5_2",
        "x": 2331,
        "y": 300
      },
      {
        "id": "CP_W1_L5_3",
        "x": 3254,
        "y": 300
      },
      {
        "id": "CP_W1_L5_4",
        "x": 4419,
        "y": 300
      },
      {
        "id": "CP_W1_L5_5",
        "x": 5654,
        "y": 300
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W1_L5_1",
        "kind": "crystal",
        "x": 522,
        "y": 364,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_2",
        "kind": "crystal",
        "x": 697,
        "y": 319,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_3",
        "kind": "crystal",
        "x": 874,
        "y": 306,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_4",
        "kind": "crystal",
        "x": 1113,
        "y": 229,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_5",
        "kind": "crystal",
        "x": 1263,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_6",
        "kind": "crystal",
        "x": 1418,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_7",
        "kind": "crystal",
        "x": 1478,
        "y": 120,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_8",
        "kind": "crystal",
        "x": 1538,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_9",
        "kind": "crystal",
        "x": 1928,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_10",
        "kind": "crystal",
        "x": 1995,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_11",
        "kind": "crystal",
        "x": 2063,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_12",
        "kind": "crystal",
        "x": 2130,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_13",
        "kind": "crystal",
        "x": 2637,
        "y": 314,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_14",
        "kind": "crystal",
        "x": 2797,
        "y": 314,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_15",
        "kind": "crystal",
        "x": 3103,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_16",
        "kind": "crystal",
        "x": 3177,
        "y": 262,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_17",
        "kind": "crystal",
        "x": 3250,
        "y": 262,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_18",
        "kind": "crystal",
        "x": 3324,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_19",
        "kind": "crystal",
        "x": 3620,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_20",
        "kind": "crystal",
        "x": 3692,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_21",
        "kind": "crystal",
        "x": 3764,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_22",
        "kind": "crystal",
        "x": 3836,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_23",
        "kind": "crystal",
        "x": 4412,
        "y": 310,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_24",
        "kind": "crystal",
        "x": 4579,
        "y": 310,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_25",
        "kind": "crystal",
        "x": 4869,
        "y": 229,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_26",
        "kind": "crystal",
        "x": 5019,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_27",
        "kind": "crystal",
        "x": 5174,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_28",
        "kind": "crystal",
        "x": 5234,
        "y": 120,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_29",
        "kind": "crystal",
        "x": 5294,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_30",
        "kind": "crystal",
        "x": 5757,
        "y": 314,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_31",
        "kind": "crystal",
        "x": 5917,
        "y": 314,
        "value": 1
      },
      {
        "id": "item_W1_L5_heal_6",
        "kind": "heal",
        "x": 1156,
        "y": 320,
        "amount": 35
      },
      {
        "id": "item_W1_L5_heal_x",
        "kind": "heal",
        "x": 2451,
        "y": 320,
        "amount": 35
      },
      {
        "id": "item_KEY_W1_L5",
        "kind": "key",
        "keyId": "KEY_W1_L5",
        "x": 1258,
        "y": 144
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L5",
        "name": "Registro de Cybercore #5",
        "lore": "Registro Cybercore #5 (provisório): O Guardião da Origem protege a câmara onde o primeiro fragmento repousa.",
        "x": 5234,
        "y": 140
      }
    ],
    "events": [
      "clear_W1-L5"
    ],
    "audio": {
      "world": "W1",
      "isBoss": false
    },
    "visual_theme": "W1",
    "goalPortal": {
      "x": 6574,
      "y": 286,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W1-L5.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W1_server",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 2291,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 4204,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 5718,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 2806,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 1038,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 5468,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 4410,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 841,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 4531,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 5982,
        "y": 274
      },
      {
        "kind": "W1_server",
        "x": 3952,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 4828,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 2544,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 4089,
        "y": 274
      },
      {
        "kind": "W1_pylon",
        "x": 3037,
        "y": 274
      }
    ]
  },
  {
    "world_id": "W1",
    "level_id": "W1-L6",
    "title": "W1-L6 · Câmara do Guardião da Origem",
    "narrative_role": "Encontro culminante de Cybercore: derrote o Guardião para recuperar o Fragmento de Origem e abrir o próximo mundo.",
    "primary_objective": "Derrote o Guardião de Cybercore e recupere o Fragmento de Origem.",
    "secondary_objectives": [
      "Leia os telegraphs do Guardião",
      "Explore a janela de vulnerabilidade (+40% dano)"
    ],
    "mechanics_introduced": [
      "Encontro de Guardião: boss_w1_guardian"
    ],
    "mechanics_combined": [
      "Movimento evasivo + Dash",
      "Contra-ataque em vulnerabilidade",
      "Esteiras Energéticas e Portões Temporizados"
    ],
    "par_time_sec": 85,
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
        "y": 365,
        "w": 170,
        "h": 14
      },
      {
        "x": 790,
        "y": 365,
        "w": 170,
        "h": 14
      },
      {
        "x": 460,
        "y": 290,
        "w": 200,
        "h": 14
      }
    ],
    "moving": [],
    "specialPlatforms": [
      {
        "id": "b_w1_conv",
        "kind": "conveyor",
        "x": 420,
        "y": 458,
        "w": 280,
        "h": 12,
        "surfaceSpeed": 95
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [],
    "enemies": [],
    "checkpoints": [
      {
        "id": "CP_W1_L6_ARENA",
        "x": 110,
        "y": 416
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "item_W1_boss_heal",
        "kind": "heal",
        "x": 548,
        "y": 235,
        "amount": 40
      },
      {
        "id": "item_W1_boss_shield",
        "kind": "shield",
        "x": 225,
        "y": 325
      }
    ],
    "secrets": [],
    "events": [
      "boss_defeated_W1",
      "fragment_FRAG_ORIGEM"
    ],
    "granted_fragment": "FRAG_ORIGEM",
    "audio": {
      "world": "W1",
      "isBoss": true
    },
    "visual_theme": "W1",
    "goalPortal": {
      "x": 1015,
      "y": 402,
      "unlocked": false
    },
    "boss": {
      "id": "boss_w1_guardian",
      "x": 820,
      "y": 385,
      "arena": {
        "minX": 36,
        "maxX": 1084,
        "floorY": 470
      }
    },
    "completion_criteria": "Derrotar boss_w1_guardian e atravessar o portal com o Fragmento de Origem.",
    "qa_criteria": [
      "Arena dedicada com enquadramento Boss Framing da câmera",
      "3 fases de escalada funcionais",
      "Portal destrava ao derrotar o Guardião e desbloqueia cosmético do mundo"
    ],
    "props": [
      {
        "kind": "W1_server",
        "x": 64,
        "y": 390
      },
      {
        "kind": "W1_pylon",
        "x": 972,
        "y": 390
      },
      {
        "kind": "W1_pylon",
        "x": 370,
        "y": 390
      },
      {
        "kind": "W1_server",
        "x": 690,
        "y": 390
      }
    ]
  }
];
