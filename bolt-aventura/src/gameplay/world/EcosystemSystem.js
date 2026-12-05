import { getHiddenStoriesForLevel } from '../../systems/HiddenStoriesCatalog.js';
import { computeWorldEnvironmentalStatus } from '../../systems/EnvironmentalState.js';
import { getWorldPuzzle } from '../puzzles/WorldPuzzleSystem.js';
import { WORLD_ENVIRONMENT_SPECS, drawWorldFloraItem } from '../../worlds/WorldEnvironments.js';
import { getWorldNpcTemplates } from '../npcs/NpcCatalog.js';

// Ecossistemas vivos por universo: múltiplas espécies de fauna (voadora, terrestre, luminosa),
// flora animada reativa ao vento e à passagem de BOLT, e população variada de NPCs interativos.
const WORLD_SPECIES = Object.freeze({
  W1: [
    { kind: 'drone_spark', mode: 'fly', color: '#00e5ff', accent: '#7c4dff', fleeDist: 95 },
    { kind: 'micro_crawler', mode: 'ground', color: '#38bdf8', accent: '#ffca28', fleeDist: 80 }
  ],
  W2: [
    { kind: 'solar_bird', mode: 'fly', color: '#fbbf24', accent: '#fef08a', fleeDist: 105 },
    { kind: 'sand_scarab', mode: 'ground', color: '#d97706', accent: '#22d3ee', fleeDist: 85 }
  ],
  W3: [
    { kind: 'noir_moth', mode: 'fly', color: '#fde68a', accent: '#94a3b8', fleeDist: 90 },
    { kind: 'alley_cat_bot', mode: 'ground', color: '#475569', accent: '#f59e0b', fleeDist: 95 }
  ],
  W4: [
    { kind: 'spectral_wisp', mode: 'fly', color: '#e879f9', accent: '#c084fc', fleeDist: 100 },
    { kind: 'shadow_beetle', mode: 'ground', color: '#7e22ce', accent: '#38bdf8', fleeDist: 85 }
  ],
  W5: [
    { kind: 'dawn_swallow', mode: 'fly', color: '#fde047', accent: '#fb923c', fleeDist: 110 },
    { kind: 'meadow_hare', mode: 'ground', color: '#f59e0b', accent: '#fffbeb', fleeDist: 95 }
  ],
  W6: [
    { kind: 'holo_koi', mode: 'fly', color: '#ff4ecd', accent: '#00f5ff', fleeDist: 95 },
    { kind: 'neon_hopper', mode: 'ground', color: '#00f5ff', accent: '#fffb00', fleeDist: 85 }
  ],
  W7: [
    { kind: 'frost_sprite', mode: 'fly', color: '#99f6e4', accent: '#38bdf8', fleeDist: 95 },
    { kind: 'snow_fox_bot', mode: 'ground', color: '#f8fafc', accent: '#2dd4bf', fleeDist: 100 }
  ]
});

export class EcosystemSystem {
  constructor() {
    this.creatures = [];
    this.flora = [];
    this.ambientNpcs = [];
    this.worldId = 'W1';
  }

