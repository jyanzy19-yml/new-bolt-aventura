// Mundo 3: Cidade dos Segredos — Verdade (6 fases individualizadas com mecânica assinatura: Comportas Trancadas, Chaves de Acesso e Telhados Verticais)
export const WORLD_3_LEVELS = [
  {
    "world_id": "W3",
    "level_id": "W3-L1",
    "title": "W3-L1 · Becos de Névoa",
    "narrative_role": "Mundo 3 (Cidade dos Segredos — Verdade): Introdução do mundo, sua mecânica assinatura e os dois primeiros arquétipos locais.",
    "primary_objective": "Domine a mecânica do setor e alcance o Portal Temporal.",
    "secondary_objectives": [
      "Recupere o Registro de Cidade dos Segredos #1",
      "Alcance Rank S concluindo em até 65s com baixo dano"
    ],
    "mechanics_introduced": [
      "w3_clockwork_scout",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "par_time_sec": 80,
    "bounds": {
      "width": 3965,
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
        "y": 400,
        "w": 151,
        "h": 220
      },
      {
        "x": 591,
        "y": 349,
        "w": 174,
        "h": 271
      },
      {
        "x": 1162,
        "y": 349,
        "w": 283,
        "h": 271
      },
      {
        "x": 1445,
        "y": 349,
        "w": 527,
        "h": 271
      },
      {
        "x": 1972,
        "y": 349,
        "w": 871,
        "h": 271
      },
      {
        "x": 2843,
        "y": 349,
        "w": 502,
        "h": 271
      },
      {
        "x": 3345,
        "y": 349,
        "w": 600,
        "h": 271
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 3945,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 2062,
        "y": 264,
        "w": 130,
        "h": 14
      },
      {
        "x": 2212,
        "y": 179,
        "w": 130,
        "h": 14
      },
      {
        "x": 2412,
        "y": 179,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 827,
        "y": 341,
        "w": 96,
        "h": 16,
        "rangeX": 177,
        "rangeY": 24,
        "speed": 1.16
      }
    ],
    "specialPlatforms": [],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 765,
        "y": 556,
        "w": 397,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1709,
        "y": 257,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.7
      },
      {
        "x": 2265,
        "y": 333,
        "w": 80,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2476,
        "y": 333,
        "w": 56,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2653,
        "y": 333,
        "w": 70,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2996,
        "y": 333,
        "w": 58,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3122,
        "y": 333,
        "w": 59,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W3_L1_1",
        "archetypeId": "w3_clockwork_scout",
        "x": 1884,
        "y": 313,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L1_2",
        "archetypeId": "w3_clockwork_scout",
        "x": 1542,
        "y": 313,
        "patrolWidth": 90
      },
      {
        "id": "en_W3_L1_3",
        "archetypeId": "w3_clockwork_scout",
        "x": 2797,
        "y": 313,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L1_4",
        "archetypeId": "w3_clockwork_scout",
        "x": 3260,
        "y": 313,
        "patrolWidth": 100
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W3_L1_1",
        "x": 1287,
        "y": 295
      },
      {
        "id": "CP_W3_L1_2",
        "x": 2050,
        "y": 295
      },
      {
        "id": "CP_W3_L1_3",
        "x": 2911,
        "y": 295
      }
    ],
    "npcs": [
      {
        "id": "npc_w3_l1",
        "name": "Cronista Oculto (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Nesta cidade, portas seladas exigem Chaves de Acesso douradas escondidas nas plataformas elevadas.",
          "Explore sempre os níveis superiores antes de avançar para o setor final."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W3_L1_1",
        "kind": "crystal",
        "x": 516,
        "y": 352,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_2",
        "kind": "crystal",
        "x": 678,
        "y": 301,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_3",
        "kind": "crystal",
        "x": 835,
        "y": 249,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_4",
        "kind": "crystal",
        "x": 921,
        "y": 226,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_5",
        "kind": "crystal",
        "x": 1006,
        "y": 226,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_6",
        "kind": "crystal",
        "x": 1092,
        "y": 249,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_7",
        "kind": "crystal",
        "x": 1769,
        "y": 305,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_8",
        "kind": "crystal",
        "x": 2127,
        "y": 224,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_9",
        "kind": "crystal",
        "x": 2277,
        "y": 139,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_10",
        "kind": "crystal",
        "x": 2432,
        "y": 139,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_11",
        "kind": "crystal",
        "x": 2492,
        "y": 115,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_12",
        "kind": "crystal",
        "x": 2552,
        "y": 139,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_13",
        "kind": "crystal",
        "x": 2972,
        "y": 279,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_14",
        "kind": "crystal",
        "x": 3025,
        "y": 245,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_15",
        "kind": "crystal",
        "x": 3078,
        "y": 279,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_16",
        "kind": "crystal",
        "x": 3098,
        "y": 279,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_17",
        "kind": "crystal",
        "x": 3152,
        "y": 245,
        "value": 1
      },
      {
        "id": "cryst_W3_L1_18",
        "kind": "crystal",
        "x": 3205,
        "y": 279,
        "value": 1
      },
      {
        "id": "item_W3_L1_heal_2",
        "kind": "heal",
        "x": 1407,
        "y": 315,
        "amount": 35
      },
      {
        "id": "item_W3_L1_heal_x",
        "kind": "heal",
        "x": 2170,
        "y": 315,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W3_L1",
        "name": "Registro de Cidade dos Segredos #1",
        "lore": "Registro Verdade #1 (provisório): Relatórios urbanos citam anomalias temporais surgindo entre os becos chuvosos.",
        "x": 2492,
        "y": 135
      }
    ],
    "events": [
      "clear_W3-L1"
    ],
    "audio": {
      "world": "W3",
      "isBoss": false
    },
    "visual_theme": "W3",
    "goalPortal": {
      "x": 3825,
      "y": 281,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W3-L1.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W3_lamp",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 1375,
        "y": 269
      },
      {
        "kind": "W3_lamp",
        "x": 1530,
        "y": 269
      },
      {
        "kind": "W3_crate",
        "x": 685,
        "y": 269
      },
      {
        "kind": "W3_lamp",
        "x": 3216,
        "y": 269
      },
      {
        "kind": "W3_crate",
        "x": 2044,
        "y": 269
      },
      {
        "kind": "W3_crate",
        "x": 1875,
        "y": 269
      },
      {
        "kind": "W3_crate",
        "x": 1246,
        "y": 269
      },
      {
        "kind": "W3_crate",
        "x": 2765,
        "y": 269
      },
      {
        "kind": "W3_crate",
        "x": 2887,
        "y": 269
      }
    ]
  },
  {
    "world_id": "W3",
    "level_id": "W3-L2",
    "title": "W3-L2 · Telhados da Vigília",
    "narrative_role": "Mundo 3 (Cidade dos Segredos — Verdade): Expansão do vocabulário espacial com plataformas especiais, hazards e 3º arquétipo.",
    "primary_objective": "Atravesse as defesas expandidas e encontre a rota opcional do escudo.",
    "secondary_objectives": [
      "Recupere o Registro de Cidade dos Segredos #2",
      "Alcance Rank S concluindo em até 75s com baixo dano"
    ],
    "mechanics_introduced": [
      "w3_phantom_courier",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "par_time_sec": 95,
    "bounds": {
      "width": 4818,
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
        "w": 337,
        "h": 160
      },
      {
        "x": 777,
        "y": 460,
        "w": 596,
        "h": 160
      },
      {
        "x": 1688,
        "y": 460,
        "w": 302,
        "h": 160
      },
      {
        "x": 1990,
        "y": 460,
        "w": 585,
        "h": 160
      },
      {
        "x": 2575,
        "y": 460,
        "w": 984,
        "h": 160
      },
      {
        "x": 3925,
        "y": 460,
        "w": 273,
        "h": 160
      },
      {
        "x": 4198,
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
        "x": 4798,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4340,
        "y": 0,
        "w": 40,
        "h": 330
      }
    ],
    "oneWay": [
      {
        "x": 2665,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 2815,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 2965,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 3165,
        "y": 205,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1435,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 95,
        "rangeY": -24,
        "speed": 1.22
      },
      {
        "x": 3621,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 146,
        "rangeY": 0,
        "speed": 1.22
      }
    ],
    "specialPlatforms": [],
    "energyGates": [
      {
        "x": 1099,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.58
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W3_L2",
        "keyId": "KEY_W3_L2",
        "x": 4348,
        "y": 330,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 1373,
        "y": 556,
        "w": 315,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2283,
        "y": 368,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1
      },
      {
        "x": 2912,
        "y": 444,
        "w": 66,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3130,
        "y": 444,
        "w": 76,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3370,
        "y": 444,
        "w": 77,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3559,
        "y": 556,
        "w": 366,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W3_L2_1",
        "archetypeId": "w3_searchlight_drone",
        "x": 1266,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L2_2",
        "archetypeId": "w3_clockwork_scout",
        "x": 2040,
        "y": 424,
        "patrolWidth": 90
      },
      {
        "id": "en_W3_L2_3",
        "archetypeId": "w3_clockwork_scout",
        "x": 2513,
        "y": 424,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L2_4",
        "archetypeId": "w3_searchlight_drone",
        "x": 1531,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L2_5",
        "archetypeId": "w3_searchlight_drone",
        "x": 3742,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L2_6",
        "archetypeId": "w3_phantom_courier",
        "x": 4042,
        "y": 422,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L2_7",
        "archetypeId": "w3_phantom_courier",
        "x": 3470,
        "y": 422,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L2_8",
        "archetypeId": "w3_phantom_courier",
        "x": 725,
        "y": 422,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W3_L2_1",
        "x": 845,
        "y": 406
      },
      {
        "id": "CP_W3_L2_2",
        "x": 1822,
        "y": 406
      },
      {
        "id": "CP_W3_L2_3",
        "x": 2266,
        "y": 406
      },
      {
        "id": "CP_W3_L2_4",
        "x": 2653,
        "y": 406
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W3_L2_1",
        "kind": "crystal",
        "x": 500,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_2",
        "kind": "crystal",
        "x": 572,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_3",
        "kind": "crystal",
        "x": 645,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_4",
        "kind": "crystal",
        "x": 717,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_5",
        "kind": "crystal",
        "x": 1019,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_6",
        "kind": "crystal",
        "x": 1179,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_7",
        "kind": "crystal",
        "x": 1443,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_8",
        "kind": "crystal",
        "x": 1501,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_9",
        "kind": "crystal",
        "x": 1560,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_10",
        "kind": "crystal",
        "x": 1618,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_11",
        "kind": "crystal",
        "x": 2343,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_12",
        "kind": "crystal",
        "x": 2730,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_13",
        "kind": "crystal",
        "x": 2880,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_14",
        "kind": "crystal",
        "x": 3030,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_15",
        "kind": "crystal",
        "x": 3185,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_16",
        "kind": "crystal",
        "x": 3245,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_17",
        "kind": "crystal",
        "x": 3305,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_18",
        "kind": "crystal",
        "x": 3629,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_19",
        "kind": "crystal",
        "x": 3704,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_20",
        "kind": "crystal",
        "x": 3780,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W3_L2_21",
        "kind": "crystal",
        "x": 3855,
        "y": 360,
        "value": 1
      },
      {
        "id": "item_W3_L2_heal_2",
        "kind": "heal",
        "x": 965,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W3_L2_heal_x",
        "kind": "heal",
        "x": 1942,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_KEY_W3_L2",
        "kind": "key",
        "keyId": "KEY_W3_L2",
        "x": 3025,
        "y": 165
      },
      {
        "id": "shield_W3_L2",
        "kind": "shield",
        "x": 2875,
        "y": 250
      }
    ],
    "secrets": [
      {
        "id": "SEC_W3_L2",
        "name": "Registro de Cidade dos Segredos #2",
        "lore": "Registro Verdade #2 (provisório): Drones de vigilância foram reprogramados para selar os telhados da cidade.",
        "x": 3245,
        "y": 161
      }
    ],
    "events": [
      "clear_W3-L2"
    ],
    "audio": {
      "world": "W3",
      "isBoss": false
    },
    "visual_theme": "W3",
    "goalPortal": {
      "x": 4678,
      "y": 392,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W3-L2.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W3_lamp",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 2712,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 1310,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 4098,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 1198,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 2056,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 673,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 2441,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 3963,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 3481,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 828,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 1924,
        "y": 380
      }
    ]
  },
  {
    "world_id": "W3",
    "level_id": "W3-L3",
    "title": "W3-L3 · Subsolo das Chaves",
    "narrative_role": "Mundo 3 (Cidade dos Segredos — Verdade): Exploração vertical com chave de acesso, comporta trancada, relíquia elevada e 4º arquétipo.",
    "primary_objective": "Encontre a Chave de Acesso nas rotas elevadas para destravar a comporta e avançar.",
    "secondary_objectives": [
      "Recupere o Registro de Cidade dos Segredos #3",
      "Alcance Rank S concluindo em até 85s com baixo dano"
    ],
    "mechanics_introduced": [
      "w3_searchlight_drone",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "par_time_sec": 105,
    "bounds": {
      "width": 5634,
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
        "w": 481,
        "h": 160
      },
      {
        "x": 921,
        "y": 460,
        "w": 683,
        "h": 160
      },
      {
        "x": 1604,
        "y": 460,
        "w": 1021,
        "h": 160
      },
      {
        "x": 2975,
        "y": 460,
        "w": 320,
        "h": 160
      },
      {
        "x": 3295,
        "y": 460,
        "w": 556,
        "h": 160
      },
      {
        "x": 3851,
        "y": 460,
        "w": 540,
        "h": 160
      },
      {
        "x": 4699,
        "y": 460,
        "w": 315,
        "h": 160
      },
      {
        "x": 5014,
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
        "x": 5614,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5156,
        "y": 0,
        "w": 40,
        "h": 330
      }
    ],
    "oneWay": [
      {
        "x": 1031,
        "y": 352,
        "w": 170,
        "h": 14
      },
      {
        "x": 1314,
        "y": 352,
        "w": 170,
        "h": 14
      },
      {
        "x": 1188,
        "y": 264,
        "w": 150,
        "h": 14
      },
      {
        "x": 1694,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 1844,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 1994,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 2194,
        "y": 205,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 2687,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 130,
        "rangeY": 24,
        "speed": 1.27
      },
      {
        "x": 4453,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 88,
        "rangeY": 16,
        "speed": 1.27
      }
    ],
    "specialPlatforms": [],
    "energyGates": [
      {
        "x": 4117,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.88
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W3_L3",
        "keyId": "KEY_W3_L3",
        "x": 5164,
        "y": 330,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 582,
        "y": 444,
        "w": 66,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 682,
        "y": 444,
        "w": 59,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 761,
        "y": 444,
        "w": 56,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1950,
        "y": 444,
        "w": 72,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2170,
        "y": 444,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2625,
        "y": 556,
        "w": 350,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3573,
        "y": 368,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 0.3
      },
      {
        "x": 4391,
        "y": 556,
        "w": 308,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W3_L3_1",
        "archetypeId": "w3_vault_enforcer",
        "x": 1454,
        "y": 416,
        "patrolWidth": 150
      },
      {
        "id": "en_W3_L3_2",
        "archetypeId": "w3_phantom_courier",
        "x": 4853,
        "y": 422,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L3_3",
        "archetypeId": "w3_searchlight_drone",
        "x": 3370,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L3_4",
        "archetypeId": "w3_vault_enforcer",
        "x": 4256,
        "y": 416,
        "patrolWidth": 150
      },
      {
        "id": "en_W3_L3_5",
        "archetypeId": "w3_clockwork_scout",
        "x": 2540,
        "y": 424,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L3_6",
        "archetypeId": "w3_searchlight_drone",
        "x": 4545,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L3_7",
        "archetypeId": "w3_clockwork_scout",
        "x": 850,
        "y": 424,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L3_8",
        "archetypeId": "w3_vault_enforcer",
        "x": 3766,
        "y": 416,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L3_9",
        "archetypeId": "w3_searchlight_drone",
        "x": 2800,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L3_10",
        "archetypeId": "w3_phantom_courier",
        "x": 1087,
        "y": 422,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W3_L3_1",
        "x": 1246,
        "y": 406
      },
      {
        "id": "CP_W3_L3_2",
        "x": 1682,
        "y": 406
      },
      {
        "id": "CP_W3_L3_3",
        "x": 3118,
        "y": 406
      },
      {
        "id": "CP_W3_L3_4",
        "x": 3919,
        "y": 406
      },
      {
        "id": "CP_W3_L3_5",
        "x": 4104,
        "y": 406
      }
    ],
    "npcs": [
      {
        "id": "npc_w3_l3",
        "name": "Cronista Oculto (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Você está na metade de Cidade dos Segredos. O tema 'Verdade' deste setor recompensa quem explora as rotas superiores.",
          "Colete os Registros de Memória e fortaleça sua leitura para o Guardião em W3-L6."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W3_L3_1",
        "kind": "crystal",
        "x": 558,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_2",
        "kind": "crystal",
        "x": 615,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_3",
        "kind": "crystal",
        "x": 672,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_4",
        "kind": "crystal",
        "x": 658,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_5",
        "kind": "crystal",
        "x": 712,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_6",
        "kind": "crystal",
        "x": 765,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_7",
        "kind": "crystal",
        "x": 737,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_8",
        "kind": "crystal",
        "x": 789,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_9",
        "kind": "crystal",
        "x": 841,
        "y": 390,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_10",
        "kind": "crystal",
        "x": 1051,
        "y": 310,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_11",
        "kind": "crystal",
        "x": 1116,
        "y": 300,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_12",
        "kind": "crystal",
        "x": 1181,
        "y": 310,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_13",
        "kind": "crystal",
        "x": 1759,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_14",
        "kind": "crystal",
        "x": 1909,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_15",
        "kind": "crystal",
        "x": 2059,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_16",
        "kind": "crystal",
        "x": 2214,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_17",
        "kind": "crystal",
        "x": 2274,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_18",
        "kind": "crystal",
        "x": 2334,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_19",
        "kind": "crystal",
        "x": 2695,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_20",
        "kind": "crystal",
        "x": 2765,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_21",
        "kind": "crystal",
        "x": 2835,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_22",
        "kind": "crystal",
        "x": 2905,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_23",
        "kind": "crystal",
        "x": 3633,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_24",
        "kind": "crystal",
        "x": 4037,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_25",
        "kind": "crystal",
        "x": 4197,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_26",
        "kind": "crystal",
        "x": 4461,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_27",
        "kind": "crystal",
        "x": 4517,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_28",
        "kind": "crystal",
        "x": 4573,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W3_L3_29",
        "kind": "crystal",
        "x": 4629,
        "y": 360,
        "value": 1
      },
      {
        "id": "item_W3_L3_heal_5",
        "kind": "heal",
        "x": 1366,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W3_L3_heal_x",
        "kind": "heal",
        "x": 1802,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_KEY_W3_L3",
        "kind": "key",
        "keyId": "KEY_W3_L3",
        "x": 2054,
        "y": 165
      }
    ],
    "secrets": [
      {
        "id": "SEC_W3_L3",
        "name": "Registro de Cidade dos Segredos #3",
        "lore": "Registro Verdade #3 (provisório): Chaves cifradas nas rotas superiores liberam comportas de segurança seladas.",
        "x": 2274,
        "y": 161
      }
    ],
    "events": [
      "clear_W3-L3"
    ],
    "audio": {
      "world": "W3",
      "isBoss": false
    },
    "visual_theme": "W3",
    "goalPortal": {
      "x": 5494,
      "y": 392,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W3-L3.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W3_lamp",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 3902,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 3224,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 1205,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 4301,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 4856,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 1712,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 813,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 4033,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 3713,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 3061,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 3377,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 2553,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 3583,
        "y": 380
      }
    ]
  },
  {
    "world_id": "W3",
    "level_id": "W3-L4",
    "title": "W3-L4 · Relojoaria Cifrada",
    "narrative_role": "Mundo 3 (Cidade dos Segredos — Verdade): Combinação de plataformas especiais do mundo, portões temporizados e todos os 5 arquétipos.",
    "primary_objective": "Sincronize Dash, plataformas especiais e arsenal para cruzar o setor combinado.",
    "secondary_objectives": [
      "Recupere o Registro de Cidade dos Segredos #4",
      "Alcance Rank S concluindo em até 90s com baixo dano"
    ],
    "mechanics_introduced": [
      "w3_vault_enforcer",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "par_time_sec": 105,
    "bounds": {
      "width": 5425,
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
        "y": 415,
        "w": 168,
        "h": 205
      },
      {
        "x": 608,
        "y": 361,
        "w": 220,
        "h": 259
      },
      {
        "x": 1210,
        "y": 361,
        "w": 316,
        "h": 259
      },
      {
        "x": 1526,
        "y": 361,
        "w": 565,
        "h": 259
      },
      {
        "x": 2481,
        "y": 361,
        "w": 317,
        "h": 259
      },
      {
        "x": 2798,
        "y": 361,
        "w": 618,
        "h": 259
      },
      {
        "x": 3416,
        "y": 361,
        "w": 497,
        "h": 259
      },
      {
        "x": 3913,
        "y": 361,
        "w": 892,
        "h": 259
      },
      {
        "x": 4805,
        "y": 361,
        "w": 600,
        "h": 259
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5405,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4947,
        "y": 0,
        "w": 40,
        "h": 231
      }
    ],
    "oneWay": [
      {
        "x": 4003,
        "y": 276,
        "w": 130,
        "h": 14
      },
      {
        "x": 4153,
        "y": 191,
        "w": 130,
        "h": 14
      },
      {
        "x": 4353,
        "y": 191,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 890,
        "y": 353,
        "w": 96,
        "h": 16,
        "rangeX": 162,
        "rangeY": 16,
        "speed": 1.33
      },
      {
        "x": 2153,
        "y": 353,
        "w": 96,
        "h": 16,
        "rangeX": 170,
        "rangeY": 16,
        "speed": 1.33
      }
    ],
    "specialPlatforms": [],
    "energyGates": [
      {
        "x": 1819,
        "y": 249,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.23
      },
      {
        "x": 3634,
        "y": 249,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.77
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W3_L4",
        "keyId": "KEY_W3_L4",
        "x": 4955,
        "y": 231,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 828,
        "y": 556,
        "w": 382,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2091,
        "y": 556,
        "w": 390,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3014,
        "y": 269,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.8
      },
      {
        "x": 3200,
        "y": 269,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 0.9
      },
      {
        "x": 4230,
        "y": 345,
        "w": 79,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4434,
        "y": 345,
        "w": 65,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4615,
        "y": 345,
        "w": 78,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W3_L4_1",
        "archetypeId": "w3_searchlight_drone",
        "x": 2286,
        "y": 231,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L4_2",
        "archetypeId": "w3_searchlight_drone",
        "x": 2657,
        "y": 231,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L4_3",
        "archetypeId": "w3_vault_enforcer",
        "x": 3790,
        "y": 317,
        "patrolWidth": 150
      },
      {
        "id": "en_W3_L4_4",
        "archetypeId": "w3_phantom_courier",
        "x": 3346,
        "y": 323,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L4_5",
        "archetypeId": "w3_searchlight_drone",
        "x": 2021,
        "y": 231,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L4_6",
        "archetypeId": "w3_searchlight_drone",
        "x": 1019,
        "y": 231,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L4_7",
        "archetypeId": "w3_clockwork_scout",
        "x": 2902,
        "y": 325,
        "patrolWidth": 90
      },
      {
        "id": "en_W3_L4_8",
        "archetypeId": "w3_phantom_courier",
        "x": 770,
        "y": 323,
        "patrolWidth": 150
      },
      {
        "id": "en_W3_L4_9",
        "archetypeId": "w3_searchlight_drone",
        "x": 1481,
        "y": 231,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L4_10",
        "archetypeId": "w3_phantom_courier",
        "x": 4684,
        "y": 323,
        "patrolWidth": 100
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W3_L4_1",
        "x": 1351,
        "y": 307
      },
      {
        "id": "CP_W3_L4_2",
        "x": 1792,
        "y": 307
      },
      {
        "id": "CP_W3_L4_3",
        "x": 3090,
        "y": 307
      },
      {
        "id": "CP_W3_L4_4",
        "x": 3991,
        "y": 307
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W3_L4_1",
        "kind": "crystal",
        "x": 524,
        "y": 367,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_2",
        "kind": "crystal",
        "x": 718,
        "y": 313,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_3",
        "kind": "crystal",
        "x": 898,
        "y": 261,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_4",
        "kind": "crystal",
        "x": 979,
        "y": 238,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_5",
        "kind": "crystal",
        "x": 1059,
        "y": 238,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_6",
        "kind": "crystal",
        "x": 1140,
        "y": 261,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_7",
        "kind": "crystal",
        "x": 1739,
        "y": 321,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_8",
        "kind": "crystal",
        "x": 1899,
        "y": 321,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_9",
        "kind": "crystal",
        "x": 2161,
        "y": 261,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_10",
        "kind": "crystal",
        "x": 2244,
        "y": 238,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_11",
        "kind": "crystal",
        "x": 2328,
        "y": 238,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_12",
        "kind": "crystal",
        "x": 2411,
        "y": 261,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_13",
        "kind": "crystal",
        "x": 3074,
        "y": 317,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_14",
        "kind": "crystal",
        "x": 3260,
        "y": 317,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_15",
        "kind": "crystal",
        "x": 3554,
        "y": 321,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_16",
        "kind": "crystal",
        "x": 3714,
        "y": 321,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_17",
        "kind": "crystal",
        "x": 4068,
        "y": 236,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_18",
        "kind": "crystal",
        "x": 4218,
        "y": 151,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_19",
        "kind": "crystal",
        "x": 4373,
        "y": 151,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_20",
        "kind": "crystal",
        "x": 4433,
        "y": 127,
        "value": 1
      },
      {
        "id": "cryst_W3_L4_21",
        "kind": "crystal",
        "x": 4493,
        "y": 151,
        "value": 1
      },
      {
        "id": "item_W3_L4_heal_5",
        "kind": "heal",
        "x": 1471,
        "y": 327,
        "amount": 35
      },
      {
        "id": "item_W3_L4_heal_x",
        "kind": "heal",
        "x": 1912,
        "y": 327,
        "amount": 35
      },
      {
        "id": "item_KEY_W3_L4",
        "kind": "key",
        "keyId": "KEY_W3_L4",
        "x": 4213,
        "y": 151
      },
      {
        "id": "shield_W3_L4",
        "kind": "shield",
        "x": 4063,
        "y": 236
      }
    ],
    "secrets": [
      {
        "id": "SEC_W3_L4",
        "name": "Registro de Cidade dos Segredos #4",
        "lore": "Registro Verdade #4 (provisório): Os arquivos da Relojoaria apontam o Arquiteto como mentor da ordem rígida.",
        "x": 4433,
        "y": 147
      }
    ],
    "events": [
      "clear_W3-L4"
    ],
    "audio": {
      "world": "W3",
      "isBoss": false
    },
    "visual_theme": "W3",
    "goalPortal": {
      "x": 5285,
      "y": 293,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W3-L4.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W3_lamp",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 3299,
        "y": 281
      },
      {
        "kind": "W3_lamp",
        "x": 666,
        "y": 281
      },
      {
        "kind": "W3_crate",
        "x": 1436,
        "y": 281
      },
      {
        "kind": "W3_crate",
        "x": 2836,
        "y": 281
      },
      {
        "kind": "W3_lamp",
        "x": 1633,
        "y": 281
      },
      {
        "kind": "W3_lamp",
        "x": 3540,
        "y": 281
      },
      {
        "kind": "W3_crate",
        "x": 1920,
        "y": 281
      },
      {
        "kind": "W3_lamp",
        "x": 3808,
        "y": 281
      },
      {
        "kind": "W3_crate",
        "x": 4708,
        "y": 281
      },
      {
        "kind": "W3_lamp",
        "x": 3669,
        "y": 281
      },
      {
        "kind": "W3_lamp",
        "x": 2717,
        "y": 281
      },
      {
        "kind": "W3_crate",
        "x": 3961,
        "y": 281
      },
      {
        "kind": "W3_lamp",
        "x": 2580,
        "y": 281
      }
    ]
  },
  {
    "world_id": "W3",
    "level_id": "W3-L5",
    "title": "W3-L5 · Cofre Central da Verdade",
    "narrative_role": "Mundo 3 (Cidade dos Segredos — Verdade): Clímax local de preparação antes do Guardião, com comporta de segurança, escudo tático e ritmo alto.",
    "primary_objective": "Recupere a Chave da Fortaleza, rompa as defesas e libere a Câmara do Guardião.",
    "secondary_objectives": [
      "Recupere o Registro de Cidade dos Segredos #5",
      "Alcance Rank S concluindo em até 100s com baixo dano"
    ],
    "mechanics_introduced": [
      "w3_cipher_mortar",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "par_time_sec": 120,
    "bounds": {
      "width": 6281,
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
        "w": 161,
        "h": 218
      },
      {
        "x": 601,
        "y": 353,
        "w": 170,
        "h": 267
      },
      {
        "x": 1078,
        "y": 353,
        "w": 297,
        "h": 267
      },
      {
        "x": 1375,
        "y": 353,
        "w": 837,
        "h": 267
      },
      {
        "x": 2527,
        "y": 353,
        "w": 247,
        "h": 267
      },
      {
        "x": 2774,
        "y": 353,
        "w": 830,
        "h": 267
      },
      {
        "x": 3604,
        "y": 353,
        "w": 517,
        "h": 267
      },
      {
        "x": 4121,
        "y": 353,
        "w": 573,
        "h": 267
      },
      {
        "x": 4694,
        "y": 353,
        "w": 552,
        "h": 267
      },
      {
        "x": 5420,
        "y": 368,
        "w": 241,
        "h": 252
      },
      {
        "x": 5661,
        "y": 368,
        "w": 600,
        "h": 252
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6261,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5803,
        "y": 0,
        "w": 40,
        "h": 238
      }
    ],
    "oneWay": [
      {
        "x": 1465,
        "y": 268,
        "w": 130,
        "h": 14
      },
      {
        "x": 1615,
        "y": 183,
        "w": 130,
        "h": 14
      },
      {
        "x": 1815,
        "y": 183,
        "w": 160,
        "h": 14
      },
      {
        "x": 2864,
        "y": 268,
        "w": 130,
        "h": 14
      },
      {
        "x": 3014,
        "y": 183,
        "w": 130,
        "h": 14
      },
      {
        "x": 3214,
        "y": 183,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 833,
        "y": 345,
        "w": 96,
        "h": 16,
        "rangeX": 87,
        "rangeY": -24,
        "speed": 1.38
      },
      {
        "x": 2274,
        "y": 345,
        "w": 96,
        "h": 16,
        "rangeX": 95,
        "rangeY": -12,
        "speed": 1.38
      }
    ],
    "specialPlatforms": [],
    "energyGates": [
      {
        "x": 3840,
        "y": 241,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.71
      },
      {
        "x": 4943,
        "y": 241,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.91
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W3_L5",
        "keyId": "KEY_W3_L5",
        "x": 5811,
        "y": 238,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 771,
        "y": 556,
        "w": 307,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1668,
        "y": 337,
        "w": 73,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1844,
        "y": 337,
        "w": 77,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2050,
        "y": 337,
        "w": 69,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2212,
        "y": 556,
        "w": 315,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3057,
        "y": 337,
        "w": 60,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3238,
        "y": 337,
        "w": 67,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3424,
        "y": 337,
        "w": 80,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4322,
        "y": 261,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 2
      },
      {
        "x": 4493,
        "y": 261,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 0.9
      },
      {
        "x": 5246,
        "y": 556,
        "w": 174,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W3_L5_1",
        "archetypeId": "w3_phantom_courier",
        "x": 3516,
        "y": 315,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L5_2",
        "archetypeId": "w3_phantom_courier",
        "x": 1434,
        "y": 315,
        "patrolWidth": 130
      },
      {
        "id": "en_W3_L5_3",
        "archetypeId": "w3_cipher_mortar",
        "x": 4640,
        "y": 321,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L5_4",
        "archetypeId": "w3_clockwork_scout",
        "x": 2151,
        "y": 317,
        "patrolWidth": 100
      },
      {
        "id": "en_W3_L5_5",
        "archetypeId": "w3_searchlight_drone",
        "x": 2370,
        "y": 223,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L5_6",
        "archetypeId": "w3_clockwork_scout",
        "x": 5172,
        "y": 317,
        "patrolWidth": 150
      },
      {
        "id": "en_W3_L5_7",
        "archetypeId": "w3_searchlight_drone",
        "x": 925,
        "y": 223,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L5_8",
        "archetypeId": "w3_cipher_mortar",
        "x": 4062,
        "y": 321,
        "patrolWidth": 150
      },
      {
        "id": "en_W3_L5_9",
        "archetypeId": "w3_searchlight_drone",
        "x": 5333,
        "y": 223,
        "patrolWidth": 180
      },
      {
        "id": "en_W3_L5_10",
        "archetypeId": "w3_clockwork_scout",
        "x": 5555,
        "y": 332,
        "patrolWidth": 171
      },
      {
        "id": "en_W3_L5_11",
        "archetypeId": "w3_vault_enforcer",
        "x": 722,
        "y": 309,
        "patrolWidth": 100
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W3_L5_1",
        "x": 1210,
        "y": 299
      },
      {
        "id": "CP_W3_L5_2",
        "x": 2634,
        "y": 299
      },
      {
        "id": "CP_W3_L5_3",
        "x": 2852,
        "y": 299
      },
      {
        "id": "CP_W3_L5_4",
        "x": 4189,
        "y": 299
      },
      {
        "id": "CP_W3_L5_5",
        "x": 4953,
        "y": 299
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W3_L5_1",
        "kind": "crystal",
        "x": 521,
        "y": 354,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_2",
        "kind": "crystal",
        "x": 686,
        "y": 305,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_3",
        "kind": "crystal",
        "x": 841,
        "y": 253,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_4",
        "kind": "crystal",
        "x": 897,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_5",
        "kind": "crystal",
        "x": 952,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_6",
        "kind": "crystal",
        "x": 1008,
        "y": 253,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_7",
        "kind": "crystal",
        "x": 1530,
        "y": 228,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_8",
        "kind": "crystal",
        "x": 1680,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_9",
        "kind": "crystal",
        "x": 1835,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_10",
        "kind": "crystal",
        "x": 1895,
        "y": 119,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_11",
        "kind": "crystal",
        "x": 1955,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_12",
        "kind": "crystal",
        "x": 2282,
        "y": 253,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_13",
        "kind": "crystal",
        "x": 2340,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_14",
        "kind": "crystal",
        "x": 2399,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_15",
        "kind": "crystal",
        "x": 2457,
        "y": 253,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_16",
        "kind": "crystal",
        "x": 2929,
        "y": 228,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_17",
        "kind": "crystal",
        "x": 3079,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_18",
        "kind": "crystal",
        "x": 3234,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_19",
        "kind": "crystal",
        "x": 3294,
        "y": 119,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_20",
        "kind": "crystal",
        "x": 3354,
        "y": 143,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_21",
        "kind": "crystal",
        "x": 3760,
        "y": 313,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_22",
        "kind": "crystal",
        "x": 3920,
        "y": 313,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_23",
        "kind": "crystal",
        "x": 4382,
        "y": 309,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_24",
        "kind": "crystal",
        "x": 4553,
        "y": 309,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_25",
        "kind": "crystal",
        "x": 4863,
        "y": 313,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_26",
        "kind": "crystal",
        "x": 5023,
        "y": 313,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_27",
        "kind": "crystal",
        "x": 5226,
        "y": 289,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_28",
        "kind": "crystal",
        "x": 5333,
        "y": 249,
        "value": 1
      },
      {
        "id": "cryst_W3_L5_29",
        "kind": "crystal",
        "x": 5440,
        "y": 289,
        "value": 1
      },
      {
        "id": "item_W3_L5_heal_6",
        "kind": "heal",
        "x": 1330,
        "y": 319,
        "amount": 35
      },
      {
        "id": "item_W3_L5_heal_x",
        "kind": "heal",
        "x": 2754,
        "y": 319,
        "amount": 35
      },
      {
        "id": "item_KEY_W3_L5",
        "kind": "key",
        "keyId": "KEY_W3_L5",
        "x": 1675,
        "y": 143
      }
    ],
    "secrets": [
      {
        "id": "SEC_W3_L5",
        "name": "Registro de Cidade dos Segredos #5",
        "lore": "Registro Verdade #5 (provisório): O Oráculo Cifrado testa quem busca o Fragmento da Verdade.",
        "x": 3294,
        "y": 139
      }
    ],
    "events": [
      "clear_W3-L5"
    ],
    "audio": {
      "world": "W3",
      "isBoss": false
    },
    "visual_theme": "W3",
    "goalPortal": {
      "x": 6141,
      "y": 300,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W3-L5.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W3_lamp",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W3_crate",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W3_lamp",
        "x": 1420,
        "y": 273
      },
      {
        "kind": "W3_crate",
        "x": 2880,
        "y": 273
      },
      {
        "kind": "W3_lamp",
        "x": 4152,
        "y": 273
      },
      {
        "kind": "W3_crate",
        "x": 4562,
        "y": 273
      },
      {
        "kind": "W3_lamp",
        "x": 2640,
        "y": 273
      },
      {
        "kind": "W3_lamp",
        "x": 4004,
        "y": 273
      },
      {
        "kind": "W3_crate",
        "x": 3484,
        "y": 273
      },
      {
        "kind": "W3_lamp",
        "x": 3682,
        "y": 273
      },
      {
        "kind": "W3_lamp",
        "x": 5510,
        "y": 288
      },
      {
        "kind": "W3_lamp",
        "x": 4905,
        "y": 273
      },
      {
        "kind": "W3_lamp",
        "x": 2151,
        "y": 273
      },
      {
        "kind": "W3_lamp",
        "x": 690,
        "y": 273
      },
      {
        "kind": "W3_lamp",
        "x": 4794,
        "y": 273
      },
      {
        "kind": "W3_crate",
        "x": 5136,
        "y": 273
      },
      {
        "kind": "W3_lamp",
        "x": 1252,
        "y": 273
      }
    ]
  },
  {
    "world_id": "W3",
    "level_id": "W3-L6",
    "title": "W3-L6 · Tribunal do Guardião da Verdade",
    "narrative_role": "Encontro culminante de Cidade dos Segredos: derrote o Guardião para recuperar o Fragmento de Verdade e abrir o próximo mundo.",
    "primary_objective": "Derrote o Guardião de Cidade dos Segredos e recupere o Fragmento de Verdade.",
    "secondary_objectives": [
      "Leia os telegraphs do Guardião",
      "Explore a janela de vulnerabilidade (+40% dano)"
    ],
    "mechanics_introduced": [
      "Encontro de Guardião: boss_w3_guardian"
    ],
    "mechanics_combined": [
      "Movimento evasivo + Dash",
      "Contra-ataque em vulnerabilidade",
      "Comportas Trancadas, Chaves de Acesso e Telhados Verticais"
    ],
    "par_time_sec": 95,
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
        "x": 140,
        "y": 345,
        "w": 150,
        "h": 14
      },
      {
        "x": 830,
        "y": 345,
        "w": 150,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 420,
        "y": 330,
        "w": 110,
        "h": 14,
        "rangeX": 170,
        "rangeY": 0,
        "speed": 1.3
      }
    ],
    "specialPlatforms": [],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [],
    "enemies": [],
    "checkpoints": [
      {
        "id": "CP_W3_L6_ARENA",
        "x": 110,
        "y": 416
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "item_W3_boss_heal",
        "kind": "heal",
        "x": 548,
        "y": 235,
        "amount": 40
      },
      {
        "id": "item_W3_boss_shield",
        "kind": "shield",
        "x": 225,
        "y": 325
      }
    ],
    "secrets": [],
    "events": [
      "boss_defeated_W3",
      "fragment_FRAG_VERDADE"
    ],
    "granted_fragment": "FRAG_VERDADE",
    "audio": {
      "world": "W3",
      "isBoss": true
    },
    "visual_theme": "W3",
    "goalPortal": {
      "x": 1015,
      "y": 402,
      "unlocked": false
    },
    "boss": {
      "id": "boss_w3_guardian",
      "x": 820,
      "y": 385,
      "arena": {
        "minX": 36,
        "maxX": 1084,
        "floorY": 470
      }
    },
    "completion_criteria": "Derrotar boss_w3_guardian e atravessar o portal com o Fragmento de Verdade.",
    "qa_criteria": [
      "Arena dedicada com enquadramento Boss Framing da câmera",
      "3 fases de escalada funcionais",
      "Portal destrava ao derrotar o Guardião e desbloqueia cosmético do mundo"
    ],
    "props": [
      {
        "kind": "W3_lamp",
        "x": 64,
        "y": 390
      },
      {
        "kind": "W3_crate",
        "x": 972,
        "y": 390
      },
      {
        "kind": "W3_crate",
        "x": 370,
        "y": 390
      },
      {
        "kind": "W3_lamp",
        "x": 690,
        "y": 390
      }
    ]
  }
];
