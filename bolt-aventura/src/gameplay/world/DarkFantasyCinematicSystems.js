import { intersects } from '../physics/AABB.js';
import { HealthComponent } from '../combat/HealthComponent.js';

/**
 * Expansão Cinematográfica e Definitiva do Universo Dark Fantasy (RC87 — Os Doze Reinos sob o Eclipse):
 * - Raposa de Prata (12 frames, criatura rara que observa e guia BOLT a microáreas secretas)
 * - 6 Espécies Neutras & Raras independentes de combate (registradas para o Jardim de Espécies)
 * - Cogumelos de Impulso (4 frames), Pontes de Corda oscilantes, Polias Interativas,
 *   Fortaleza das Cachoeiras (W4-L4), Jardins da Fortaleza Suspensa (W4-L6) e Microáreas Secretas (12 fases)
 * - 6 NPCs Nomeados Vivos com rotinas de trabalho, vínculos, reação ao céu e reações às 9 skins de BOLT
 * - 4 Inimigos de Elite exclusivos com pontos fracos visuais, interação de esquadrão e adaptação justa de padrões
 */

export const DF_NEUTRAL_SPECIES_CATALOG = Object.freeze([
  { id: 'silver_fox',             name: 'Raposa de Prata',             realm: 'Caminhos Secretos (W4)', rare: true,  col: 0, fly: false, habitat: 'Alcovas escondidas e clareiras sob o luar', behavior: 'Cautelosa e curiosa; acena com a cauda luminosa para guiar exploradores a segredos antigos.' },
  { id: 'sylvan_star_stag',       name: 'Cervo Estelar de Sylvandor',  realm: 'W4-L2 · Sylvandor',      rare: true,  col: 0, fly: false, habitat: 'Bosques bioluminescentes e jardins elevados', behavior: 'Pasta serenamente e salta em arcos suaves quando sente passos apressados.' },
  { id: 'moonlit_whisper_owl',    name: 'Coruja do Crepúsculo',        realm: 'W4-L9 · Noctheria',      rare: false, col: 1, fly: true,  habitat: 'Torres altas e ameias sob o luar violeta', behavior: 'Observa o horizonte em silêncio e plana sobre muralhas quando tempestades se aproximam.' },
  { id: 'arvand_crystal_tortoise',name: 'Tartaruga de Cristal',        realm: 'W4-L3 · Arvand',         rare: false, col: 2, fly: false, habitat: 'Salões subterrâneos ricos em ametista', behavior: 'Caminha devagar pelas pontes anãs carregando cristais que iluminam passagens escuras.' },
  { id: 'oniria_astral_jelly',    name: 'Água-Viva Astral',            realm: 'W4-L10 · Oníria',        rare: true,  col: 3, fly: true,  habitat: 'Ilhas flutuantes do oceano de constelações', behavior: 'Pulsa em harmonia com as estrelas e flutua calmamente acima das correntes de ar.' },
  { id: 'ignis_ember_newt',       name: 'Salamandra de Brasa',         realm: 'W4-L8 · Ignis',          rare: false, col: 4, fly: false, habitat: 'Passarelas aquecidas próximas às forjas', behavior: 'Aquece-se perto das fornalhas e corre soltando pequenas faíscas inofensivas.' },
  { id: 'aquaria_dew_frog',       name: 'Sapo-Lótus de Aquária',       realm: 'W4-L4 · Aquária',        rare: false, col: 5, fly: false, habitat: 'Fontes, aquedutos e Fortaleza das Cachoeiras', behavior: 'Salta alegremente entre poças de chuva e adora a névoa das quedas d’água.' }
]);

const STAGE_NEUTRAL_SPECIES = Object.freeze({
  'W4-L1': ['aquaria_dew_frog', 'moonlit_whisper_owl'],
  'W4-L2': ['sylvan_star_stag', 'aquaria_dew_frog'],
  'W4-L3': ['arvand_crystal_tortoise', 'ignis_ember_newt'],
  'W4-L4': ['aquaria_dew_frog', 'sylvan_star_stag'],
  'W4-L5': ['moonlit_whisper_owl', 'oniria_astral_jelly'],
  'W4-L6': ['sylvan_star_stag', 'aquaria_dew_frog'],
  'W4-L7': ['moonlit_whisper_owl', 'sylvan_star_stag'],
  'W4-L8': ['ignis_ember_newt', 'arvand_crystal_tortoise'],
  'W4-L9': ['moonlit_whisper_owl', 'oniria_astral_jelly'],
  'W4-L10': ['oniria_astral_jelly', 'sylvan_star_stag'],
  'W4-L11': ['ignis_ember_newt', 'moonlit_whisper_owl'],
  'W4-L12': ['moonlit_whisper_owl', 'oniria_astral_jelly']
});

const SILVER_FOX_STAGES = new Set(['W4-L1', 'W4-L2', 'W4-L4', 'W4-L6', 'W4-L10']);