  load(level, qualityMode = 'high', progressState = null) {
    this.worldId = level?.world_id || 'W1';
    this.creatures.length = 0;
    this.flora.length = 0;
    this.ambientNpcs.length = 0;
    if (!level || level.level_id === 'TUTORIAL' || level.boss) return;

    const speciesList = WORLD_SPECIES[this.worldId] || WORLD_SPECIES.W1;
    const envSpec = WORLD_ENVIRONMENT_SPECS[this.worldId] || WORLD_ENVIRONMENT_SPECS.W1;
    this.envStatus = computeWorldEnvironmentalStatus(this.worldId, progressState);
    const baseDensity = qualityMode === 'low' ? 0.45 : (qualityMode === 'medium' ? 0.75 : 1.0);
    const densityScale = baseDensity * (this.envStatus.creatureBoost || 1.0);
    const boundsW = Math.max(1200, level.bounds?.width || 4000);
    const baseSolids = (level.solids || []).filter((s) => s.y > 0 && s.w >= 160 && s.x >= 460 && s.x <= boundsW - 650);

    // 1. Fauna multi-espécie (voadora em pequenos grupos + terrestre sobre plataformas)
    const creatureCount = Math.max(3, Math.round(9 * densityScale));
    for (let i = 0; i < creatureCount; i++) {
      const sp = speciesList[i % speciesList.length];
      const anchor = baseSolids[i % Math.max(1, baseSolids.length)];
      const ax = anchor ? anchor.x + 36 + ((i * 89) % Math.max(36, anchor.w - 72)) : 650 + i * 480;
      const ay = anchor ? (sp.mode === 'ground' ? anchor.y - 6 : anchor.y - 34 - (i % 3) * 20) : 390;
      this.creatures.push({
        id: `eco_${this.worldId}_${i}`,
        kind: sp.kind,
        mode: sp.mode,
        color: sp.color,
        accent: sp.accent,
        fleeDist: sp.fleeDist,
        homeX: ax,
        homeY: ay,
        minX: anchor ? anchor.x + 18 : ax - 60,
        maxX: anchor ? anchor.x + anchor.w - 18 : ax + 60,
        x: ax,
        y: ay,
        vx: 0,
        vy: 0,
        phase: i * 1.4,
        fleeTimer: 0,
        restTimer: (i % 3) * 0.9,
        facing: i % 2 === 0 ? 1 : -1
      });
    }

    // 2. Flora & objetos ambientais animados ancorados no piso sólido
    const floraCount = Math.max(6, Math.round(Math.min(26, baseSolids.length * 1.8) * densityScale));
    const floraKinds = envSpec.floraKinds || ['data_crystal'];
    for (let i = 0; i < floraCount; i++) {
      const anchor = baseSolids[i % Math.max(1, baseSolids.length)];
      if (!anchor) continue;
      const fx = anchor.x + 24 + ((i * 113) % Math.max(24, anchor.w - 48));
      const kind = floraKinds[i % floraKinds.length];
      const spRef = speciesList[i % speciesList.length];
      this.flora.push({
        x: fx,
        y: anchor.y,
        h: 14 + (i % 4) * 5,
        kind,
        color: spRef.color,
        accent: spRef.accent,
        phase: i * 0.85,
        bend: 0
      });
    }

    // 3. População variada de NPCs ambientais interativos (1 a 2 por fase)
    const npcTemplates = getWorldNpcTemplates(this.worldId);
    const desiredNpcs = Math.min(2, baseSolids.length >= 4 ? 2 : 1);
    for (let i = 0; i < desiredNpcs; i++) {
      const tpl = npcTemplates[i % npcTemplates.length];
      const anchor = baseSolids[i === 0 ? 0 : Math.min(baseSolids.length - 1, Math.floor(baseSolids.length * 0.55))];
      if (!anchor) continue;
      const nx = Math.round(anchor.x + Math.min(96, anchor.w * 0.35));
      this.ambientNpcs.push({
        id: `amb_npc_${level.level_id}_${i + 1}`,
        name: tpl.name,
        role: tpl.role,
        bodyColor: tpl.bodyColor,
        cloakColor: tpl.cloakColor,
        headStyle: tpl.headStyle,
        x: nx,
        homeX: nx,
        minX: anchor.x + 24,
        maxX: anchor.x + anchor.w - 58,
        y: Math.round(anchor.y - (tpl.height || 44)),
        w: 34,
        h: tpl.height || 44,
        facing: 1,
        animPhase: i * 1.7,
        surprisedTimer: 0,
        status: 'PROVISIONAL',
        lines: [...tpl.lines, this.envStatus.npcReaction],
        interacted: false,
        isAmbientNpc: true
      });
    }

    // 4. Terminal de Puzzle Exclusivo do Universo (posicionado em L2 e L4 sobre piso sólido)
    if ((level.level_id.endsWith('-L2') || level.level_id.endsWith('-L4')) && baseSolids.length >= 2) {
      const puz = getWorldPuzzle(this.worldId);
      const solved = Boolean(progressState?.solved_puzzles?.includes(puz.id));
      const anchor = baseSolids[Math.min(baseSolids.length - 1, 1)];
      this.ambientNpcs.push({
        id: `terminal_${puz.id}_${level.level_id}`,
        name: solved ? `${puz.title} (Resolvido)` : `Terminal: ${puz.title}`,
        role: 'puzzle_terminal',
        puzzleId: puz.id,
        worldId: this.worldId,
        bodyColor: '#0f172a',
        cloakColor: solved ? '#2ee59d' : '#ffca28',
        headStyle: 'antenna',
        x: Math.round(anchor.x + Math.min(140, anchor.w * 0.5)),
        homeX: Math.round(anchor.x + Math.min(140, anchor.w * 0.5)),
        minX: anchor.x + 20,
        maxX: anchor.x + anchor.w - 54,
        y: Math.round(anchor.y - 46),
        w: 36,
        h: 46,
        facing: 1,
        animPhase: 0,
        surprisedTimer: 0,
        status: 'CANON',
        lines: [puz.instruction],
        interacted: solved,
        isAmbientNpc: true,
        isPuzzleTerminal: true
      });
    }

    // 5. Objetos com Passado / Histórias Escondidas (nas fases L1 e L5 sobre plataformas seguras)
    const stories = getHiddenStoriesForLevel(level.level_id);
    if (stories.length && baseSolids.length >= 2) {
      const story = stories[0];
      const found = Boolean(progressState?.discovered_stories?.includes(story.id));
      const anchor = baseSolids[Math.min(baseSolids.length - 1, Math.floor(baseSolids.length * 0.72))];
      this.ambientNpcs.push({
        id: `story_obj_${story.id}`,
        name: story.objectLabel,
        role: 'hidden_story',
        story,
        bodyColor: '#1e293b',
        cloakColor: found ? '#2ee59d' : story.color,
        headStyle: 'crown',
        x: Math.round(anchor.x + Math.min(120, anchor.w * 0.5)),
        homeX: Math.round(anchor.x + Math.min(120, anchor.w * 0.5)),
        minX: anchor.x + 20,
        maxX: anchor.x + anchor.w - 54,
        y: Math.round(anchor.y - 40),
        w: 32,
        h: 40,
        facing: 1,
        animPhase: 0,
        surprisedTimer: 0,
        status: 'CANON',
        lines: [story.vignette],
        interacted: found,
        isAmbientNpc: true,
        isHiddenStory: true
      });
    }
    if (this.worldId === 'W4') {
      const kingdomNpcRoster = {
        'W4-L1':  { row: 0,  name: 'Duende Artesão de Eldoria',    lines: ['Bem-vindo a Eldoria! Nossas lanternas douradas mantêm os cães de bruma longe das praças.', 'Suba pelos telhados curvos das oficinas — deixamos cristais e atalhos para quem explora o alto!'], blessing: { kind: 'crystals', amount: 18, label: 'Oficina de Eldoria (+18 ◈)' } },
        'W4-L2':  { row: 1,  name: 'Druida de Sylvandor',          lines: ['As raízes ancestrais de Sylvandor ainda cantam, mesmo sob a sombra que desce de Eclipsia.', 'Receba a seiva luminosa da floresta e respeite o Cervo de Vaga-Lumes!'], blessing: { kind: 'heal', amount: 45, label: 'Seiva de Sylvandor (+45 HP)' } },
        'W4-L3':  { row: 2,  name: 'Engenheiro Anão de Arvand',    lines: ['Escavamos estes salões sob a montanha com cristais turquesa e elevadores de contrapeso.', 'Desconfie de baús imóveis demais: o Mímico de Pedra adora emboscar mineradores distraídos!'], blessing: { kind: 'shield', label: 'Blindagem de Arvand (Escudo!)' } },
        'W4-L4':  { row: 3,  name: 'Guardiã do Farol de Aquária',  lines: ['Nosso farol guia os barcos pelos canais mesmo quando as marés arcanas sobem.', 'Use os aquedutos e pontes costeiras para flanquear as Sentinelas das Marés!'], blessing: { kind: 'heal', amount: 45, label: 'Brisa do Farol (+45 HP)' } },
        'W4-L5':  { row: 4,  name: 'Arquimago de Valtherion',      lines: ['Os vitrais de Valtherion condensam luz estelar em plataformas de fase.', 'Toque o sino no campanário elevado para abrir o portão antigo da biblioteca!'], blessing: { kind: 'crystals', amount: 25, label: 'Grimório de Valtherion (+25 ◈)' } },
        'W4-L6':  { row: 5,  name: 'Cronista do Poente',           lines: ['Albéria sempre brilhou em pedra branca e ouro, mesmo quando a névoa começou a rondar as muralhas.', 'Guarde estas anotações do poente — as varandas altas escondem relíquias antigas.'], blessing: { kind: 'shield', label: 'Bandeira de Albéria (Escudo!)' } },
        'W4-L7':  { row: 6,  name: 'Vigia Alpino de Aurelion',     lines: ['As noites em Aurelion são frias e claras entre os pinheiros e picos gigantes.', 'Sincronize os elevadores das encostas e cuidado com os mergulhos das Gárgulas de Obsidiana!'], blessing: { kind: 'heal', amount: 50, label: 'Chá Alpino (+50 HP)' } },
        'W4-L8':  { row: 7,  name: 'Mestre Ferreiro de Ignis',     lines: ['Nossas forjas não são ruínas — são o coração mecânico do continente!', 'Ative a Forja Mágica próxima para imbuir suas armas com calor de bronze encantado!'], blessing: { kind: 'shield', label: 'Têmpera de Ignis (Escudo!)' } },
        'W4-L9':  { row: 8,  name: 'Sentinela do Crepúsculo',      lines: ['Em Noctheria o crepúsculo nunca cessa. O Lorde Vampiro Carmesim ronda os terraços superiores.', 'Leve o incenso de prata para restaurar suas forças antes da travessia.'], blessing: { kind: 'heal', amount: 50, label: 'Incenso Crepuscular (+50 HP)' } },
        'W4-L10': { row: 9,  name: 'Oráculo Astral de Oníria',     lines: ['Sob o céu noturno estrelado de Oníria, ilhas flutuantes respondem ao ritmo das constelações.', 'Mire nos cristais pulsantes e não se distraia com os feitiços do Tecelão de Sombras.'], blessing: { kind: 'crystals', amount: 30, label: 'Astrolábio Astral (+30 ◈)' } },
        'W4-L11': { row: 10, name: 'Escudeiro da Ordem Dracônica', lines: ['Os bastiões de Drakoria resistiram a séculos de dragões e cercos.', 'Erga as pontes levadiças com cuidado e prepare-se: além destas muralhas ergue-se Eclipsia!'], blessing: { kind: 'shield', label: 'Juramento Dracônico (Escudo!)' } },
        'W4-L12': { row: 11, name: 'Cronista Real de Eclipsia',    lines: ['Você chegou ao Castelo de MALAKOR! Atravesse os salões cerimoniais até a Seção 7.', 'Quando MALAKOR erguer a espada do eclipse, observe o clarão ciano-carmesim antes do golpe. Leve esta bênção final!'], blessing: { kind: 'heal', amount: 65, label: 'Chave da Esperança (+65 HP)' } }
      };
      const kDef = kingdomNpcRoster[level.level_id];
      if (kDef && baseSolids.length) {
        const kAnchor = baseSolids[Math.min(baseSolids.length - 1, Math.max(0, Math.floor(baseSolids.length * 0.14)))];
        const kx = Math.round(kAnchor.x + Math.min(kAnchor.w - 56, Math.max(48, kAnchor.w * 0.35)));
        this.ambientNpcs.push({
          id: `w4_kingdom_npc_${level.level_id}`,
          name: kDef.name, role: 'kingdom_inhabitant', kingdomNpcRow: kDef.row,
          bodyColor: '#1e293b', cloakColor: '#38bdf8', headStyle: 'hood',
          x: kx, homeX: kx, minX: kAnchor.x + 16, maxX: kAnchor.x + kAnchor.w - 48,
          y: Math.round(kAnchor.y - 54), w: 36, h: 54, facing: -1, animPhase: kDef.row * 0.7, surprisedTimer: 0,
          status: 'CANON', lines: kDef.lines, blessing: kDef.blessing || null, interacted: false,
          isAmbientNpc: true
        });
      }
    }
    if (this.worldId === 'W4' && !level.boss) {
      const medievalNpcRoster = {
        'W4-L1': [
          { row: 5, name: 'Camponês da Vila', lines: ['A Peste das Cinzas tomou a vila quando a fenda se abriu. Há passagens secretas pelos telhados!'], blessing: { kind: 'crystals', amount: 15, label: 'Moedas da Vila (+15 ◈)' } },
          { row: 0, name: 'Ferreiro Medieval', lines: ['Minhas bigornas ainda guardam fogo anão. Use a Forja Mágica próxima para imbuir suas armas!'], blessing: { kind: 'shield', label: 'Têmpera de Ferro (Escudo!)' } }
        ],
        'W4-L2': [
          { row: 2, name: 'Alquimista do Brejo', lines: ['Cuidado com o Basilisco e com Morgatha sob as sete luas! Tome este tônico verde-alquimia.'], blessing: { kind: 'heal', amount: 45, label: 'Poção de Alquimia (+45 HP)' } },
          { row: 9, name: 'Viajante Misterioso', lines: ['Rei Valdrik foi sepultado vivo antes de Malakor usurpar o altar... Procure os sinos no Mosteiro.'] }
        ],
        'W4-L3': [
          { row: 3, name: 'Monge do Mosteiro', lines: ['Toque os sinos de bronze para destravar os portões antigos do claustro. Que a luz o guie.'], blessing: { kind: 'heal', amount: 50, label: 'Bênção do Claustro (+50 HP)' } },
          { row: 7, name: 'Bibliotecário Real', lines: ['Estes manuscritos revelam os padrões de Valdrik e Malakor. Conhecimento é a lâmina mais afiada!'], blessing: { kind: 'crystals', amount: 25, label: 'Pergaminho Raro (+25 ◈)' } }
        ],
        'W4-L4': [
          { row: 4, name: 'Cavaleiro Sobrevivente', lines: ['Grimvold guarda os Campos da Guerra Eterna! Se tiver coragem, enfrente o Torneio das Trevas adiante.'], blessing: { kind: 'shield', label: 'Juramento do Cavaleiro (Escudo!)' } },
          { row: 1, name: 'Comerciante de Relíquias', lines: ['Relíquias dos antigos reinos em troca de Cristais Crono!'], isShopMerchant: true }
        ],
        'W4-L5': [
          { row: 6, name: 'Guardião de Masmorra', lines: ['As forjas do Reino Subterrâneo despertaram Tharagon. Use as polias e pontes levadiças com cuidado!'] },
          { row: 8, name: 'Prisioneiro Libertado', lines: ['Obrigado por chegar tão fundo! Leve estes cristais escondidos dos salões anões!'], blessing: { kind: 'crystals', amount: 30, label: 'Tesouro do Prisioneiro (+30 ◈)' } }
        ]
      };
      const stageNpcs = medievalNpcRoster[level.level_id] || [];
      stageNpcs.forEach((ndef, nIdx) => {
        const anchor = baseSolids[Math.min(baseSolids.length - 1, Math.floor(baseSolids.length * (0.28 + nIdx * 0.36)))] || baseSolids[0];
        if (!anchor) return;
        const nx = Math.round(anchor.x + Math.min(anchor.w - 48, Math.max(24, anchor.w * 0.45)));
        this.ambientNpcs.push({
          id: `w4_med_npc_${level.level_id}_${nIdx}`,
          name: ndef.name, role: 'medieval_civilian', medievalNpcRow: ndef.row,
          bodyColor: '#1e1b4b', cloakColor: '#c084fc', headStyle: 'hat',
          x: nx, homeX: nx, minX: anchor.x + 16, maxX: anchor.x + anchor.w - 48,
          y: Math.round(anchor.y - 52), w: 36, h: 52, facing: -1, animPhase: nIdx * 1.1, surprisedTimer: 0,
          status: 'CANON', lines: ndef.lines, blessing: ndef.blessing || null, interacted: false,
          isAmbientNpc: true, isShopMerchant: Boolean(ndef.isShopMerchant)
        });
      });
      const highSpots = [...(level.solids || []).filter((s) => s.isHighPlateau && s.w >= 220), ...(level.oneWay || []).filter((o) => o.w >= 140 && o.x >= 450 && o.x + o.w <= boundsW - 550)];
      const shopPlat = highSpots.length ? highSpots[Math.floor(highSpots.length * 0.25)] : (baseSolids[Math.min(baseSolids.length - 1, 2)] || null);
      if (shopPlat) {
        const mx = Math.round(shopPlat.x + shopPlat.w * 0.5 - 16);
        this.ambientNpcs.push({ id: `df_shop_merchant_${level.level_id}`, name: 'MERCADOR ARCANO', role: 'shop_merchant', bodyColor: '#3b0764', cloakColor: '#e879f9', headStyle: 'hat', x: mx, homeX: mx, minX: shopPlat.x + 12, maxX: shopPlat.x + shopPlat.w - 44, y: Math.round(shopPlat.y - 52), w: 36, h: 52, facing: -1, animPhase: 0, surprisedTimer: 0, status: 'CANON', lines: ['Bem-vindo ao Empório das Sombras!'], interacted: false, isAmbientNpc: true, isShopMerchant: true });
      }
      const sagePlat = highSpots.filter((o) => !shopPlat || Math.abs(o.x - shopPlat.x) > 700).sort((a, b) => a.y - b.y)[0] || null;
      if (sagePlat) {
        const sx = Math.round(sagePlat.x + sagePlat.w * 0.5 - 16);
        this.ambientNpcs.push({ id: `df_tower_sage_${level.level_id}`, name: 'Vigília das Torres', role: 'tower_sage', bodyColor: '#1e1b4b', cloakColor: '#a855f7', headStyle: 'crown', x: sx, homeX: sx, minX: sagePlat.x + 16, maxX: sagePlat.x + sagePlat.w - 44, y: Math.round(sagePlat.y - 44), w: 32, h: 44, facing: -1, animPhase: 1.2, surprisedTimer: 0, status: 'CANON', blessing: { kind: 'crystals', amount: 25, label: 'Relíquia das Alturas (+25 ◈)' }, lines: ['Poucos escalam até o alto das muralhas de Dark Fantasy sem temer o eclipse.', 'Leve estes cristais arcanos — e procure o Mercador na Tenda Gótica para reforçar seu arsenal.'], interacted: false, isAmbientNpc: true });
      }
    }
  }

