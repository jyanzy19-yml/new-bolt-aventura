import { WORLD_IDS } from '../core/constants.js';

// Mapa exato dos 48 ícones 32-bit em `assets/ui/menus/ui_icons_32bit_sheet.png` (8 cols x 6 rows @ 64x64)
export const UI_ICON_MAP = Object.freeze({
  play:      { col: 0, row: 0 }, back:      { col: 1, row: 0 }, lock:      { col: 2, row: 0 }, trash:     { col: 3, row: 0 },
  sound:     { col: 4, row: 0 }, mute:      { col: 5, row: 0 }, trophy:    { col: 6, row: 0 }, star:      { col: 7, row: 0 },
  clock:     { col: 0, row: 1 }, crystal:   { col: 1, row: 1 }, fragment:  { col: 2, row: 1 }, relic:     { col: 3, row: 1 },
  quest:     { col: 4, row: 1 }, npc:       { col: 5, row: 1 }, museum:    { col: 6, row: 1 }, garden:    { col: 7, row: 1 },
  market:    { col: 0, row: 2 }, gear:      { col: 1, row: 2 }, pause:     { col: 2, row: 2 }, restart:   { col: 3, row: 2 },
  portal:    { col: 4, row: 2 }, jukebox:   { col: 5, row: 2 }, cinema:    { col: 6, row: 2 }, check:     { col: 7, row: 2 },
  alert:     { col: 0, row: 3 }, shield:    { col: 1, row: 3 }, weapon:    { col: 2, row: 3 }, heart:     { col: 3, row: 3 },
  sun:       { col: 4, row: 3 }, moon:      { col: 5, row: 3 }, crown:     { col: 6, row: 3 }, gamepad:   { col: 7, row: 3 },
  swords:    { col: 0, row: 4 }, skull:     { col: 1, row: 4 }, fox:       { col: 2, row: 4 }, chest:     { col: 3, row: 4 },
  speedrun:  { col: 4, row: 4 }, radar:     { col: 5, row: 4 }, save:      { col: 6, row: 4 }, key:       { col: 7, row: 4 },
  scarf:     { col: 0, row: 5 }, nexo:      { col: 1, row: 5 }, palette:   { col: 2, row: 5 }, voice:     { col: 3, row: 5 },
  starmap:   { col: 4, row: 5 }, compass:   { col: 5, row: 5 }, magic:     { col: 6, row: 5 }, fastfwd:   { col: 7, row: 5 }
});

export const NEXO_PORTRAIT_MAP = Object.freeze({
  happy:    { col: 0, row: 0 },
  curious:  { col: 1, row: 0 },
  excited:  { col: 2, row: 0 },
  tactical: { col: 3, row: 0 },
  alert:    { col: 0, row: 1 },
  ponder:   { col: 1, row: 1 },
  worried:  { col: 2, row: 1 },
  proud:    { col: 3, row: 1 }
});

export const RANK_MEDAL_MAP = Object.freeze({ S: 0, A: 1, B: 2, C: 3 });

export const ARSENAL_CARD_MAP = Object.freeze({
  pistol:            { col: 0, row: 0, title: 'Pistola Crono',      tag: 'DISPARO RÁPIDO',   color: '#00e5ff', desc: 'Cadência ágil com projéteis de plasma crono precisos para combate em movimento.' },
  triple:            { col: 1, row: 0, title: 'Tríplice Prisma',    tag: 'LEQUE DE 3 FEIXES', color: '#fde047', desc: 'Dispara 3 feixes prismáticos em leque, excelente para inimigos aéreos e grupos.' },
  laser:             { col: 2, row: 0, title: 'Laser Nexo',         tag: 'FEIXE PERFURANTE', color: '#c084fc', desc: 'Raio concentrado de alto impacto que perfura alvos alinhados e escudos leves.' },
  emp_pulse:         { col: 0, row: 1, title: 'Pulso EMP Temporal', tag: 'HABILIDADE NEXO',  color: '#38bdf8', desc: 'Onda eletromagnética ao redor de BOLT que atordoa inimigos e limpa projéteis.' },
  phase_shield:      { col: 1, row: 1, title: 'Escudo de Fase',     tag: 'HABILIDADE NEXO',  color: '#2ee59d', desc: 'Barreira hexagonal temporária capaz de absorver impactos críticos em batalhas.' },
  chrono_overcharge: { col: 2, row: 1, title: 'Sobrecarga Crono',   tag: 'HABILIDADE NEXO',  color: '#fbbf24', desc: 'Acelera temporariamente a cadência das armas e energiza o núcleo de BOLT.' }
});