export const DF_LIVING_NPCS = Object.freeze([
  {
    id: 'df_npc_bram', row: 0, name: 'Bram · Ferreiro de Lanternas', stages: ['W4-L1', 'W4-L6'],
    routine: 'crafting', relation: 'Fornece lanternas de obsidiana para a guarda de Selene em Noctheria.',
    lines: [
      'Bram: “Cada lanterna que forjo em Eldoria segue até as muralhas de Selene em Noctheria. O eclipse nunca apagou nossa chama!”',
      'Bram: “Ouvi dizer que uma Raposa de Prata foi vista perto das raízes luminosas adiante — se ela acenar, siga o brilho!”'
    ],
    skinReactions: {
      skin_w4_dark: 'Bram: “Essa armadura do Vitral Lunar... você honra os antigos guardiões de Dark Fantasy, BOLT!”',
      skin_w5_medieval: 'Bram: “Bela forja dourada! Um mestre ferreiro de mão cheia poliu essa couraça!”',
      skin_legendary_eternity: 'Bram: “Pelas forjas antigas! Seu núcleo brilha como a própria constelação restaurada!”'
    }
  },
  {
    id: 'df_npc_orin', row: 1, name: 'Orin · Jovem Druida', stages: ['W4-L2', 'W4-L10'],
    routine: 'tending', relation: 'Aprendeu com Marina a nutrir mudas com a névoa luminosa de Aquária.',
    lines: [
      'Orin: “Os cogumelos de impulso de Sylvandor respondem a passos leves! Salte bem no centro da cúpula azul para alcançar os galhos altos.”',
      'Orin: “O Cervo Estelar voltou esta manhã... sinal de que sua passagem está devolvendo calma à floresta, BOLT!”'
    ],
    skinReactions: {
      skin_w2_egito: 'Orin: “Esses tons solares lembram as sementes antigas do deserto de que Aldous falou!”',
      skin_w7_natal: 'Orin: “Um gorro de inverno no meio da floresta? Haha, adorei o estilo acolhedor!”'
    }
  },
  {
    id: 'df_npc_helga', row: 2, name: 'Helga · Engenheira Anã', stages: ['W4-L3', 'W4-L8'],
    routine: 'hammering', relation: 'Projetou as polias de contrapeso usadas tanto em Arvand quanto em Ignis.',
    lines: [
      'Helga: “Nossas polias de bronze ainda aguentam toneladas! Suba na plataforma suspensa para alcançar as galerias de cristal lá no alto.”',
      'Helga: “Cuidado com o Golem Punho-de-Cristal adiante: quando ele golpear o chão, o núcleo roxo no peito fica exposto!”'
    ],
    skinReactions: {
      skin_w1_cybercore: 'Helga: “Uau, circuitos de Cybercore! Trocaria três engrenagens de safira só para estudar esse chassi!”',
      skin_w3_segredos: 'Helga: “Latão fino e chapéu de detetive? Combina demais com nossos relógios anões!”'
    }
  },
  {
    id: 'df_npc_marina', row: 3, name: 'Marina · Guardiã do Farol', stages: ['W4-L4'],
    routine: 'lantern_care', relation: 'Envia sinais luminosos da Fortaleza das Cachoeiras até os cronistas de Albéria.',
    lines: [
      'Marina: “Bem-vindo à Fortaleza das Cachoeiras, BOLT! Há uma câmara esquecida atrás da queda d’água luminosa — observe o brilho na pedra.”',
      'Marina: “A Hidromante Vespera despertou nas comportas superiores. Use o terreno elevado quando a onda turquesa subir!”'
    ],
    skinReactions: {
      skin_w6_vaporwave: 'Marina: “Esse brilho neon quase rivaliza com o feixe do meu farol na chuva!”',
      skin_w4_dark: 'Marina: “Com esse brasão lunar, até as marés de Aquária reconhecem sua coragem.”'
    }
  },
  {
    id: 'df_npc_aldous', row: 4, name: 'Aldous · Cronista Arcano', stages: ['W4-L5', 'W4-L7'],
    routine: 'reading', relation: 'Preserva os registros que serão exibidos no Museu dos Sete Universos.',
    lines: [
      'Aldous: “Cada monólito rúnico e criatura rara que você descobre enriquece o Museu dos Sete Universos e o Jardim de Espécies.”',
      'Aldous: “Nos picos de Aurelion, o vento dobra pontes de corda — e o cavaleiro grifo Auren testa quem ousa cruzar as nuvens.”'
    ],
    skinReactions: {
      bolt_original: 'Aldous: “Esse cachecol vermelho... há registros antigos dos Cronistas mencionando uma inventora que usava exatamente esse fio.”',
      skin_legendary_eternity: 'Aldous: “Os tomos previam a Unidade Infinita! É uma honra caminhar no mesmo século que você.”'
    }
  },
  {
    id: 'df_npc_selene', row: 5, name: 'Selene · Vigília de Noctheria', stages: ['W4-L9', 'W4-L11', 'W4-L12'],
    routine: 'watch', relation: 'Mantém contato por sinais de lanterna com Bram em Eldoria.',
    lines: [
      'Selene: “Olhe para o céu de Drakoria, BOLT... quando o Dragão Colossal atravessa as nuvens, toda a ponte escurece sob suas asas.”',
      'Selene: “Os Cavaleiros da Lanterna de Obsidiana bloqueiam tiros de frente — espere a investida de escudo e acerte a lanterna nas costas!”'
    ],
    skinReactions: {
      skin_w4_dark: 'Selene: “Você veste o aço da própria lua. Os sentinelas de Noctheria caminham ao seu lado!”',
      skin_w3_segredos: 'Selene: “Passos silenciosos sob a névoa... você se sentiria em casa nas nossas rondas noturnas.”'
    }
  }
]);

export const DF_ELITE_DEFS = Object.freeze({
  w4_elite_obsidian_knight: {
    id: 'w4_elite_obsidian_knight', row: 0, name: 'Cavaleiro da Lanterna de Obsidiana',
    stages: ['W4-L1', 'W4-L9'], hp: 185, speed: 68, damage: 22, w: 48, h: 64, flying: false,
    weaknessHint: 'Escudo frontal blindado · Acerte a lanterna ciano nas costas após a investida!',
    frontShield: true, crystalReward: 38
  },
  w4_elite_sylvan_stalker: {
    id: 'w4_elite_sylvan_stalker', row: 1, name: 'Caçador de Espinhos de Sylvandor',
    stages: ['W4-L2', 'W4-L6'], hp: 155, speed: 122, damage: 19, w: 44, h: 58, flying: false,
    weaknessHint: 'Ágil e adaptativo · Vulnerável logo após estender o chicote de espinhos!',
    frontShield: false, crystalReward: 35
  },
  w4_elite_crystal_golem: {
    id: 'w4_elite_crystal_golem', row: 2, name: 'Golem Punho-de-Cristal de Arvand',
    stages: ['W4-L3', 'W4-L8'], hp: 230, speed: 56, damage: 25, w: 54, h: 68, flying: false,
    weaknessHint: 'Carapaça de pedra · Mire no núcleo ametista exposto no golpe de impacto!',
    frontShield: true, crystalReward: 44
  },
  w4_elite_void_drakorian: {
    id: 'w4_elite_void_drakorian', row: 3, name: 'Guarda Asa-do-Vazio de Drakoria',
    stages: ['W4-L11', 'W4-L12'], hp: 205, speed: 134, damage: 24, w: 50, h: 64, flying: true,
    weaknessHint: 'Coordena patrulhas aéreas · Vulnerável durante a recuperação do corte rasante!',
    frontShield: false, crystalReward: 48
  }
});