  update(dt, player, _camera = null) {
    if (!player) return;
    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;

    // 1. Atualizar criaturas (com culling de distância para desempenho Android)
    for (const c of this.creatures) {
      if (Math.abs(c.x - px) > 860) continue;
      c.phase += dt * 2.6;
      const dx = c.x - px;
      const dy = c.y - py;
      const dist = Math.hypot(dx, dy);

      if (dist < c.fleeDist && dist > 1) {
        if (!c.discovered) {
          c.discovered = true;
          this.onCreatureDiscovered?.(c.kind);
        }
        c.fleeTimer = 1.05;
        const nx = dx / dist;
        const ny = dy / dist;
        c.vx = nx * (c.mode === 'ground' ? 110 : 140);
        c.vy = c.mode === 'ground' ? 0 : (ny * 75 - 18);
        c.facing = nx >= 0 ? 1 : -1;
      } else if (c.fleeTimer > 0) {
        c.fleeTimer = Math.max(0, c.fleeTimer - dt);
        c.vx *= 0.88;
        c.vy *= 0.88;
      } else if (c.restTimer > 0) {
        c.restTimer = Math.max(0, c.restTimer - dt);
        c.vx *= 0.82;
        c.vy *= 0.82;
      } else {
        const patrolX = c.homeX + Math.sin(c.phase * 0.65) * 44;
        const patrolY = c.mode === 'ground' ? c.homeY : (c.homeY + Math.cos(c.phase * 1.2) * 12);
        const desiredVx = (patrolX - c.x) * 2.1;
        const desiredVy = (patrolY - c.y) * 2.1;
        c.vx += (desiredVx - c.vx) * Math.min(1, dt * 6);
        c.vy += (desiredVy - c.vy) * Math.min(1, dt * 6);
        if (Math.abs(c.vx) > 4) c.facing = c.vx >= 0 ? 1 : -1;
        if (Math.sin(c.phase * 0.35) > 0.985) c.restTimer = 0.85;
      }

      c.x += c.vx * dt;
      c.y += c.vy * dt;
      if (c.mode === 'ground') {
        c.x = Math.max(c.minX, Math.min(c.maxX, c.x));
        c.y = c.homeY;
      }
    }

    // 2. Flora reativa à passagem de BOLT
    for (const f of this.flora) {
      if (Math.abs(f.x - px) < 28 && Math.abs(f.y - (player.y + player.h)) < 44 && Math.abs(player.vx) > 35) {
        f.bend = Math.sign(player.vx) * 8.5;
      } else if (Math.abs(f.bend) > 0.05) {
        f.bend *= Math.max(0, 1 - dt * 6);
      } else {
        f.bend = 0;
      }
    }

    // 3. Comportamento ambiental dos NPCs (caminhar, trabalhar, observar, surpreender-se)
    for (const npc of this.ambientNpcs) {
      if (Math.abs(npc.x - px) > 900) continue;
      npc.animPhase += dt * 3.0;
      const dx = px - (npc.x + npc.w * 0.5);
      const dist = Math.hypot(dx, py - (npc.y + npc.h * 0.5));
      if (dist < 115) {
        npc.facing = dx >= 0 ? 1 : -1;
        if (npc.surprisedTimer === 0 && !npc.interacted) {
          npc.surprisedTimer = 1.2;
        }
      } else if (npc.role === 'walk') {
        npc.x += npc.facing * 26 * dt;
        if (npc.x <= npc.minX) { npc.x = npc.minX; npc.facing = 1; }
        if (npc.x >= npc.maxX) { npc.x = npc.maxX; npc.facing = -1; }
      }
      if (npc.surprisedTimer > 0) {
        npc.surprisedTimer = Math.max(0, npc.surprisedTimer - dt);
      }
    }
  }

