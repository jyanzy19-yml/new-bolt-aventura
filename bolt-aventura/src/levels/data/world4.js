// Mundo 4: Dark Fantasy — Medo (6 fases individualizadas com mecânica assinatura: Plataformas Espectrais Intermitentes e Pontes Instáveis)
export const WORLD_4_LEVELS = [
  {
    "world_id": "W4",
    "level_id": "W4-L1",
    "title": "W4-L1 · Floresta de Bruma",
    "narrative_role": "Mundo 4 (Dark Fantasy — Medo): Introdução do mundo, sua mecânica assinatura e os dois primeiros arquétipos locais.",
    "primary_objective": "Domine a mecânica do setor e alcance o Portal Temporal.",
    "secondary_objectives": [
      "Recupere o Registro de Dark Fantasy #1",
      "Alcance Rank S concluindo em até 65s com baixo dano"
    ],
    "mechanics_introduced": [
      "w4_gloom_hound",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "par_time_sec": 85,
    "bounds": {
      "width": 4049,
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
        "w": 341,
        "h": 160
      },
      {
        "x": 1111,
        "y": 460,
        "w": 329,
        "h": 160
      },
      {
        "x": 2112,
        "y": 394,
        "w": 310,
        "h": 226
      },
      {
        "x": 2422,
        "y": 394,
        "w": 1007,
        "h": 226
      },
      {
        "x": 3429,
        "y": 394,
        "w": 600,
        "h": 226
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4029,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 2512,
        "y": 309,
        "w": 130,
        "h": 14
      },
      {
        "x": 2662,
        "y": 224,
        "w": 130,
        "h": 14
      },
      {
        "x": 2812,
        "y": 139,
        "w": 130,
        "h": 14
      },
      {
        "x": 3012,
        "y": 139,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 843,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 110,
        "rangeY": -12,
        "speed": 1.19
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W4_L1_phasi_1",
        "kind": "phasing",
        "x": 1608,
        "y": 454,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0
      },
      {
        "id": "sp_W4_L1_phasi_2",
        "kind": "phasing",
        "x": 1862,
        "y": 419,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0.9
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 781,
        "y": 556,
        "w": 330,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1440,
        "y": 556,
        "w": 168,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1720,
        "y": 556,
        "w": 142,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1974,
        "y": 556,
        "w": 138,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2775,
        "y": 378,
        "w": 70,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2978,
        "y": 378,
        "w": 79,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3225,
        "y": 378,
        "w": 60,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W4_L1_1",
        "archetypeId": "w4_gloom_hound",
        "x": 3339,
        "y": 368,
        "patrolWidth": 100
      },
      {
        "id": "en_W4_L1_2",
        "archetypeId": "w4_wraith_lantern",
        "x": 1524,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L1_3",
        "archetypeId": "w4_wraith_lantern",
        "x": 1791,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L1_4",
        "archetypeId": "w4_gloom_hound",
        "x": 2369,
        "y": 368,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L1_5",
        "archetypeId": "w4_wraith_lantern",
        "x": 2043,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L1_6",
        "archetypeId": "w4_wraith_lantern",
        "x": 946,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L1_7",
        "archetypeId": "w4_gloom_hound",
        "x": 724,
        "y": 434,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W4_L1_1",
        "x": 1259,
        "y": 406
      },
      {
        "id": "CP_W4_L1_2",
        "x": 2250,
        "y": 340
      },
      {
        "id": "CP_W4_L1_3",
        "x": 2500,
        "y": 340
      }
    ],
    "npcs": [
      {
        "id": "npc_w4_l1",
        "name": "Vigia da Lanterna (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "As plataformas arcanas alternam entre sólidas e etéreas; quando piscarem em dourado, prepare seu pulo duplo ou Dash!",
          "A Tríplice Prisma é excelente para interceptar Gárgulas em mergulho."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W4_L1_1",
        "kind": "crystal",
        "x": 500,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_2",
        "kind": "crystal",
        "x": 574,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_3",
        "kind": "crystal",
        "x": 647,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_4",
        "kind": "crystal",
        "x": 721,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_5",
        "kind": "crystal",
        "x": 851,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_6",
        "kind": "crystal",
        "x": 914,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_7",
        "kind": "crystal",
        "x": 978,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_8",
        "kind": "crystal",
        "x": 1041,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_9",
        "kind": "crystal",
        "x": 1664,
        "y": 402,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_10",
        "kind": "crystal",
        "x": 1918,
        "y": 367,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_11",
        "kind": "crystal",
        "x": 2577,
        "y": 269,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_12",
        "kind": "crystal",
        "x": 2727,
        "y": 184,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_13",
        "kind": "crystal",
        "x": 2877,
        "y": 99,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_14",
        "kind": "crystal",
        "x": 3032,
        "y": 99,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_15",
        "kind": "crystal",
        "x": 3092,
        "y": 75,
        "value": 1
      },
      {
        "id": "cryst_W4_L1_16",
        "kind": "crystal",
        "x": 3152,
        "y": 99,
        "value": 1
      },
      {
        "id": "item_W4_L1_heal_2",
        "kind": "heal",
        "x": 1379,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W4_L1_heal_x",
        "kind": "heal",
        "x": 2370,
        "y": 360,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W4_L1",
        "name": "Registro de Dark Fantasy #1",
        "lore": "Registro Medo #1 (provisório): A bruma violeta oscila em sincronia com fendas de energia deixadas pelo Colapso.",
        "x": 3092,
        "y": 95
      }
    ],
    "events": [
      "clear_W4-L1"
    ],
    "audio": {
      "world": "W4",
      "isBoss": false
    },
    "visual_theme": "W4",
    "goalPortal": {
      "x": 3909,
      "y": 326,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W4-L1.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W4_arch",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 3360,
        "y": 314
      },
      {
        "kind": "W4_arch",
        "x": 2509,
        "y": 314
      },
      {
        "kind": "W4_arch",
        "x": 1197,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 2257,
        "y": 314
      },
      {
        "kind": "W4_brazier",
        "x": 716,
        "y": 380
      },
      {
        "kind": "W4_arch",
        "x": 1332,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 606,
        "y": 380
      },
      {
        "kind": "W4_arch",
        "x": 2146,
        "y": 314
      }
    ]
  },
  {
    "world_id": "W4",
    "level_id": "W4-L2",
    "title": "W4-L2 · Ponte das Lanternas",
    "narrative_role": "Mundo 4 (Dark Fantasy — Medo): Expansão do vocabulário espacial com plataformas especiais, hazards e 3º arquétipo.",
    "primary_objective": "Atravesse as defesas expandidas e encontre a rota opcional do escudo.",
    "secondary_objectives": [
      "Recupere o Registro de Dark Fantasy #2",
      "Alcance Rank S concluindo em até 75s com baixo dano"
    ],
    "mechanics_introduced": [
      "w4_wraith_lantern",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "par_time_sec": 100,
    "bounds": {
      "width": 5136,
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
        "w": 349,
        "h": 160
      },
      {
        "x": 1179,
        "y": 460,
        "w": 240,
        "h": 160
      },
      {
        "x": 1419,
        "y": 460,
        "w": 547,
        "h": 160
      },
      {
        "x": 2266,
        "y": 460,
        "w": 276,
        "h": 160
      },
      {
        "x": 3236,
        "y": 452,
        "w": 252,
        "h": 168
      },
      {
        "x": 3488,
        "y": 452,
        "w": 1028,
        "h": 168
      },
      {
        "x": 4516,
        "y": 452,
        "w": 600,
        "h": 168
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5116,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 3578,
        "y": 367,
        "w": 130,
        "h": 14
      },
      {
        "x": 3728,
        "y": 282,
        "w": 130,
        "h": 14
      },
      {
        "x": 3878,
        "y": 197,
        "w": 130,
        "h": 14
      },
      {
        "x": 4078,
        "y": 197,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 851,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 170,
        "rangeY": -12,
        "speed": 1.25
      },
      {
        "x": 2028,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 80,
        "rangeY": 16,
        "speed": 1.25
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W4_L2_phasi_1",
        "kind": "phasing",
        "x": 2720,
        "y": 458,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0
      },
      {
        "id": "sp_W4_L2_phasi_2",
        "kind": "phasing",
        "x": 2967,
        "y": 473,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0.9
      }
    ],
    "energyGates": [
      {
        "x": 1672,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.98
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 789,
        "y": 556,
        "w": 390,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1966,
        "y": 556,
        "w": 300,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2542,
        "y": 556,
        "w": 178,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2832,
        "y": 556,
        "w": 135,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3079,
        "y": 556,
        "w": 157,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3833,
        "y": 436,
        "w": 61,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4076,
        "y": 436,
        "w": 78,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W4_L2_1",
        "archetypeId": "w4_thorn_knight",
        "x": 1842,
        "y": 414,
        "patrolWidth": 150
      },
      {
        "id": "en_W4_L2_2",
        "archetypeId": "w4_wraith_lantern",
        "x": 984,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L2_3",
        "archetypeId": "w4_wraith_lantern",
        "x": 3158,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L2_4",
        "archetypeId": "w4_gloom_hound",
        "x": 4399,
        "y": 426,
        "patrolWidth": 100
      },
      {
        "id": "en_W4_L2_5",
        "archetypeId": "w4_wraith_lantern",
        "x": 2631,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L2_6",
        "archetypeId": "w4_wraith_lantern",
        "x": 2900,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L2_7",
        "archetypeId": "w4_wraith_lantern",
        "x": 2116,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L2_8",
        "archetypeId": "w4_thorn_knight",
        "x": 732,
        "y": 414,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W4_L2_1",
        "x": 1282,
        "y": 406
      },
      {
        "id": "CP_W4_L2_2",
        "x": 2387,
        "y": 406
      },
      {
        "id": "CP_W4_L2_3",
        "x": 3345,
        "y": 398
      },
      {
        "id": "CP_W4_L2_4",
        "x": 3566,
        "y": 398
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W4_L2_1",
        "kind": "crystal",
        "x": 859,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_2",
        "kind": "crystal",
        "x": 942,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_3",
        "kind": "crystal",
        "x": 1026,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_4",
        "kind": "crystal",
        "x": 1109,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_5",
        "kind": "crystal",
        "x": 1592,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_6",
        "kind": "crystal",
        "x": 1752,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_7",
        "kind": "crystal",
        "x": 2036,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_8",
        "kind": "crystal",
        "x": 2089,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_9",
        "kind": "crystal",
        "x": 2143,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_10",
        "kind": "crystal",
        "x": 2196,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_11",
        "kind": "crystal",
        "x": 2776,
        "y": 406,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_12",
        "kind": "crystal",
        "x": 3023,
        "y": 421,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_13",
        "kind": "crystal",
        "x": 3643,
        "y": 327,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_14",
        "kind": "crystal",
        "x": 3793,
        "y": 242,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_15",
        "kind": "crystal",
        "x": 3943,
        "y": 157,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_16",
        "kind": "crystal",
        "x": 4098,
        "y": 157,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_17",
        "kind": "crystal",
        "x": 4158,
        "y": 133,
        "value": 1
      },
      {
        "id": "cryst_W4_L2_18",
        "kind": "crystal",
        "x": 4218,
        "y": 157,
        "value": 1
      },
      {
        "id": "item_W4_L2_heal_2",
        "kind": "heal",
        "x": 1402,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W4_L2_heal_x",
        "kind": "heal",
        "x": 2507,
        "y": 426,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W4_L2",
        "name": "Registro de Dark Fantasy #2",
        "lore": "Registro Medo #2 (provisório): Plataformas espectrais piscam antes de desmaterializar — leia o ritmo antes do salto.",
        "x": 4158,
        "y": 153
      }
    ],
    "events": [
      "clear_W4-L2"
    ],
    "audio": {
      "world": "W4",
      "isBoss": false
    },
    "visual_theme": "W4",
    "goalPortal": {
      "x": 4996,
      "y": 384,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W4-L2.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W4_arch",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W4_arch",
        "x": 1515,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 3393,
        "y": 372
      },
      {
        "kind": "W4_brazier",
        "x": 3574,
        "y": 372
      },
      {
        "kind": "W4_brazier",
        "x": 4381,
        "y": 372
      },
      {
        "kind": "W4_brazier",
        "x": 678,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 2406,
        "y": 380
      },
      {
        "kind": "W4_arch",
        "x": 1251,
        "y": 380
      },
      {
        "kind": "W4_arch",
        "x": 1839,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 1675,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 3276,
        "y": 372
      }
    ]
  },
  {
    "world_id": "W4",
    "level_id": "W4-L3",
    "title": "W4-L3 · Catacumbas de Obsidiana",
    "narrative_role": "Mundo 4 (Dark Fantasy — Medo): Exploração vertical com chave de acesso, comporta trancada, relíquia elevada e 4º arquétipo.",
    "primary_objective": "Encontre a Chave de Acesso nas rotas elevadas para destravar a comporta e avançar.",
    "secondary_objectives": [
      "Recupere o Registro de Dark Fantasy #3",
      "Alcance Rank S concluindo em até 85s com baixo dano"
    ],
    "mechanics_introduced": [
      "w4_thorn_knight",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "par_time_sec": 110,
    "bounds": {
      "width": 5656,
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
        "w": 572,
        "h": 160
      },
      {
        "x": 1012,
        "y": 460,
        "w": 983,
        "h": 160
      },
      {
        "x": 2919,
        "y": 411,
        "w": 270,
        "h": 209
      },
      {
        "x": 3189,
        "y": 411,
        "w": 580,
        "h": 209
      },
      {
        "x": 4107,
        "y": 411,
        "w": 313,
        "h": 209
      },
      {
        "x": 4785,
        "y": 411,
        "w": 251,
        "h": 209
      },
      {
        "x": 5036,
        "y": 411,
        "w": 600,
        "h": 209
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5636,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5178,
        "y": 0,
        "w": 40,
        "h": 281
      }
    ],
    "oneWay": [
      {
        "x": 1102,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 1252,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 1402,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 1602,
        "y": 205,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 3831,
        "y": 403,
        "w": 96,
        "h": 16,
        "rangeX": 118,
        "rangeY": -24,
        "speed": 1.3
      },
      {
        "x": 4482,
        "y": 403,
        "w": 96,
        "h": 16,
        "rangeX": 145,
        "rangeY": 24,
        "speed": 1.3
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W4_L3_phasi_1",
        "kind": "phasing",
        "x": 2148,
        "y": 447,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0
      },
      {
        "id": "sp_W4_L3_phasi_2",
        "kind": "phasing",
        "x": 2389,
        "y": 419,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0.9
      },
      {
        "id": "sp_W4_L3_phasi_3",
        "kind": "phasing",
        "x": 2653,
        "y": 397,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 1.8
      }
    ],
    "energyGates": [
      {
        "x": 3455,
        "y": 299,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.45
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W4_L3",
        "keyId": "KEY_W4_L3",
        "x": 5186,
        "y": 281,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 578,
        "y": 444,
        "w": 76,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 685,
        "y": 444,
        "w": 69,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 773,
        "y": 444,
        "w": 63,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 866,
        "y": 444,
        "w": 70,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1370,
        "y": 444,
        "w": 72,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1575,
        "y": 444,
        "w": 60,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1995,
        "y": 556,
        "w": 153,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2260,
        "y": 556,
        "w": 129,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2501,
        "y": 556,
        "w": 152,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2765,
        "y": 556,
        "w": 154,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3769,
        "y": 556,
        "w": 338,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4420,
        "y": 556,
        "w": 365,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W4_L3_1",
        "archetypeId": "w4_gloom_hound",
        "x": 3594,
        "y": 385,
        "patrolWidth": 150
      },
      {
        "id": "en_W4_L3_2",
        "archetypeId": "w4_wraith_lantern",
        "x": 2842,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L3_3",
        "archetypeId": "w4_gloom_hound",
        "x": 892,
        "y": 434,
        "patrolWidth": 100
      },
      {
        "id": "en_W4_L3_4",
        "archetypeId": "w4_gargoyle_diver",
        "x": 4603,
        "y": 281,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L3_5",
        "archetypeId": "w4_wraith_lantern",
        "x": 2325,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L3_6",
        "archetypeId": "w4_gloom_hound",
        "x": 4871,
        "y": 385,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L3_7",
        "archetypeId": "w4_thorn_knight",
        "x": 1947,
        "y": 414,
        "patrolWidth": 100
      },
      {
        "id": "en_W4_L3_8",
        "archetypeId": "w4_gargoyle_diver",
        "x": 3938,
        "y": 281,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L3_9",
        "archetypeId": "w4_gargoyle_diver",
        "x": 2577,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L3_10",
        "archetypeId": "w4_gloom_hound",
        "x": 4373,
        "y": 385,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W4_L3_1",
        "x": 1090,
        "y": 406
      },
      {
        "id": "CP_W4_L3_2",
        "x": 3037,
        "y": 357
      },
      {
        "id": "CP_W4_L3_3",
        "x": 3257,
        "y": 357
      },
      {
        "id": "CP_W4_L3_4",
        "x": 3462,
        "y": 357
      },
      {
        "id": "CP_W4_L3_5",
        "x": 4247,
        "y": 357
      }
    ],
    "npcs": [
      {
        "id": "npc_w4_l3",
        "name": "Vigia da Lanterna (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Você está na metade de Dark Fantasy. O tema 'Medo' deste setor recompensa quem explora as rotas superiores.",
          "Colete os Registros de Memória e fortaleça sua leitura para o Guardião em W4-L6."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W4_L3_1",
        "kind": "crystal",
        "x": 554,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_2",
        "kind": "crystal",
        "x": 616,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_3",
        "kind": "crystal",
        "x": 678,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_4",
        "kind": "crystal",
        "x": 661,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_5",
        "kind": "crystal",
        "x": 720,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_6",
        "kind": "crystal",
        "x": 778,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_7",
        "kind": "crystal",
        "x": 749,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_8",
        "kind": "crystal",
        "x": 805,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_9",
        "kind": "crystal",
        "x": 860,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_10",
        "kind": "crystal",
        "x": 842,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_11",
        "kind": "crystal",
        "x": 901,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_12",
        "kind": "crystal",
        "x": 960,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_13",
        "kind": "crystal",
        "x": 1167,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_14",
        "kind": "crystal",
        "x": 1317,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_15",
        "kind": "crystal",
        "x": 1467,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_16",
        "kind": "crystal",
        "x": 1622,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_17",
        "kind": "crystal",
        "x": 1682,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_18",
        "kind": "crystal",
        "x": 1742,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_19",
        "kind": "crystal",
        "x": 2204,
        "y": 395,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_20",
        "kind": "crystal",
        "x": 2445,
        "y": 367,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_21",
        "kind": "crystal",
        "x": 2709,
        "y": 345,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_22",
        "kind": "crystal",
        "x": 3375,
        "y": 371,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_23",
        "kind": "crystal",
        "x": 3535,
        "y": 371,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_24",
        "kind": "crystal",
        "x": 3839,
        "y": 311,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_25",
        "kind": "crystal",
        "x": 3905,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_26",
        "kind": "crystal",
        "x": 3971,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_27",
        "kind": "crystal",
        "x": 4037,
        "y": 311,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_28",
        "kind": "crystal",
        "x": 4490,
        "y": 311,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_29",
        "kind": "crystal",
        "x": 4565,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_30",
        "kind": "crystal",
        "x": 4640,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W4_L3_31",
        "kind": "crystal",
        "x": 4715,
        "y": 311,
        "value": 1
      },
      {
        "id": "item_W4_L3_heal_5",
        "kind": "heal",
        "x": 1210,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W4_L3_heal_x",
        "kind": "heal",
        "x": 3157,
        "y": 377,
        "amount": 35
      },
      {
        "id": "item_KEY_W4_L3",
        "kind": "key",
        "keyId": "KEY_W4_L3",
        "x": 1462,
        "y": 165
      }
    ],
    "secrets": [
      {
        "id": "SEC_W4_L3",
        "name": "Registro de Dark Fantasy #3",
        "lore": "Registro Medo #3 (provisório): As catacumbas guardam armaduras animadas por ecos de incerteza.",
        "x": 1682,
        "y": 161
      }
    ],
    "events": [
      "clear_W4-L3"
    ],
    "audio": {
      "world": "W4",
      "isBoss": false
    },
    "visual_theme": "W4",
    "goalPortal": {
      "x": 5516,
      "y": 343,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W4-L3.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W4_arch",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 4346,
        "y": 331
      },
      {
        "kind": "W4_brazier",
        "x": 1112,
        "y": 380
      },
      {
        "kind": "W4_arch",
        "x": 1879,
        "y": 380
      },
      {
        "kind": "W4_arch",
        "x": 4840,
        "y": 331
      },
      {
        "kind": "W4_arch",
        "x": 3281,
        "y": 331
      },
      {
        "kind": "W4_arch",
        "x": 3107,
        "y": 331
      },
      {
        "kind": "W4_brazier",
        "x": 4967,
        "y": 331
      },
      {
        "kind": "W4_brazier",
        "x": 3708,
        "y": 331
      },
      {
        "kind": "W4_brazier",
        "x": 935,
        "y": 380
      },
      {
        "kind": "W4_arch",
        "x": 3428,
        "y": 331
      },
      {
        "kind": "W4_brazier",
        "x": 3586,
        "y": 331
      },
      {
        "kind": "W4_arch",
        "x": 607,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 2978,
        "y": 331
      }
    ]
  },
  {
    "world_id": "W4",
    "level_id": "W4-L4",
    "title": "W4-L4 · Bastilha dos Espinhos",
    "narrative_role": "Mundo 4 (Dark Fantasy — Medo): Combinação de plataformas especiais do mundo, portões temporizados e todos os 5 arquétipos.",
    "primary_objective": "Sincronize Dash, plataformas especiais e arsenal para cruzar o setor combinado.",
    "secondary_objectives": [
      "Recupere o Registro de Dark Fantasy #4",
      "Alcance Rank S concluindo em até 90s com baixo dano"
    ],
    "mechanics_introduced": [
      "w4_gargoyle_diver",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "par_time_sec": 120,
    "bounds": {
      "width": 6065,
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
        "y": 409,
        "w": 195,
        "h": 211
      },
      {
        "x": 635,
        "y": 356,
        "w": 161,
        "h": 264
      },
      {
        "x": 796,
        "y": 356,
        "w": 558,
        "h": 264
      },
      {
        "x": 1354,
        "y": 356,
        "w": 887,
        "h": 264
      },
      {
        "x": 2584,
        "y": 356,
        "w": 301,
        "h": 264
      },
      {
        "x": 2885,
        "y": 356,
        "w": 482,
        "h": 264
      },
      {
        "x": 3765,
        "y": 356,
        "w": 264,
        "h": 264
      },
      {
        "x": 5194,
        "y": 356,
        "w": 251,
        "h": 264
      },
      {
        "x": 5445,
        "y": 356,
        "w": 600,
        "h": 264
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6045,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 1444,
        "y": 271,
        "w": 130,
        "h": 14
      },
      {
        "x": 1594,
        "y": 186,
        "w": 130,
        "h": 14
      },
      {
        "x": 1794,
        "y": 186,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 2303,
        "y": 348,
        "w": 96,
        "h": 16,
        "rangeX": 123,
        "rangeY": 24,
        "speed": 1.36
      },
      {
        "x": 3429,
        "y": 348,
        "w": 96,
        "h": 16,
        "rangeX": 178,
        "rangeY": 24,
        "speed": 1.36
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W4_L4_phasi_1",
        "kind": "phasing",
        "x": 4178,
        "y": 344,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0
      },
      {
        "id": "sp_W4_L4_phasi_2",
        "kind": "phasing",
        "x": 4428,
        "y": 372,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0.9
      },
      {
        "id": "sp_W4_L4_phasi_3",
        "kind": "phasing",
        "x": 4674,
        "y": 391,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 1.8
      },
      {
        "id": "sp_W4_L4_phasi_4",
        "kind": "phasing",
        "x": 4950,
        "y": 357,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 2.7
      }
    ],
    "energyGates": [
      {
        "x": 1117,
        "y": 244,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.84
      },
      {
        "x": 3090,
        "y": 244,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.93
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1679,
        "y": 340,
        "w": 59,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1880,
        "y": 340,
        "w": 76,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2043,
        "y": 340,
        "w": 63,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2241,
        "y": 556,
        "w": 343,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3367,
        "y": 556,
        "w": 398,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4029,
        "y": 556,
        "w": 149,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4290,
        "y": 556,
        "w": 138,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4540,
        "y": 556,
        "w": 134,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4786,
        "y": 556,
        "w": 164,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 5062,
        "y": 556,
        "w": 132,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W4_L4_1",
        "archetypeId": "w4_hex_weaver",
        "x": 5364,
        "y": 314,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L4_2",
        "archetypeId": "w4_gloom_hound",
        "x": 3279,
        "y": 330,
        "patrolWidth": 150
      },
      {
        "id": "en_W4_L4_3",
        "archetypeId": "w4_gargoyle_diver",
        "x": 4104,
        "y": 226,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L4_4",
        "archetypeId": "w4_hex_weaver",
        "x": 1308,
        "y": 314,
        "patrolWidth": 150
      },
      {
        "id": "en_W4_L4_5",
        "archetypeId": "w4_gargoyle_diver",
        "x": 2786,
        "y": 226,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L4_6",
        "archetypeId": "w4_wraith_lantern",
        "x": 4607,
        "y": 226,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L4_7",
        "archetypeId": "w4_gloom_hound",
        "x": 2116,
        "y": 330,
        "patrolWidth": 100
      },
      {
        "id": "en_W4_L4_8",
        "archetypeId": "w4_gargoyle_diver",
        "x": 4359,
        "y": 226,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L4_9",
        "archetypeId": "w4_gargoyle_diver",
        "x": 3566,
        "y": 226,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L4_10",
        "archetypeId": "w4_gargoyle_diver",
        "x": 5128,
        "y": 226,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L4_11",
        "archetypeId": "w4_hex_weaver",
        "x": 730,
        "y": 314,
        "patrolWidth": 91
      },
      {
        "id": "en_W4_L4_12",
        "archetypeId": "w4_wraith_lantern",
        "x": 4868,
        "y": 226,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W4_L4_1",
        "x": 1058,
        "y": 302
      },
      {
        "id": "CP_W4_L4_2",
        "x": 1432,
        "y": 302
      },
      {
        "id": "CP_W4_L4_3",
        "x": 2953,
        "y": 302
      },
      {
        "id": "CP_W4_L4_4",
        "x": 3109,
        "y": 302
      },
      {
        "id": "CP_W4_L4_5",
        "x": 3880,
        "y": 302
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W4_L4_1",
        "kind": "crystal",
        "x": 538,
        "y": 361,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_2",
        "kind": "crystal",
        "x": 716,
        "y": 308,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_3",
        "kind": "crystal",
        "x": 1037,
        "y": 316,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_4",
        "kind": "crystal",
        "x": 1197,
        "y": 316,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_5",
        "kind": "crystal",
        "x": 1509,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_6",
        "kind": "crystal",
        "x": 1659,
        "y": 146,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_7",
        "kind": "crystal",
        "x": 1814,
        "y": 146,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_8",
        "kind": "crystal",
        "x": 1874,
        "y": 122,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_9",
        "kind": "crystal",
        "x": 1934,
        "y": 146,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_10",
        "kind": "crystal",
        "x": 2311,
        "y": 256,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_11",
        "kind": "crystal",
        "x": 2379,
        "y": 233,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_12",
        "kind": "crystal",
        "x": 2446,
        "y": 233,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_13",
        "kind": "crystal",
        "x": 2514,
        "y": 256,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_14",
        "kind": "crystal",
        "x": 3010,
        "y": 316,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_15",
        "kind": "crystal",
        "x": 3170,
        "y": 316,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_16",
        "kind": "crystal",
        "x": 3437,
        "y": 256,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_17",
        "kind": "crystal",
        "x": 3523,
        "y": 233,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_18",
        "kind": "crystal",
        "x": 3609,
        "y": 233,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_19",
        "kind": "crystal",
        "x": 3695,
        "y": 256,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_20",
        "kind": "crystal",
        "x": 4234,
        "y": 292,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_21",
        "kind": "crystal",
        "x": 4484,
        "y": 320,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_22",
        "kind": "crystal",
        "x": 4730,
        "y": 339,
        "value": 1
      },
      {
        "id": "cryst_W4_L4_23",
        "kind": "crystal",
        "x": 5006,
        "y": 305,
        "value": 1
      },
      {
        "id": "item_W4_L4_heal_5",
        "kind": "heal",
        "x": 1178,
        "y": 322,
        "amount": 35
      },
      {
        "id": "item_W4_L4_heal_x",
        "kind": "heal",
        "x": 1552,
        "y": 322,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W4_L4",
        "name": "Registro de Dark Fantasy #4",
        "lore": "Registro Medo #4 (provisório): Nem toda sombra é hostil; os registros preservam caminhos seguros nas alturas.",
        "x": 1874,
        "y": 142
      }
    ],
    "events": [
      "clear_W4-L4"
    ],
    "audio": {
      "world": "W4",
      "isBoss": false
    },
    "visual_theme": "W4",
    "goalPortal": {
      "x": 5925,
      "y": 288,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W4-L4.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W4_arch",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 2121,
        "y": 276
      },
      {
        "kind": "W4_brazier",
        "x": 2711,
        "y": 276
      },
      {
        "kind": "W4_arch",
        "x": 5300,
        "y": 276
      },
      {
        "kind": "W4_brazier",
        "x": 933,
        "y": 276
      },
      {
        "kind": "W4_brazier",
        "x": 1441,
        "y": 276
      },
      {
        "kind": "W4_arch",
        "x": 3854,
        "y": 276
      },
      {
        "kind": "W4_arch",
        "x": 1143,
        "y": 276
      },
      {
        "kind": "W4_arch",
        "x": 698,
        "y": 276
      },
      {
        "kind": "W4_brazier",
        "x": 3294,
        "y": 276
      },
      {
        "kind": "W4_arch",
        "x": 2936,
        "y": 276
      },
      {
        "kind": "W4_arch",
        "x": 3145,
        "y": 276
      },
      {
        "kind": "W4_brazier",
        "x": 1294,
        "y": 276
      },
      {
        "kind": "W4_arch",
        "x": 3967,
        "y": 276
      }
    ]
  },
  {
    "world_id": "W4",
    "level_id": "W4-L5",
    "title": "W4-L5 · Torre do Eclipse",
    "narrative_role": "Mundo 4 (Dark Fantasy — Medo): Clímax local de preparação antes do Guardião, com comporta de segurança, escudo tático e ritmo alto.",
    "primary_objective": "Recupere a Chave da Fortaleza, rompa as defesas e libere a Câmara do Guardião.",
    "secondary_objectives": [
      "Recupere o Registro de Dark Fantasy #5",
      "Alcance Rank S concluindo em até 100s com baixo dano"
    ],
    "mechanics_introduced": [
      "w4_hex_weaver",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "par_time_sec": 140,
    "bounds": {
      "width": 7082,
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
        "y": 402,
        "w": 153,
        "h": 218
      },
      {
        "x": 593,
        "y": 351,
        "w": 184,
        "h": 269
      },
      {
        "x": 777,
        "y": 349,
        "w": 190,
        "h": 271
      },
      {
        "x": 967,
        "y": 355,
        "w": 174,
        "h": 265
      },
      {
        "x": 1141,
        "y": 355,
        "w": 509,
        "h": 265
      },
      {
        "x": 1650,
        "y": 355,
        "w": 877,
        "h": 265
      },
      {
        "x": 3588,
        "y": 354,
        "w": 296,
        "h": 266
      },
      {
        "x": 3884,
        "y": 354,
        "w": 832,
        "h": 266
      },
      {
        "x": 4716,
        "y": 354,
        "w": 568,
        "h": 266
      },
      {
        "x": 5593,
        "y": 354,
        "w": 313,
        "h": 266
      },
      {
        "x": 6208,
        "y": 354,
        "w": 254,
        "h": 266
      },
      {
        "x": 6462,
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
        "x": 7062,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6604,
        "y": 0,
        "w": 40,
        "h": 224
      }
    ],
    "oneWay": [
      {
        "x": 1740,
        "y": 270,
        "w": 130,
        "h": 14
      },
      {
        "x": 1890,
        "y": 185,
        "w": 130,
        "h": 14
      },
      {
        "x": 2090,
        "y": 185,
        "w": 160,
        "h": 14
      },
      {
        "x": 3974,
        "y": 269,
        "w": 130,
        "h": 14
      },
      {
        "x": 4124,
        "y": 184,
        "w": 130,
        "h": 14
      },
      {
        "x": 4324,
        "y": 184,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 5346,
        "y": 346,
        "w": 96,
        "h": 16,
        "rangeX": 89,
        "rangeY": -24,
        "speed": 1.41
      },
      {
        "x": 5968,
        "y": 346,
        "w": 96,
        "h": 16,
        "rangeX": 82,
        "rangeY": -24,
        "speed": 1.41
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W4_L5_phasi_1",
        "kind": "phasing",
        "x": 2697,
        "y": 340,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0
      },
      {
        "id": "sp_W4_L5_phasi_2",
        "kind": "phasing",
        "x": 2990,
        "y": 340,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 0.9
      },
      {
        "id": "sp_W4_L5_phasi_3",
        "kind": "phasing",
        "x": 3279,
        "y": 342,
        "w": 112,
        "h": 16,
        "period": 3.8,
        "solidDuration": 2.2,
        "offset": 1.8
      }
    ],
    "energyGates": [
      {
        "x": 1380,
        "y": 243,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.16
      },
      {
        "x": 5020,
        "y": 242,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.1
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W4_L5",
        "keyId": "KEY_W4_L5",
        "x": 6612,
        "y": 224,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 1947,
        "y": 339,
        "w": 68,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2147,
        "y": 339,
        "w": 59,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2360,
        "y": 339,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2527,
        "y": 556,
        "w": 170,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2809,
        "y": 556,
        "w": 181,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3102,
        "y": 556,
        "w": 177,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3391,
        "y": 556,
        "w": 197,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4188,
        "y": 338,
        "w": 60,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4360,
        "y": 338,
        "w": 78,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4529,
        "y": 338,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5284,
        "y": 556,
        "w": 309,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 5906,
        "y": 556,
        "w": 302,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W4_L5_1",
        "archetypeId": "w4_hex_weaver",
        "x": 914,
        "y": 307,
        "patrolWidth": 120
      },
      {
        "id": "en_W4_L5_2",
        "archetypeId": "w4_gargoyle_diver",
        "x": 2900,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L5_3",
        "archetypeId": "w4_gloom_hound",
        "x": 2413,
        "y": 329,
        "patrolWidth": 100
      },
      {
        "id": "en_W4_L5_4",
        "archetypeId": "w4_gargoyle_diver",
        "x": 6057,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L5_5",
        "archetypeId": "w4_hex_weaver",
        "x": 6268,
        "y": 312,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L5_6",
        "archetypeId": "w4_hex_weaver",
        "x": 5154,
        "y": 312,
        "patrolWidth": 150
      },
      {
        "id": "en_W4_L5_7",
        "archetypeId": "w4_gloom_hound",
        "x": 4599,
        "y": 328,
        "patrolWidth": 100
      },
      {
        "id": "en_W4_L5_8",
        "archetypeId": "w4_gloom_hound",
        "x": 3838,
        "y": 328,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L5_9",
        "archetypeId": "w4_gloom_hound",
        "x": 1540,
        "y": 329,
        "patrolWidth": 150
      },
      {
        "id": "en_W4_L5_10",
        "archetypeId": "w4_wraith_lantern",
        "x": 3191,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L5_11",
        "archetypeId": "w4_wraith_lantern",
        "x": 3490,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L5_12",
        "archetypeId": "w4_gargoyle_diver",
        "x": 5439,
        "y": 224,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L5_13",
        "archetypeId": "w4_wraith_lantern",
        "x": 2612,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W4_L5_14",
        "archetypeId": "w4_thorn_knight",
        "x": 723,
        "y": 305,
        "patrolWidth": 114
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W4_L5_1",
        "x": 1037,
        "y": 301
      },
      {
        "id": "CP_W4_L5_2",
        "x": 1728,
        "y": 301
      },
      {
        "id": "CP_W4_L5_3",
        "x": 3719,
        "y": 300
      },
      {
        "id": "CP_W4_L5_4",
        "x": 3962,
        "y": 300
      },
      {
        "id": "CP_W4_L5_5",
        "x": 4983,
        "y": 300
      },
      {
        "id": "CP_W4_L5_6",
        "x": 5733,
        "y": 300
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W4_L5_1",
        "kind": "crystal",
        "x": 517,
        "y": 354,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_2",
        "kind": "crystal",
        "x": 685,
        "y": 303,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_3",
        "kind": "crystal",
        "x": 872,
        "y": 301,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_4",
        "kind": "crystal",
        "x": 1054,
        "y": 307,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_5",
        "kind": "crystal",
        "x": 1300,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_6",
        "kind": "crystal",
        "x": 1460,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_7",
        "kind": "crystal",
        "x": 1805,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_8",
        "kind": "crystal",
        "x": 1955,
        "y": 145,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_9",
        "kind": "crystal",
        "x": 2110,
        "y": 145,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_10",
        "kind": "crystal",
        "x": 2170,
        "y": 121,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_11",
        "kind": "crystal",
        "x": 2230,
        "y": 145,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_12",
        "kind": "crystal",
        "x": 2753,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_13",
        "kind": "crystal",
        "x": 3046,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_14",
        "kind": "crystal",
        "x": 3335,
        "y": 290,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_15",
        "kind": "crystal",
        "x": 4039,
        "y": 229,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_16",
        "kind": "crystal",
        "x": 4189,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_17",
        "kind": "crystal",
        "x": 4344,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_18",
        "kind": "crystal",
        "x": 4404,
        "y": 120,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_19",
        "kind": "crystal",
        "x": 4464,
        "y": 144,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_20",
        "kind": "crystal",
        "x": 4940,
        "y": 314,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_21",
        "kind": "crystal",
        "x": 5100,
        "y": 314,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_22",
        "kind": "crystal",
        "x": 5354,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_23",
        "kind": "crystal",
        "x": 5410,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_24",
        "kind": "crystal",
        "x": 5467,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_25",
        "kind": "crystal",
        "x": 5523,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_26",
        "kind": "crystal",
        "x": 5976,
        "y": 254,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_27",
        "kind": "crystal",
        "x": 6030,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_28",
        "kind": "crystal",
        "x": 6084,
        "y": 231,
        "value": 1
      },
      {
        "id": "cryst_W4_L5_29",
        "kind": "crystal",
        "x": 6138,
        "y": 254,
        "value": 1
      },
      {
        "id": "item_W4_L5_heal_6",
        "kind": "heal",
        "x": 1157,
        "y": 321,
        "amount": 35
      },
      {
        "id": "item_W4_L5_heal_x",
        "kind": "heal",
        "x": 1848,
        "y": 321,
        "amount": 35
      },
      {
        "id": "item_KEY_W4_L5",
        "kind": "key",
        "keyId": "KEY_W4_L5",
        "x": 1950,
        "y": 145
      },
      {
        "id": "shield_W4_L5",
        "kind": "shield",
        "x": 1800,
        "y": 230
      }
    ],
    "secrets": [
      {
        "id": "SEC_W4_L5",
        "name": "Registro de Dark Fantasy #5",
        "lore": "Registro Medo #5 (provisório): O Soberano das Sombras aguarda no Altar para o teste de coragem.",
        "x": 4404,
        "y": 140
      }
    ],
    "events": [
      "clear_W4-L5"
    ],
    "audio": {
      "world": "W4",
      "isBoss": false
    },
    "visual_theme": "W4",
    "goalPortal": {
      "x": 6942,
      "y": 286,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W4-L5.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W4_arch",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W4_brazier",
        "x": 899,
        "y": 269
      },
      {
        "kind": "W4_brazier",
        "x": 6365,
        "y": 274
      },
      {
        "kind": "W4_brazier",
        "x": 2459,
        "y": 275
      },
      {
        "kind": "W4_brazier",
        "x": 1020,
        "y": 275
      },
      {
        "kind": "W4_arch",
        "x": 3987,
        "y": 274
      },
      {
        "kind": "W4_arch",
        "x": 1203,
        "y": 275
      },
      {
        "kind": "W4_arch",
        "x": 5786,
        "y": 274
      },
      {
        "kind": "W4_brazier",
        "x": 1750,
        "y": 275
      },
      {
        "kind": "W4_brazier",
        "x": 3806,
        "y": 274
      },
      {
        "kind": "W4_brazier",
        "x": 5224,
        "y": 274
      },
      {
        "kind": "W4_arch",
        "x": 4760,
        "y": 274
      },
      {
        "kind": "W4_brazier",
        "x": 1399,
        "y": 275
      },
      {
        "kind": "W4_brazier",
        "x": 634,
        "y": 271
      },
      {
        "kind": "W4_arch",
        "x": 6253,
        "y": 274
      },
      {
        "kind": "W4_arch",
        "x": 5097,
        "y": 274
      }
    ]
  },
  {
    "world_id": "W4",
    "level_id": "W4-L6",
    "title": "W4-L6 · Altar do Guardião do Medo",
    "narrative_role": "Encontro culminante de Dark Fantasy: derrote o Guardião para recuperar o Fragmento de Medo e abrir o próximo mundo.",
    "primary_objective": "Derrote o Guardião de Dark Fantasy e recupere o Fragmento de Medo.",
    "secondary_objectives": [
      "Leia os telegraphs do Guardião",
      "Explore a janela de vulnerabilidade (+40% dano)"
    ],
    "mechanics_introduced": [
      "Encontro de Guardião: boss_w4_guardian"
    ],
    "mechanics_combined": [
      "Movimento evasivo + Dash",
      "Contra-ataque em vulnerabilidade",
      "Plataformas Espectrais Intermitentes e Pontes Instáveis"
    ],
    "par_time_sec": 100,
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
        "x": 180,
        "y": 355,
        "w": 160,
        "h": 14
      },
      {
        "x": 780,
        "y": 355,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [],
    "specialPlatforms": [
      {
        "id": "b_w4_phase",
        "kind": "phasing",
        "x": 470,
        "y": 305,
        "w": 180,
        "h": 16,
        "period": 4.2,
        "solidDuration": 2.6,
        "offset": 0
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [],
    "enemies": [],
    "checkpoints": [
      {
        "id": "CP_W4_L6_ARENA",
        "x": 110,
        "y": 416
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "item_W4_boss_heal",
        "kind": "heal",
        "x": 548,
        "y": 235,
        "amount": 40
      },
      {
        "id": "item_W4_boss_shield",
        "kind": "shield",
        "x": 225,
        "y": 325
      }
    ],
    "secrets": [],
    "events": [
      "boss_defeated_W4",
      "fragment_FRAG_MEDO"
    ],
    "granted_fragment": "FRAG_MEDO",
    "audio": {
      "world": "W4",
      "isBoss": true
    },
    "visual_theme": "W4",
    "goalPortal": {
      "x": 1015,
      "y": 402,
      "unlocked": false
    },
    "boss": {
      "id": "boss_w4_guardian",
      "x": 820,
      "y": 385,
      "arena": {
        "minX": 36,
        "maxX": 1084,
        "floorY": 470
      }
    },
    "completion_criteria": "Derrotar boss_w4_guardian e atravessar o portal com o Fragmento de Medo.",
    "qa_criteria": [
      "Arena dedicada com enquadramento Boss Framing da câmera",
      "3 fases de escalada funcionais",
      "Portal destrava ao derrotar o Guardião e desbloqueia cosmético do mundo"
    ],
    "props": [
      {
        "kind": "W4_arch",
        "x": 64,
        "y": 390
      },
      {
        "kind": "W4_brazier",
        "x": 972,
        "y": 390
      },
      {
        "kind": "W4_brazier",
        "x": 370,
        "y": 390
      },
      {
        "kind": "W4_arch",
        "x": 690,
        "y": 390
      }
    ]
  }
];