const STAGE_MICROAREA_LORE = Object.freeze({
  'W4-L1':  { col: 3, title: 'Alcova das Raízes de Eldoria',     lore: 'Os primeiros duendes artesãos plantaram raízes luminosas para guiar viajantes perdidos na névoa.' },
  'W4-L2':  { col: 3, title: 'Clareira da Raposa de Prata',       lore: 'Dizem que quem avista a Raposa de Prata em Sylvandor encontra sempre uma passagem esquecida.' },
  'W4-L3':  { col: 2, title: 'Altar das Lanternas Anãs',          lore: 'Cada cristal de Arvand ressoa com as polias antigas esculpidas antes do Grande Colapso.' },
  'W4-L4':  { col: 0, title: 'Santuário Atrás da Cachoeira',      lore: 'Atrás das cortinas de água da Fortaleza das Cachoeiras repousa a fonte-dragão dos antigos navegantes.' },
  'W4-L5':  { col: 1, title: 'Monólito dos Cronistas Ocultos',    lore: '“Sete universos ligados por escolha, não por correntes.” — Inscrição anterior ao Projeto Perfeição.' },
  'W4-L6':  { col: 0, title: 'Mirante dos Jardins Suspensos',     lore: 'Os Jardins da Fortaleza Suspensa de Albéria foram erguidos para receber flores de todos os reinos.' },
  'W4-L7':  { col: 1, title: 'Marco dos Ventos de Aurelion',      lore: 'No ponto mais alto dos picos alpinos, o vento traz ecos das auroras de outro universo.' },
  'W4-L8':  { col: 2, title: 'Oficina Esquecida da Grande Forja', lore: 'Ferramentas anãs deixadas intactas provam que os mestres de Ignis lutaram até o último minuto.' },
  'W4-L9':  { col: 1, title: 'Estela da Vigília Crepuscular',     lore: 'Nomes de sentinelas que mantiveram as lanternas acesas durante toda a longa noite de Malakor.' },
  'W4-L10': { col: 3, title: 'Gruta dos Sonhos Estelares',        lore: 'Um fragmento de céu refletido em cristal guarda lembranças felizes dos doze reinos.' },
  'W4-L11': { col: 0, title: 'Varanda do Voo Dracônico',          lore: 'Deste mirante de pedra, os guardiões de Drakoria saudavam os dragões ancestrais no horizonte.' },
  'W4-L12': { col: 1, title: 'Juramento Quebrado de Eclipsia',    lore: 'Aqui Malakor selou o pacto do eclipse — acreditando proteger seu povo ao congelar o tempo.' }
});

export class DarkFantasyCinematicSystems {
  constructor() {
    this.active = false;
    this.levelId = null;
    this.mushrooms = [];
    this.ropeBridges = [];
    this.pulleyLifts = [];
    this.structures = [];
    this.microarea = null;
    this.overlook = null;
    this.endingLandmark = null;
    this.silverFox = null;
    this.neutralFauna = [];
    this.livingNpcs = [];
    this.npcPairs = [];
    this.elites = [];
    this.time = 0;
    this._contextualPrompt = null;
    this._playerJumpSpam = 0;
    this._playerDashSpam = 0;
    this._lastPlayerOnGround = true;
    this._lastPlayerDashing = false;
  }