  renderFlora(ctx, camera, time, assets = null) {
    if (!ctx || this.flora.length === 0) return;
    for (const f of this.flora) {
      if (!camera.isVisible(f.x - 24, f.y - 52, 48, 56, 60)) continue;
      drawWorldFloraItem(ctx, f, time, assets);
    }
  }

  render(ctx, camera, time = 0, assets = null) {
    if (!ctx || this.creatures.length === 0) return;
    const faunaImg = assets?.get?.('ambient_npcs_and_fauna');
    ctx.save();
    for (const c of this.creatures) {
      if (!camera.isVisible(c.x - 16, c.y - 16, 32, 32, 80)) continue;
      const rx = Math.round(c.x);
      const ry = Math.round(c.y);
      if (faunaImg && faunaImg.width > 0) {
        const fw = faunaImg.width / 6;
        const fh = faunaImg.height / 6;
        const inset = fw >= 32 ? 0.5 : 0;
        const row = c.mode === 'ground' ? 4 : 5;
        const col = Math.floor((time || 0) * 9 + (c.phase || 0)) % 6;
        if (c.facing < 0) {
          ctx.save();
          ctx.translate(rx + 14, ry - 22);
          ctx.scale(-1, 1);
          ctx.drawImage(faunaImg, col * fw + inset, row * fh + inset, Math.max(1, fw - inset * 2), Math.max(1, fh - inset * 2), 0, 0, 28, 28);
          ctx.restore();
        } else {
          ctx.drawImage(faunaImg, col * fw + inset, row * fh + inset, Math.max(1, fw - inset * 2), Math.max(1, fh - inset * 2), rx - 14, ry - 22, 28, 28);
        }
        continue;
      }

      const spSheet = assets?.get?.('df_neutral_species_6x4');
      if (spSheet && spSheet.width >= 576) {
        const sCol = c.mode === 'ground' ? 5 : 1;
        const sRow = Math.floor((time || 0) * 5 + (c.phase || 0)) % 4;
        ctx.drawImage(spSheet, sCol * 96, sRow * 96, 96, 96, rx - 18, ry - 26, 36, 36);
      }
    }
    ctx.restore();
  }
}
