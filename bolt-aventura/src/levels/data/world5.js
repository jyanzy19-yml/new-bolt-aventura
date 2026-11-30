// Mundo 5: Reino Medieval do Pôr do Sol — Luz (6 fases individualizadas com mecânica assinatura: Molas Luminosas do Crepúsculo e Bastiões Altos)
export const WORLD_5_LEVELS = [
  {
    "world_id": "W5",
    "level_id": "W5-L1",
    "title": "W5-L1 · Muralha Dourada",
    "narrative_role": "Mundo 5 (Reino Medieval do Pôr do Sol — Luz): Introdução do mundo, sua mecânica assinatura e os dois primeiros arquétipos locais.",
    "primary_objective": "Domine a mecânica do setor e alcance o Portal Temporal.",
    "secondary_objectives": [
      "Recupere o Registro de Reino Medieval do Pôr do Sol #1",
      "Alcance Rank S concluindo em até 65s com baixo dano"
    ],
    "mechanics_introduced": [
      "w5_sun_halberd",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "par_time_sec": 90,
    "bounds": {
      "width": 4475,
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
        "w": 166,
        "h": 203
      },
      {
        "x": 606,
        "y": 376,
        "w": 219,
        "h": 244
      },
      {
        "x": 825,
        "y": 352,
        "w": 161,
        "h": 268
      },
      {
        "x": 986,
        "y": 352,
        "w": 833,
        "h": 268
      },
      {
        "x": 1819,
        "y": 352,
        "w": 521,
        "h": 268
      },
      {
        "x": 2661,
        "y": 352,
        "w": 275,
        "h": 268
      },
      {
        "x": 2936,
        "y": 352,
        "w": 339,
        "h": 268
      },
      {
        "x": 3525,
        "y": 352,
        "w": 330,
        "h": 268
      },
      {
        "x": 3855,
        "y": 352,
        "w": 600,
        "h": 268
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4455,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 1076,
        "y": 267,
        "w": 130,
        "h": 14
      },
      {
        "x": 1226,
        "y": 182,
        "w": 130,
        "h": 14
      },
      {
        "x": 1426,
        "y": 182,
        "w": 160,
        "h": 14
      },
      {
        "x": 3311,
        "y": 212,
        "w": 190,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 2402,
        "y": 344,
        "w": 96,
        "h": 16,
        "rangeX": 101,
        "rangeY": 16,
        "speed": 1.22
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W5_L1_bounce_1",
        "kind": "bounce",
        "x": 3199,
        "y": 338,
        "w": 56,
        "h": 14,
        "launchSpeed": 690
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1290,
        "y": 336,
        "w": 70,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1466,
        "y": 336,
        "w": 64,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1629,
        "y": 336,
        "w": 79,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2080,
        "y": 260,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.6
      },
      {
        "x": 2340,
        "y": 556,
        "w": 321,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3275,
        "y": 556,
        "w": 250,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W5_L1_1",
        "archetypeId": "w5_sun_halberd",
        "x": 3625,
        "y": 308,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L1_2",
        "archetypeId": "w5_griffin_automaton",
        "x": 2501,
        "y": 222,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L1_3",
        "archetypeId": "w5_sun_halberd",
        "x": 1077,
        "y": 308,
        "patrolWidth": 130
      },
      {
        "id": "en_W5_L1_4",
        "archetypeId": "w5_griffin_automaton",
        "x": 736,
        "y": 246,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L1_5",
        "archetypeId": "w5_sun_halberd",
        "x": 1724,
        "y": 308,
        "patrolWidth": 100
      },
      {
        "id": "en_W5_L1_6",
        "archetypeId": "w5_griffin_automaton",
        "x": 3400,
        "y": 222,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L1_7",
        "archetypeId": "w5_sun_halberd",
        "x": 2286,
        "y": 308,
        "patrolWidth": 100
      },
      {
        "id": "en_W5_L1_8",
        "archetypeId": "w5_sun_halberd",
        "x": 3220,
        "y": 308,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W5_L1_1",
        "x": 889,
        "y": 298
      },
      {
        "id": "CP_W5_L1_2",
        "x": 1887,
        "y": 298
      },
      {
        "id": "CP_W5_L1_3",
        "x": 2782,
        "y": 298
      },
      {
        "id": "CP_W5_L1_4",
        "x": 3089,
        "y": 298
      }
    ],
    "npcs": [
      {
        "id": "npc_w5_l1",
        "name": "Ferreiro do Crepúsculo (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Pise nas Molas Luminosas douradas para ganhar impulso vertical e recarregar seu pulo duplo no ar!",
          "Combine impulso vertical com o Dash para alcançar as relíquias no alto das torres."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W5_L1_1",
        "kind": "crystal",
        "x": 523,
        "y": 369,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_2",
        "kind": "crystal",
        "x": 716,
        "y": 328,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_3",
        "kind": "crystal",
        "x": 906,
        "y": 304,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_4",
        "kind": "crystal",
        "x": 1141,
        "y": 227,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_5",
        "kind": "crystal",
        "x": 1291,
        "y": 142,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_6",
        "kind": "crystal",
        "x": 1446,
        "y": 142,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_7",
        "kind": "crystal",
        "x": 1506,
        "y": 118,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_8",
        "kind": "crystal",
        "x": 1566,
        "y": 142,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_9",
        "kind": "crystal",
        "x": 2140,
        "y": 308,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_10",
        "kind": "crystal",
        "x": 2410,
        "y": 252,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_11",
        "kind": "crystal",
        "x": 2470,
        "y": 229,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_12",
        "kind": "crystal",
        "x": 2531,
        "y": 229,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_13",
        "kind": "crystal",
        "x": 2591,
        "y": 252,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_14",
        "kind": "crystal",
        "x": 3341,
        "y": 170,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_15",
        "kind": "crystal",
        "x": 3406,
        "y": 152,
        "value": 1
      },
      {
        "id": "cryst_W5_L1_16",
        "kind": "crystal",
        "x": 3471,
        "y": 170,
        "value": 1
      },
      {
        "id": "item_W5_L1_heal_2",
        "kind": "heal",
        "x": 1009,
        "y": 318,
        "amount": 35
      },
      {
        "id": "item_W5_L1_heal_x",
        "kind": "heal",
        "x": 2007,
        "y": 318,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W5_L1",
        "name": "Registro de Reino Medieval do Pôr do Sol #1",
        "lore": "Registro Luz #1 (provisório): O crepúsculo perpétuo do reino energiza molas luminosas incrustadas nas muralhas.",
        "x": 1506,
        "y": 138
      }
    ],
    "events": [
      "clear_W5-L1"
    ],
    "audio": {
      "world": "W5",
      "isBoss": false
    },
    "visual_theme": "W5",
    "goalPortal": {
      "x": 4335,
      "y": 284,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W5-L1.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W5_banner",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 1919,
        "y": 272
      },
      {
        "kind": "W5_banner",
        "x": 1044,
        "y": 272
      },
      {
        "kind": "W5_torch",
        "x": 912,
        "y": 272
      },
      {
        "kind": "W5_torch",
        "x": 3193,
        "y": 272
      },
      {
        "kind": "W5_banner",
        "x": 3673,
        "y": 272
      },
      {
        "kind": "W5_banner",
        "x": 3083,
        "y": 272
      },
      {
        "kind": "W5_torch",
        "x": 3792,
        "y": 272
      },
      {
        "kind": "W5_torch",
        "x": 2054,
        "y": 272
      },
      {
        "kind": "W5_torch",
        "x": 659,
        "y": 296
      }
    ]
  },
  {
    "world_id": "W5",
    "level_id": "W5-L2",
    "title": "W5-L2 · Aqueduto Crepuscular",
    "narrative_role": "Mundo 5 (Reino Medieval do Pôr do Sol — Luz): Expansão do vocabulário espacial com plataformas especiais, hazards e 3º arquétipo.",
    "primary_objective": "Atravesse as defesas expandidas e encontre a rota opcional do escudo.",
    "secondary_objectives": [
      "Recupere o Registro de Reino Medieval do Pôr do Sol #2",
      "Alcance Rank S concluindo em até 75s com baixo dano"
    ],
    "mechanics_introduced": [
      "w5_griffin_automaton",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "par_time_sec": 110,
    "bounds": {
      "width": 5622,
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
        "y": 405,
        "w": 176,
        "h": 215
      },
      {
        "x": 616,
        "y": 350,
        "w": 168,
        "h": 270
      },
      {
        "x": 784,
        "y": 350,
        "w": 371,
        "h": 270
      },
      {
        "x": 1405,
        "y": 350,
        "w": 349,
        "h": 270
      },
      {
        "x": 1754,
        "y": 350,
        "w": 544,
        "h": 270
      },
      {
        "x": 2636,
        "y": 350,
        "w": 238,
        "h": 270
      },
      {
        "x": 2874,
        "y": 350,
        "w": 867,
        "h": 270
      },
      {
        "x": 3741,
        "y": 350,
        "w": 567,
        "h": 270
      },
      {
        "x": 4697,
        "y": 350,
        "w": 305,
        "h": 270
      },
      {
        "x": 5002,
        "y": 350,
        "w": 600,
        "h": 270
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5602,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 1191,
        "y": 210,
        "w": 190,
        "h": 14
      },
      {
        "x": 2964,
        "y": 265,
        "w": 130,
        "h": 14
      },
      {
        "x": 3114,
        "y": 180,
        "w": 130,
        "h": 14
      },
      {
        "x": 3314,
        "y": 180,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 2360,
        "y": 342,
        "w": 96,
        "h": 16,
        "rangeX": 118,
        "rangeY": 16,
        "speed": 1.28
      },
      {
        "x": 4370,
        "y": 342,
        "w": 96,
        "h": 16,
        "rangeX": 169,
        "rangeY": 16,
        "speed": 1.28
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W5_L2_bounce_1",
        "kind": "bounce",
        "x": 1079,
        "y": 336,
        "w": 56,
        "h": 14,
        "launchSpeed": 690
      }
    ],
    "energyGates": [
      {
        "x": 2057,
        "y": 238,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.19
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1155,
        "y": 556,
        "w": 250,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2298,
        "y": 556,
        "w": 338,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3183,
        "y": 334,
        "w": 55,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3383,
        "y": 334,
        "w": 69,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3575,
        "y": 334,
        "w": 67,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4025,
        "y": 258,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 0
      },
      {
        "x": 4308,
        "y": 556,
        "w": 389,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W5_L2_1",
        "archetypeId": "w5_bastion_paladin",
        "x": 1461,
        "y": 304,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L2_2",
        "archetypeId": "w5_griffin_automaton",
        "x": 1280,
        "y": 220,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L2_3",
        "archetypeId": "w5_bastion_paladin",
        "x": 4192,
        "y": 304,
        "patrolWidth": 100
      },
      {
        "id": "en_W5_L2_4",
        "archetypeId": "w5_sun_halberd",
        "x": 3620,
        "y": 306,
        "patrolWidth": 100
      },
      {
        "id": "en_W5_L2_5",
        "archetypeId": "w5_sun_halberd",
        "x": 3791,
        "y": 306,
        "patrolWidth": 90
      },
      {
        "id": "en_W5_L2_6",
        "archetypeId": "w5_griffin_automaton",
        "x": 2467,
        "y": 220,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L2_7",
        "archetypeId": "w5_sun_halberd",
        "x": 2133,
        "y": 306,
        "patrolWidth": 150
      },
      {
        "id": "en_W5_L2_8",
        "archetypeId": "w5_sun_halberd",
        "x": 2762,
        "y": 306,
        "patrolWidth": 168
      },
      {
        "id": "en_W5_L2_9",
        "archetypeId": "w5_bastion_paladin",
        "x": 729,
        "y": 304,
        "patrolWidth": 98
      },
      {
        "id": "en_W5_L2_10",
        "archetypeId": "w5_griffin_automaton",
        "x": 4503,
        "y": 220,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W5_L2_1",
        "x": 953,
        "y": 296
      },
      {
        "id": "CP_W5_L2_2",
        "x": 2009,
        "y": 296
      },
      {
        "id": "CP_W5_L2_3",
        "x": 2952,
        "y": 296
      },
      {
        "id": "CP_W5_L2_4",
        "x": 4008,
        "y": 296
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W5_L2_1",
        "kind": "crystal",
        "x": 528,
        "y": 357,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_2",
        "kind": "crystal",
        "x": 700,
        "y": 302,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_3",
        "kind": "crystal",
        "x": 1221,
        "y": 168,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_4",
        "kind": "crystal",
        "x": 1286,
        "y": 150,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_5",
        "kind": "crystal",
        "x": 1351,
        "y": 168,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_6",
        "kind": "crystal",
        "x": 1977,
        "y": 310,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_7",
        "kind": "crystal",
        "x": 2137,
        "y": 310,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_8",
        "kind": "crystal",
        "x": 2368,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_9",
        "kind": "crystal",
        "x": 2434,
        "y": 227,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_10",
        "kind": "crystal",
        "x": 2500,
        "y": 227,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_11",
        "kind": "crystal",
        "x": 2566,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_12",
        "kind": "crystal",
        "x": 3029,
        "y": 225,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_13",
        "kind": "crystal",
        "x": 3179,
        "y": 140,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_14",
        "kind": "crystal",
        "x": 3334,
        "y": 140,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_15",
        "kind": "crystal",
        "x": 3394,
        "y": 116,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_16",
        "kind": "crystal",
        "x": 3454,
        "y": 140,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_17",
        "kind": "crystal",
        "x": 4085,
        "y": 306,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_18",
        "kind": "crystal",
        "x": 4378,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_19",
        "kind": "crystal",
        "x": 4461,
        "y": 227,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_20",
        "kind": "crystal",
        "x": 4544,
        "y": 227,
        "value": 1
      },
      {
        "id": "cryst_W5_L2_21",
        "kind": "crystal",
        "x": 4627,
        "y": 250,
        "value": 1
      },
      {
        "id": "item_W5_L2_heal_2",
        "kind": "heal",
        "x": 1073,
        "y": 316,
        "amount": 35
      },
      {
        "id": "item_W5_L2_heal_x",
        "kind": "heal",
        "x": 2129,
        "y": 316,
        "amount": 35
      },
      {
        "id": "shield_W5_L2",
        "kind": "shield",
        "x": 3024,
        "y": 225
      }
    ],
    "secrets": [
      {
        "id": "SEC_W5_L2",
        "name": "Registro de Reino Medieval do Pôr do Sol #2",
        "lore": "Registro Luz #2 (provisório): Os engenheiros do aqueduto uniram pedra medieval e prismas ópticos.",
        "x": 3394,
        "y": 136
      }
    ],
    "events": [
      "clear_W5-L2"
    ],
    "audio": {
      "world": "W5",
      "isBoss": false
    },
    "visual_theme": "W5",
    "goalPortal": {
      "x": 5482,
      "y": 282,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W5-L2.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W5_banner",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 664,
        "y": 270
      },
      {
        "kind": "W5_torch",
        "x": 4228,
        "y": 270
      },
      {
        "kind": "W5_banner",
        "x": 3803,
        "y": 270
      },
      {
        "kind": "W5_banner",
        "x": 4812,
        "y": 270
      },
      {
        "kind": "W5_torch",
        "x": 1650,
        "y": 270
      },
      {
        "kind": "W5_banner",
        "x": 1861,
        "y": 270
      },
      {
        "kind": "W5_banner",
        "x": 2752,
        "y": 270
      },
      {
        "kind": "W5_torch",
        "x": 1466,
        "y": 270
      },
      {
        "kind": "W5_torch",
        "x": 2935,
        "y": 270
      },
      {
        "kind": "W5_banner",
        "x": 838,
        "y": 270
      },
      {
        "kind": "W5_banner",
        "x": 3671,
        "y": 270
      }
    ]
  },
  {
    "world_id": "W5",
    "level_id": "W5-L3",
    "title": "W5-L3 · Pátio dos Grifos",
    "narrative_role": "Mundo 5 (Reino Medieval do Pôr do Sol — Luz): Exploração vertical com chave de acesso, comporta trancada, relíquia elevada e 4º arquétipo.",
    "primary_objective": "Encontre a Chave de Acesso nas rotas elevadas para destravar a comporta e avançar.",
    "secondary_objectives": [
      "Recupere o Registro de Reino Medieval do Pôr do Sol #3",
      "Alcance Rank S concluindo em até 85s com baixo dano"
    ],
    "mechanics_introduced": [
      "w5_bastion_paladin",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "par_time_sec": 110,
    "bounds": {
      "width": 5909,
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
        "w": 474,
        "h": 160
      },
      {
        "x": 914,
        "y": 460,
        "w": 617,
        "h": 160
      },
      {
        "x": 1531,
        "y": 460,
        "w": 597,
        "h": 160
      },
      {
        "x": 2128,
        "y": 460,
        "w": 372,
        "h": 160
      },
      {
        "x": 2750,
        "y": 460,
        "w": 305,
        "h": 160
      },
      {
        "x": 3422,
        "y": 460,
        "w": 284,
        "h": 160
      },
      {
        "x": 3706,
        "y": 460,
        "w": 999,
        "h": 160
      },
      {
        "x": 5035,
        "y": 460,
        "w": 254,
        "h": 160
      },
      {
        "x": 5289,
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
        "x": 5889,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5431,
        "y": 0,
        "w": 40,
        "h": 330
      }
    ],
    "oneWay": [
      {
        "x": 2536,
        "y": 320,
        "w": 190,
        "h": 14
      },
      {
        "x": 3796,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 3946,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 4096,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 4296,
        "y": 205,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 3117,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 147,
        "rangeY": 24,
        "speed": 1.33
      },
      {
        "x": 4767,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 110,
        "rangeY": -24,
        "speed": 1.33
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W5_L3_bounce_1",
        "kind": "bounce",
        "x": 2424,
        "y": 446,
        "w": 56,
        "h": 14,
        "launchSpeed": 690
      }
    ],
    "energyGates": [
      {
        "x": 1889,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.55
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W5_L3",
        "keyId": "KEY_W5_L3",
        "x": 5439,
        "y": 330,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 1130,
        "y": 368,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.7
      },
      {
        "x": 1315,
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
        "x": 2500,
        "y": 556,
        "w": 250,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3055,
        "y": 556,
        "w": 367,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4045,
        "y": 444,
        "w": 73,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4273,
        "y": 444,
        "w": 59,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4705,
        "y": 556,
        "w": 330,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W5_L3_1",
        "archetypeId": "w5_griffin_automaton",
        "x": 3239,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L3_2",
        "archetypeId": "w5_bastion_paladin",
        "x": 2054,
        "y": 414,
        "patrolWidth": 150
      },
      {
        "id": "en_W5_L3_3",
        "archetypeId": "w5_bastion_paladin",
        "x": 4651,
        "y": 414,
        "patrolWidth": 100
      },
      {
        "id": "en_W5_L3_4",
        "archetypeId": "w5_bastion_paladin",
        "x": 5173,
        "y": 414,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L3_5",
        "archetypeId": "w5_griffin_automaton",
        "x": 2625,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L3_6",
        "archetypeId": "w5_sun_halberd",
        "x": 2261,
        "y": 416,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L3_7",
        "archetypeId": "w5_sun_halberd",
        "x": 811,
        "y": 416,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L3_8",
        "archetypeId": "w5_bastion_paladin",
        "x": 1440,
        "y": 414,
        "patrolWidth": 100
      },
      {
        "id": "en_W5_L3_9",
        "archetypeId": "w5_griffin_automaton",
        "x": 4870,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L3_10",
        "archetypeId": "w5_bastion_paladin",
        "x": 2446,
        "y": 414,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L3_11",
        "archetypeId": "w5_bastion_paladin",
        "x": 3005,
        "y": 414,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W5_L3_1",
        "x": 982,
        "y": 406
      },
      {
        "id": "CP_W5_L3_2",
        "x": 1813,
        "y": 406
      },
      {
        "id": "CP_W5_L3_3",
        "x": 2886,
        "y": 406
      },
      {
        "id": "CP_W5_L3_4",
        "x": 3547,
        "y": 406
      },
      {
        "id": "CP_W5_L3_5",
        "x": 3784,
        "y": 406
      }
    ],
    "npcs": [
      {
        "id": "npc_w5_l3",
        "name": "Ferreiro do Crepúsculo (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Você está na metade de Reino Medieval do Pôr do Sol. O tema 'Luz' deste setor recompensa quem explora as rotas superiores.",
          "Colete os Registros de Memória e fortaleça sua leitura para o Guardião em W5-L6."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W5_L3_1",
        "kind": "crystal",
        "x": 1190,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_2",
        "kind": "crystal",
        "x": 1375,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_3",
        "kind": "crystal",
        "x": 1809,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_4",
        "kind": "crystal",
        "x": 1969,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_5",
        "kind": "crystal",
        "x": 2566,
        "y": 278,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_6",
        "kind": "crystal",
        "x": 2631,
        "y": 260,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_7",
        "kind": "crystal",
        "x": 2696,
        "y": 278,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_8",
        "kind": "crystal",
        "x": 3125,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_9",
        "kind": "crystal",
        "x": 3201,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_10",
        "kind": "crystal",
        "x": 3276,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_11",
        "kind": "crystal",
        "x": 3352,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_12",
        "kind": "crystal",
        "x": 3861,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_13",
        "kind": "crystal",
        "x": 4011,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_14",
        "kind": "crystal",
        "x": 4161,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_15",
        "kind": "crystal",
        "x": 4316,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_16",
        "kind": "crystal",
        "x": 4376,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_17",
        "kind": "crystal",
        "x": 4436,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_18",
        "kind": "crystal",
        "x": 4775,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_19",
        "kind": "crystal",
        "x": 4838,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_20",
        "kind": "crystal",
        "x": 4902,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L3_21",
        "kind": "crystal",
        "x": 4965,
        "y": 360,
        "value": 1
      },
      {
        "id": "item_W5_L3_heal_5",
        "kind": "heal",
        "x": 1102,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W5_L3_heal_x",
        "kind": "heal",
        "x": 1933,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_KEY_W5_L3",
        "kind": "key",
        "keyId": "KEY_W5_L3",
        "x": 4156,
        "y": 165
      }
    ],
    "secrets": [
      {
        "id": "SEC_W5_L3",
        "name": "Registro de Reino Medieval do Pôr do Sol #3",
        "lore": "Registro Luz #3 (provisório): Grifos autômatos patrulham os pátios altos protegendo tesouros antigos.",
        "x": 4376,
        "y": 161
      }
    ],
    "events": [
      "clear_W5-L3"
    ],
    "audio": {
      "world": "W5",
      "isBoss": false
    },
    "visual_theme": "W5",
    "goalPortal": {
      "x": 5769,
      "y": 392,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W5-L3.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W5_banner",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 3620,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 1426,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 2227,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 1875,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 3815,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 1567,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 5128,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 2788,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 2044,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 2407,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 2899,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 971,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 3467,
        "y": 380
      }
    ]
  },
  {
    "world_id": "W5",
    "level_id": "W5-L4",
    "title": "W5-L4 · Cidadela dos Prismas",
    "narrative_role": "Mundo 5 (Reino Medieval do Pôr do Sol — Luz): Combinação de plataformas especiais do mundo, portões temporizados e todos os 5 arquétipos.",
    "primary_objective": "Sincronize Dash, plataformas especiais e arsenal para cruzar o setor combinado.",
    "secondary_objectives": [
      "Recupere o Registro de Reino Medieval do Pôr do Sol #4",
      "Alcance Rank S concluindo em até 90s com baixo dano"
    ],
    "mechanics_introduced": [
      "w5_catapult_prism",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "par_time_sec": 125,
    "bounds": {
      "width": 6388,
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
        "w": 432,
        "h": 160
      },
      {
        "x": 872,
        "y": 460,
        "w": 603,
        "h": 160
      },
      {
        "x": 1475,
        "y": 460,
        "w": 1010,
        "h": 160
      },
      {
        "x": 2485,
        "y": 460,
        "w": 533,
        "h": 160
      },
      {
        "x": 3362,
        "y": 460,
        "w": 243,
        "h": 160
      },
      {
        "x": 3605,
        "y": 460,
        "w": 540,
        "h": 160
      },
      {
        "x": 4145,
        "y": 460,
        "w": 359,
        "h": 160
      },
      {
        "x": 4754,
        "y": 460,
        "w": 329,
        "h": 160
      },
      {
        "x": 5461,
        "y": 460,
        "w": 307,
        "h": 160
      },
      {
        "x": 5768,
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
        "x": 6368,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 1565,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 1715,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 1865,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 2065,
        "y": 205,
        "w": 160,
        "h": 14
      },
      {
        "x": 4540,
        "y": 320,
        "w": 190,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 3080,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 124,
        "rangeY": 16,
        "speed": 1.39
      },
      {
        "x": 5145,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 158,
        "rangeY": -12,
        "speed": 1.39
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W5_L4_bounce_1",
        "kind": "bounce",
        "x": 4428,
        "y": 446,
        "w": 56,
        "h": 14,
        "launchSpeed": 690
      }
    ],
    "energyGates": [
      {
        "x": 2786,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.51
      },
      {
        "x": 3867,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.49
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1083,
        "y": 368,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 2.2
      },
      {
        "x": 1264,
        "y": 368,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 1.6
      },
      {
        "x": 1839,
        "y": 444,
        "w": 71,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2065,
        "y": 444,
        "w": 72,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3018,
        "y": 556,
        "w": 344,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4504,
        "y": 556,
        "w": 250,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 5083,
        "y": 556,
        "w": 378,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W5_L4_1",
        "archetypeId": "w5_griffin_automaton",
        "x": 4451,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L4_2",
        "archetypeId": "w5_griffin_automaton",
        "x": 3190,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L4_3",
        "archetypeId": "w5_dawn_acolyte",
        "x": 4629,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L4_4",
        "archetypeId": "w5_bastion_paladin",
        "x": 2864,
        "y": 414,
        "patrolWidth": 150
      },
      {
        "id": "en_W5_L4_5",
        "archetypeId": "w5_bastion_paladin",
        "x": 2395,
        "y": 414,
        "patrolWidth": 100
      },
      {
        "id": "en_W5_L4_6",
        "archetypeId": "w5_catapult_prism",
        "x": 1574,
        "y": 426,
        "patrolWidth": 130
      },
      {
        "id": "en_W5_L4_7",
        "archetypeId": "w5_griffin_automaton",
        "x": 1365,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L4_8",
        "archetypeId": "w5_bastion_paladin",
        "x": 4081,
        "y": 414,
        "patrolWidth": 150
      },
      {
        "id": "en_W5_L4_9",
        "archetypeId": "w5_dawn_acolyte",
        "x": 5272,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L4_10",
        "archetypeId": "w5_sun_halberd",
        "x": 5590,
        "y": 416,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L4_11",
        "archetypeId": "w5_bastion_paladin",
        "x": 767,
        "y": 414,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L4_12",
        "archetypeId": "w5_sun_halberd",
        "x": 5019,
        "y": 416,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W5_L4_1",
        "x": 940,
        "y": 406
      },
      {
        "id": "CP_W5_L4_2",
        "x": 2553,
        "y": 406
      },
      {
        "id": "CP_W5_L4_3",
        "x": 3467,
        "y": 406
      },
      {
        "id": "CP_W5_L4_4",
        "x": 4308,
        "y": 406
      },
      {
        "id": "CP_W5_L4_5",
        "x": 4902,
        "y": 406
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W5_L4_1",
        "kind": "crystal",
        "x": 500,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_2",
        "kind": "crystal",
        "x": 604,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_3",
        "kind": "crystal",
        "x": 708,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_4",
        "kind": "crystal",
        "x": 812,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_5",
        "kind": "crystal",
        "x": 1143,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_6",
        "kind": "crystal",
        "x": 1324,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_7",
        "kind": "crystal",
        "x": 1630,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_8",
        "kind": "crystal",
        "x": 1780,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_9",
        "kind": "crystal",
        "x": 1930,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_10",
        "kind": "crystal",
        "x": 2085,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_11",
        "kind": "crystal",
        "x": 2145,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_12",
        "kind": "crystal",
        "x": 2205,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_13",
        "kind": "crystal",
        "x": 2706,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_14",
        "kind": "crystal",
        "x": 2866,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_15",
        "kind": "crystal",
        "x": 3088,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_16",
        "kind": "crystal",
        "x": 3156,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_17",
        "kind": "crystal",
        "x": 3224,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_18",
        "kind": "crystal",
        "x": 3292,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_19",
        "kind": "crystal",
        "x": 3787,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_20",
        "kind": "crystal",
        "x": 3947,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_21",
        "kind": "crystal",
        "x": 4570,
        "y": 278,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_22",
        "kind": "crystal",
        "x": 4635,
        "y": 260,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_23",
        "kind": "crystal",
        "x": 4700,
        "y": 278,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_24",
        "kind": "crystal",
        "x": 5153,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_25",
        "kind": "crystal",
        "x": 5232,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_26",
        "kind": "crystal",
        "x": 5312,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L4_27",
        "kind": "crystal",
        "x": 5391,
        "y": 360,
        "value": 1
      },
      {
        "id": "item_W5_L4_heal_5",
        "kind": "heal",
        "x": 1060,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W5_L4_heal_x",
        "kind": "heal",
        "x": 2673,
        "y": 426,
        "amount": 35
      },
      {
        "id": "shield_W5_L4",
        "kind": "shield",
        "x": 1775,
        "y": 250
      }
    ],
    "secrets": [
      {
        "id": "SEC_W5_L4",
        "name": "Registro de Reino Medieval do Pôr do Sol #4",
        "lore": "Registro Luz #4 (provisório): A energia da Luz equilibra a instabilidade que atingiu os mundos vizinhos.",
        "x": 2145,
        "y": 161
      }
    ],
    "events": [
      "clear_W5-L4"
    ],
    "audio": {
      "world": "W5",
      "isBoss": false
    },
    "visual_theme": "W5",
    "goalPortal": {
      "x": 6248,
      "y": 392,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W5-L4.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W5_banner",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 1582,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 4435,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 1395,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 3711,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 5497,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 2859,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 602,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 2385,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 3961,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 955,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 4876,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 3419,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 2554,
        "y": 380
      }
    ]
  },
  {
    "world_id": "W5",
    "level_id": "W5-L5",
    "title": "W5-L5 · Ascensão do Ocaso",
    "narrative_role": "Mundo 5 (Reino Medieval do Pôr do Sol — Luz): Clímax local de preparação antes do Guardião, com comporta de segurança, escudo tático e ritmo alto.",
    "primary_objective": "Recupere a Chave da Fortaleza, rompa as defesas e libere a Câmara do Guardião.",
    "secondary_objectives": [
      "Recupere o Registro de Reino Medieval do Pôr do Sol #5",
      "Alcance Rank S concluindo em até 100s com baixo dano"
    ],
    "mechanics_introduced": [
      "w5_dawn_acolyte",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "par_time_sec": 140,
    "bounds": {
      "width": 7428,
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
        "w": 494,
        "h": 160
      },
      {
        "x": 934,
        "y": 460,
        "w": 591,
        "h": 160
      },
      {
        "x": 1525,
        "y": 460,
        "w": 991,
        "h": 160
      },
      {
        "x": 2516,
        "y": 460,
        "w": 559,
        "h": 160
      },
      {
        "x": 3075,
        "y": 460,
        "w": 1037,
        "h": 160
      },
      {
        "x": 4112,
        "y": 460,
        "w": 506,
        "h": 160
      },
      {
        "x": 4971,
        "y": 460,
        "w": 279,
        "h": 160
      },
      {
        "x": 5250,
        "y": 460,
        "w": 301,
        "h": 160
      },
      {
        "x": 5801,
        "y": 460,
        "w": 304,
        "h": 160
      },
      {
        "x": 6497,
        "y": 460,
        "w": 311,
        "h": 160
      },
      {
        "x": 6808,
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
        "x": 7408,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6950,
        "y": 0,
        "w": 40,
        "h": 330
      }
    ],
    "oneWay": [
      {
        "x": 1615,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 1765,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 1915,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 2115,
        "y": 205,
        "w": 160,
        "h": 14
      },
      {
        "x": 3165,
        "y": 375,
        "w": 130,
        "h": 14
      },
      {
        "x": 3315,
        "y": 290,
        "w": 130,
        "h": 14
      },
      {
        "x": 3465,
        "y": 205,
        "w": 130,
        "h": 14
      },
      {
        "x": 3665,
        "y": 205,
        "w": 160,
        "h": 14
      },
      {
        "x": 5587,
        "y": 320,
        "w": 190,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 4680,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 133,
        "rangeY": 16,
        "speed": 1.44
      },
      {
        "x": 6167,
        "y": 452,
        "w": 96,
        "h": 16,
        "rangeX": 172,
        "rangeY": -12,
        "speed": 1.44
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W5_L5_bounce_1",
        "kind": "bounce",
        "x": 5475,
        "y": 446,
        "w": 56,
        "h": 14,
        "launchSpeed": 690
      }
    ],
    "energyGates": [
      {
        "x": 2845,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.83
      },
      {
        "x": 4370,
        "y": 348,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 1.78
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W5_L5",
        "keyId": "KEY_W5_L5",
        "x": 6958,
        "y": 330,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 1141,
        "y": 368,
        "w": 18,
        "h": 92,
        "kind": "pulse_laser",
        "damage": 16,
        "period": 3.4,
        "activeDuration": 1.3,
        "offset": 0.4
      },
      {
        "x": 1318,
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
        "x": 1874,
        "y": 444,
        "w": 60,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2079,
        "y": 444,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3445,
        "y": 444,
        "w": 57,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3665,
        "y": 444,
        "w": 62,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4618,
        "y": 556,
        "w": 353,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 5551,
        "y": 556,
        "w": 250,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 6105,
        "y": 556,
        "w": 392,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W5_L5_1",
        "archetypeId": "w5_griffin_automaton",
        "x": 4058,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_2",
        "archetypeId": "w5_catapult_prism",
        "x": 2959,
        "y": 426,
        "patrolWidth": 150
      },
      {
        "id": "en_W5_L5_3",
        "archetypeId": "w5_dawn_acolyte",
        "x": 1400,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_4",
        "archetypeId": "w5_bastion_paladin",
        "x": 6047,
        "y": 414,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_5",
        "archetypeId": "w5_griffin_automaton",
        "x": 5676,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_6",
        "archetypeId": "w5_griffin_automaton",
        "x": 6301,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_7",
        "archetypeId": "w5_griffin_automaton",
        "x": 4795,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_8",
        "archetypeId": "w5_catapult_prism",
        "x": 4549,
        "y": 426,
        "patrolWidth": 150
      },
      {
        "id": "en_W5_L5_9",
        "archetypeId": "w5_catapult_prism",
        "x": 5099,
        "y": 426,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_10",
        "archetypeId": "w5_catapult_prism",
        "x": 751,
        "y": 426,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_11",
        "archetypeId": "w5_bastion_paladin",
        "x": 6676,
        "y": 414,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_12",
        "archetypeId": "w5_bastion_paladin",
        "x": 1609,
        "y": 414,
        "patrolWidth": 130
      },
      {
        "id": "en_W5_L5_13",
        "archetypeId": "w5_griffin_automaton",
        "x": 2408,
        "y": 330,
        "patrolWidth": 180
      },
      {
        "id": "en_W5_L5_14",
        "archetypeId": "w5_dawn_acolyte",
        "x": 5503,
        "y": 330,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W5_L5_1",
        "x": 1002,
        "y": 406
      },
      {
        "id": "CP_W5_L5_2",
        "x": 2584,
        "y": 406
      },
      {
        "id": "CP_W5_L5_3",
        "x": 3153,
        "y": 406
      },
      {
        "id": "CP_W5_L5_4",
        "x": 4180,
        "y": 406
      },
      {
        "id": "CP_W5_L5_5",
        "x": 5384,
        "y": 406
      },
      {
        "id": "CP_W5_L5_6",
        "x": 5936,
        "y": 406
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W5_L5_1",
        "kind": "crystal",
        "x": 500,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_2",
        "kind": "crystal",
        "x": 625,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_3",
        "kind": "crystal",
        "x": 749,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_4",
        "kind": "crystal",
        "x": 874,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_5",
        "kind": "crystal",
        "x": 1201,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_6",
        "kind": "crystal",
        "x": 1378,
        "y": 416,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_7",
        "kind": "crystal",
        "x": 1680,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_8",
        "kind": "crystal",
        "x": 1830,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_9",
        "kind": "crystal",
        "x": 1980,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_10",
        "kind": "crystal",
        "x": 2135,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_11",
        "kind": "crystal",
        "x": 2195,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_12",
        "kind": "crystal",
        "x": 2255,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_13",
        "kind": "crystal",
        "x": 2765,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_14",
        "kind": "crystal",
        "x": 2925,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_15",
        "kind": "crystal",
        "x": 3230,
        "y": 335,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_16",
        "kind": "crystal",
        "x": 3380,
        "y": 250,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_17",
        "kind": "crystal",
        "x": 3530,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_18",
        "kind": "crystal",
        "x": 3685,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_19",
        "kind": "crystal",
        "x": 3745,
        "y": 141,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_20",
        "kind": "crystal",
        "x": 3805,
        "y": 165,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_21",
        "kind": "crystal",
        "x": 4290,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_22",
        "kind": "crystal",
        "x": 4450,
        "y": 420,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_23",
        "kind": "crystal",
        "x": 4688,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_24",
        "kind": "crystal",
        "x": 4759,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_25",
        "kind": "crystal",
        "x": 4830,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_26",
        "kind": "crystal",
        "x": 4901,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_27",
        "kind": "crystal",
        "x": 5617,
        "y": 278,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_28",
        "kind": "crystal",
        "x": 5682,
        "y": 260,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_29",
        "kind": "crystal",
        "x": 5747,
        "y": 278,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_30",
        "kind": "crystal",
        "x": 6175,
        "y": 360,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_31",
        "kind": "crystal",
        "x": 6259,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_32",
        "kind": "crystal",
        "x": 6343,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W5_L5_33",
        "kind": "crystal",
        "x": 6427,
        "y": 360,
        "value": 1
      },
      {
        "id": "item_W5_L5_heal_6",
        "kind": "heal",
        "x": 1122,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_W5_L5_heal_x",
        "kind": "heal",
        "x": 2704,
        "y": 426,
        "amount": 35
      },
      {
        "id": "item_KEY_W5_L5",
        "kind": "key",
        "keyId": "KEY_W5_L5",
        "x": 1975,
        "y": 165
      }
    ],
    "secrets": [
      {
        "id": "SEC_W5_L5",
        "name": "Registro de Reino Medieval do Pôr do Sol #5",
        "lore": "Registro Luz #5 (provisório): A Sentinela do Crepúsculo guarda o Fragmento da Luz no trono solar.",
        "x": 3745,
        "y": 161
      }
    ],
    "events": [
      "clear_W5-L5"
    ],
    "audio": {
      "world": "W5",
      "isBoss": false
    },
    "visual_theme": "W5",
    "goalPortal": {
      "x": 7288,
      "y": 392,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W5-L5.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W5_banner",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 1250,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 3155,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 3996,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 2572,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 6021,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 1033,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 1618,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 5872,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 5304,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 5162,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 2454,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 724,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 4517,
        "y": 380
      },
      {
        "kind": "W5_banner",
        "x": 4186,
        "y": 380
      },
      {
        "kind": "W5_torch",
        "x": 6548,
        "y": 380
      }
    ]
  },
  {
    "world_id": "W5",
    "level_id": "W5-L6",
    "title": "W5-L6 · Trono do Guardião da Luz",
    "narrative_role": "Encontro culminante de Reino Medieval do Pôr do Sol: derrote o Guardião para recuperar o Fragmento de Luz e abrir o próximo mundo.",
    "primary_objective": "Derrote o Guardião de Reino Medieval do Pôr do Sol e recupere o Fragmento de Luz.",
    "secondary_objectives": [
      "Leia os telegraphs do Guardião",
      "Explore a janela de vulnerabilidade (+40% dano)"
    ],
    "mechanics_introduced": [
      "Encontro de Guardião: boss_w5_guardian"
    ],
    "mechanics_combined": [
      "Movimento evasivo + Dash",
      "Contra-ataque em vulnerabilidade",
      "Molas Luminosas do Crepúsculo e Bastiões Altos"
    ],
    "par_time_sec": 105,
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
        "x": 150,
        "y": 355,
        "w": 160,
        "h": 14
      },
      {
        "x": 810,
        "y": 355,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 360,
        "y": 305,
        "w": 120,
        "h": 14,
        "rangeX": 280,
        "rangeY": -25,
        "speed": 1.4
      }
    ],
    "specialPlatforms": [
      {
        "id": "b_w5_bl",
        "kind": "bounce",
        "x": 85,
        "y": 456,
        "w": 54,
        "h": 14,
        "launchSpeed": 680
      },
      {
        "id": "b_w5_br",
        "kind": "bounce",
        "x": 980,
        "y": 456,
        "w": 54,
        "h": 14,
        "launchSpeed": 680
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [],
    "enemies": [],
    "checkpoints": [
      {
        "id": "CP_W5_L6_ARENA",
        "x": 110,
        "y": 416
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "item_W5_boss_heal",
        "kind": "heal",
        "x": 548,
        "y": 235,
        "amount": 40
      },
      {
        "id": "item_W5_boss_shield",
        "kind": "shield",
        "x": 225,
        "y": 325
      }
    ],
    "secrets": [],
    "events": [
      "boss_defeated_W5",
      "fragment_FRAG_LUZ"
    ],
    "granted_fragment": "FRAG_LUZ",
    "audio": {
      "world": "W5",
      "isBoss": true
    },
    "visual_theme": "W5",
    "goalPortal": {
      "x": 1015,
      "y": 402,
      "unlocked": false
    },
    "boss": {
      "id": "boss_w5_guardian",
      "x": 820,
      "y": 385,
      "arena": {
        "minX": 36,
        "maxX": 1084,
        "floorY": 470
      }
    },
    "completion_criteria": "Derrotar boss_w5_guardian e atravessar o portal com o Fragmento de Luz.",
    "qa_criteria": [
      "Arena dedicada com enquadramento Boss Framing da câmera",
      "3 fases de escalada funcionais",
      "Portal destrava ao derrotar o Guardião e desbloqueia cosmético do mundo"
    ],
    "props": [
      {
        "kind": "W5_banner",
        "x": 64,
        "y": 390
      },
      {
        "kind": "W5_torch",
        "x": 972,
        "y": 390
      },
      {
        "kind": "W5_torch",
        "x": 370,
        "y": 390
      },
      {
        "kind": "W5_banner",
        "x": 690,
        "y": 390
      }
    ]
  }
];