  load(level, progressState = null) {
    this.active = Boolean(level && level.world_id === 'W4');
    this.levelId = level?.level_id || null;
    this.mushrooms.length = 0;
    this.ropeBridges.length = 0;
    this.pulleyLifts.length = 0;
    this.structures.length = 0;
    this.microarea = null;
    this.overlook = null;
    this.endingLandmark = null;
    this.silverFox = null;
    this.neutralFauna.length = 0;
    this.livingNpcs.length = 0;
    this.npcPairs.length = 0;
    this.elites.length = 0;
    this.time = 0;
    this._contextualPrompt = null;
    this._playerJumpSpam = 0;
    this._playerDashSpam = 0;
    if (!this.active || !level) return;

    const solids = (level.solids || []).filter((s) => s.y > 0 && s.w >= 160);
    if (!solids.length) return;
    const lid = level.level_id;
    const unlockedFlags = progressState?.narrative_flags || {};

    const anchors = level.dfCinematicAnchors || null;
    const stageCompleted = Boolean((progressState?.completed_level_ids || []).includes(lid));

    if (anchors?.mushrooms?.length) {
      for (const am of anchors.mushrooms) this.mushrooms.push({ ...am, animTimer: 0, cooldown: 0 });
    }
    if (anchors?.ropeBridges?.length) {
      for (const ar of anchors.ropeBridges) this.ropeBridges.push({ ...ar, sag: 0, sagVel: 0, swayPhase: 0 });
    }
    if (anchors?.pulleyLifts?.length) {
      for (const ap of anchors.pulleyLifts) this.pulleyLifts.push({ ...ap, y: ap.baseY, dir: -1, active: false, gearAngle: 0 });
    }
    if (anchors?.structures?.length) {
      for (const as of anchors.structures) this.structures.push({ ...as });
    }
    if (anchors?.microarea) {
      this.microarea = { ...anchors.microarea, discovered: Boolean(unlockedFlags[anchors.microarea.id]) };
    } else if (STAGE_MICROAREA_LORE[lid]) {
      const maSpec = STAGE_MICROAREA_LORE[lid];
      const sMa = solids[Math.min(solids.length - 1, Math.floor(solids.length * 0.78))];
      this.microarea = { id: `microarea_${lid}`, col: maSpec.col, title: maSpec.title, lore: maSpec.lore, x: Math.round(sMa.x + 28), y: Math.round(sMa.y - 94), w: 88, h: 94, discovered: Boolean(unlockedFlags[`microarea_${lid}`]) };
    }
    this.overlook = anchors?.overlook ? { ...anchors.overlook } : null;
    this.endingLandmark = anchors?.endingLandmark ? { ...anchors.endingLandmark } : null;

    if (anchors?.silverFox) {
      const af = anchors.silverFox;
      this.silverFox = {
        id: `silver_fox_${lid}`, x: af.x, homeX: af.x, minX: af.minX, maxX: af.maxX,
        y: af.y, w: 56, h: 54, facing: 1, state: 'sit', stateTimer: 0, animTime: 0,
        discovered: false, faded: false, guideX: af.guideX
      };
    } else if (SILVER_FOX_STAGES.has(lid) && this.microarea) {
      const sFox = solids[Math.min(solids.length - 1, Math.floor(solids.length * 0.72))];
      const fx = Math.round(sFox.x + Math.max(24, sFox.w * 0.35));
      this.silverFox = { id: `silver_fox_${lid}`, x: fx, homeX: fx, minX: sFox.x + 12, maxX: sFox.x + sFox.w - 60, y: Math.round(sFox.y - 54), w: 56, h: 54, facing: 1, state: 'sit', stateTimer: 0, animTime: 0, discovered: false, faded: false, guideX: Math.min(sFox.x + sFox.w - 64, fx + 150) };
    }

    // 7. Espécies Neutras & Raras independentes de combate (2–3 exemplares por fase)
    const speciesIds = STAGE_NEUTRAL_SPECIES[lid] || ['aquaria_dew_frog', 'moonlit_whisper_owl'];
    speciesIds.forEach((sid, idx) => {
      const spec = DF_NEUTRAL_SPECIES_CATALOG.find((c) => c.id === sid);
      if (!spec) return;
      const s = solids[Math.min(solids.length - 1, Math.floor(solids.length * (0.18 + idx * 0.42)))];
      const cx = Math.round(s.x + s.w * 0.45);
      const cy = spec.fly ? Math.round(s.y - 118) : Math.round(s.y - 52);
      this.neutralFauna.push({
        id: `nfauna_${lid}_${idx}`,
        speciesId: spec.id, name: spec.name, col: spec.col, fly: spec.fly, rare: spec.rare,
        x: cx, homeX: cx, homeY: cy, minX: s.x + 14, maxX: s.x + s.w - 58,
        y: cy, w: 52, h: 52, facing: idx % 2 === 0 ? 1 : -1,
        phase: idx * 1.7, resting: false, discovered: false, fleeTimer: 0
      });
    });

    // 8. NPCs Nomeados Vivos + Duplas Conversando entre Si + Reação Pós-Conclusão da Fase!
    const stageNpcs = DF_LIVING_NPCS.filter((n) => n.stages.includes(lid));
    stageNpcs.forEach((ndef, idx) => {
      const s = solids[Math.min(solids.length - 1, Math.floor(solids.length * (0.14 + idx * 0.30)))];
      const nx = Math.round(s.x + Math.max(30, s.w * 0.28));
      const postLine = stageCompleted
        ? `${ndef.name.split('·')[0].trim()}: “Que bom ver você de volta, BOLT! Desde que você passou por aqui, o reino respira muito mais tranquilo.”`
        : null;
      const lines = postLine ? [postLine, ...ndef.lines] : [...ndef.lines];
      const mainNpc = {
        id: `${ndef.id}_${lid}`,
        npcId: ndef.id, name: ndef.name, row: ndef.row, routine: ndef.routine,
        relation: ndef.relation, lines, skinReactions: ndef.skinReactions,
        x: nx, y: Math.round(s.y - 92), w: 72, h: 92,
        facing: 1, state: 'work', talked: false, skyReactTimer: 0, animPhase: idx * 1.4
      };
      this.livingNpcs.push(mainNpc);
      if (idx === 0 && s.w >= 260) {
        const partnerDef = DF_LIVING_NPCS[(ndef.row + 1) % DF_LIVING_NPCS.length];
        const px2 = Math.min(s.x + s.w - 64, nx + 74);
        const partnerNpc = {
          id: `${partnerDef.id}_visitor_${lid}`,
          npcId: partnerDef.id, name: `${partnerDef.name.split('·')[0].trim()} (Visitante)`,
          row: partnerDef.row, routine: 'converse', relation: partnerDef.relation,
          lines: [`${partnerDef.name.split('·')[0].trim()}: “Vim trocar notícias com ${ndef.name.split('·')[0].trim()} — os doze reinos voltaram a se ajudar!”`],
          skinReactions: partnerDef.skinReactions,
          x: px2, y: Math.round(s.y - 92), w: 72, h: 92,
          facing: -1, state: 'interact', talked: false, skyReactTimer: 0, animPhase: idx * 1.4 + 0.7
        };
        this.livingNpcs.push(partnerNpc);
        this.npcPairs.push({
          a: mainNpc, b: partnerNpc,
          chatter: ['“As lanternas aguentaram a tempestade!”', '“Ouvi dizer que o viajante azul chegou!”', '“Olhe o céu — as nuvens estão mudando!”']
        });
      }
    });

    // 9. Inimigos de Elite Exclusivos com Pontos Fracos & Adaptação Controlada!
    const stageElites = Object.values(DF_ELITE_DEFS).filter((e) => e.stages.includes(lid));
    stageElites.forEach((edef, idx) => {
      const s = solids[Math.min(solids.length - 1, Math.floor(solids.length * (0.58 + idx * 0.16)))];
      const ex = Math.round(s.x + s.w * 0.55);
      const ey = edef.flying ? Math.round(s.y - 122) : Math.round(s.y - edef.h);
      this.elites.push({
        id: `${edef.id}_${lid}_${idx}`,
        def: edef,
        x: ex, y: ey, homeX: ex, homeY: ey,
        minX: s.x + 16, maxX: s.x + s.w - edef.w - 16,
        w: edef.w, h: edef.h, vx: 0, vy: 0, facing: -1,
        health: new HealthComponent(edef.hp, 0),
        dead: false, state: 'patrol', stateTimer: 0, cooldown: 1.2,
        weakpointExposed: false, adaptCounter: 0, animTime: idx * 0.9
      });
    });
  }

  getContextualPrompt(player) {
    if (!this.active || !player) return null;
    return this._contextualPrompt;
  }

