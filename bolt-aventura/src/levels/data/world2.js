// Mundo 2: Egito Futurista — Memória (6 fases individualizadas com mecânica assinatura: Lajes de Arenito Instáveis e Pontes Solares)
export const WORLD_2_LEVELS = [
  {
    "world_id": "W2",
    "level_id": "W2-L1",
    "title": "W2-L1 · Dunas Fotovoltaicas",
    "narrative_role": "Mundo 2 (Egito Futurista — Memória): Introdução do mundo, sua mecânica assinatura e os dois primeiros arquétipos locais.",
    "primary_objective": "Domine a mecânica do setor e alcance o Portal Temporal.",
    "secondary_objectives": [
      "Recupere o Registro de Egito Futurista #1",
      "Alcance Rank S concluindo em até 65s com baixo dano"
    ],
    "mechanics_introduced": [
      "w2_scarab_skitter",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "par_time_sec": 90,
    "bounds": {
      "width": 4324,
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
        "w": 186,
        "h": 208
      },
      {
        "x": 626,
        "y": 374,
        "w": 199,
        "h": 246
      },
      {
        "x": 825,
        "y": 346,
        "w": 211,
        "h": 274
      },
      {
        "x": 1036,
        "y": 346,
        "w": 208,
        "h": 274
      },
      {
        "x": 1639,
        "y": 346,
        "w": 271,
        "h": 274
      },
      {
        "x": 1910,
        "y": 346,
        "w": 884,
        "h": 274
      },
      {
        "x": 3455,
        "y": 340,
        "w": 249,
        "h": 280
      },
      {
        "x": 3704,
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
        "x": 4304,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 2000,
        "y": 261,
        "w": 130,
        "h": 14
      },
      {
        "x": 2150,
        "y": 176,
        "w": 130,
        "h": 14
      },
      {
        "x": 2350,
        "y": 176,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1306,
        "y": 338,
        "w": 96,
        "h": 16,
        "rangeX": 175,
        "rangeY": 24,
        "speed": 1.13
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W2_L1_crumb_1",
        "kind": "crumbling",
        "x": 2953,
        "y": 340,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      },
      {
        "id": "sp_W2_L1_crumb_2",
        "kind": "crumbling",
        "x": 3213,
        "y": 340,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1244,
        "y": 556,
        "w": 395,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2208,
        "y": 330,
        "w": 63,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2417,
        "y": 330,
        "w": 73,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2794,
        "y": 556,
        "w": 159,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3065,
        "y": 556,
        "w": 148,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3325,
        "y": 556,
        "w": 130,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W2_L1_1",
        "archetypeId": "w2_anubis_lancer",
        "x": 2715,
        "y": 302,
        "patrolWidth": 100
      },
      {
        "id": "en_W2_L1_2",
        "archetypeId": "w2_anubis_lancer",
        "x": 3583,
        "y": 296,
        "patrolWidth": 179
      },
      {
        "id": "en_W2_L1_3",
        "archetypeId": "w2_scarab_skitter",
        "x": 726,
        "y": 350,
        "patrolWidth": 129
      },
      {
        "id": "en_W2_L1_4",
        "archetypeId": "w2_anubis_lancer",
        "x": 916,
        "y": 302,
        "patrolWidth": 141
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W2_L1_1",
        "x": 1123,
        "y": 292
      },
      {
        "id": "CP_W2_L1_2",
        "x": 1758,
        "y": 292
      },
      {
        "id": "CP_W2_L1_3",
        "x": 1988,
        "y": 292
      }
    ],
    "npcs": [
      {
        "id": "npc_w2_l1",
        "name": "Arquivista Solar (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "As lajes douradas de arenito tremem e cedem segundos após o toque — cruze-as sem hesitar!",
          "Os Escaravelhos Crono saltam rápido; observe o sinal amarelo antes de avançar."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W2_L1_1",
        "kind": "crystal",
        "x": 533,
        "y": 364,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_2",
        "kind": "crystal",
        "x": 726,
        "y": 326,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_3",
        "kind": "crystal",
        "x": 931,
        "y": 298,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_4",
        "kind": "crystal",
        "x": 1140,
        "y": 298,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_5",
        "kind": "crystal",
        "x": 1314,
        "y": 246,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_6",
        "kind": "crystal",
        "x": 1399,
        "y": 223,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_7",
        "kind": "crystal",
        "x": 1484,
        "y": 223,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_8",
        "kind": "crystal",
        "x": 1569,
        "y": 246,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_9",
        "kind": "crystal",
        "x": 2065,
        "y": 221,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_10",
        "kind": "crystal",
        "x": 2215,
        "y": 136,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_11",
        "kind": "crystal",
        "x": 2370,
        "y": 136,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_12",
        "kind": "crystal",
        "x": 2430,
        "y": 112,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_13",
        "kind": "crystal",
        "x": 2490,
        "y": 136,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_14",
        "kind": "crystal",
        "x": 3009,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W2_L1_15",
        "kind": "crystal",
        "x": 3269,
        "y": 288,
        "value": 1
      },
      {
        "id": "item_W2_L1_heal_2",
        "kind": "heal",
        "x": 1243,
        "y": 312,
        "amount": 35
      },
      {
        "id": "item_W2_L1_heal_x",
        "kind": "heal",
        "x": 1878,
        "y": 312,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W2_L1",
        "name": "Registro de Egito Futurista #1",
        "lore": "Registro Memória #1 (provisório): Painéis fotovoltaicos antigos ainda preservam mapas estelares pré-Colapso.",
        "x": 2430,
        "y": 132
      }
    ],
    "events": [
      "clear_W2-L1"
    ],
    "audio": {
      "world": "W2",
      "isBoss": false
    },
    "visual_theme": "W2",
    "goalPortal": {
      "x": 4184,
      "y": 272,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W2-L1.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W2_obelisk",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W2_urn",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W2_obelisk",
        "x": 664,
        "y": 294
      },
      {
        "kind": "W2_urn",
        "x": 1151,
        "y": 266
      },
      {
        "kind": "W2_obelisk",
        "x": 3519,
        "y": 260
      },
      {
        "kind": "W2_obelisk",
        "x": 3636,
        "y": 260
      },
      {
        "kind": "W2_urn",
        "x": 1680,
        "y": 266
      },
      {
        "kind": "W2_urn",
        "x": 899,
        "y": 266
      },
      {
        "kind": "W2_urn",
        "x": 2027,
        "y": 266
      },
      {
        "kind": "W2_urn",
        "x": 1821,
        "y": 266
      },
      {
        "kind": "W2_urn",
        "x": 2698,
        "y": 266
      }
    ]
  },
  {
    "world_id": "W2",
    "level_id": "W2-L2",
    "title": "W2-L2 · Galeria dos Obeliscos",
    "narrative_role": "Mundo 2 (Egito Futurista — Memória): Expansão do vocabulário espacial com plataformas especiais, hazards e 3º arquétipo.",
    "primary_objective": "Atravesse as defesas expandidas e encontre a rota opcional do escudo.",
    "secondary_objectives": [
      "Recupere o Registro de Egito Futurista #2",
      "Alcance Rank S concluindo em até 75s com baixo dano"
    ],
    "mechanics_introduced": [
      "w2_anubis_lancer",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "par_time_sec": 105,
    "bounds": {
      "width": 5317,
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
        "w": 213,
        "h": 216
      },
      {
        "x": 653,
        "y": 346,
        "w": 188,
        "h": 274
      },
      {
        "x": 841,
        "y": 344,
        "w": 159,
        "h": 276
      },
      {
        "x": 1000,
        "y": 355,
        "w": 151,
        "h": 265
      },
      {
        "x": 1151,
        "y": 355,
        "w": 900,
        "h": 265
      },
      {
        "x": 2051,
        "y": 355,
        "w": 517,
        "h": 265
      },
      {
        "x": 2964,
        "y": 355,
        "w": 260,
        "h": 265
      },
      {
        "x": 3854,
        "y": 347,
        "w": 268,
        "h": 273
      },
      {
        "x": 4455,
        "y": 347,
        "w": 242,
        "h": 273
      },
      {
        "x": 4697,
        "y": 347,
        "w": 600,
        "h": 273
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5297,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 1241,
        "y": 270,
        "w": 130,
        "h": 14
      },
      {
        "x": 1391,
        "y": 185,
        "w": 130,
        "h": 14
      },
      {
        "x": 1591,
        "y": 185,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 2630,
        "y": 347,
        "w": 96,
        "h": 16,
        "rangeX": 176,
        "rangeY": 16,
        "speed": 1.19
      },
      {
        "x": 4184,
        "y": 339,
        "w": 96,
        "h": 16,
        "rangeX": 113,
        "rangeY": -24,
        "speed": 1.19
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W2_L2_crumb_1",
        "kind": "crumbling",
        "x": 3377,
        "y": 340,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      },
      {
        "id": "sp_W2_L2_crumb_2",
        "kind": "crumbling",
        "x": 3625,
        "y": 340,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      }
    ],
    "energyGates": [
      {
        "x": 2359,
        "y": 243,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.29
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 1447,
        "y": 339,
        "w": 64,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 1653,
        "y": 339,
        "w": 73,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 2568,
        "y": 556,
        "w": 396,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3224,
        "y": 556,
        "w": 153,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3489,
        "y": 556,
        "w": 136,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3737,
        "y": 556,
        "w": 117,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4122,
        "y": 556,
        "w": 333,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W2_L2_1",
        "archetypeId": "w2_anubis_lancer",
        "x": 767,
        "y": 302,
        "patrolWidth": 118
      },
      {
        "id": "en_W2_L2_2",
        "archetypeId": "w2_obelisk_eye",
        "x": 1973,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L2_3",
        "archetypeId": "w2_anubis_lancer",
        "x": 4608,
        "y": 303,
        "patrolWidth": 172
      },
      {
        "id": "en_W2_L2_4",
        "archetypeId": "w2_obelisk_eye",
        "x": 2766,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L2_5",
        "archetypeId": "w2_obelisk_eye",
        "x": 3557,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L2_6",
        "archetypeId": "w2_obelisk_eye",
        "x": 3301,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L2_7",
        "archetypeId": "w2_obelisk_eye",
        "x": 3796,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L2_8",
        "archetypeId": "w2_scarab_skitter",
        "x": 1046,
        "y": 331,
        "patrolWidth": 81
      },
      {
        "id": "en_W2_L2_9",
        "archetypeId": "w2_obelisk_eye",
        "x": 4289,
        "y": 217,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W2_L2_1",
        "x": 1229,
        "y": 301
      },
      {
        "id": "CP_W2_L2_2",
        "x": 2119,
        "y": 301
      },
      {
        "id": "CP_W2_L2_3",
        "x": 3077,
        "y": 301
      },
      {
        "id": "CP_W2_L2_4",
        "x": 3971,
        "y": 293
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W2_L2_1",
        "kind": "crystal",
        "x": 547,
        "y": 356,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_2",
        "kind": "crystal",
        "x": 747,
        "y": 298,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_3",
        "kind": "crystal",
        "x": 921,
        "y": 296,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_4",
        "kind": "crystal",
        "x": 1076,
        "y": 307,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_5",
        "kind": "crystal",
        "x": 1306,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_6",
        "kind": "crystal",
        "x": 1456,
        "y": 145,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_7",
        "kind": "crystal",
        "x": 1611,
        "y": 145,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_8",
        "kind": "crystal",
        "x": 1671,
        "y": 121,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_9",
        "kind": "crystal",
        "x": 1731,
        "y": 145,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_10",
        "kind": "crystal",
        "x": 2279,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_11",
        "kind": "crystal",
        "x": 2439,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_12",
        "kind": "crystal",
        "x": 2638,
        "y": 255,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_13",
        "kind": "crystal",
        "x": 2723,
        "y": 232,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_14",
        "kind": "crystal",
        "x": 2809,
        "y": 232,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_15",
        "kind": "crystal",
        "x": 2894,
        "y": 255,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_16",
        "kind": "crystal",
        "x": 3433,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_17",
        "kind": "crystal",
        "x": 3681,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_18",
        "kind": "crystal",
        "x": 4192,
        "y": 247,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_19",
        "kind": "crystal",
        "x": 4256,
        "y": 224,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_20",
        "kind": "crystal",
        "x": 4321,
        "y": 224,
        "value": 1
      },
      {
        "id": "cryst_W2_L2_21",
        "kind": "crystal",
        "x": 4385,
        "y": 247,
        "value": 1
      },
      {
        "id": "item_W2_L2_heal_2",
        "kind": "heal",
        "x": 1349,
        "y": 321,
        "amount": 35
      },
      {
        "id": "item_W2_L2_heal_x",
        "kind": "heal",
        "x": 2239,
        "y": 321,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W2_L2",
        "name": "Registro de Egito Futurista #2",
        "lore": "Registro Memória #2 (provisório): Os obeliscos registram o momento em que o Núcleo da Eternidade se fragmentou.",
        "x": 1671,
        "y": 141
      }
    ],
    "events": [
      "clear_W2-L2"
    ],
    "audio": {
      "world": "W2",
      "isBoss": false
    },
    "visual_theme": "W2",
    "goalPortal": {
      "x": 5177,
      "y": 279,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W2-L2.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W2_obelisk",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W2_urn",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W2_obelisk",
        "x": 924,
        "y": 264
      },
      {
        "kind": "W2_obelisk",
        "x": 4577,
        "y": 267
      },
      {
        "kind": "W2_obelisk",
        "x": 2399,
        "y": 275
      },
      {
        "kind": "W2_obelisk",
        "x": 3129,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 4050,
        "y": 267
      },
      {
        "kind": "W2_urn",
        "x": 3918,
        "y": 267
      },
      {
        "kind": "W2_urn",
        "x": 781,
        "y": 266
      },
      {
        "kind": "W2_obelisk",
        "x": 1249,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 1080,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 2267,
        "y": 275
      },
      {
        "kind": "W2_obelisk",
        "x": 1970,
        "y": 275
      }
    ]
  },
  {
    "world_id": "W2",
    "level_id": "W2-L3",
    "title": "W2-L3 · Pirâmide Invertida",
    "narrative_role": "Mundo 2 (Egito Futurista — Memória): Exploração vertical com chave de acesso, comporta trancada, relíquia elevada e 4º arquétipo.",
    "primary_objective": "Encontre a Chave de Acesso nas rotas elevadas para destravar a comporta e avançar.",
    "secondary_objectives": [
      "Recupere o Registro de Egito Futurista #3",
      "Alcance Rank S concluindo em até 85s com baixo dano"
    ],
    "mechanics_introduced": [
      "w2_obelisk_eye",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "par_time_sec": 100,
    "bounds": {
      "width": 5345,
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
        "x": 600,
        "y": 450,
        "w": 221,
        "h": 170
      },
      {
        "x": 821,
        "y": 450,
        "w": 513,
        "h": 170
      },
      {
        "x": 1691,
        "y": 450,
        "w": 260,
        "h": 170
      },
      {
        "x": 2263,
        "y": 450,
        "w": 302,
        "h": 170
      },
      {
        "x": 2565,
        "y": 450,
        "w": 1010,
        "h": 170
      },
      {
        "x": 4437,
        "y": 417,
        "w": 288,
        "h": 203
      },
      {
        "x": 4725,
        "y": 417,
        "w": 600,
        "h": 203
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5325,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 4867,
        "y": 0,
        "w": 40,
        "h": 287
      }
    ],
    "oneWay": [
      {
        "x": 2655,
        "y": 365,
        "w": 130,
        "h": 14
      },
      {
        "x": 2805,
        "y": 280,
        "w": 130,
        "h": 14
      },
      {
        "x": 2955,
        "y": 195,
        "w": 130,
        "h": 14
      },
      {
        "x": 3155,
        "y": 195,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1396,
        "y": 442,
        "w": 96,
        "h": 16,
        "rangeX": 137,
        "rangeY": 24,
        "speed": 1.24
      },
      {
        "x": 2013,
        "y": 442,
        "w": 96,
        "h": 16,
        "rangeX": 92,
        "rangeY": -12,
        "speed": 1.24
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W2_L3_crumb_1",
        "kind": "crumbling",
        "x": 3694,
        "y": 456,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      },
      {
        "id": "sp_W2_L3_crumb_2",
        "kind": "crumbling",
        "x": 3957,
        "y": 437,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      },
      {
        "id": "sp_W2_L3_crumb_3",
        "kind": "crumbling",
        "x": 4188,
        "y": 409,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      }
    ],
    "energyGates": [
      {
        "x": 1103,
        "y": 338,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.22
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W2_L3",
        "keyId": "KEY_W2_L3",
        "x": 4875,
        "y": 287,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 440,
        "y": 556,
        "w": 160,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1334,
        "y": 556,
        "w": 357,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1951,
        "y": 556,
        "w": 312,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2929,
        "y": 434,
        "w": 69,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3151,
        "y": 434,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3575,
        "y": 556,
        "w": 119,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3806,
        "y": 556,
        "w": 151,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4069,
        "y": 556,
        "w": 119,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4300,
        "y": 556,
        "w": 137,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W2_L3_1",
        "archetypeId": "w2_sand_golem",
        "x": 4532,
        "y": 371,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L3_2",
        "archetypeId": "w2_anubis_lancer",
        "x": 770,
        "y": 406,
        "patrolWidth": 151
      },
      {
        "id": "en_W2_L3_3",
        "archetypeId": "w2_scarab_skitter",
        "x": 1175,
        "y": 426,
        "patrolWidth": 150
      },
      {
        "id": "en_W2_L3_4",
        "archetypeId": "w2_obelisk_eye",
        "x": 3635,
        "y": 320,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L3_5",
        "archetypeId": "w2_obelisk_eye",
        "x": 4129,
        "y": 320,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L3_6",
        "archetypeId": "w2_obelisk_eye",
        "x": 2107,
        "y": 320,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L3_7",
        "archetypeId": "w2_obelisk_eye",
        "x": 1513,
        "y": 320,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L3_8",
        "archetypeId": "w2_obelisk_eye",
        "x": 4369,
        "y": 320,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L3_9",
        "archetypeId": "w2_obelisk_eye",
        "x": 3882,
        "y": 320,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L3_10",
        "archetypeId": "w2_anubis_lancer",
        "x": 3459,
        "y": 406,
        "patrolWidth": 100
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W2_L3_1",
        "x": 1061,
        "y": 396
      },
      {
        "id": "CP_W2_L3_2",
        "x": 1804,
        "y": 396
      },
      {
        "id": "CP_W2_L3_3",
        "x": 2397,
        "y": 396
      },
      {
        "id": "CP_W2_L3_4",
        "x": 2643,
        "y": 396
      }
    ],
    "npcs": [
      {
        "id": "npc_w2_l3",
        "name": "Arquivista Solar (Provisório)",
        "x": 215,
        "y": 416,
        "status": "PROVISIONAL",
        "lines": [
          "Você está na metade de Egito Futurista. O tema 'Memória' deste setor recompensa quem explora as rotas superiores.",
          "Colete os Registros de Memória e fortaleça sua leitura para o Guardião em W2-L6."
        ]
      }
    ],
    "items": [
      {
        "id": "cryst_W2_L3_1",
        "kind": "crystal",
        "x": 420,
        "y": 386,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_2",
        "kind": "crystal",
        "x": 520,
        "y": 346,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_3",
        "kind": "crystal",
        "x": 620,
        "y": 386,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_4",
        "kind": "crystal",
        "x": 1023,
        "y": 410,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_5",
        "kind": "crystal",
        "x": 1183,
        "y": 410,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_6",
        "kind": "crystal",
        "x": 1404,
        "y": 350,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_7",
        "kind": "crystal",
        "x": 1476,
        "y": 327,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_8",
        "kind": "crystal",
        "x": 1549,
        "y": 327,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_9",
        "kind": "crystal",
        "x": 1621,
        "y": 350,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_10",
        "kind": "crystal",
        "x": 2021,
        "y": 350,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_11",
        "kind": "crystal",
        "x": 2078,
        "y": 327,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_12",
        "kind": "crystal",
        "x": 2136,
        "y": 327,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_13",
        "kind": "crystal",
        "x": 2193,
        "y": 350,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_14",
        "kind": "crystal",
        "x": 2720,
        "y": 325,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_15",
        "kind": "crystal",
        "x": 2870,
        "y": 240,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_16",
        "kind": "crystal",
        "x": 3020,
        "y": 155,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_17",
        "kind": "crystal",
        "x": 3175,
        "y": 155,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_18",
        "kind": "crystal",
        "x": 3235,
        "y": 131,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_19",
        "kind": "crystal",
        "x": 3295,
        "y": 155,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_20",
        "kind": "crystal",
        "x": 3750,
        "y": 404,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_21",
        "kind": "crystal",
        "x": 4013,
        "y": 385,
        "value": 1
      },
      {
        "id": "cryst_W2_L3_22",
        "kind": "crystal",
        "x": 4244,
        "y": 357,
        "value": 1
      },
      {
        "id": "item_W2_L3_heal_5",
        "kind": "heal",
        "x": 1181,
        "y": 416,
        "amount": 35
      },
      {
        "id": "item_W2_L3_heal_x",
        "kind": "heal",
        "x": 1924,
        "y": 416,
        "amount": 35
      },
      {
        "id": "item_KEY_W2_L3",
        "kind": "key",
        "keyId": "KEY_W2_L3",
        "x": 3015,
        "y": 155
      }
    ],
    "secrets": [
      {
        "id": "SEC_W2_L3",
        "name": "Registro de Egito Futurista #3",
        "lore": "Registro Memória #3 (provisório): Câmaras subterrâneas guardam blocos de arenito que colapsam sob peso contínuo.",
        "x": 3235,
        "y": 151
      }
    ],
    "events": [
      "clear_W2-L3"
    ],
    "audio": {
      "world": "W2",
      "isBoss": false
    },
    "visual_theme": "W2",
    "goalPortal": {
      "x": 5205,
      "y": 349,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W2-L3.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W2_obelisk",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W2_urn",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W2_obelisk",
        "x": 1213,
        "y": 370
      },
      {
        "kind": "W2_obelisk",
        "x": 852,
        "y": 370
      },
      {
        "kind": "W2_obelisk",
        "x": 2401,
        "y": 370
      },
      {
        "kind": "W2_urn",
        "x": 3470,
        "y": 370
      },
      {
        "kind": "W2_obelisk",
        "x": 2632,
        "y": 370
      },
      {
        "kind": "W2_obelisk",
        "x": 652,
        "y": 370
      },
      {
        "kind": "W2_urn",
        "x": 971,
        "y": 370
      },
      {
        "kind": "W2_urn",
        "x": 4536,
        "y": 337
      },
      {
        "kind": "W2_obelisk",
        "x": 1835,
        "y": 370
      },
      {
        "kind": "W2_obelisk",
        "x": 4648,
        "y": 337
      },
      {
        "kind": "W2_urn",
        "x": 1724,
        "y": 370
      },
      {
        "kind": "W2_obelisk",
        "x": 1091,
        "y": 370
      }
    ]
  },
  {
    "world_id": "W2",
    "level_id": "W2-L4",
    "title": "W2-L4 · Arquivo de Memória",
    "narrative_role": "Mundo 2 (Egito Futurista — Memória): Combinação de plataformas especiais do mundo, portões temporizados e todos os 5 arquétipos.",
    "primary_objective": "Sincronize Dash, plataformas especiais e arsenal para cruzar o setor combinado.",
    "secondary_objectives": [
      "Recupere o Registro de Egito Futurista #4",
      "Alcance Rank S concluindo em até 90s com baixo dano"
    ],
    "mechanics_introduced": [
      "w2_sand_golem",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "par_time_sec": 115,
    "bounds": {
      "width": 5824,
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
        "x": 630,
        "y": 413,
        "w": 231,
        "h": 207
      },
      {
        "x": 1863,
        "y": 355,
        "w": 256,
        "h": 265
      },
      {
        "x": 2119,
        "y": 355,
        "w": 487,
        "h": 265
      },
      {
        "x": 2606,
        "y": 355,
        "w": 830,
        "h": 265
      },
      {
        "x": 3740,
        "y": 355,
        "w": 277,
        "h": 265
      },
      {
        "x": 4017,
        "y": 355,
        "w": 504,
        "h": 265
      },
      {
        "x": 4914,
        "y": 355,
        "w": 290,
        "h": 265
      },
      {
        "x": 5204,
        "y": 355,
        "w": 600,
        "h": 265
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 5804,
        "y": 0,
        "w": 20,
        "h": 620
      }
    ],
    "oneWay": [
      {
        "x": 2696,
        "y": 270,
        "w": 130,
        "h": 14
      },
      {
        "x": 2846,
        "y": 185,
        "w": 130,
        "h": 14
      },
      {
        "x": 3046,
        "y": 185,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 3498,
        "y": 347,
        "w": 96,
        "h": 16,
        "rangeX": 84,
        "rangeY": -12,
        "speed": 1.3
      },
      {
        "x": 4583,
        "y": 347,
        "w": 96,
        "h": 16,
        "rangeX": 173,
        "rangeY": 24,
        "speed": 1.3
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W2_L4_crumb_1",
        "kind": "crumbling",
        "x": 1030,
        "y": 382,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      },
      {
        "id": "sp_W2_L4_crumb_2",
        "kind": "crumbling",
        "x": 1313,
        "y": 389,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      },
      {
        "id": "sp_W2_L4_crumb_3",
        "kind": "crumbling",
        "x": 1579,
        "y": 372,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      }
    ],
    "energyGates": [
      {
        "x": 2317,
        "y": 243,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 0.73
      },
      {
        "x": 4231,
        "y": 243,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.55
      }
    ],
    "lockedDoors": [],
    "hazards": [
      {
        "x": 440,
        "y": 556,
        "w": 190,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 861,
        "y": 556,
        "w": 169,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1142,
        "y": 556,
        "w": 171,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1425,
        "y": 556,
        "w": 154,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1691,
        "y": 556,
        "w": 172,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2915,
        "y": 339,
        "w": 73,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3061,
        "y": 339,
        "w": 54,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3265,
        "y": 339,
        "w": 55,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3436,
        "y": 556,
        "w": 304,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 4521,
        "y": 556,
        "w": 393,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      }
    ],
    "enemies": [
      {
        "id": "en_W2_L4_1",
        "archetypeId": "w2_obelisk_eye",
        "x": 4412,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L4_2",
        "archetypeId": "w2_sand_golem",
        "x": 3361,
        "y": 309,
        "patrolWidth": 100
      },
      {
        "id": "en_W2_L4_3",
        "archetypeId": "w2_obelisk_eye",
        "x": 2466,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L4_4",
        "archetypeId": "w2_obelisk_eye",
        "x": 1228,
        "y": 283,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L4_5",
        "archetypeId": "w2_hieroglyph_caster",
        "x": 766,
        "y": 373,
        "patrolWidth": 161
      },
      {
        "id": "en_W2_L4_6",
        "archetypeId": "w2_hieroglyph_caster",
        "x": 5104,
        "y": 315,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L4_7",
        "archetypeId": "w2_obelisk_eye",
        "x": 1777,
        "y": 283,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L4_8",
        "archetypeId": "w2_obelisk_eye",
        "x": 1502,
        "y": 283,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L4_9",
        "archetypeId": "w2_obelisk_eye",
        "x": 946,
        "y": 283,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L4_10",
        "archetypeId": "w2_obelisk_eye",
        "x": 3588,
        "y": 225,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L4_11",
        "archetypeId": "w2_obelisk_eye",
        "x": 4718,
        "y": 225,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W2_L4_1",
        "x": 1974,
        "y": 301
      },
      {
        "id": "CP_W2_L4_2",
        "x": 2187,
        "y": 301
      },
      {
        "id": "CP_W2_L4_3",
        "x": 2684,
        "y": 301
      },
      {
        "id": "CP_W2_L4_4",
        "x": 3862,
        "y": 301
      },
      {
        "id": "CP_W2_L4_5",
        "x": 4252,
        "y": 301
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W2_L4_1",
        "kind": "crystal",
        "x": 420,
        "y": 349,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_2",
        "kind": "crystal",
        "x": 535,
        "y": 309,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_3",
        "kind": "crystal",
        "x": 650,
        "y": 349,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_4",
        "kind": "crystal",
        "x": 1086,
        "y": 330,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_5",
        "kind": "crystal",
        "x": 1369,
        "y": 337,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_6",
        "kind": "crystal",
        "x": 1635,
        "y": 320,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_7",
        "kind": "crystal",
        "x": 2237,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_8",
        "kind": "crystal",
        "x": 2397,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_9",
        "kind": "crystal",
        "x": 2761,
        "y": 230,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_10",
        "kind": "crystal",
        "x": 2911,
        "y": 145,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_11",
        "kind": "crystal",
        "x": 3066,
        "y": 145,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_12",
        "kind": "crystal",
        "x": 3126,
        "y": 121,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_13",
        "kind": "crystal",
        "x": 3186,
        "y": 145,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_14",
        "kind": "crystal",
        "x": 3506,
        "y": 255,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_15",
        "kind": "crystal",
        "x": 3561,
        "y": 232,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_16",
        "kind": "crystal",
        "x": 3615,
        "y": 232,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_17",
        "kind": "crystal",
        "x": 3670,
        "y": 255,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_18",
        "kind": "crystal",
        "x": 4151,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_19",
        "kind": "crystal",
        "x": 4311,
        "y": 315,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_20",
        "kind": "crystal",
        "x": 4591,
        "y": 255,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_21",
        "kind": "crystal",
        "x": 4675,
        "y": 232,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_22",
        "kind": "crystal",
        "x": 4760,
        "y": 232,
        "value": 1
      },
      {
        "id": "cryst_W2_L4_23",
        "kind": "crystal",
        "x": 4844,
        "y": 255,
        "value": 1
      },
      {
        "id": "item_W2_L4_heal_5",
        "kind": "heal",
        "x": 2094,
        "y": 321,
        "amount": 35
      },
      {
        "id": "item_W2_L4_heal_x",
        "kind": "heal",
        "x": 2307,
        "y": 321,
        "amount": 35
      }
    ],
    "secrets": [
      {
        "id": "SEC_W2_L4",
        "name": "Registro de Egito Futurista #4",
        "lore": "Registro Memória #4 (provisório): O Arquivo menciona uma figura que buscou reescrever a estabilidade dos universos.",
        "x": 3126,
        "y": 141
      }
    ],
    "events": [
      "clear_W2-L4"
    ],
    "audio": {
      "world": "W2",
      "isBoss": false
    },
    "visual_theme": "W2",
    "goalPortal": {
      "x": 5684,
      "y": 287,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W2-L4.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W2_obelisk",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W2_urn",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W2_obelisk",
        "x": 789,
        "y": 333
      },
      {
        "kind": "W2_urn",
        "x": 5065,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 2695,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 2473,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 2197,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 3784,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 4425,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 2004,
        "y": 275
      },
      {
        "kind": "W2_obelisk",
        "x": 1894,
        "y": 275
      },
      {
        "kind": "W2_urn",
        "x": 672,
        "y": 333
      },
      {
        "kind": "W2_urn",
        "x": 3351,
        "y": 275
      },
      {
        "kind": "W2_obelisk",
        "x": 3923,
        "y": 275
      },
      {
        "kind": "W2_obelisk",
        "x": 2356,
        "y": 275
      }
    ]
  },
  {
    "world_id": "W2",
    "level_id": "W2-L5",
    "title": "W2-L5 · Salão dos Faraós Crono",
    "narrative_role": "Mundo 2 (Egito Futurista — Memória): Clímax local de preparação antes do Guardião, com comporta de segurança, escudo tático e ritmo alto.",
    "primary_objective": "Recupere a Chave da Fortaleza, rompa as defesas e libere a Câmara do Guardião.",
    "secondary_objectives": [
      "Recupere o Registro de Egito Futurista #5",
      "Alcance Rank S concluindo em até 100s com baixo dano"
    ],
    "mechanics_introduced": [
      "w2_hieroglyph_caster",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "mechanics_combined": [
      "Salto Duplo + Dash",
      "Troca Tática de Arsenal",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "par_time_sec": 135,
    "bounds": {
      "width": 6875,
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
        "y": 420,
        "w": 214,
        "h": 200
      },
      {
        "x": 654,
        "y": 372,
        "w": 208,
        "h": 248
      },
      {
        "x": 862,
        "y": 340,
        "w": 201,
        "h": 280
      },
      {
        "x": 1393,
        "y": 340,
        "w": 317,
        "h": 280
      },
      {
        "x": 2585,
        "y": 342,
        "w": 287,
        "h": 278
      },
      {
        "x": 3233,
        "y": 342,
        "w": 267,
        "h": 278
      },
      {
        "x": 3500,
        "y": 342,
        "w": 842,
        "h": 278
      },
      {
        "x": 4342,
        "y": 342,
        "w": 580,
        "h": 278
      },
      {
        "x": 4922,
        "y": 342,
        "w": 835,
        "h": 278
      },
      {
        "x": 5757,
        "y": 342,
        "w": 498,
        "h": 278
      },
      {
        "x": 6255,
        "y": 342,
        "w": 600,
        "h": 278
      },
      {
        "x": 0,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6855,
        "y": 0,
        "w": 20,
        "h": 620
      },
      {
        "x": 6397,
        "y": 0,
        "w": 40,
        "h": 212
      }
    ],
    "oneWay": [
      {
        "x": 3590,
        "y": 257,
        "w": 130,
        "h": 14
      },
      {
        "x": 3740,
        "y": 172,
        "w": 130,
        "h": 14
      },
      {
        "x": 3940,
        "y": 172,
        "w": 160,
        "h": 14
      },
      {
        "x": 5012,
        "y": 257,
        "w": 130,
        "h": 14
      },
      {
        "x": 5162,
        "y": 172,
        "w": 130,
        "h": 14
      },
      {
        "x": 5362,
        "y": 172,
        "w": 160,
        "h": 14
      }
    ],
    "moving": [
      {
        "x": 1125,
        "y": 332,
        "w": 96,
        "h": 16,
        "rangeX": 110,
        "rangeY": 24,
        "speed": 1.35
      },
      {
        "x": 2934,
        "y": 334,
        "w": 96,
        "h": 16,
        "rangeX": 141,
        "rangeY": 16,
        "speed": 1.35
      }
    ],
    "specialPlatforms": [
      {
        "id": "sp_W2_L5_crumb_1",
        "kind": "crumbling",
        "x": 1837,
        "y": 340,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      },
      {
        "id": "sp_W2_L5_crumb_2",
        "kind": "crumbling",
        "x": 2061,
        "y": 368,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      },
      {
        "id": "sp_W2_L5_crumb_3",
        "kind": "crumbling",
        "x": 2330,
        "y": 344,
        "w": 112,
        "h": 16,
        "shakeDuration": 0.58,
        "respawnDuration": 2.4
      }
    ],
    "energyGates": [
      {
        "x": 4594,
        "y": 230,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.22
      },
      {
        "x": 6013,
        "y": 230,
        "w": 22,
        "h": 112,
        "period": 3.8,
        "openDuration": 1.95,
        "offset": 2.18
      }
    ],
    "lockedDoors": [
      {
        "id": "DOOR_W2_L5",
        "keyId": "KEY_W2_L5",
        "x": 6405,
        "y": 212,
        "w": 24,
        "h": 130
      }
    ],
    "hazards": [
      {
        "x": 1063,
        "y": 556,
        "w": 330,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1710,
        "y": 556,
        "w": 127,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 1949,
        "y": 556,
        "w": 112,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2173,
        "y": 556,
        "w": 157,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2442,
        "y": 556,
        "w": 143,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 2872,
        "y": 556,
        "w": 361,
        "h": 64,
        "kind": "plasma",
        "damage": 24
      },
      {
        "x": 3781,
        "y": 326,
        "w": 74,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 3965,
        "y": 326,
        "w": 64,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 4150,
        "y": 326,
        "w": 67,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5217,
        "y": 326,
        "w": 65,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      },
      {
        "x": 5385,
        "y": 326,
        "w": 58,
        "h": 16,
        "kind": "spikes",
        "damage": 14
      }
    ],
    "enemies": [
      {
        "id": "en_W2_L5_1",
        "archetypeId": "w2_hieroglyph_caster",
        "x": 783,
        "y": 332,
        "patrolWidth": 138
      },
      {
        "id": "en_W2_L5_2",
        "archetypeId": "w2_scarab_skitter",
        "x": 3291,
        "y": 318,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L5_3",
        "archetypeId": "w2_obelisk_eye",
        "x": 1774,
        "y": 210,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L5_4",
        "archetypeId": "w2_obelisk_eye",
        "x": 2514,
        "y": 210,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L5_5",
        "archetypeId": "w2_anubis_lancer",
        "x": 4800,
        "y": 298,
        "patrolWidth": 150
      },
      {
        "id": "en_W2_L5_6",
        "archetypeId": "w2_obelisk_eye",
        "x": 3053,
        "y": 212,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L5_7",
        "archetypeId": "w2_anubis_lancer",
        "x": 6092,
        "y": 298,
        "patrolWidth": 150
      },
      {
        "id": "en_W2_L5_8",
        "archetypeId": "w2_obelisk_eye",
        "x": 1228,
        "y": 210,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L5_9",
        "archetypeId": "w2_sand_golem",
        "x": 4279,
        "y": 296,
        "patrolWidth": 100
      },
      {
        "id": "en_W2_L5_10",
        "archetypeId": "w2_sand_golem",
        "x": 5703,
        "y": 296,
        "patrolWidth": 100
      },
      {
        "id": "en_W2_L5_11",
        "archetypeId": "w2_obelisk_eye",
        "x": 2005,
        "y": 210,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L5_12",
        "archetypeId": "w2_obelisk_eye",
        "x": 2252,
        "y": 210,
        "patrolWidth": 180
      },
      {
        "id": "en_W2_L5_13",
        "archetypeId": "w2_scarab_skitter",
        "x": 2824,
        "y": 318,
        "patrolWidth": 180
      }
    ],
    "checkpoints": [
      {
        "id": "CP_W2_L5_1",
        "x": 946,
        "y": 286
      },
      {
        "id": "CP_W2_L5_2",
        "x": 1535,
        "y": 286
      },
      {
        "id": "CP_W2_L5_3",
        "x": 2712,
        "y": 288
      },
      {
        "id": "CP_W2_L5_4",
        "x": 3578,
        "y": 288
      },
      {
        "id": "CP_W2_L5_5",
        "x": 5000,
        "y": 288
      },
      {
        "id": "CP_W2_L5_6",
        "x": 5825,
        "y": 288
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "cryst_W2_L5_1",
        "kind": "crystal",
        "x": 547,
        "y": 372,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_2",
        "kind": "crystal",
        "x": 758,
        "y": 324,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_3",
        "kind": "crystal",
        "x": 963,
        "y": 292,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_4",
        "kind": "crystal",
        "x": 1133,
        "y": 240,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_5",
        "kind": "crystal",
        "x": 1196,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_6",
        "kind": "crystal",
        "x": 1260,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_7",
        "kind": "crystal",
        "x": 1323,
        "y": 240,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_8",
        "kind": "crystal",
        "x": 1893,
        "y": 288,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_9",
        "kind": "crystal",
        "x": 2117,
        "y": 316,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_10",
        "kind": "crystal",
        "x": 2386,
        "y": 292,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_11",
        "kind": "crystal",
        "x": 2942,
        "y": 242,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_12",
        "kind": "crystal",
        "x": 3016,
        "y": 219,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_13",
        "kind": "crystal",
        "x": 3089,
        "y": 219,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_14",
        "kind": "crystal",
        "x": 3163,
        "y": 242,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_15",
        "kind": "crystal",
        "x": 3655,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_16",
        "kind": "crystal",
        "x": 3805,
        "y": 132,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_17",
        "kind": "crystal",
        "x": 3960,
        "y": 132,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_18",
        "kind": "crystal",
        "x": 4020,
        "y": 108,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_19",
        "kind": "crystal",
        "x": 4080,
        "y": 132,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_20",
        "kind": "crystal",
        "x": 4514,
        "y": 302,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_21",
        "kind": "crystal",
        "x": 4674,
        "y": 302,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_22",
        "kind": "crystal",
        "x": 5077,
        "y": 217,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_23",
        "kind": "crystal",
        "x": 5227,
        "y": 132,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_24",
        "kind": "crystal",
        "x": 5382,
        "y": 132,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_25",
        "kind": "crystal",
        "x": 5442,
        "y": 108,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_26",
        "kind": "crystal",
        "x": 5502,
        "y": 132,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_27",
        "kind": "crystal",
        "x": 5933,
        "y": 302,
        "value": 1
      },
      {
        "id": "cryst_W2_L5_28",
        "kind": "crystal",
        "x": 6093,
        "y": 302,
        "value": 1
      },
      {
        "id": "item_W2_L5_heal_6",
        "kind": "heal",
        "x": 1066,
        "y": 306,
        "amount": 35
      },
      {
        "id": "item_W2_L5_heal_x",
        "kind": "heal",
        "x": 1655,
        "y": 306,
        "amount": 35
      },
      {
        "id": "item_KEY_W2_L5",
        "kind": "key",
        "keyId": "KEY_W2_L5",
        "x": 3800,
        "y": 132
      },
      {
        "id": "shield_W2_L5",
        "kind": "shield",
        "x": 3650,
        "y": 217
      }
    ],
    "secrets": [
      {
        "id": "SEC_W2_L5",
        "name": "Registro de Egito Futurista #5",
        "lore": "Registro Memória #5 (provisório): A Esfinge Temporal guarda o Fragmento da Memória no topo do santuário.",
        "x": 5442,
        "y": 128
      }
    ],
    "events": [
      "clear_W2-L5"
    ],
    "audio": {
      "world": "W2",
      "isBoss": false
    },
    "visual_theme": "W2",
    "goalPortal": {
      "x": 6735,
      "y": 274,
      "unlocked": true
    },
    "boss": null,
    "completion_criteria": "Alcançar o portal de saída de W2-L5.",
    "qa_criteria": [
      "Saltos validados contra física real de BOLT",
      "Chaves posicionadas antes de portas trancadas correspondentes",
      "Checkpoint, Rank e persistência v2 funcionais"
    ],
    "props": [
      {
        "kind": "W2_obelisk",
        "x": 120,
        "y": 380
      },
      {
        "kind": "W2_urn",
        "x": 342,
        "y": 380
      },
      {
        "kind": "W2_urn",
        "x": 3412,
        "y": 262
      },
      {
        "kind": "W2_urn",
        "x": 1540,
        "y": 260
      },
      {
        "kind": "W2_urn",
        "x": 2722,
        "y": 262
      },
      {
        "kind": "W2_urn",
        "x": 4831,
        "y": 262
      },
      {
        "kind": "W2_obelisk",
        "x": 4959,
        "y": 262
      },
      {
        "kind": "W2_obelisk",
        "x": 3618,
        "y": 262
      },
      {
        "kind": "W2_obelisk",
        "x": 4427,
        "y": 262
      },
      {
        "kind": "W2_obelisk",
        "x": 6122,
        "y": 262
      },
      {
        "kind": "W2_obelisk",
        "x": 4203,
        "y": 262
      },
      {
        "kind": "W2_urn",
        "x": 5854,
        "y": 262
      },
      {
        "kind": "W2_urn",
        "x": 1001,
        "y": 260
      },
      {
        "kind": "W2_obelisk",
        "x": 696,
        "y": 292
      },
      {
        "kind": "W2_obelisk",
        "x": 3286,
        "y": 262
      },
      {
        "kind": "W2_urn",
        "x": 5690,
        "y": 262
      },
      {
        "kind": "W2_urn",
        "x": 5973,
        "y": 262
      }
    ]
  },
  {
    "world_id": "W2",
    "level_id": "W2-L6",
    "title": "W2-L6 · Santuário do Guardião da Memória",
    "narrative_role": "Encontro culminante de Egito Futurista: derrote o Guardião para recuperar o Fragmento de Memória e abrir o próximo mundo.",
    "primary_objective": "Derrote o Guardião de Egito Futurista e recupere o Fragmento de Memória.",
    "secondary_objectives": [
      "Leia os telegraphs do Guardião",
      "Explore a janela de vulnerabilidade (+40% dano)"
    ],
    "mechanics_introduced": [
      "Encontro de Guardião: boss_w2_guardian"
    ],
    "mechanics_combined": [
      "Movimento evasivo + Dash",
      "Contra-ataque em vulnerabilidade",
      "Lajes de Arenito Instáveis e Pontes Solares"
    ],
    "par_time_sec": 90,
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
        "x": 200,
        "y": 380,
        "w": 170,
        "h": 14
      },
      {
        "x": 750,
        "y": 380,
        "w": 170,
        "h": 14
      }
    ],
    "moving": [],
    "specialPlatforms": [
      {
        "id": "b_w2_crumb",
        "kind": "crumbling",
        "x": 470,
        "y": 300,
        "w": 180,
        "h": 16,
        "shakeDuration": 0.7,
        "respawnDuration": 2.4
      }
    ],
    "energyGates": [],
    "lockedDoors": [],
    "hazards": [],
    "enemies": [],
    "checkpoints": [
      {
        "id": "CP_W2_L6_ARENA",
        "x": 110,
        "y": 416
      }
    ],
    "npcs": [],
    "items": [
      {
        "id": "item_W2_boss_heal",
        "kind": "heal",
        "x": 548,
        "y": 235,
        "amount": 40
      },
      {
        "id": "item_W2_boss_shield",
        "kind": "shield",
        "x": 225,
        "y": 325
      }
    ],
    "secrets": [],
    "events": [
      "boss_defeated_W2",
      "fragment_FRAG_MEMORIA"
    ],
    "granted_fragment": "FRAG_MEMORIA",
    "audio": {
      "world": "W2",
      "isBoss": true
    },
    "visual_theme": "W2",
    "goalPortal": {
      "x": 1015,
      "y": 402,
      "unlocked": false
    },
    "boss": {
      "id": "boss_w2_guardian",
      "x": 820,
      "y": 385,
      "arena": {
        "minX": 36,
        "maxX": 1084,
        "floorY": 470
      }
    },
    "completion_criteria": "Derrotar boss_w2_guardian e atravessar o portal com o Fragmento de Memória.",
    "qa_criteria": [
      "Arena dedicada com enquadramento Boss Framing da câmera",
      "3 fases de escalada funcionais",
      "Portal destrava ao derrotar o Guardião e desbloqueia cosmético do mundo"
    ],
    "props": [
      {
        "kind": "W2_obelisk",
        "x": 64,
        "y": 390
      },
      {
        "kind": "W2_urn",
        "x": 972,
        "y": 390
      },
      {
        "kind": "W2_urn",
        "x": 370,
        "y": 390
      },
      {
        "kind": "W2_obelisk",
        "x": 690,
        "y": 390
      }
    ]
  }
];
