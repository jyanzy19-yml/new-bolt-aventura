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
    "par_time_sec": 120,
    "bounds": {
      "width": 6386,
      "height": 880
    },
    "spawn": {
      "x": 64,
      "y": 470
    },
    "solids": [
      {
        "x": 0,
        "y": 520,
        "w": 440,
        "h": 360
      },
      {
        "x": 440,
        "y": 670,
        "w": 180,
        "h": 210
      },
      {
        "x": 620,
        "y": 606,
        "w": 142,
        "h": 274
      },
      {
        "x": 874,
        "y": 537,
        "w": 158,
        "h": 343
      },
      {
        "x": 1156,
        "y": 459,
        "w": 164,
        "h": 421
      },
      {
        "x": 1320,
        "y": 459,
        "w": 1024,
        "h": 421
      },
      {
        "x": 2344,
        "y": 459,
        "w": 582,
        "h": 421
      },
      {
        "x": 3040,
        "y": 534,
        "w": 192,
        "h": 346
      },
      {
        "x": 3357,
        "y": 620,
        "w": 204,
        "h": 260
      },
      {
        "x": 3695,
        "y": 705,
        "w": 197,
        "h": 175
      },
      {
        "x": 3892,
        "y": 705,
        "w": 378,
        "h": 175
      },
      {
        "x": 4382,
        "y": 580,
        "w": 250,
        "h": 300
      },
      {
        "x": 4632,
        "y": 580,
        "w": 614,
        "h": 300
      },
      {
        "x": 5246,
        "y": 580,
        "w": 480,
        "h": 300
      },
      {
        "x": 5726,
        "y": 580,
        "w": 640,
        "h": 300
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 880
      },
      {
        "x": 6366,
        "y": 0,
        "w": 20,
        "h": 880
      }
    ],
    "oneWay": [
      {
        "x": 884,
        "y": 441,
        "w": 135,
        "h": 14
      },
      {
        "x": 1166,
        "y": 363,
        "w": 135,
        "h": 14
      },
      {
        "x": 1405,
        "y": 367,
        "w": 136,
        "h": 14
      },
      {
        "x": 1550,
        "y": 275,
        "w": 136,
        "h": 14
      },
      {
        "x": 1695,
        "y": 183,
        "w": 136,
        "h": 14
      },
      {
        "x": 1899,
        "y": 183,
        "w": 165,
        "h": 14
      },
      {
        "x": 3942,
        "y": 600,
        "w": 150,
        "h": 14
      },
      {
        "x": 5291,
        "y": 475,
        "w": 165,
        "h": 14
      },
      {
        "x": 5501,
        "y": 375,
        "w": 165,
        "h": 14
      },
      {
        "x": 5301,
        "y": 275,
        "w": 175,
        "h": 14
      },
      {
        "x": 5506,
        "y": 275,
        "w": 170,
        "h": 14
      }
    ],
    "moving": [],
    "specialPlatforms": [
      {
        "id": "sp_W1_L1_conv_1",
        "kind": "conveyor",
        "x": 2480,
        "y": 447,
        "w": 293,
        "h": 12,
        "surfaceSpeed": 100
      },
      {
        "id": "sp_W1_L1_bounce_2",
        "kind": "bounce",
        "x": 4194,
        "y": 691,
        "w": 56,
        "h": 14,
        "launchSpeed": 700
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 762,
        "y": 816,
        "w": 112,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1032,
        "y": 816,
        "w": 124,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1676,
        "y": 443,
        "w": 73,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1886,
        "y": 443,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2125,
        "y": 443,
        "w": 68,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2855,
        "y": 443,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2926,
        "y": 816,
        "w": 114,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3232,
        "y": 816,
        "w": 125,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3561,
        "y": 816,
        "w": 134,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 4270,
        "y": 816,
        "w": 112,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 4939,
        "y": 488,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.25,
        "offset": 0.8
      },
      {
        "x": 5461,
        "y": 564,
        "w": 56,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L1_1",
        "archetypeId": "w1_arc_rusher",
        "x": 5375,
        "y": 548,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L1_2",
        "archetypeId": "w1_patrol_bot",
        "x": 1239,
        "y": 425,
        "patrolWidth": 94
      },
      {
        "id": "en_W1_L1_3",
        "archetypeId": "w1_patrol_bot",
        "x": 2455,
        "y": 425,
        "patrolWidth": 90
      },
      {
        "id": "en_W1_L1_4",
        "archetypeId": "w1_patrol_bot",
        "x": 4471,
        "y": 546,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L1_5",
        "archetypeId": "w1_arc_rusher",
        "x": 4741,
        "y": 548,
        "patrolWidth": 95
      },
      {
        "id": "en_W1_L1_6",
        "archetypeId": "w1_patrol_bot",
        "x": 2800,
        "y": 425,
        "patrolWidth": 105
      },
      {
        "id": "en_W1_L1_7",
        "archetypeId": "w1_arc_rusher",
        "x": 5159,
        "y": 548,
        "patrolWidth": 105
      },
      {
        "id": "en_W1_L1_8",
        "archetypeId": "w1_patrol_bot",
        "x": 4205,
        "y": 671,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L1_9",
        "archetypeId": "w1_arc_rusher",
        "x": 2224,
        "y": 427,
        "patrolWidth": 110
      },
      {
        "id": "en_W1_L1_10",
        "archetypeId": "w1_arc_rusher",
        "x": 3962,
        "y": 673,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L1_1",
        "x": 1398,
        "y": 405
      },
      {
        "id": "CP_W1_L1_2",
        "x": 2618,
        "y": 405
      },
      {
        "id": "CP_W1_L1_3",
        "x": 3776,
        "y": 651
      },
      {
        "id": "CP_W1_L1_4",
        "x": 4922,
        "y": 526
      }
    ],
    "npcs": [
      {
        "id": "npc_w1_l1",
        "name": "Técnico de Rede (Provisório)",
        "x": 215,
        "y": 476,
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
        "x": 635,
        "y": 562,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_2",
        "kind": "crystal",
        "x": 747,
        "y": 562,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_3",
        "kind": "crystal",
        "x": 889,
        "y": 493,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_4",
        "kind": "crystal",
        "x": 1017,
        "y": 493,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_5",
        "kind": "crystal",
        "x": 950,
        "y": 403,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_6",
        "kind": "crystal",
        "x": 1171,
        "y": 415,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_7",
        "kind": "crystal",
        "x": 1305,
        "y": 415,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_8",
        "kind": "crystal",
        "x": 1232,
        "y": 325,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_9",
        "kind": "crystal",
        "x": 1473,
        "y": 327,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_10",
        "kind": "crystal",
        "x": 1618,
        "y": 235,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_11",
        "kind": "crystal",
        "x": 1763,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_12",
        "kind": "crystal",
        "x": 1919,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_13",
        "kind": "crystal",
        "x": 1982,
        "y": 119,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_14",
        "kind": "crystal",
        "x": 2044,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_15",
        "kind": "crystal",
        "x": 2480,
        "y": 393,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_16",
        "kind": "crystal",
        "x": 2578,
        "y": 367,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_17",
        "kind": "crystal",
        "x": 2675,
        "y": 367,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_18",
        "kind": "crystal",
        "x": 2773,
        "y": 393,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_19",
        "kind": "crystal",
        "x": 2916,
        "y": 423,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_20",
        "kind": "crystal",
        "x": 2983,
        "y": 395,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_21",
        "kind": "crystal",
        "x": 3050,
        "y": 423,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_22",
        "kind": "crystal",
        "x": 3222,
        "y": 498,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_23",
        "kind": "crystal",
        "x": 3294,
        "y": 470,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_24",
        "kind": "crystal",
        "x": 3367,
        "y": 498,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_25",
        "kind": "crystal",
        "x": 3551,
        "y": 584,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_26",
        "kind": "crystal",
        "x": 3628,
        "y": 556,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_27",
        "kind": "crystal",
        "x": 3705,
        "y": 584,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_28",
        "kind": "crystal",
        "x": 3987,
        "y": 564,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_29",
        "kind": "crystal",
        "x": 4037,
        "y": 564,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_30",
        "kind": "crystal",
        "x": 5001,
        "y": 536,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_31",
        "kind": "crystal",
        "x": 5315,
        "y": 437,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_32",
        "kind": "crystal",
        "x": 5432,
        "y": 437,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_33",
        "kind": "crystal",
        "x": 5525,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_34",
        "kind": "crystal",
        "x": 5642,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_35",
        "kind": "crystal",
        "x": 5325,
        "y": 237,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_36",
        "kind": "crystal",
        "x": 5452,
        "y": 237,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_37",
        "kind": "crystal",
        "x": 5531,
        "y": 237,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_38",
        "kind": "crystal",
        "x": 5591,
        "y": 219,
        "value": 1
      },
      {
        "id": "cryst_W1_L1_39",
        "kind": "crystal",
        "x": 5651,
        "y": 237,
        "value": 1
      },
      {
        "id": "item_W1_L1_heal_2",
        "kind": "heal",
        "x": 1493,
        "y": 425,
        "amount": 35
      },
      {
        "id": "item_W1_L1_heal_2",
        "kind": "heal",
        "x": 2713,
        "y": 425,
        "amount": 35
      },
      {
        "id": "item_W1_L1_heal_3",
        "kind": "heal",
        "x": 3871,
        "y": 671,
        "amount": 35
      },
      {
        "id": "shield_W1_L1_bonus",
        "kind": "shield",
        "x": 1208,
        "y": 325
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L1",
        "name": "Registro de Cybercore #1",
        "lore": "Registro Cybercore #1 (provisório): Os reatores de origem foram desligados na hora exata do Grande Colapso.",
        "x": 1981,
        "y": 139
      },
      {
        "id": "SEC_W1_L1_2",
        "name": "Sub-rotina de Núcleo Cybercore (W1-L1)",
        "lore": "Dados recuperados das torres de transmissão: o Grande Colapso começou quando o Arquiteto tentou unificar as linhas temporais.",
        "x": 5388,
        "y": 231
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
      "x": 6246,
      "y": 512,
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
        "y": 440
      },
      {
        "kind": "W1_pylon",
        "x": 340,
        "y": 440
      },
      {
        "kind": "W1_pylon",
        "x": 2775,
        "y": 379
      },
      {
        "kind": "W1_pylon",
        "x": 2216,
        "y": 379
      },
      {
        "kind": "W1_pylon",
        "x": 5309,
        "y": 500
      },
      {
        "kind": "W1_server",
        "x": 4669,
        "y": 500
      },
      {
        "kind": "W1_server",
        "x": 5172,
        "y": 500
      },
      {
        "kind": "W1_pylon",
        "x": 4426,
        "y": 500
      },
      {
        "kind": "W1_server",
        "x": 4542,
        "y": 500
      },
      {
        "kind": "W1_server",
        "x": 1379,
        "y": 379
      },
      {
        "kind": "W1_pylon",
        "x": 1218,
        "y": 379
      },
      {
        "kind": "W1_server",
        "x": 3923,
        "y": 625
      },
      {
        "kind": "W1_pylon",
        "x": 3775,
        "y": 625
      },
      {
        "kind": "W1_server",
        "x": 4116,
        "y": 625
      },
      {
        "kind": "W1_server",
        "x": 4837,
        "y": 500
      },
      {
        "kind": "W1_server",
        "x": 2376,
        "y": 379
      },
      {
        "kind": "W1_server",
        "x": 5056,
        "y": 500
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
    "par_time_sec": 140,
    "bounds": {
      "width": 7853,
      "height": 880
    },
    "spawn": {
      "x": 64,
      "y": 470
    },
    "solids": [
      {
        "x": 0,
        "y": 520,
        "w": 440,
        "h": 360
      },
      {
        "x": 440,
        "y": 670,
        "w": 180,
        "h": 210
      },
      {
        "x": 620,
        "y": 591,
        "w": 173,
        "h": 289
      },
      {
        "x": 943,
        "y": 528,
        "w": 190,
        "h": 352
      },
      {
        "x": 1261,
        "y": 456,
        "w": 170,
        "h": 424
      },
      {
        "x": 1577,
        "y": 388,
        "w": 160,
        "h": 492
      },
      {
        "x": 1737,
        "y": 388,
        "w": 870,
        "h": 492
      },
      {
        "x": 2607,
        "y": 388,
        "w": 568,
        "h": 492
      },
      {
        "x": 3275,
        "y": 466,
        "w": 178,
        "h": 414
      },
      {
        "x": 3548,
        "y": 548,
        "w": 192,
        "h": 332
      },
      {
        "x": 3857,
        "y": 623,
        "w": 198,
        "h": 257
      },
      {
        "x": 4055,
        "y": 623,
        "w": 397,
        "h": 257
      },
      {
        "x": 4590,
        "y": 498,
        "w": 250,
        "h": 382
      },
      {
        "x": 4840,
        "y": 560,
        "w": 480,
        "h": 320
      },
      {
        "x": 5728,
        "y": 560,
        "w": 273,
        "h": 320
      },
      {
        "x": 6001,
        "y": 560,
        "w": 603,
        "h": 320
      },
      {
        "x": 6604,
        "y": 560,
        "w": 589,
        "h": 320
      },
      {
        "x": 7193,
        "y": 560,
        "w": 640,
        "h": 320
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 880
      },
      {
        "x": 7833,
        "y": 0,
        "w": 20,
        "h": 880
      }
    ],
    "oneWay": [
      {
        "x": 953,
        "y": 432,
        "w": 135,
        "h": 14
      },
      {
        "x": 1271,
        "y": 360,
        "w": 135,
        "h": 14
      },
      {
        "x": 1822,
        "y": 296,
        "w": 136,
        "h": 14
      },
      {
        "x": 1967,
        "y": 204,
        "w": 136,
        "h": 14
      },
      {
        "x": 2171,
        "y": 204,
        "w": 165,
        "h": 14
      },
      {
        "x": 4105,
        "y": 518,
        "w": 150,
        "h": 14
      },
      {
        "x": 4885,
        "y": 455,
        "w": 165,
        "h": 14
      },
      {
        "x": 5095,
        "y": 355,
        "w": 165,
        "h": 14
      },
      {
        "x": 4895,
        "y": 255,
        "w": 175,
        "h": 14
      },
      {
        "x": 5100,
        "y": 255,
        "w": 170,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 5382,
        "y": 550,
        "w": 98,
        "h": 16,
        "rangeX": 186,
        "rangeY": -36,
        "speed": 1.2
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W1_L2_bounce_1",
        "kind": "bounce",
        "x": 4376,
        "y": 609,
        "w": 56,
        "h": 14,
        "launchSpeed": 700
      },
      {
        "id": "sp_W1_L2_conv_2",
        "kind": "conveyor",
        "x": 6739,
        "y": 548,
        "w": 294,
        "h": 12,
        "surfaceSpeed": 104
      }
    ],
    "energyGates": [
      {
        "x": 6305,
        "y": 448,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 2.0,
        "offset": 2.52
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 793,
        "y": 816,
        "w": 150,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1133,
        "y": 816,
        "w": 128,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1431,
        "y": 816,
        "w": 146,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 2028,
        "y": 372,
        "w": 60,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2238,
        "y": 372,
        "w": 65,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2891,
        "y": 296,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.25,
        "offset": 1.1
      },
      {
        "x": 3175,
        "y": 816,
        "w": 100,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3453,
        "y": 816,
        "w": 95,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3740,
        "y": 816,
        "w": 117,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 4452,
        "y": 816,
        "w": 138,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 5055,
        "y": 544,
        "w": 56,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5320,
        "y": 816,
        "w": 408,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 7101,
        "y": 544,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L2_1",
        "archetypeId": "w1_patrol_bot",
        "x": 2530,
        "y": 354,
        "patrolWidth": 110
      },
      {
        "id": "en_W1_L2_2",
        "archetypeId": "w1_patrol_bot",
        "x": 4714,
        "y": 464,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_3",
        "archetypeId": "w1_hover_drone",
        "x": 4521,
        "y": 495,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_4",
        "archetypeId": "w1_arc_rusher",
        "x": 6440,
        "y": 528,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L2_5",
        "archetypeId": "w1_arc_rusher",
        "x": 1682,
        "y": 356,
        "patrolWidth": 90
      },
      {
        "id": "en_W1_L2_6",
        "archetypeId": "w1_hover_drone",
        "x": 3798,
        "y": 420,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_7",
        "archetypeId": "w1_patrol_bot",
        "x": 3094,
        "y": 354,
        "patrolWidth": 105
      },
      {
        "id": "en_W1_L2_8",
        "archetypeId": "w1_hover_drone",
        "x": 868,
        "y": 463,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_9",
        "archetypeId": "w1_patrol_bot",
        "x": 5830,
        "y": 526,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_10",
        "archetypeId": "w1_hover_drone",
        "x": 1197,
        "y": 400,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_11",
        "archetypeId": "w1_hover_drone",
        "x": 4127,
        "y": 495,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_12",
        "archetypeId": "w1_hover_drone",
        "x": 1504,
        "y": 328,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L2_13",
        "archetypeId": "w1_hover_drone",
        "x": 5524,
        "y": 432,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L2_1",
        "x": 1815,
        "y": 334
      },
      {
        "id": "CP_W1_L2_2",
        "x": 2678,
        "y": 334
      },
      {
        "id": "CP_W1_L2_3",
        "x": 3939,
        "y": 569
      },
      {
        "id": "CP_W1_L2_4",
        "x": 5063,
        "y": 506
      },
      {
        "id": "CP_W1_L2_5",
        "x": 6674,
        "y": 506
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W1_L2_1",
        "kind": "crystal",
        "x": 635,
        "y": 547,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_2",
        "kind": "crystal",
        "x": 778,
        "y": 547,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_3",
        "kind": "crystal",
        "x": 958,
        "y": 484,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_4",
        "kind": "crystal",
        "x": 1118,
        "y": 484,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_5",
        "kind": "crystal",
        "x": 1019,
        "y": 394,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_6",
        "kind": "crystal",
        "x": 1276,
        "y": 412,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_7",
        "kind": "crystal",
        "x": 1416,
        "y": 412,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_8",
        "kind": "crystal",
        "x": 1337,
        "y": 322,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_9",
        "kind": "crystal",
        "x": 1592,
        "y": 344,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_10",
        "kind": "crystal",
        "x": 1722,
        "y": 344,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_11",
        "kind": "crystal",
        "x": 1890,
        "y": 256,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_12",
        "kind": "crystal",
        "x": 2035,
        "y": 164,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_13",
        "kind": "crystal",
        "x": 2191,
        "y": 164,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_14",
        "kind": "crystal",
        "x": 2254,
        "y": 140,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_15",
        "kind": "crystal",
        "x": 2316,
        "y": 164,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_16",
        "kind": "crystal",
        "x": 2953,
        "y": 344,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_17",
        "kind": "crystal",
        "x": 3165,
        "y": 352,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_18",
        "kind": "crystal",
        "x": 3225,
        "y": 324,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_19",
        "kind": "crystal",
        "x": 3285,
        "y": 352,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_20",
        "kind": "crystal",
        "x": 3443,
        "y": 430,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_21",
        "kind": "crystal",
        "x": 3500,
        "y": 402,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_22",
        "kind": "crystal",
        "x": 3558,
        "y": 430,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_23",
        "kind": "crystal",
        "x": 3730,
        "y": 512,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_24",
        "kind": "crystal",
        "x": 3798,
        "y": 484,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_25",
        "kind": "crystal",
        "x": 3867,
        "y": 512,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_26",
        "kind": "crystal",
        "x": 4150,
        "y": 482,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_27",
        "kind": "crystal",
        "x": 4200,
        "y": 482,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_28",
        "kind": "crystal",
        "x": 4909,
        "y": 417,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_29",
        "kind": "crystal",
        "x": 5026,
        "y": 417,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_30",
        "kind": "crystal",
        "x": 5119,
        "y": 317,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_31",
        "kind": "crystal",
        "x": 5236,
        "y": 317,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_32",
        "kind": "crystal",
        "x": 4919,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_33",
        "kind": "crystal",
        "x": 5046,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_34",
        "kind": "crystal",
        "x": 5125,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_35",
        "kind": "crystal",
        "x": 5185,
        "y": 199,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_36",
        "kind": "crystal",
        "x": 5245,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_37",
        "kind": "crystal",
        "x": 5390,
        "y": 456,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_38",
        "kind": "crystal",
        "x": 5479,
        "y": 433,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_39",
        "kind": "crystal",
        "x": 5569,
        "y": 433,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_40",
        "kind": "crystal",
        "x": 5658,
        "y": 456,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_41",
        "kind": "crystal",
        "x": 6225,
        "y": 520,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_42",
        "kind": "crystal",
        "x": 6385,
        "y": 520,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_43",
        "kind": "crystal",
        "x": 6739,
        "y": 494,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_44",
        "kind": "crystal",
        "x": 6837,
        "y": 468,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_45",
        "kind": "crystal",
        "x": 6935,
        "y": 468,
        "value": 1
      },
      {
        "id": "cryst_W1_L2_46",
        "kind": "crystal",
        "x": 7033,
        "y": 494,
        "value": 1
      },
      {
        "id": "item_W1_L2_heal_2",
        "kind": "heal",
        "x": 1910,
        "y": 354,
        "amount": 35
      },
      {
        "id": "item_W1_L2_heal_2",
        "kind": "heal",
        "x": 2773,
        "y": 354,
        "amount": 35
      },
      {
        "id": "item_W1_L2_heal_3",
        "kind": "heal",
        "x": 4034,
        "y": 589,
        "amount": 35
      },
      {
        "id": "shield_W1_L2",
        "kind": "shield",
        "x": 1887,
        "y": 256
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L2",
        "name": "Registro de Cybercore #2",
        "lore": "Registro Cybercore #2 (provisório): Esquemas de manutenção mostram um protótipo compacto compatível com NEXO.",
        "x": 2253,
        "y": 160
      },
      {
        "id": "SEC_W1_L2_2",
        "name": "Sub-rotina de Núcleo Cybercore (W1-L2)",
        "lore": "Dados recuperados das torres de transmissão: o Grande Colapso começou quando o Arquiteto tentou unificar as linhas temporais.",
        "x": 4982,
        "y": 211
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
      "x": 7713,
      "y": 492,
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
        "y": 440
      },
      {
        "kind": "W1_pylon",
        "x": 340,
        "y": 440
      },
      {
        "kind": "W1_pylon",
        "x": 6451,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 4710,
        "y": 418
      },
      {
        "kind": "W1_pylon",
        "x": 5891,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 7084,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 3912,
        "y": 543
      },
      {
        "kind": "W1_pylon",
        "x": 2525,
        "y": 308
      },
      {
        "kind": "W1_server",
        "x": 6682,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 2902,
        "y": 308
      },
      {
        "kind": "W1_server",
        "x": 5243,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 1649,
        "y": 308
      },
      {
        "kind": "W1_server",
        "x": 1831,
        "y": 308
      },
      {
        "kind": "W1_server",
        "x": 2678,
        "y": 308
      },
      {
        "kind": "W1_pylon",
        "x": 4295,
        "y": 543
      },
      {
        "kind": "W1_server",
        "x": 6039,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 3103,
        "y": 308
      },
      {
        "kind": "W1_server",
        "x": 5766,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 4165,
        "y": 543
      },
      {
        "kind": "W1_pylon",
        "x": 4985,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 6267,
        "y": 480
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
    "par_time_sec": 160,
    "bounds": {
      "width": 9047,
      "height": 880
    },
    "spawn": {
      "x": 64,
      "y": 470
    },
    "solids": [
      {
        "x": 0,
        "y": 520,
        "w": 440,
        "h": 360
      },
      {
        "x": 440,
        "y": 670,
        "w": 180,
        "h": 210
      },
      {
        "x": 620,
        "y": 594,
        "w": 147,
        "h": 286
      },
      {
        "x": 921,
        "y": 526,
        "w": 177,
        "h": 354
      },
      {
        "x": 1227,
        "y": 465,
        "w": 164,
        "h": 415
      },
      {
        "x": 1528,
        "y": 398,
        "w": 164,
        "h": 482
      },
      {
        "x": 1692,
        "y": 398,
        "w": 857,
        "h": 482
      },
      {
        "x": 2549,
        "y": 398,
        "w": 695,
        "h": 482
      },
      {
        "x": 3244,
        "y": 398,
        "w": 601,
        "h": 482
      },
      {
        "x": 3845,
        "y": 420,
        "w": 560,
        "h": 460
      },
      {
        "x": 4405,
        "y": 420,
        "w": 588,
        "h": 460
      },
      {
        "x": 4993,
        "y": 420,
        "w": 500,
        "h": 460
      },
      {
        "x": 5615,
        "y": 505,
        "w": 199,
        "h": 375
      },
      {
        "x": 5931,
        "y": 575,
        "w": 187,
        "h": 305
      },
      {
        "x": 6221,
        "y": 661,
        "w": 177,
        "h": 219
      },
      {
        "x": 6398,
        "y": 661,
        "w": 440,
        "h": 219
      },
      {
        "x": 6964,
        "y": 536,
        "w": 250,
        "h": 344
      },
      {
        "x": 7214,
        "y": 560,
        "w": 480,
        "h": 320
      },
      {
        "x": 8073,
        "y": 560,
        "w": 314,
        "h": 320
      },
      {
        "x": 8387,
        "y": 560,
        "w": 640,
        "h": 320
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 880
      },
      {
        "x": 9027,
        "y": 0,
        "w": 20,
        "h": 880
      },
      {
        "x": 8539,
        "y": 0,
        "w": 40,
        "h": 430
      }
    ],
    "oneWay": [
      {
        "x": 931,
        "y": 430,
        "w": 135,
        "h": 14
      },
      {
        "x": 1237,
        "y": 369,
        "w": 135,
        "h": 14
      },
      {
        "x": 1777,
        "y": 306,
        "w": 136,
        "h": 14
      },
      {
        "x": 1922,
        "y": 214,
        "w": 136,
        "h": 14
      },
      {
        "x": 2126,
        "y": 214,
        "w": 165,
        "h": 14
      },
      {
        "x": 2659,
        "y": 290,
        "w": 175,
        "h": 14
      },
      {
        "x": 2949,
        "y": 290,
        "w": 175,
        "h": 14
      },
      {
        "x": 2816,
        "y": 194,
        "w": 160,
        "h": 14
      },
      {
        "x": 3915,
        "y": 310,
        "w": 170,
        "h": 14
      },
      {
        "x": 4155,
        "y": 290,
        "w": 170,
        "h": 14
      },
      {
        "x": 6448,
        "y": 556,
        "w": 150,
        "h": 14
      },
      {
        "x": 7259,
        "y": 455,
        "w": 165,
        "h": 14
      },
      {
        "x": 7469,
        "y": 355,
        "w": 165,
        "h": 14
      },
      {
        "x": 7269,
        "y": 255,
        "w": 175,
        "h": 14
      },
      {
        "x": 7474,
        "y": 255,
        "w": 170,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 7756,
        "y": 550,
        "w": 98,
        "h": 16,
        "rangeX": 157,
        "rangeY": 36,
        "speed": 1.25
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W1_L3_conv_1",
        "kind": "conveyor",
        "x": 4548,
        "y": 408,
        "w": 236,
        "h": 12,
        "surfaceSpeed": -108
      },
      {
        "id": "sp_W1_L3_bounce_2",
        "kind": "bounce",
        "x": 6762,
        "y": 647,
        "w": 56,
        "h": 14,
        "launchSpeed": 700
      }
    ],
    "energyGates": [
      {
        "x": 4120,
        "y": 308,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 2.0,
        "offset": 0.4
      },
      {
        "x": 5280,
        "y": 308,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 2.0,
        "offset": 0.55
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W1_L3",
        "keyId": "KEY_W1_L3",
        "x": 8547,
        "y": 430,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 767,
        "y": 816,
        "w": 154,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1098,
        "y": 816,
        "w": 129,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1391,
        "y": 816,
        "w": 137,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1975,
        "y": 382,
        "w": 70,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2172,
        "y": 382,
        "w": 66,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2373,
        "y": 382,
        "w": 63,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3544,
        "y": 306,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.25,
        "offset": 3.0
      },
      {
        "x": 4872,
        "y": 404,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5493,
        "y": 816,
        "w": 122,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 5814,
        "y": 816,
        "w": 117,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 6118,
        "y": 816,
        "w": 103,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 6838,
        "y": 816,
        "w": 126,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 7429,
        "y": 544,
        "w": 56,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 7694,
        "y": 816,
        "w": 379,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L3_1",
        "archetypeId": "w1_patrol_bot",
        "x": 3091,
        "y": 364,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L3_2",
        "archetypeId": "w1_patrol_bot",
        "x": 3903,
        "y": 386,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_3",
        "archetypeId": "w1_arc_rusher",
        "x": 1581,
        "y": 366,
        "patrolWidth": 94
      },
      {
        "id": "en_W1_L3_4",
        "archetypeId": "w1_hover_drone",
        "x": 1162,
        "y": 398,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_5",
        "archetypeId": "w1_patrol_bot",
        "x": 2449,
        "y": 364,
        "patrolWidth": 110
      },
      {
        "id": "en_W1_L3_6",
        "archetypeId": "w1_hover_drone",
        "x": 2647,
        "y": 270,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_7",
        "archetypeId": "w1_patrol_bot",
        "x": 3293,
        "y": 364,
        "patrolWidth": 95
      },
      {
        "id": "en_W1_L3_8",
        "archetypeId": "w1_patrol_bot",
        "x": 6787,
        "y": 627,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_9",
        "archetypeId": "w1_aegis_unit",
        "x": 4909,
        "y": 378,
        "patrolWidth": 105
      },
      {
        "id": "en_W1_L3_10",
        "archetypeId": "w1_hover_drone",
        "x": 7622,
        "y": 432,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_11",
        "archetypeId": "w1_hover_drone",
        "x": 6170,
        "y": 447,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_12",
        "archetypeId": "w1_hover_drone",
        "x": 7884,
        "y": 432,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_13",
        "archetypeId": "w1_aegis_unit",
        "x": 5364,
        "y": 378,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L3_14",
        "archetypeId": "w1_arc_rusher",
        "x": 4254,
        "y": 388,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L3_15",
        "archetypeId": "w1_hover_drone",
        "x": 5872,
        "y": 377,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L3_1",
        "x": 1770,
        "y": 344
      },
      {
        "id": "CP_W1_L3_2",
        "x": 2880,
        "y": 344
      },
      {
        "id": "CP_W1_L3_3",
        "x": 4108,
        "y": 366
      },
      {
        "id": "CP_W1_L3_4",
        "x": 5226,
        "y": 366
      },
      {
        "id": "CP_W1_L3_5",
        "x": 6292,
        "y": 607
      },
      {
        "id": "CP_W1_L3_6",
        "x": 7437,
        "y": 506
      }
    ],
    "npcs": [
      {
        "id": "npc_w1_l3",
        "name": "Técnico de Rede (Provisório)",
        "x": 215,
        "y": 476,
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
        "x": 635,
        "y": 550,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_2",
        "kind": "crystal",
        "x": 752,
        "y": 550,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_3",
        "kind": "crystal",
        "x": 936,
        "y": 482,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_4",
        "kind": "crystal",
        "x": 1083,
        "y": 482,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_5",
        "kind": "crystal",
        "x": 997,
        "y": 392,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_6",
        "kind": "crystal",
        "x": 1242,
        "y": 421,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_7",
        "kind": "crystal",
        "x": 1376,
        "y": 421,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_8",
        "kind": "crystal",
        "x": 1303,
        "y": 331,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_9",
        "kind": "crystal",
        "x": 1543,
        "y": 354,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_10",
        "kind": "crystal",
        "x": 1677,
        "y": 354,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_11",
        "kind": "crystal",
        "x": 1845,
        "y": 266,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_12",
        "kind": "crystal",
        "x": 1990,
        "y": 174,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_13",
        "kind": "crystal",
        "x": 2146,
        "y": 174,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_14",
        "kind": "crystal",
        "x": 2208,
        "y": 150,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_15",
        "kind": "crystal",
        "x": 2271,
        "y": 174,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_16",
        "kind": "crystal",
        "x": 2679,
        "y": 248,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_17",
        "kind": "crystal",
        "x": 2746,
        "y": 236,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_18",
        "kind": "crystal",
        "x": 2814,
        "y": 248,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_19",
        "kind": "crystal",
        "x": 3606,
        "y": 354,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_20",
        "kind": "crystal",
        "x": 3930,
        "y": 272,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_21",
        "kind": "crystal",
        "x": 4000,
        "y": 256,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_22",
        "kind": "crystal",
        "x": 4070,
        "y": 272,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_23",
        "kind": "crystal",
        "x": 4050,
        "y": 382,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_24",
        "kind": "crystal",
        "x": 4190,
        "y": 382,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_25",
        "kind": "crystal",
        "x": 4548,
        "y": 354,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_26",
        "kind": "crystal",
        "x": 4627,
        "y": 328,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_27",
        "kind": "crystal",
        "x": 4705,
        "y": 328,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_28",
        "kind": "crystal",
        "x": 4784,
        "y": 354,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_29",
        "kind": "crystal",
        "x": 5200,
        "y": 380,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_30",
        "kind": "crystal",
        "x": 5360,
        "y": 380,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_31",
        "kind": "crystal",
        "x": 5483,
        "y": 384,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_32",
        "kind": "crystal",
        "x": 5554,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_33",
        "kind": "crystal",
        "x": 5625,
        "y": 384,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_34",
        "kind": "crystal",
        "x": 5804,
        "y": 469,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_35",
        "kind": "crystal",
        "x": 5872,
        "y": 441,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_36",
        "kind": "crystal",
        "x": 5941,
        "y": 469,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_37",
        "kind": "crystal",
        "x": 6108,
        "y": 539,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_38",
        "kind": "crystal",
        "x": 6170,
        "y": 511,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_39",
        "kind": "crystal",
        "x": 6231,
        "y": 539,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_40",
        "kind": "crystal",
        "x": 6493,
        "y": 520,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_41",
        "kind": "crystal",
        "x": 6543,
        "y": 520,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_42",
        "kind": "crystal",
        "x": 7283,
        "y": 417,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_43",
        "kind": "crystal",
        "x": 7400,
        "y": 417,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_44",
        "kind": "crystal",
        "x": 7493,
        "y": 317,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_45",
        "kind": "crystal",
        "x": 7610,
        "y": 317,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_46",
        "kind": "crystal",
        "x": 7293,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_47",
        "kind": "crystal",
        "x": 7420,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_48",
        "kind": "crystal",
        "x": 7499,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_49",
        "kind": "crystal",
        "x": 7559,
        "y": 199,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_50",
        "kind": "crystal",
        "x": 7619,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_51",
        "kind": "crystal",
        "x": 7764,
        "y": 456,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_52",
        "kind": "crystal",
        "x": 7844,
        "y": 433,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_53",
        "kind": "crystal",
        "x": 7923,
        "y": 433,
        "value": 1
      },
      {
        "id": "cryst_W1_L3_54",
        "kind": "crystal",
        "x": 8003,
        "y": 456,
        "value": 1
      },
      {
        "id": "item_W1_L3_heal_5",
        "kind": "heal",
        "x": 1865,
        "y": 364,
        "amount": 35
      },
      {
        "id": "item_W1_L3_heal_2",
        "kind": "heal",
        "x": 2975,
        "y": 364,
        "amount": 35
      },
      {
        "id": "item_W1_L3_heal_3",
        "kind": "heal",
        "x": 4203,
        "y": 386,
        "amount": 35
      },
      {
        "id": "item_KEY_W1_L3",
        "kind": "key",
        "keyId": "KEY_W1_L3",
        "x": 1987,
        "y": 174
      },
      {
        "id": "shield_W1_L3_bonus",
        "kind": "shield",
        "x": 1279,
        "y": 331
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L3",
        "name": "Registro de Cybercore #3",
        "lore": "Registro Cybercore #3 (provisório): As torres de transmissão captaram ecos simultâneos de seis outros mundos.",
        "x": 2208,
        "y": 170
      },
      {
        "id": "SEC_W1_L3_2",
        "name": "Sub-rotina de Núcleo Cybercore (W1-L3)",
        "lore": "Dados recuperados das torres de transmissão: o Grande Colapso começou quando o Arquiteto tentou unificar as linhas temporais.",
        "x": 7356,
        "y": 211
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
      "x": 8907,
      "y": 492,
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
        "y": 440
      },
      {
        "kind": "W1_pylon",
        "x": 340,
        "y": 440
      },
      {
        "kind": "W1_pylon",
        "x": 3539,
        "y": 318
      },
      {
        "kind": "W1_pylon",
        "x": 1762,
        "y": 318
      },
      {
        "kind": "W1_server",
        "x": 4486,
        "y": 340
      },
      {
        "kind": "W1_pylon",
        "x": 6304,
        "y": 581
      },
      {
        "kind": "W1_pylon",
        "x": 7023,
        "y": 456
      },
      {
        "kind": "W1_server",
        "x": 3723,
        "y": 318
      },
      {
        "kind": "W1_server",
        "x": 8274,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 6751,
        "y": 581
      },
      {
        "kind": "W1_pylon",
        "x": 5031,
        "y": 340
      },
      {
        "kind": "W1_server",
        "x": 4290,
        "y": 340
      },
      {
        "kind": "W1_pylon",
        "x": 3289,
        "y": 318
      },
      {
        "kind": "W1_server",
        "x": 1620,
        "y": 318
      },
      {
        "kind": "W1_pylon",
        "x": 5338,
        "y": 340
      },
      {
        "kind": "W1_server",
        "x": 2414,
        "y": 318
      },
      {
        "kind": "W1_server",
        "x": 2834,
        "y": 318
      },
      {
        "kind": "W1_server",
        "x": 4860,
        "y": 340
      },
      {
        "kind": "W1_server",
        "x": 6607,
        "y": 581
      },
      {
        "kind": "W1_pylon",
        "x": 7140,
        "y": 456
      },
      {
        "kind": "W1_pylon",
        "x": 2668,
        "y": 318
      },
      {
        "kind": "W1_pylon",
        "x": 7395,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 7576,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 4737,
        "y": 340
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
    "par_time_sec": 185,
    "bounds": {
      "width": 10252,
      "height": 880
    },
    "spawn": {
      "x": 64,
      "y": 470
    },
    "solids": [
      {
        "x": 0,
        "y": 520,
        "w": 440,
        "h": 360
      },
      {
        "x": 440,
        "y": 670,
        "w": 180,
        "h": 210
      },
      {
        "x": 620,
        "y": 596,
        "w": 155,
        "h": 284
      },
      {
        "x": 908,
        "y": 528,
        "w": 143,
        "h": 352
      },
      {
        "x": 1213,
        "y": 465,
        "w": 161,
        "h": 415
      },
      {
        "x": 1374,
        "y": 465,
        "w": 1003,
        "h": 415
      },
      {
        "x": 2377,
        "y": 465,
        "w": 657,
        "h": 415
      },
      {
        "x": 3178,
        "y": 495,
        "w": 130,
        "h": 385
      },
      {
        "x": 3482,
        "y": 546,
        "w": 112,
        "h": 334
      },
      {
        "x": 3713,
        "y": 561,
        "w": 108,
        "h": 319
      },
      {
        "x": 3975,
        "y": 514,
        "w": 250,
        "h": 366
      },
      {
        "x": 4225,
        "y": 560,
        "w": 480,
        "h": 320
      },
      {
        "x": 4705,
        "y": 560,
        "w": 561,
        "h": 320
      },
      {
        "x": 5266,
        "y": 470,
        "w": 180,
        "h": 410
      },
      {
        "x": 5558,
        "y": 544,
        "w": 180,
        "h": 336
      },
      {
        "x": 5864,
        "y": 621,
        "w": 172,
        "h": 259
      },
      {
        "x": 6163,
        "y": 699,
        "w": 203,
        "h": 181
      },
      {
        "x": 6366,
        "y": 699,
        "w": 387,
        "h": 181
      },
      {
        "x": 6858,
        "y": 574,
        "w": 250,
        "h": 306
      },
      {
        "x": 7108,
        "y": 560,
        "w": 560,
        "h": 320
      },
      {
        "x": 8059,
        "y": 560,
        "w": 313,
        "h": 320
      },
      {
        "x": 8372,
        "y": 560,
        "w": 704,
        "h": 320
      },
      {
        "x": 9076,
        "y": 560,
        "w": 516,
        "h": 320
      },
      {
        "x": 9592,
        "y": 560,
        "w": 640,
        "h": 320
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 880
      },
      {
        "x": 10232,
        "y": 0,
        "w": 20,
        "h": 880
      }
    ],
    "oneWay": [
      {
        "x": 918,
        "y": 432,
        "w": 135,
        "h": 14
      },
      {
        "x": 1223,
        "y": 369,
        "w": 135,
        "h": 14
      },
      {
        "x": 1459,
        "y": 373,
        "w": 136,
        "h": 14
      },
      {
        "x": 1604,
        "y": 281,
        "w": 136,
        "h": 14
      },
      {
        "x": 1749,
        "y": 189,
        "w": 136,
        "h": 14
      },
      {
        "x": 1953,
        "y": 189,
        "w": 165,
        "h": 14
      },
      {
        "x": 4270,
        "y": 455,
        "w": 165,
        "h": 14
      },
      {
        "x": 4480,
        "y": 355,
        "w": 165,
        "h": 14
      },
      {
        "x": 4280,
        "y": 255,
        "w": 175,
        "h": 14
      },
      {
        "x": 4485,
        "y": 255,
        "w": 170,
        "h": 14
      },
      {
        "x": 6416,
        "y": 594,
        "w": 150,
        "h": 14
      },
      {
        "x": 7178,
        "y": 450,
        "w": 170,
        "h": 14
      },
      {
        "x": 7418,
        "y": 430,
        "w": 170,
        "h": 14
      },
      {
        "x": 8482,
        "y": 452,
        "w": 175,
        "h": 14
      },
      {
        "x": 8781,
        "y": 452,
        "w": 175,
        "h": 14
      },
      {
        "x": 8644,
        "y": 356,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 7730,
        "y": 550,
        "w": 98,
        "h": 16,
        "rangeX": 169,
        "rangeY": -20,
        "speed": 1.29
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W1_L4_conv_1",
        "kind": "conveyor",
        "x": 2495,
        "y": 453,
        "w": 256,
        "h": 12,
        "surfaceSpeed": -112
      },
      {
        "id": "sp_W1_L4_bounce_2",
        "kind": "bounce",
        "x": 6677,
        "y": 685,
        "w": 56,
        "h": 14,
        "launchSpeed": 700
      }
    ],
    "energyGates": [
      {
        "x": 7383,
        "y": 448,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 2.0,
        "offset": 0.4
      },
      {
        "x": 9293,
        "y": 448,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 2.0,
        "offset": 0.08
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 775,
        "y": 816,
        "w": 133,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1051,
        "y": 816,
        "w": 162,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1720,
        "y": 449,
        "w": 75,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1935,
        "y": 449,
        "w": 69,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2163,
        "y": 449,
        "w": 70,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2834,
        "y": 449,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3034,
        "y": 816,
        "w": 144,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3308,
        "y": 816,
        "w": 174,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3594,
        "y": 816,
        "w": 119,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3821,
        "y": 816,
        "w": 154,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 4440,
        "y": 544,
        "w": 56,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4986,
        "y": 468,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.25,
        "offset": 1.7
      },
      {
        "x": 5446,
        "y": 816,
        "w": 112,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 5738,
        "y": 816,
        "w": 126,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 6036,
        "y": 816,
        "w": 127,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 6753,
        "y": 816,
        "w": 105,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 7668,
        "y": 816,
        "w": 391,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L4_1",
        "archetypeId": "w1_aegis_unit",
        "x": 8682,
        "y": 518,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L4_2",
        "archetypeId": "w1_arc_rusher",
        "x": 8921,
        "y": 528,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L4_3",
        "archetypeId": "w1_patrol_bot",
        "x": 5170,
        "y": 526,
        "patrolWidth": 105
      },
      {
        "id": "en_W1_L4_4",
        "archetypeId": "w1_arc_rusher",
        "x": 2946,
        "y": 433,
        "patrolWidth": 105
      },
      {
        "id": "en_W1_L4_5",
        "archetypeId": "w1_hover_drone",
        "x": 5502,
        "y": 342,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_6",
        "archetypeId": "w1_hover_drone",
        "x": 6806,
        "y": 571,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_7",
        "archetypeId": "w1_arc_rusher",
        "x": 2316,
        "y": 433,
        "patrolWidth": 110
      },
      {
        "id": "en_W1_L4_8",
        "archetypeId": "w1_pulse_turret",
        "x": 6479,
        "y": 669,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_9",
        "archetypeId": "w1_patrol_bot",
        "x": 4521,
        "y": 526,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_10",
        "archetypeId": "w1_hover_drone",
        "x": 3395,
        "y": 367,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_11",
        "archetypeId": "w1_hover_drone",
        "x": 6100,
        "y": 493,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_12",
        "archetypeId": "w1_patrol_bot",
        "x": 8469,
        "y": 526,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_13",
        "archetypeId": "w1_hover_drone",
        "x": 5801,
        "y": 416,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_14",
        "archetypeId": "w1_aegis_unit",
        "x": 8258,
        "y": 518,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_15",
        "archetypeId": "w1_pulse_turret",
        "x": 7584,
        "y": 530,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L4_16",
        "archetypeId": "w1_pulse_turret",
        "x": 4805,
        "y": 530,
        "patrolWidth": 95
      },
      {
        "id": "en_W1_L4_17",
        "archetypeId": "w1_pulse_turret",
        "x": 4306,
        "y": 530,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L4_1",
        "x": 1452,
        "y": 411
      },
      {
        "id": "CP_W1_L4_2",
        "x": 2448,
        "y": 411
      },
      {
        "id": "CP_W1_L4_3",
        "x": 4083,
        "y": 460
      },
      {
        "id": "CP_W1_L4_4",
        "x": 4968,
        "y": 506
      },
      {
        "id": "CP_W1_L4_5",
        "x": 6248,
        "y": 645
      },
      {
        "id": "CP_W1_L4_6",
        "x": 7371,
        "y": 506
      },
      {
        "id": "CP_W1_L4_7",
        "x": 9146,
        "y": 506
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W1_L4_1",
        "kind": "crystal",
        "x": 635,
        "y": 552,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_2",
        "kind": "crystal",
        "x": 760,
        "y": 552,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_3",
        "kind": "crystal",
        "x": 923,
        "y": 484,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_4",
        "kind": "crystal",
        "x": 1036,
        "y": 484,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_5",
        "kind": "crystal",
        "x": 984,
        "y": 394,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_6",
        "kind": "crystal",
        "x": 1228,
        "y": 421,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_7",
        "kind": "crystal",
        "x": 1359,
        "y": 421,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_8",
        "kind": "crystal",
        "x": 1289,
        "y": 331,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_9",
        "kind": "crystal",
        "x": 1527,
        "y": 333,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_10",
        "kind": "crystal",
        "x": 1672,
        "y": 241,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_11",
        "kind": "crystal",
        "x": 1817,
        "y": 149,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_12",
        "kind": "crystal",
        "x": 1973,
        "y": 149,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_13",
        "kind": "crystal",
        "x": 2036,
        "y": 125,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_14",
        "kind": "crystal",
        "x": 2098,
        "y": 149,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_15",
        "kind": "crystal",
        "x": 2495,
        "y": 399,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_16",
        "kind": "crystal",
        "x": 2580,
        "y": 373,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_17",
        "kind": "crystal",
        "x": 2666,
        "y": 373,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_18",
        "kind": "crystal",
        "x": 2751,
        "y": 399,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_19",
        "kind": "crystal",
        "x": 3243,
        "y": 433,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_20",
        "kind": "crystal",
        "x": 3538,
        "y": 484,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_21",
        "kind": "crystal",
        "x": 3767,
        "y": 499,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_22",
        "kind": "crystal",
        "x": 4100,
        "y": 452,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_23",
        "kind": "crystal",
        "x": 4294,
        "y": 417,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_24",
        "kind": "crystal",
        "x": 4411,
        "y": 417,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_25",
        "kind": "crystal",
        "x": 4504,
        "y": 317,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_26",
        "kind": "crystal",
        "x": 4621,
        "y": 317,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_27",
        "kind": "crystal",
        "x": 4304,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_28",
        "kind": "crystal",
        "x": 4431,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_29",
        "kind": "crystal",
        "x": 4510,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_30",
        "kind": "crystal",
        "x": 4570,
        "y": 199,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_31",
        "kind": "crystal",
        "x": 4630,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_32",
        "kind": "crystal",
        "x": 5048,
        "y": 516,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_33",
        "kind": "crystal",
        "x": 5436,
        "y": 434,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_34",
        "kind": "crystal",
        "x": 5502,
        "y": 406,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_35",
        "kind": "crystal",
        "x": 5568,
        "y": 434,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_36",
        "kind": "crystal",
        "x": 5728,
        "y": 508,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_37",
        "kind": "crystal",
        "x": 5801,
        "y": 480,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_38",
        "kind": "crystal",
        "x": 5874,
        "y": 508,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_39",
        "kind": "crystal",
        "x": 6026,
        "y": 585,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_40",
        "kind": "crystal",
        "x": 6100,
        "y": 557,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_41",
        "kind": "crystal",
        "x": 6173,
        "y": 585,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_42",
        "kind": "crystal",
        "x": 6461,
        "y": 558,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_43",
        "kind": "crystal",
        "x": 6511,
        "y": 558,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_44",
        "kind": "crystal",
        "x": 7193,
        "y": 412,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_45",
        "kind": "crystal",
        "x": 7263,
        "y": 396,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_46",
        "kind": "crystal",
        "x": 7333,
        "y": 412,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_47",
        "kind": "crystal",
        "x": 7313,
        "y": 522,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_48",
        "kind": "crystal",
        "x": 7453,
        "y": 522,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_49",
        "kind": "crystal",
        "x": 7738,
        "y": 456,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_50",
        "kind": "crystal",
        "x": 7822,
        "y": 433,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_51",
        "kind": "crystal",
        "x": 7905,
        "y": 433,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_52",
        "kind": "crystal",
        "x": 7989,
        "y": 456,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_53",
        "kind": "crystal",
        "x": 8502,
        "y": 410,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_54",
        "kind": "crystal",
        "x": 8570,
        "y": 398,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_55",
        "kind": "crystal",
        "x": 8637,
        "y": 410,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_56",
        "kind": "crystal",
        "x": 9213,
        "y": 520,
        "value": 1
      },
      {
        "id": "cryst_W1_L4_57",
        "kind": "crystal",
        "x": 9373,
        "y": 520,
        "value": 1
      },
      {
        "id": "item_W1_L4_heal_5",
        "kind": "heal",
        "x": 1547,
        "y": 431,
        "amount": 35
      },
      {
        "id": "item_W1_L4_heal_2",
        "kind": "heal",
        "x": 2543,
        "y": 431,
        "amount": 35
      },
      {
        "id": "item_W1_L4_heal_3",
        "kind": "heal",
        "x": 4178,
        "y": 480,
        "amount": 35
      },
      {
        "id": "shield_W1_L4",
        "kind": "shield",
        "x": 1669,
        "y": 241
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L4",
        "name": "Registro de Cybercore #4",
        "lore": "Registro Cybercore #4 (provisório): As linhas industriais entraram em protocolo autônomo de contenção.",
        "x": 2035,
        "y": 145
      },
      {
        "id": "SEC_W1_L4_2",
        "name": "Sub-rotina de Núcleo Cybercore (W1-L4)",
        "lore": "Dados recuperados das torres de transmissão: o Grande Colapso começou quando o Arquiteto tentou unificar as linhas temporais.",
        "x": 7503,
        "y": 386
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
      "x": 10112,
      "y": 492,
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
        "y": 440
      },
      {
        "kind": "W1_pylon",
        "x": 340,
        "y": 440
      },
      {
        "kind": "W1_pylon",
        "x": 6547,
        "y": 619
      },
      {
        "kind": "W1_server",
        "x": 2284,
        "y": 385
      },
      {
        "kind": "W1_pylon",
        "x": 8304,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 2446,
        "y": 385
      },
      {
        "kind": "W1_server",
        "x": 4078,
        "y": 434
      },
      {
        "kind": "W1_pylon",
        "x": 6220,
        "y": 619
      },
      {
        "kind": "W1_pylon",
        "x": 8580,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 4759,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 2925,
        "y": 385
      },
      {
        "kind": "W1_pylon",
        "x": 5126,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 9412,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 5342,
        "y": 390
      },
      {
        "kind": "W1_pylon",
        "x": 1257,
        "y": 385
      },
      {
        "kind": "W1_pylon",
        "x": 4553,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 9167,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 1466,
        "y": 385
      },
      {
        "kind": "W1_pylon",
        "x": 8184,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 8442,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 7604,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 8825,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 8707,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 7185,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 2690,
        "y": 385
      },
      {
        "kind": "W1_server",
        "x": 4876,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 4262,
        "y": 480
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
    "par_time_sec": 210,
    "bounds": {
      "width": 11691,
      "height": 880
    },
    "spawn": {
      "x": 64,
      "y": 470
    },
    "solids": [
      {
        "x": 0,
        "y": 520,
        "w": 440,
        "h": 360
      },
      {
        "x": 440,
        "y": 670,
        "w": 180,
        "h": 210
      },
      {
        "x": 620,
        "y": 601,
        "w": 168,
        "h": 279
      },
      {
        "x": 926,
        "y": 535,
        "w": 148,
        "h": 345
      },
      {
        "x": 1253,
        "y": 460,
        "w": 175,
        "h": 420
      },
      {
        "x": 1428,
        "y": 460,
        "w": 979,
        "h": 420
      },
      {
        "x": 2765,
        "y": 460,
        "w": 299,
        "h": 420
      },
      {
        "x": 3168,
        "y": 530,
        "w": 190,
        "h": 350
      },
      {
        "x": 3463,
        "y": 606,
        "w": 150,
        "h": 274
      },
      {
        "x": 3736,
        "y": 674,
        "w": 194,
        "h": 206
      },
      {
        "x": 3930,
        "y": 674,
        "w": 405,
        "h": 206
      },
      {
        "x": 4470,
        "y": 549,
        "w": 250,
        "h": 331
      },
      {
        "x": 4890,
        "y": 573,
        "w": 100,
        "h": 307
      },
      {
        "x": 5194,
        "y": 554,
        "w": 110,
        "h": 326
      },
      {
        "x": 5491,
        "y": 601,
        "w": 273,
        "h": 279
      },
      {
        "x": 5764,
        "y": 601,
        "w": 604,
        "h": 279
      },
      {
        "x": 6368,
        "y": 601,
        "w": 1036,
        "h": 279
      },
      {
        "x": 7404,
        "y": 601,
        "w": 671,
        "h": 279
      },
      {
        "x": 8075,
        "y": 601,
        "w": 593,
        "h": 279
      },
      {
        "x": 8668,
        "y": 601,
        "w": 780,
        "h": 279
      },
      {
        "x": 9448,
        "y": 601,
        "w": 480,
        "h": 279
      },
      {
        "x": 9928,
        "y": 560,
        "w": 560,
        "h": 320
      },
      {
        "x": 10488,
        "y": 560,
        "w": 543,
        "h": 320
      },
      {
        "x": 11031,
        "y": 560,
        "w": 640,
        "h": 320
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 880
      },
      {
        "x": 11671,
        "y": 0,
        "w": 20,
        "h": 880
      },
      {
        "x": 11183,
        "y": 0,
        "w": 40,
        "h": 430
      }
    ],
    "oneWay": [
      {
        "x": 936,
        "y": 439,
        "w": 135,
        "h": 14
      },
      {
        "x": 1263,
        "y": 364,
        "w": 135,
        "h": 14
      },
      {
        "x": 1513,
        "y": 368,
        "w": 136,
        "h": 14
      },
      {
        "x": 1658,
        "y": 276,
        "w": 136,
        "h": 14
      },
      {
        "x": 1803,
        "y": 184,
        "w": 136,
        "h": 14
      },
      {
        "x": 2007,
        "y": 184,
        "w": 165,
        "h": 14
      },
      {
        "x": 3980,
        "y": 569,
        "w": 150,
        "h": 14
      },
      {
        "x": 6453,
        "y": 509,
        "w": 136,
        "h": 14
      },
      {
        "x": 6598,
        "y": 417,
        "w": 136,
        "h": 14
      },
      {
        "x": 6743,
        "y": 325,
        "w": 136,
        "h": 14
      },
      {
        "x": 6947,
        "y": 325,
        "w": 165,
        "h": 14
      },
      {
        "x": 7514,
        "y": 493,
        "w": 175,
        "h": 14
      },
      {
        "x": 7780,
        "y": 493,
        "w": 175,
        "h": 14
      },
      {
        "x": 7660,
        "y": 397,
        "w": 160,
        "h": 14
      },
      {
        "x": 8778,
        "y": 493,
        "w": 175,
        "h": 14
      },
      {
        "x": 9153,
        "y": 493,
        "w": 175,
        "h": 14
      },
      {
        "x": 8978,
        "y": 397,
        "w": 160,
        "h": 14
      },
      {
        "x": 9493,
        "y": 496,
        "w": 165,
        "h": 14
      },
      {
        "x": 9703,
        "y": 396,
        "w": 165,
        "h": 14
      },
      {
        "x": 9503,
        "y": 296,
        "w": 175,
        "h": 14
      },
      {
        "x": 9708,
        "y": 296,
        "w": 170,
        "h": 14
      },
      {
        "x": 9998,
        "y": 450,
        "w": 170,
        "h": 14
      },
      {
        "x": 10238,
        "y": 430,
        "w": 170,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 2469,
        "y": 450,
        "w": 98,
        "h": 16,
        "rangeX": 136,
        "rangeY": 20,
        "speed": 1.34
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W1_L5_bounce_1",
        "kind": "bounce",
        "x": 4259,
        "y": 660,
        "w": 56,
        "h": 14,
        "launchSpeed": 700
      },
      {
        "id": "sp_W1_L5_conv_2",
        "kind": "conveyor",
        "x": 5891,
        "y": 589,
        "w": 241,
        "h": 12,
        "surfaceSpeed": 116
      }
    ],
    "energyGates": [
      {
        "x": 8388,
        "y": 489,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 2.0,
        "offset": 2.84
      },
      {
        "x": 10203,
        "y": 448,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 2.0,
        "offset": 0.4
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W1_L5",
        "keyId": "KEY_W1_L5",
        "x": 11191,
        "y": 430,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 788,
        "y": 816,
        "w": 138,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1074,
        "y": 816,
        "w": 179,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 1766,
        "y": 444,
        "w": 58,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1987,
        "y": 444,
        "w": 62,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2407,
        "y": 816,
        "w": 358,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3064,
        "y": 816,
        "w": 104,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3358,
        "y": 816,
        "w": 105,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 3613,
        "y": 816,
        "w": 123,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 4335,
        "y": 816,
        "w": 135,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 4720,
        "y": 816,
        "w": 170,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 4990,
        "y": 816,
        "w": 204,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 5304,
        "y": 816,
        "w": 187,
        "h": 64,
        "kind": "plasma",
        "damage": 22
      },
      {
        "x": 6202,
        "y": 585,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 6712,
        "y": 585,
        "w": 60,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 6937,
        "y": 585,
        "w": 62,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 7160,
        "y": 585,
        "w": 71,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 9663,
        "y": 585,
        "w": 56,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 10678,
        "y": 468,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.25,
        "offset": 1.6
      },
      {
        "x": 10841,
        "y": 468,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.25,
        "offset": 0.8
      }
    ],
    "enemies": [
      {
        "id": "en_W1_L5_1",
        "archetypeId": "w1_aegis_unit",
        "x": 7927,
        "y": 559,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L5_2",
        "archetypeId": "w1_aegis_unit",
        "x": 9276,
        "y": 559,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L5_3",
        "archetypeId": "w1_pulse_turret",
        "x": 8596,
        "y": 571,
        "patrolWidth": 150
      },
      {
        "id": "en_W1_L5_4",
        "archetypeId": "w1_hover_drone",
        "x": 2586,
        "y": 332,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_5",
        "archetypeId": "w1_hover_drone",
        "x": 5398,
        "y": 426,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_6",
        "archetypeId": "w1_patrol_bot",
        "x": 7315,
        "y": 567,
        "patrolWidth": 110
      },
      {
        "id": "en_W1_L5_7",
        "archetypeId": "w1_aegis_unit",
        "x": 1520,
        "y": 418,
        "patrolWidth": 130
      },
      {
        "id": "en_W1_L5_8",
        "archetypeId": "w1_arc_rusher",
        "x": 4623,
        "y": 517,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_9",
        "archetypeId": "w1_hover_drone",
        "x": 3674,
        "y": 478,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_10",
        "archetypeId": "w1_patrol_bot",
        "x": 4152,
        "y": 640,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_11",
        "archetypeId": "w1_hover_drone",
        "x": 1164,
        "y": 407,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_12",
        "archetypeId": "w1_aegis_unit",
        "x": 10279,
        "y": 518,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_13",
        "archetypeId": "w1_patrol_bot",
        "x": 6289,
        "y": 567,
        "patrolWidth": 105
      },
      {
        "id": "en_W1_L5_14",
        "archetypeId": "w1_aegis_unit",
        "x": 5851,
        "y": 559,
        "patrolWidth": 90
      },
      {
        "id": "en_W1_L5_15",
        "archetypeId": "w1_hover_drone",
        "x": 3410,
        "y": 402,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_16",
        "archetypeId": "w1_patrol_bot",
        "x": 9759,
        "y": 567,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_17",
        "archetypeId": "w1_patrol_bot",
        "x": 9980,
        "y": 526,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_18",
        "archetypeId": "w1_hover_drone",
        "x": 4805,
        "y": 421,
        "patrolWidth": 180
      },
      {
        "id": "en_W1_L5_19",
        "archetypeId": "w1_aegis_unit",
        "x": 2276,
        "y": 418,
        "patrolWidth": 110
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W1_L5_1",
        "x": 1324,
        "y": 406
      },
      {
        "id": "CP_W1_L5_2",
        "x": 2898,
        "y": 406
      },
      {
        "id": "CP_W1_L5_3",
        "x": 3816,
        "y": 620
      },
      {
        "id": "CP_W1_L5_4",
        "x": 5610,
        "y": 547
      },
      {
        "id": "CP_W1_L5_5",
        "x": 6446,
        "y": 547
      },
      {
        "id": "CP_W1_L5_6",
        "x": 7722,
        "y": 547
      },
      {
        "id": "CP_W1_L5_7",
        "x": 9041,
        "y": 547
      },
      {
        "id": "CP_W1_L5_8",
        "x": 10558,
        "y": 506
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W1_L5_1",
        "kind": "crystal",
        "x": 635,
        "y": 557,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_2",
        "kind": "crystal",
        "x": 773,
        "y": 557,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_3",
        "kind": "crystal",
        "x": 941,
        "y": 491,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_4",
        "kind": "crystal",
        "x": 1059,
        "y": 491,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_5",
        "kind": "crystal",
        "x": 1002,
        "y": 401,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_6",
        "kind": "crystal",
        "x": 1268,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_7",
        "kind": "crystal",
        "x": 1413,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_8",
        "kind": "crystal",
        "x": 1329,
        "y": 326,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_9",
        "kind": "crystal",
        "x": 1581,
        "y": 328,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_10",
        "kind": "crystal",
        "x": 1726,
        "y": 236,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_11",
        "kind": "crystal",
        "x": 1871,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_12",
        "kind": "crystal",
        "x": 2027,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_13",
        "kind": "crystal",
        "x": 2090,
        "y": 120,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_14",
        "kind": "crystal",
        "x": 2152,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_15",
        "kind": "crystal",
        "x": 2477,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_16",
        "kind": "crystal",
        "x": 2550,
        "y": 333,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_17",
        "kind": "crystal",
        "x": 2622,
        "y": 333,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_18",
        "kind": "crystal",
        "x": 2695,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_19",
        "kind": "crystal",
        "x": 3054,
        "y": 424,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_20",
        "kind": "crystal",
        "x": 3116,
        "y": 396,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_21",
        "kind": "crystal",
        "x": 3178,
        "y": 424,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_22",
        "kind": "crystal",
        "x": 3348,
        "y": 494,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_23",
        "kind": "crystal",
        "x": 3410,
        "y": 466,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_24",
        "kind": "crystal",
        "x": 3473,
        "y": 494,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_25",
        "kind": "crystal",
        "x": 3603,
        "y": 570,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_26",
        "kind": "crystal",
        "x": 3674,
        "y": 542,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_27",
        "kind": "crystal",
        "x": 3746,
        "y": 570,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_28",
        "kind": "crystal",
        "x": 4025,
        "y": 533,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_29",
        "kind": "crystal",
        "x": 4075,
        "y": 533,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_30",
        "kind": "crystal",
        "x": 4940,
        "y": 511,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_31",
        "kind": "crystal",
        "x": 5249,
        "y": 492,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_32",
        "kind": "crystal",
        "x": 5628,
        "y": 539,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_33",
        "kind": "crystal",
        "x": 5891,
        "y": 535,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_34",
        "kind": "crystal",
        "x": 5971,
        "y": 509,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_35",
        "kind": "crystal",
        "x": 6052,
        "y": 509,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_36",
        "kind": "crystal",
        "x": 6132,
        "y": 535,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_37",
        "kind": "crystal",
        "x": 6521,
        "y": 469,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_38",
        "kind": "crystal",
        "x": 6666,
        "y": 377,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_39",
        "kind": "crystal",
        "x": 6811,
        "y": 285,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_40",
        "kind": "crystal",
        "x": 6967,
        "y": 285,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_41",
        "kind": "crystal",
        "x": 7030,
        "y": 261,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_42",
        "kind": "crystal",
        "x": 7092,
        "y": 285,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_43",
        "kind": "crystal",
        "x": 7534,
        "y": 451,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_44",
        "kind": "crystal",
        "x": 7602,
        "y": 439,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_45",
        "kind": "crystal",
        "x": 7669,
        "y": 451,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_46",
        "kind": "crystal",
        "x": 8308,
        "y": 561,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_47",
        "kind": "crystal",
        "x": 8468,
        "y": 561,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_48",
        "kind": "crystal",
        "x": 8798,
        "y": 451,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_49",
        "kind": "crystal",
        "x": 8866,
        "y": 439,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_50",
        "kind": "crystal",
        "x": 8933,
        "y": 451,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_51",
        "kind": "crystal",
        "x": 9517,
        "y": 458,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_52",
        "kind": "crystal",
        "x": 9634,
        "y": 458,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_53",
        "kind": "crystal",
        "x": 9727,
        "y": 358,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_54",
        "kind": "crystal",
        "x": 9844,
        "y": 358,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_55",
        "kind": "crystal",
        "x": 9527,
        "y": 258,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_56",
        "kind": "crystal",
        "x": 9654,
        "y": 258,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_57",
        "kind": "crystal",
        "x": 9733,
        "y": 258,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_58",
        "kind": "crystal",
        "x": 9793,
        "y": 240,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_59",
        "kind": "crystal",
        "x": 9853,
        "y": 258,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_60",
        "kind": "crystal",
        "x": 10013,
        "y": 412,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_61",
        "kind": "crystal",
        "x": 10083,
        "y": 396,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_62",
        "kind": "crystal",
        "x": 10153,
        "y": 412,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_63",
        "kind": "crystal",
        "x": 10133,
        "y": 522,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_64",
        "kind": "crystal",
        "x": 10273,
        "y": 522,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_65",
        "kind": "crystal",
        "x": 10740,
        "y": 516,
        "value": 1
      },
      {
        "id": "cryst_W1_L5_66",
        "kind": "crystal",
        "x": 10903,
        "y": 516,
        "value": 1
      },
      {
        "id": "item_W1_L5_heal_6",
        "kind": "heal",
        "x": 1419,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W1_L5_heal_2",
        "kind": "heal",
        "x": 2993,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W1_L5_heal_3",
        "kind": "heal",
        "x": 3911,
        "y": 640,
        "amount": 35
      },
      {
        "id": "item_KEY_W1_L5",
        "kind": "key",
        "keyId": "KEY_W1_L5",
        "x": 1868,
        "y": 144
      },
      {
        "id": "shield_W1_L5_bonus",
        "kind": "shield",
        "x": 1305,
        "y": 326
      }
    ],
    "secrets": [
      {
        "id": "SEC_W1_L5",
        "name": "Registro de Cybercore #5",
        "lore": "Registro Cybercore #5 (provisório): O Guardião da Origem protege a câmara onde o primeiro fragmento repousa.",
        "x": 7029,
        "y": 281
      },
      {
        "id": "SEC_W1_L5_2",
        "name": "Sub-rotina de Núcleo Cybercore (W1-L5)",
        "lore": "Dados recuperados das torres de transmissão: o Grande Colapso começou quando o Arquiteto tentou unificar as linhas temporais.",
        "x": 10323,
        "y": 386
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
      "x": 11551,
      "y": 492,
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
        "y": 440
      },
      {
        "kind": "W1_pylon",
        "x": 340,
        "y": 440
      },
      {
        "kind": "W1_server",
        "x": 5551,
        "y": 521
      },
      {
        "kind": "W1_server",
        "x": 1522,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 7277,
        "y": 521
      },
      {
        "kind": "W1_server",
        "x": 6423,
        "y": 521
      },
      {
        "kind": "W1_pylon",
        "x": 2805,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 4088,
        "y": 594
      },
      {
        "kind": "W1_pylon",
        "x": 8417,
        "y": 521
      },
      {
        "kind": "W1_pylon",
        "x": 8567,
        "y": 521
      },
      {
        "kind": "W1_pylon",
        "x": 6222,
        "y": 521
      },
      {
        "kind": "W1_server",
        "x": 4498,
        "y": 469
      },
      {
        "kind": "W1_server",
        "x": 3803,
        "y": 594
      },
      {
        "kind": "W1_pylon",
        "x": 1362,
        "y": 380
      },
      {
        "kind": "W1_server",
        "x": 10560,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 4245,
        "y": 594
      },
      {
        "kind": "W1_pylon",
        "x": 7639,
        "y": 521
      },
      {
        "kind": "W1_server",
        "x": 10728,
        "y": 480
      },
      {
        "kind": "W1_pylon",
        "x": 8281,
        "y": 521
      },
      {
        "kind": "W1_pylon",
        "x": 10939,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 7835,
        "y": 521
      },
      {
        "kind": "W1_server",
        "x": 2296,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 5856,
        "y": 521
      },
      {
        "kind": "W1_pylon",
        "x": 9103,
        "y": 521
      },
      {
        "kind": "W1_pylon",
        "x": 9703,
        "y": 521
      },
      {
        "kind": "W1_pylon",
        "x": 10396,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 2990,
        "y": 380
      },
      {
        "kind": "W1_pylon",
        "x": 8113,
        "y": 521
      },
      {
        "kind": "W1_server",
        "x": 9292,
        "y": 521
      },
      {
        "kind": "W1_pylon",
        "x": 10225,
        "y": 480
      },
      {
        "kind": "W1_server",
        "x": 8901,
        "y": 521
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
      "width": 1280,
      "height": 680
    },
    "spawn": {
      "x": 84,
      "y": 490
    },
    "solids": [
      {
        "x": 0,
        "y": 540,
        "w": 1280,
        "h": 140
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 680
      },
      {
        "x": 1260,
        "y": 0,
        "w": 20,
        "h": 680
      }
    ],
    "oneWay": [
      {
        "x": 140,
        "y": 425,
        "w": 190,
        "h": 14
      },
      {
        "x": 950,
        "y": 425,
        "w": 190,
        "h": 14
      },
      {
        "x": 510,
        "y": 325,
        "w": 260,
        "h": 14
      }
    ],
    "moving": [],
    "specialPlatforms": [
      {
        "id": "sp_W1_L6_conv",
        "kind": "conveyor",
        "x": 490,
        "y": 528,
        "w": 300,
        "h": 12,
        "surfaceSpeed": 85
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
        "id": "heal_W1_L6_l",
        "kind": "heal",
        "x": 225,
        "y": 390,
        "amount": 40
      },
      {
        "id": "heal_W1_L6_r",
        "kind": "heal",
        "x": 1035,
        "y": 390,
        "amount": 40
      },
      {
        "id": "shield_W1_L6_top",
        "kind": "shield",
        "x": 630,
        "y": 290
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
      "x": 1140,
      "y": 472,
      "unlocked": false
    },
    "boss": {
      "id": "boss_w1_guardian",
      "x": 960,
      "y": 458,
      "arena": {
        "minX": 40,
        "maxX": 1240,
        "floorY": 540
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
        "x": 85,
        "y": 460
      },
      {
        "kind": "W1_pylon",
        "x": 360,
        "y": 460
      },
      {
        "kind": "W1_pylon",
        "x": 860,
        "y": 460
      },
      {
        "kind": "W1_server",
        "x": 1130,
        "y": 460
      }
    ]
  }
];