  tryInteract(player, { progress, audio, particles, ui, dialogue, cosmeticId = 'bolt_original', events } = {}) {
    if (!this.active || !player) return false;
    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;

    // 1. Interagir com NPC Nomeado Vivo (reação à skin + rotina + história!)
    for (const npc of this.livingNpcs) {
      if (Math.hypot(px - (npc.x + npc.w * 0.5), py - (npc.y + npc.h * 0.5)) < 82) {
        npc.state = 'interact';
        npc.facing = px >= npc.x ? 1 : -1;
        player.animator?.triggerReaction?.('npc_greet', 0.9);
        const lines = [...npc.lines];
        const skinLine = npc.skinReactions?.[cosmeticId];
        if (skinLine) lines.unshift(skinLine);
        if (!npc.talked) {
          npc.talked = true;
          progress?.recordMetNpc?.(npc.npcId);
          progress?.addChronoCrystals?.(15);
        }
        audio?.playSfx?.('ui');
        if (dialogue?.open) {
          dialogue.open({ speaker: npc.name, status: 'CANON', lines });
        } else {
          ui?.showToast?.(`${npc.name}: ${lines[0]}`, 3200);
        }
        events?.emit?.('w4:livingNpcTalk', { npcId: npc.npcId, cosmeticId });
        return true;
      }
    }

    // 2. Interagir com Microárea Secreta (Exame de Relíquia / Monólito!)
    if (this.microarea && Math.hypot(px - (this.microarea.x + 44), py - (this.microarea.y + 48)) < 88) {
      const first = !this.microarea.discovered;
      this.microarea.discovered = true;
      player.animator?.triggerReaction?.(first ? 'secret_triumph' : 'examine_relic', 1.15);
      if (first) {
        progress?.setFlag?.(this.microarea.id, true);
        progress?.addChronoCrystals?.(30);
        audio?.playSfx?.('collect');
        particles?.burst?.(this.microarea.x + 44, this.microarea.y + 40, { count: 24, color: '#38bdf8', speed: 180 });
      } else {
        audio?.playSfx?.('ui');
      }
      ui?.showToast?.(`✦ ${this.microarea.title}: ${this.microarea.lore}${first ? ' (+30 ◈)' : ''}`, 4200);
      events?.emit?.('w4:microareaDiscovered', { id: this.microarea.id, title: this.microarea.title });
      return true;
    }

    // 3. Interagir com Polia Anã
    for (const pl of this.pulleyLifts) {
      if (Math.hypot(px - (pl.x + pl.w * 0.5), py - (pl.y + 8)) < 96) {
        pl.active = !pl.active;
        player.animator?.triggerReaction?.('pull_lever', 0.65);
        audio?.playSfx?.('w4_chains');
        ui?.showToast?.(pl.active ? 'Polia Anã acionada — elevador em movimento!' : 'Polia Anã travada!', 1800);
        return true;
      }
    }
    return false;
  }