export const FRAGMENT_ORDER_7 = Object.freeze([
  { id: 'FRAG_ORIGEM',     worldId: 'W1', name: 'Origem',     worldName: 'Cybercore',             col: 0, color: '#00e5ff' },
  { id: 'FRAG_MEMORIA',    worldId: 'W2', name: 'Memória',    worldName: 'Egito Futurista',       col: 1, color: '#fbbf24' },
  { id: 'FRAG_VERDADE',    worldId: 'W3', name: 'Verdade',    worldName: 'Cidade dos Segredos',   col: 2, color: '#f59e0b' },
  { id: 'FRAG_MEDO',       worldId: 'W4', name: 'Medo',       worldName: 'Dark Fantasy',          col: 3, color: '#c084fc' },
  { id: 'FRAG_LUZ',        worldId: 'W5', name: 'Luz',        worldName: 'Reino Medieval',        col: 4, color: '#fde047' },
  { id: 'FRAG_ILUSAO',     worldId: 'W6', name: 'Ilusão',     worldName: 'Vaporwave Las Vegas',   col: 5, color: '#ff4ecd' },
  { id: 'FRAG_EQUILIBRIO', worldId: 'W7', name: 'Equilíbrio', worldName: 'Natal / Nova York 2099', col: 6, color: '#2ee59d' }
]);