  update(dt, player, { combat = null, enemies = [], colossalEvents = null, isRaining = false, audio = null, particles = null, ui = null, progress = null, events = null } = {}) {
    if (!this.active || !player) return;
    this.time += dt;
    this._contextualPrompt = null;

    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;
    const feetY = player.y + player.h;

    // Rastreia padrões repetitivos do jogador para adaptação justa dos Elites
    if (this._lastPlayerOnGround && !player.onGround && player.vy < -200) {
      this._playerJumpSpam = Math.min(5, this._playerJumpSpam + 1);
    } else {
      this._playerJumpSpam = Math.max(0, this._playerJumpSpam - dt * 0.45);
    }
    if (!this._lastPlayerDashing && player.isDashing) {
      this._playerDashSpam = Math.min(5, this._playerDashSpam + 1);
    } else {
      this._playerDashSpam = Math.max(0, this._playerDashSpam - dt * 0.4);
    }
    this._lastPlayerOnGround = player.onGround;
    this._lastPlayerDashing = Boolean(player.isDashing);

    // Reação contextual de BOLT ao vento forte / tempestade ou passagem de Criatura Colossal!
    if (colossalEvents?.isEventVisible?.() && player.onGround && Math.abs(player.vx) < 12) {
      player.animator?.setAmbientReaction?.('sky_awe');
    } else if (isRaining && player.onGround && Math.abs(player.vx) < 12 && (this.levelId === 'W4-L7' || this.levelId === 'W4-L9' || this.levelId === 'W4-L11')) {
      player.animator?.setAmbientReaction?.('wind_brace');
    } else {
      player.animator?.setAmbientReaction?.(null);
    }

    // 1. Cogumelos de Impulso Bioluminescentes (4 frames)
    for (const m of this.mushrooms) {
      if (m.cooldown > 0) m.cooldown = Math.max(0, m.cooldown - dt);
      if (m.animTimer > 0) m.animTimer = Math.max(0, m.animTimer - dt);
      if (m.cooldown <= 0 && player.vy >= 0 && intersects(player, m)) {
        player.vy = -m.launchSpeed;
        player.onGround = false;
        player.jumpsRemaining = Math.max(1, player.jumpsRemaining || 1);
        m.animTimer = 0.52;
        m.cooldown = 0.25;
        audio?.playSfx?.('bounce');
        particles?.burst?.(m.x + m.w * 0.5, m.y + 8, { count: 16, color: '#22d3ee', speed: 175 });
      }
    }

    // 2. Pontes de Corda Oscilantes (suporte caminhável com física de mola)
    for (const rb of this.ropeBridges) {
      rb.swayPhase += dt * 2.4;
      let stepped = false;
      const surfaceY = rb.y + rb.sag;
      if (player.vy >= 0 && player.x + player.w > rb.x + 6 && player.x < rb.x + rb.w - 6 && feetY >= surfaceY - 8 && feetY <= surfaceY + 18) {
        player.y = surfaceY - player.h;
        player.vy = 0;
        player.onGround = true;
        stepped = true;
      }
      const targetSag = stepped ? 9.5 : 0;
      rb.sagVel += (targetSag - rb.sag) * 42 * dt;
      rb.sagVel *= Math.max(0, 1 - dt * 6.5);
      rb.sag += rb.sagVel * dt;
    }

    // 3. Polias Interativas com Engrenagem
    for (const pl of this.pulleyLifts) {
      if (Math.hypot(px - (pl.x + pl.w * 0.5), py - pl.y) < 92) {
        this._contextualPrompt = { icon: '⚙', label: 'INT · Acionar Polia Anã' };
      }
      if (pl.active) {
        pl.gearAngle += dt * 4.2 * pl.dir;
        pl.y += pl.dir * 68 * dt;
        if (pl.y <= pl.topY) { pl.y = pl.topY; pl.dir = 1; }
        if (pl.y >= pl.baseY) { pl.y = pl.baseY; pl.dir = -1; }
      }
      if (player.vy >= 0 && player.x + player.w > pl.x && player.x < pl.x + pl.w && feetY >= pl.y - 6 && feetY <= pl.y + 18) {
        player.y = pl.y - player.h;
        player.vy = 0;
        player.onGround = true;
      }
    }

    if (this.microarea && Math.hypot(px - (this.microarea.x + 44), py - (this.microarea.y + 48)) < 88) {
      this._contextualPrompt = { icon: '✦', label: `INT · Examinar ${this.microarea.title}` };
      if (player.onGround && Math.abs(player.vx) < 12) player.animator?.setAmbientReaction?.('curious_inspect');
    } else if (this.overlook && Math.abs(px - this.overlook.x) < 92 && Math.abs(feetY - this.overlook.y) < 36) {
      this._contextualPrompt = { icon: '🏔', label: this.overlook.label };
      if (player.onGround && Math.abs(player.vx) < 12) {
        player.animator?.setAmbientReaction?.(colossalEvents?.isEventVisible?.() ? 'sky_awe' : 'hero_vista');
      }
    }

    // 5. Raposa de Prata Rara (12 frames, cautelosa, acena e guia até a microárea!)
    if (this.silverFox && !this.silverFox.faded) {
      const f = this.silverFox;
      f.animTime += dt;
      const dist = Math.hypot(px - (f.x + 28), py - (f.y + 28));
      if (dist < 240 && !f.discovered) {
        f.discovered = true;
        f.state = 'beckon';
        f.stateTimer = 2.6;
        progress?.recordCreatureDiscovered?.('silver_fox');
        progress?.addChronoCrystals?.(20);
        audio?.playSfx?.('crystal');
        particles?.burst?.(f.x + 28, f.y + 24, { count: 18, color: '#bae6fd', speed: 130 });
        ui?.showToast?.('✦ Criatura Rara avistada: RAPOSA DE PRATA! Ela parece guiar para um segredo (+20 ◈)', 3600);
        player.animator?.triggerReaction?.('watch_creature', 1.1);
      } else if (dist < 175 && f.state === 'sit') {
        f.state = 'tilt';
      } else if (f.state === 'beckon') {
        f.stateTimer -= dt;
        f.facing = px >= f.x ? 1 : -1;
        if (f.stateTimer <= 0) {
          f.state = 'walk';
        }
      } else if (f.state === 'walk') {
        const dx = f.guideX - f.x;
        if (Math.abs(dx) <= 6) {
          f.state = 'fade';
          f.stateTimer = 1.6;
        } else {
          f.facing = dx >= 0 ? 1 : -1;
          f.x += f.facing * 88 * dt;
        }
      } else if (f.state === 'fade') {
        f.stateTimer -= dt;
        if (f.stateTimer <= 0) f.faded = true;
      }
      if (dist < 160) {
        this._contextualPrompt = this._contextualPrompt || { icon: '🦊', label: 'Raposa de Prata · Criatura Rara' };
      }
    }

    // 6. 6 Espécies Neutras & Raras (ecossistema independente + registro no Jardim de Espécies)
    for (const nf of this.neutralFauna) {
      if (Math.abs(nf.x - px) > 950) continue;
      nf.phase += dt * 2.2;
      const dist = Math.hypot(px - (nf.x + 26), py - (nf.y + 26));
      if (dist < 165 && !nf.discovered) {
        nf.discovered = true;
        progress?.recordCreatureDiscovered?.(nf.speciesId);
        if (nf.rare) {
          ui?.showToast?.(`✦ Espécie registrada no Jardim: ${nf.name}`, 2400);
        }
      }
      if (dist < 85 && Math.abs(player.vx) > 130) {
        nf.fleeTimer = 1.0;
        nf.facing = nf.x >= px ? 1 : -1;
      }
      if (nf.fleeTimer > 0) {
        nf.fleeTimer = Math.max(0, nf.fleeTimer - dt);
        nf.x = Math.max(nf.minX, Math.min(nf.maxX, nf.x + nf.facing * 92 * dt));
      } else {
        nf.resting = isRaining && !nf.fly && nf.speciesId !== 'aquaria_dew_frog';
        if (!nf.resting) {
          const targetX = nf.homeX + Math.sin(nf.phase * 0.55) * 48;
          const vx = (targetX - nf.x) * 1.4;
          nf.x = Math.max(nf.minX, Math.min(nf.maxX, nf.x + vx * dt));
          if (Math.abs(vx) > 3) nf.facing = vx >= 0 ? 1 : -1;
          if (nf.fly) nf.y = nf.homeY + Math.cos(nf.phase * 1.1) * 14;
        }
      }
    }

    // 7. NPCs Nomeados Vivos (rotina + olhar para o céu quando dragão/navio passa + prompt contextual)
    const skyEventActive = Boolean(colossalEvents?.isEventVisible?.());
    for (const npc of this.livingNpcs) {
      if (Math.abs(npc.x - px) > 950) continue;
      npc.animPhase += dt * 3.0;
      const dist = Math.hypot(px - (npc.x + npc.w * 0.5), py - (npc.y + npc.h * 0.5));
      if (dist < 82) {
        npc.facing = px >= npc.x ? 1 : -1;
        npc.state = 'interact';
        this._contextualPrompt = { icon: '💬', label: `INT · Conversar com ${npc.name}` };
      } else if (skyEventActive) {
        npc.state = 'sky_watch';
      } else {
        npc.state = 'work';
      }
    }

    // 8. 4 Inimigos de Elite Exclusivos (pontos fracos legíveis + coordenação + adaptação controlada!)
    for (const el of this.elites) {
      if (el.dead || Math.abs(el.x - px) > 920) continue;
      el.animTime += dt;
      el.health.update(dt);
      el.cooldown = Math.max(0, el.cooldown - dt);

      const cx = el.x + el.w * 0.5;
      const cy = el.y + el.h * 0.5;
      const dx = px - cx;
      const dist = Math.hypot(dx, py - cy);

      if (el.state === 'patrol') {
        el.weakpointExposed = false;
        const nextX = el.x + el.facing * el.def.speed * 0.6 * dt;
        if (nextX <= el.minX) { el.x = el.minX; el.facing = 1; }
        else if (nextX >= el.maxX) { el.x = el.maxX; el.facing = -1; }
        else el.x = nextX;
        if (el.def.flying) el.y = el.homeY + Math.sin(el.animTime * 2.4) * 14;

        if (dist < 310 && el.cooldown <= 0) {
          el.facing = dx >= 0 ? 1 : -1;
          el.state = 'telegraph';
          // Adaptação justa: reduz levemente telegrafia apenas se jogador repetir dash/pulo sem parar, mantendo janela legível >= 0.42s!
          const adapt = (this._playerJumpSpam >= 3 || this._playerDashSpam >= 3) ? 0.12 : 0;
          el.stateTimer = Math.max(0.44, 0.62 - adapt);
          // Coordenação de esquadrão: alerta inimigos próximos!
          for (const ally of enemies) {
            ally?.notifySquadAlert?.(px, cx, cy);
          }
        }
      } else if (el.state === 'telegraph') {
        el.stateTimer -= dt;
        if (el.stateTimer <= 0) {
          el.state = 'attack';
          el.stateTimer = 0.46;
          el.weakpointExposed = true; // Abre janela de ponto fraco legível!
          el.vx = el.facing * (el.def.flying ? 210 : 165);
          if (combat && el.def.id === 'w4_elite_void_drakorian') {
            combat.spawnEnemyProjectile?.({ x: cx, y: cy, vx: el.facing * 260, vy: 40, damage: 16, color: '#f43f5e' });
          }
        }
      } else if (el.state === 'attack') {
        el.stateTimer -= dt;
        el.x = Math.max(el.minX, Math.min(el.maxX, el.x + el.vx * dt));
        el.vx *= 0.90;
        if (intersects(player, el)) {
          player.takeDamage?.(el.def.damage, cx, events);
        }
        if (el.stateTimer <= 0) {
          el.state = 'recover';
          el.stateTimer = 0.85; // Janela clara de ponto fraco exposto!
          el.weakpointExposed = true;
        }
      } else if (el.state === 'recover') {
        el.stateTimer -= dt;
        if (el.stateTimer <= 0) {
          el.state = 'patrol';
          el.weakpointExposed = false;
          el.cooldown = 1.45;
        }
      }

      // Colisão com projéteis do jogador (respeitando escudo frontal vs ponto fraco traseiro/exposto!)
      if (combat?.projectiles) {
        for (const proj of combat.projectiles) {
          if (!proj.fromPlayer || proj.dead) continue;
          if (!intersects(proj, el)) continue;
          proj.dead = true;
          const hitFromBehind = (proj.x < cx && el.facing > 0) || (proj.x > cx && el.facing < 0);
          const hitWeakpoint = el.weakpointExposed || hitFromBehind;
          if (el.def.frontShield && !hitWeakpoint && !proj.pierce) {
            audio?.playSfx?.('shield_block');
            particles?.burst?.(proj.x, proj.y, { count: 6, color: '#94a3b8', speed: 100 });
            continue;
          }
          const mult = hitWeakpoint ? 1.75 : 1.0;
          const dmg = Math.round((proj.damage || 15) * mult);
          el.health.takeDamage(dmg, { ignoreInvuln: true });
          audio?.playSfx?.(hitWeakpoint ? 'crit' : 'hit');
          particles?.burst?.(cx, cy, { count: hitWeakpoint ? 14 : 7, color: hitWeakpoint ? '#38bdf8' : '#fde047', speed: 150 });
          if (el.health.dead) {
            el.dead = true;
            progress?.addChronoCrystals?.(el.def.crystalReward);
            audio?.playSfx?.('victory');
            particles?.burst?.(cx, cy, { count: 26, color: '#fbbf24', speed: 210 });
            ui?.showToast?.(`★ Elite derrotado: ${el.def.name} (+${el.def.crystalReward} ◈)`, 2800);
            events?.emit?.('w4:eliteDefeated', { id: el.def.id, reward: el.def.crystalReward });
            break;
          }
        }
      }
    }
  }

  render(ctx, camera, time, assets) {
    if (!this.active || !ctx || !camera) return;
    const mechSheet = assets?.get?.('df_mechanics_structures');
    const landSheet = assets?.get?.('df_foreground_landmarks');
    const foxSheet  = assets?.get?.('df_silver_fox_12f');
    const spSheet   = assets?.get?.('df_neutral_species_6x4');
    const npcSheet  = assets?.get?.('df_living_npcs_6x4');
    const elSheet   = assets?.get?.('df_elites_4x8');

    // 1. Fortaleza das Cachoeiras & Jardins Suspensos
    if (mechSheet && mechSheet.width >= 512) {
      for (const st of this.structures) {
        if (!camera.isVisible(st.x - 24, st.y - 24, st.w + 48, st.h + 48)) continue;
        ctx.drawImage(mechSheet, st.col * 128, st.row * 128, 128, 128, st.x, st.y, st.w, st.h);
      }
      // 2. Cogumelos de Impulso (4 quadros)
      for (const m of this.mushrooms) {
        if (!camera.isVisible(m.x - 16, m.y - 16, m.w + 32, m.h + 32)) continue;
        const mCol = m.animTimer > 0.38 ? 1 : (m.animTimer > 0.20 ? 2 : (m.animTimer > 0 ? 3 : 0));
        ctx.drawImage(mechSheet, mCol * 128, 0, 128, 128, m.x - 12, m.y - 22, m.w + 24, m.h + 24);
      }
      // 3. Pontes de Corda Oscilantes
      for (const rb of this.ropeBridges) {
        if (!camera.isVisible(rb.x - 24, rb.y - 32, rb.w + 48, 84)) continue;
        const sy = Math.round(rb.y - 28 + rb.sag + Math.sin(rb.swayPhase) * 1.4);
        ctx.drawImage(mechSheet, 0, 128, 128, 128, rb.x, sy, rb.w, 64);
      }
      // 4. Polias Anãs Interativas (100% sprites reais: roda + corrente + elevador medieval!)
      const elevSpr = assets?.get?.('df_arch_elevator') || assets?.get?.('df_bridge_dwarven');
      for (const pl of this.pulleyLifts) {
        if (!camera.isVisible(pl.x - 24, pl.topY - 64, pl.w + 48, (pl.baseY - pl.topY) + 120)) continue;
        if (landSheet && landSheet.width >= 512) {
          for (let cy = pl.topY - 26; cy < pl.y; cy += 48) {
            const segH = Math.min(48, pl.y - cy);
            ctx.drawImage(landSheet, 128, 0, 128, Math.max(16, Math.round(segH * 2.2)), Math.round(pl.x + pl.w * 0.5 - 16), Math.round(cy), 32, segH);
          }
        }
        ctx.drawImage(mechSheet, 128, 128, 128, 128, Math.round(pl.x + pl.w * 0.5 - 32), Math.round(pl.topY - 58), 64, 64);
        if (elevSpr && elevSpr.width > 0) {
          ctx.drawImage(elevSpr, pl.x - 6, Math.round(pl.y - 6), pl.w + 12, 28);
        } else {
          ctx.drawImage(mechSheet, 0, 128, 128, 128, pl.x - 4, Math.round(pl.y - 12), pl.w + 8, 34);
        }
      }
    }

    if (this.endingLandmark && landSheet && landSheet.width >= 512) {
      const em = this.endingLandmark;
      if (camera.isVisible(em.x - 20, em.y - 20, em.w + 40, em.h + 40)) {
        ctx.drawImage(landSheet, em.col * 128, 128, 128, 128, em.x, em.y, em.w, em.h);
      }
    }

    // 5. Microárea Secreta (Marco Arquitetônico com Brilho de Pista Visual)
    if (this.microarea && landSheet && landSheet.width >= 512) {
      const ma = this.microarea;
      if (camera.isVisible(ma.x - 20, ma.y - 20, ma.w + 40, ma.h + 40)) {
        ctx.drawImage(landSheet, ma.col * 128, 128, 128, 128, ma.x, ma.y, ma.w, ma.h);
        if (!ma.discovered) {
          const pulse = 0.35 + 0.30 * Math.sin((time || this.time) * 4.2);
          ctx.save();
          ctx.fillStyle = `rgba(56, 224, 248, ${pulse.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(ma.x + ma.w * 0.5, ma.y + 18, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 6. Espécies Neutras & Raras
    if (spSheet && spSheet.width >= 576) {
      for (const nf of this.neutralFauna) {
        if (!camera.isVisible(nf.x - 16, nf.y - 16, nf.w + 32, nf.h + 32)) continue;
        const row = nf.resting ? 0 : (Math.floor((time || this.time) * 5 + nf.phase) % 4);
        ctx.save();
        if (nf.facing < 0) {
          ctx.translate(Math.round(nf.x + nf.w), Math.round(nf.y));
          ctx.scale(-1, 1);
          ctx.drawImage(spSheet, nf.col * 96, row * 96, 96, 96, 0, 0, nf.w, nf.h);
        } else {
          ctx.drawImage(spSheet, nf.col * 96, row * 96, 96, 96, Math.round(nf.x), Math.round(nf.y), nf.w, nf.h);
        }
        ctx.restore();
      }
    }

    // 7. Raposa de Prata Rara (12 frames)
    if (this.silverFox && !this.silverFox.faded && foxSheet && foxSheet.width >= 384) {
      const f = this.silverFox;
      if (camera.isVisible(f.x - 16, f.y - 16, f.w + 32, f.h + 32)) {
        let fIdx = 0;
        if (f.state === 'tilt') fIdx = 1;
        else if (f.state === 'beckon') fIdx = 9;
        else if (f.state === 'walk') fIdx = 4 + (Math.floor(f.animTime * 8) % 4);
        else if (f.state === 'fade') fIdx = 11;
        else fIdx = Math.floor(f.animTime * 1.6) % 2;
        const fc = fIdx % 4;
        const fr = Math.floor(fIdx / 4);
        ctx.save();
        if (f.state === 'fade') ctx.globalAlpha = Math.max(0.15, f.stateTimer / 1.6);
        if (f.facing < 0) {
          ctx.translate(Math.round(f.x + f.w), Math.round(f.y));
          ctx.scale(-1, 1);
          ctx.drawImage(foxSheet, fc * 96, fr * 96, 96, 96, 0, 0, f.w, f.h);
        } else {
          ctx.drawImage(foxSheet, fc * 96, fr * 96, 96, 96, Math.round(f.x), Math.round(f.y), f.w, f.h);
        }
        ctx.restore();
      }
    }

    // 8. NPCs Nomeados Vivos
    if (npcSheet && npcSheet.width >= 384) {
      for (const npc of this.livingNpcs) {
        if (!camera.isVisible(npc.x - 16, npc.y - 24, npc.w + 32, npc.h + 32)) continue;
        const col = npc.state === 'work'
          ? (Math.floor((time || this.time) * 3.5 + npc.animPhase) % 2)
          : (2 + (Math.floor((time || this.time) * 4 + npc.animPhase) % 2));
        ctx.save();
        if (npc.facing < 0) {
          ctx.translate(Math.round(npc.x + npc.w), Math.round(npc.y));
          ctx.scale(-1, 1);
          ctx.drawImage(npcSheet, col * 96, npc.row * 96, 96, 96, 0, 0, npc.w, npc.h);
        } else {
          ctx.drawImage(npcSheet, col * 96, npc.row * 96, 96, 96, Math.round(npc.x), Math.round(npc.y), npc.w, npc.h);
        }
        ctx.restore();
      }
    }

    for (const pair of this.npcPairs) {
      const midX = Math.round((pair.a.x + pair.b.x) * 0.5 + 26);
      const midY = Math.round(pair.a.y - 16);
      if (!camera.isVisible(midX - 90, midY - 24, 180, 40)) continue;
      if (((time || this.time) % 7.5) < 3.4) {
        const msg = pair.chatter[Math.floor((time || this.time) / 7.5) % pair.chatter.length];
        ctx.save();
        ctx.font = '700 8px monospace';
        const tw = Math.min(188, Math.max(88, Math.round(ctx.measureText(msg).width + 14)));
        ctx.fillStyle = 'rgba(10, 12, 28, 0.82)';
        ctx.fillRect(midX - tw * 0.5, midY - 14, tw, 16);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.strokeRect(midX - tw * 0.5, midY - 14, tw, 16);
        ctx.fillStyle = '#e0f2fe';
        ctx.textAlign = 'center';
        ctx.fillText(msg, midX, midY - 3);
        ctx.restore();
      }
    }

    // 9. 4 Inimigos de Elite Exclusivos (com barra de HP e destaque de ponto fraco!)
    if (elSheet && elSheet.width >= 768) {
      for (const el of this.elites) {
        if (el.dead || !camera.isVisible(el.x - 24, el.y - 24, el.w + 48, el.h + 48)) continue;
        let col = 0;
        if (el.health.hitFlashTimer > 0) col = 7;
        else if (el.state === 'telegraph') col = 4;
        else if (el.state === 'attack') col = 5;
        else if (el.state === 'recover') col = 6;
        else col = Math.floor(el.animTime * 6) % 4;
        ctx.save();
        const drawW = el.w + 26;
        const drawH = el.h + 22;
        const dx = Math.round(el.x - 13);
        const dy = Math.round(el.y - 18);
        if (el.facing < 0) {
          ctx.translate(dx + drawW, dy);
          ctx.scale(-1, 1);
          ctx.drawImage(elSheet, col * 96, el.def.row * 96, 96, 96, 0, 0, drawW, drawH);
        } else {
          ctx.drawImage(elSheet, col * 96, el.def.row * 96, 96, 96, dx, dy, drawW, drawH);
        }
        ctx.restore();
        // Barra de vida compacta + indicador visual de ponto fraco exposto
        ctx.save();
        ctx.fillStyle = 'rgba(10, 8, 22, 0.85)';
        ctx.fillRect(el.x, el.y - 12, el.w, 6);
        ctx.fillStyle = el.weakpointExposed ? '#38bdf8' : '#f43f5e';
        ctx.fillRect(el.x + 1, el.y - 11, Math.round((el.w - 2) * el.health.ratio), 4);
        ctx.restore();
      }
    }
  }
}