export const MENU_THEMES = Object.freeze([
  { id: 'diorama_refugio', name: 'Refúgio Dimensional Vivo (3 Camadas)', src: './assets/ui/menu-backdrop.png',              isDiorama: true,  isUnlocked: () => true },
  { id: 'crystal_citadel', name: 'Cidadela de Cristal & Portal',         src: './assets/ui/menu/theme_crystal_citadel.png', isDiorama: false, isUnlocked: () => true },
  { id: 'astral_obs',      name: 'Observatório Astral das Constelações', src: './assets/ui/menus-cosmic-bg.png',            isDiorama: false, isUnlocked: () => true },
  { id: 'seven_portals',   name: 'Santuário dos Sete Portais',           src: './assets/ui/world-select-bg.png',            isDiorama: false, isUnlocked: () => true },
  { id: 'eldoria_day',     name: 'Eldoria · Manhã Dourada (W4)',         src: './assets/ui/stages/w4_l1.png',               isDiorama: false, isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W4-L1') },
  { id: 'alberia_sunset',  name: 'Albéria · Poente Real (W4)',           src: './assets/ui/stages/w4_l6.png',               isDiorama: false, isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W4-L6') }
]);

export const JUKEBOX_TRACKS = Object.freeze([
  { id: 'trk_menu',  worldId: 'MENU',  isBoss: false, title: 'Tema Principal — Refúgio Dimensional',   sub: 'Abertura & Refúgio',         isUnlocked: () => true },
  { id: 'trk_w1',    worldId: 'W1',    isBoss: false, title: 'Cybercore — Chuva de Neon',              sub: 'Mundo 1 · Origem',           isUnlocked: () => true },
  { id: 'trk_w2',    worldId: 'W2',    isBoss: false, title: 'Egito Futurista — Dunas Solares',        sub: 'Mundo 2 · Memória',          isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W2-L1') },
  { id: 'trk_w3',    worldId: 'W3',    isBoss: false, title: 'Cidade dos Segredos — 23h59 Noir',       sub: 'Mundo 3 · Verdade',          isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W3-L1') },
  { id: 'trk_w4',    worldId: 'W4',    isBoss: false, title: 'Dark Fantasy — Os Doze Reinos',          sub: 'Mundo 4 · Medo',             isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W4-L1') },
  { id: 'trk_w5',    worldId: 'W5',    isBoss: false, title: 'Reino Medieval — Ocaso Dourado',         sub: 'Mundo 5 · Luz',              isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W5-L1') },
  { id: 'trk_w6',    worldId: 'W6',    isBoss: false, title: 'Vaporwave — Horizonte Real',             sub: 'Mundo 6 · Ilusão',           isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W6-L1') },
  { id: 'trk_w7',    worldId: 'W7',    isBoss: false, title: 'Natal / Nova York — Estação Aurora',     sub: 'Mundo 7 · Equilíbrio',       isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W7-L1') },
  { id: 'trk_boss',  worldId: 'W4',    isBoss: true,  title: 'Confronto dos Guardiões',                sub: 'Tema de Chefe',              isUnlocked: (st) => (st?.discovered_bosses || []).length >= 1 },
  { id: 'trk_final', worldId: 'FINAL', isBoss: true,  title: 'Núcleo da Eternidade — O Arquiteto',     sub: 'Batalha Final',              isUnlocked: (st) => Boolean(st?.architect_defeated) || (st?.fragments || []).length >= 7 }
]);

// Cinema de Memórias estritamente SEM SPOILERS (epílogo pós-créditos sobre Lira trancado até derrotar o Arquiteto)
export const MEMORY_CINEMA_ENTRIES = Object.freeze([
  { id: 'opening',  cutsceneKey: 'opening',  act: 'Ato I',   art: './assets/cutscenes/opening_0.png',   worldId: 'W1',    title: 'Abertura · Os Sete Segundos do Colapso',  hint: 'Disponível desde o início.', isUnlocked: () => true },
  { id: 'mem_w1',   cutsceneKey: 'opening',  act: 'Ato I',   art: './assets/cutscenes/arrival_w1.png',  worldId: 'W1',    title: 'Chegada a Cybercore · Ruínas da Oficina', hint: 'Conclua W1-L1.',             isUnlocked: (st) => (st?.completed_level_ids || []).includes('W1-L1') },
  { id: 'mem_w2',   cutsceneKey: 'opening',  act: 'Ato I',   art: './assets/cutscenes/arrival_w2.png',  worldId: 'W2',    title: 'Egito Futurista · Os Sete Sóis',          hint: 'Desbloqueie W2.',            isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W2-L1') },
  { id: 'mem_w3',   cutsceneKey: 'opening',  act: 'Ato II',  art: './assets/cutscenes/arrival_w3.png',  worldId: 'W3',    title: 'Cidade dos Segredos · O Minuto 23h59',    hint: 'Desbloqueie W3.',            isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W3-L1') },
  { id: 'mem_w4',   cutsceneKey: 'opening',  act: 'Ato II',  art: './assets/cutscenes/arrival_w4.png',  worldId: 'W4',    title: 'Dark Fantasy · Sob o Eclipse de Malakor', hint: 'Desbloqueie W4.',            isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W4-L1') },
  { id: 'mem_w5',   cutsceneKey: 'opening',  act: 'Ato II',  art: './assets/cutscenes/arrival_w5.png',  worldId: 'W5',    title: 'Reino Medieval · O Primeiro Amanhecer',   hint: 'Desbloqueie W5.',            isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W5-L1') },
  { id: 'mem_w6',   cutsceneKey: 'opening',  act: 'Ato III', art: './assets/cutscenes/arrival_w6.png',  worldId: 'W6',    title: 'Vaporwave · Além dos Hologramas',         hint: 'Desbloqueie W6.',            isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W6-L1') },
  { id: 'mem_w7',   cutsceneKey: 'opening',  act: 'Ato III', art: './assets/cutscenes/arrival_w7.png',  worldId: 'W7',    title: 'Natal / Nova York · O Fio Vermelho',      hint: 'Desbloqueie W7.',            isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W7-L1') },
  { id: 'finale',   cutsceneKey: 'finale',   act: 'Final',   art: './assets/cutscenes/finale_0.png',    worldId: 'FINAL', title: 'Final · A Ponte Viva & Equilíbrio',       hint: 'Derrote o Arquiteto.',       isUnlocked: (st) => Boolean(st?.architect_defeated) },
  { id: 'epilogue', cutsceneKey: 'epilogue', act: 'Final',   art: './assets/cutscenes/epilogue_0.png',  worldId: 'FINAL', title: 'Epílogo · Transmissão Pós-Créditos',      hint: 'Conclua a campanha final.',  isUnlocked: (st) => Boolean(st?.architect_defeated) }
]);

// Galeria de Artes Conceituais & Ilustrações Desbloqueáveis (ZERO spoilers!)
export const ART_GALLERY_CATALOG = Object.freeze([
  { id: 'art_refugio',  title: 'O Refúgio Dimensional',            category: 'Cenários',   src: './assets/ui/menu-backdrop.png',              isUnlocked: () => true },
  { id: 'art_astral',   title: 'Observatório das Constelações',    category: 'Cenários',   src: './assets/ui/menus-cosmic-bg.png',            isUnlocked: () => true },
  { id: 'art_portais',  title: 'Santuário dos Sete Portais',       category: 'Cenários',   src: './assets/ui/world-select-bg.png',            isUnlocked: () => true },
  { id: 'art_citadel',  title: 'Cidadela de Cristal Interdimensional', category: 'Conceitos', src: './assets/ui/menu/theme_crystal_citadel.png', isUnlocked: () => true },
  { id: 'art_eldoria',  title: 'Eldoria sob o Sol da Manhã',       category: 'Dark Fantasy', src: './assets/ui/stages/w4_l1.png',             isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W4-L1') },
  { id: 'art_alberia',  title: 'Albéria — Cidade Branca do Poente', category: 'Dark Fantasy', src: './assets/ui/stages/w4_l6.png',            isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W4-L6') },
  { id: 'art_fox',      title: 'A Raposa de Prata de Sylvandor',   category: 'Criaturas',  src: './assets/cutscenes/df_cin_silver_fox_alcove.png', isUnlocked: (st) => (st?.discovered_creatures || []).includes('silver_fox') || (st?.completed_level_ids || []).includes('W4-L2') },
  { id: 'art_dragon',   title: 'O Voo Colossal sobre Drakoria',    category: 'Eventos',    src: './assets/cutscenes/df_cin_colossal_dragon.png', isUnlocked: (st) => (st?.unlocked_level_ids || []).includes('W4-L11') },
  { id: 'art_museum',   title: 'Salão do Museu dos Sete Universos', category: 'Santuários', src: './assets/dark_fantasy/sanctuary/museum_hall_bg.png', isUnlocked: (st) => (st?.unlocked_relics || []).length >= 1 },
  { id: 'art_garden',   title: 'Jardim de Espécies Dimensionais',  category: 'Santuários', src: './assets/dark_fantasy/sanctuary/species_garden_bg.png', isUnlocked: (st) => (st?.discovered_creatures || []).length >= 1 },
  { id: 'art_eternity', title: 'O Núcleo da Eternidade',           category: 'Final',      src: './assets/ui/menus/world_eternity_card.png',  isUnlocked: (st) => Boolean(st?.architect_defeated) || (st?.fragments || []).length >= 7 }
]);

export const LOADING_TIPS_BY_WORLD = Object.freeze({
  W1:    { bg: './assets/ui/loading/load_w1.png',    name: 'Cybercore · Origem',           tips: ['Combine Pulo Duplo com Dash aéreo para alcançar plataformas elevadas de Cybercore.', 'Use o Pulso EMP de NEXO para atordoar drones em grupo e abrir passagem segura.'] },
  W2:    { bg: './assets/ui/loading/load_w2.png',    name: 'Egito Futurista · Memória',    tips: ['Observe o ritmo das armadilhas solares antes de usar o Dash sobre os abismos.', 'A Tríplice Prisma é ideal contra enxames aéreos nas pirâmides.'] },
  W3:    { bg: './assets/ui/loading/load_w3.png',    name: 'Cidade dos Segredos · Verdade', tips: ['Procure terminais e pistas nos telhados — cada segredo soma ao Códice de NEXO.', 'Use o Wall Jump entre fachadas para subir rotas alternativas sem dano.'] },
  W4:    { bg: './assets/ui/loading/load_w4.png',    name: 'Dark Fantasy · Medo',          tips: ['Cogumelos brilhantes impulsionam BOLT para galerias secretas e relíquias escondidas.', 'Ative o Scanner NEXO próximo a altares e ruínas para catalogar relíquias raras.'] },
  W5:    { bg: './assets/ui/loading/load_w5.png',    name: 'Reino Medieval · Luz',         tips: ['O Escudo de Fase de NEXO absorve golpes pesados de cavaleiros e catapultas.', 'Mantenha o ritmo nos saltos entre torres para garantir o Rank S.'] },
  W6:    { bg: './assets/ui/loading/load_w6.png',    name: 'Vaporwave Vegas · Ilusão',     tips: ['Atenção às plataformas holográficas temporizadas — use o coyote time a seu favor.', 'O Laser Nexo perfura alvos em linha reta com alta precisão.'] },
  W7:    { bg: './assets/ui/loading/load_w7.png',    name: 'Natal / NY 2099 · Equilíbrio', tips: ['Sobrecarga Crono acelera sua cadência de tiro contra sentinelas blindadas.', 'Converse com os habitantes para desbloquear missões secundárias e decorações no Hub.'] },
  FINAL: { bg: './assets/ui/loading/load_final.png', name: 'Núcleo da Eternidade',         tips: ['Guarde o Dash e o Escudo de Fase para os padrões de mudança de fase do Arquiteto.', 'Todas as 3 armas canônicas têm janelas ideais — alterne conforme a distância!'] }
});

export function getMenuThemeById(themeId = 'diorama_refugio') {
  return MENU_THEMES.find((t) => t.id === themeId) || MENU_THEMES[0];
}

export function getNexoMenuGreeting(progressState = null) {
  const st = progressState || {};
  const frags = (st.fragments || []).length;
  if (st.architect_defeated) return { mood: 'proud', text: 'NEXO: “Equilíbrio restaurado! O Refúgio, a Arena dos Guardiões e os Sete Universos aguardam você.”' };
  if (frags === 0) return { mood: 'happy', text: 'NEXO: “Sistemas online no Refúgio Dimensional, BOLT! Vamos reunir os Sete Fragmentos.”' };
  if (frags < 4) return { mood: 'excited', text: `NEXO: “${frags}/7 fragmentos sincronizados! O horizonte dimensional já está respondendo.”` };
  if (frags < 7) return { mood: 'tactical', text: `NEXO: “${frags}/7 fragmentos ativos! A constelação está quase pronta para o Núcleo.”` };
  return { mood: 'proud', text: 'NEXO: “Todos os 7 fragmentos reunidos! O portal para o Arquiteto Temporal está aberto.”' };
}

export function getDefeatTipForLevel(level = null) {
  if (!level) return 'NEXO: “Respire fundo, BOLT! Observe o ritmo dos ataques e use o Dash na janela segura.”';
  if (level.boss) return 'NEXO: “Guardiões anunciam seus golpes com brilho! Guarde o Dash ou Escudo de Fase para contra-atacar.”';
  const wid = level.world_id || 'W1';
  const entry = LOADING_TIPS_BY_WORLD[wid];
  return entry ? `NEXO: “${entry.tips[0]}”` : 'NEXO: “Cada tentativa afina nossos reflexos! Vamos voltar pelo checkpoint.”';
}

export function computeMenuBadges(progressState = null, sideQuests = []) {
  const st = progressState || {};
  const newSkins = (st.recently_unlocked_cosmetics || []).length;
  const claimedSet = new Set(st.completed_quest_ids || []);
  let claimableQuests = 0;
  for (const q of sideQuests) {
    if (q.isUnlocked(st) && q.isCompleted(st) && !claimedSet.has(q.id)) claimableQuests++;
  }
  const canAffordShop = (st.chrono_crystals || 0) >= 30;
  return { newSkins, claimableQuests, canAffordShop, worldsCount: WORLD_IDS.length };
}
