// Catálogo integrado de Coleções (14 artefatos — 2 por universo) e Entradas de Enciclopédia
// com proteção anti-spoiler baseada em eventos reais da campanha.
export const COLLECTION_CATALOG = Object.freeze([
  { id: 'COL_W1_CHIP', worldId: 'W1', name: 'Microchip de Origem', color: '#00e5ff', hint: 'Conclua a expedição Barramento de Origem (W1).', description: 'Circuito primário que conectou BOLT à rede temporal de Cybercore.' },
  { id: 'COL_W1_CORE', worldId: 'W1', name: 'Núcleo de Backup 01', color: '#38bdf8', hint: 'Conclua a expedição Ecos do Despertar (W1).', description: 'Unidade selada com fragmentos de diagnóstico do despertar de BOLT.' },
  { id: 'COL_W2_SCARAB', worldId: 'W2', name: 'Escaravelho Solar', color: '#fbbf24', hint: 'Conclua a expedição Código da Pirâmide Solar (W2).', description: 'Relíquia fotovoltaica usada pelos antigos escribas para sincronizar obeliscos.' },
  { id: 'COL_W2_ANKH', worldId: 'W2', name: 'Ankh Crono', color: '#22d3ee', hint: 'Conclua a expedição Memórias sob as Dunas (W2).', description: 'Chave simbólica que ressoa com o Fragmento da Memória.' },
  { id: 'COL_W3_KEY', worldId: 'W3', name: 'Chave Mestra Art Déco', color: '#f59e0b', hint: 'Conclua a expedição Contradição nos Telhados (W3).', description: 'Selo dos cofres da Cidade dos Segredos onde dados do Colapso foram ocultados.' },
  { id: 'COL_W3_LENS', worldId: 'W3', name: 'Lente da Verdade', color: '#cbd5e1', hint: 'Conclua a expedição Dossiê do Arquiteto (W3).', description: 'Instrumento óptico capaz de distinguir pistas reais de distorções.' },
  { id: 'COL_W4_LANTERN', worldId: 'W4', name: 'Lanterna das Runas', color: '#c084fc', hint: 'Conclua a expedição Altar de Luz e Sombra (W4).', description: 'Chama espectral que mantém caminhos firmes em meio à bruma.' },
  { id: 'COL_W4_GRIMOIRE', worldId: 'W4', name: 'Grimório de Obsidiana', color: '#e879f9', hint: 'Conclua a expedição Coragem na Bruma (W4).', description: 'Tomo narrativo que documenta a origem das fendas sombrias.' },
  { id: 'COL_W5_CREST', worldId: 'W5', name: 'Brasão do Crepúsculo', color: '#fb923c', hint: 'Conclua a expedição Farol dos Prismas Solares (W5).', description: 'Emblema dos cavaleiros que protegiam os prismas entre eras.' },
  { id: 'COL_W5_CHALICE', worldId: 'W5', name: 'Prisma de Luz Dourada', color: '#fde047', hint: 'Conclua a expedição Crônicas do Bastião (W5).', description: 'Cristal medieval forjado para amplificar pontes luminosas.' },
  { id: 'COL_W6_PRISM', worldId: 'W6', name: 'Ficha de Prisma Real', color: '#ff4ecd', hint: 'Conclua a expedição Filtro de Miragem Neon (W6).', description: 'Emissor que separa a arquitetura física das miragens sintéticas.' },
  { id: 'COL_W6_TAPE', worldId: 'W6', name: 'Fita Sintética 198X', color: '#00f5ff', hint: 'Conclua a expedição Frequência Sintética (W6).', description: 'Gravação rara contendo a assinatura sonora original do sexto universo.' },
  { id: 'COL_W7_STAR', worldId: 'W7', name: 'Estrela da Aurora', color: '#2dd4bf', hint: 'Conclua a expedição Harmonia da Aurora (W7).', description: 'Condensador que estabiliza os sete sinais antes do Núcleo da Eternidade.' },
  { id: 'COL_W7_GLOBE', worldId: 'W7', name: 'Globo do Equilíbrio', color: '#f8fafc', hint: 'Conclua a expedição Testemunho do Equilíbrio (W7).', description: 'Miniatura holográfica representando os sete mundos em harmonia.' }
]);

export const NARRATIVE_CHRONICLES = Object.freeze([
  {
    id: 'CHR_COLLAPSE',
    title: 'O Grande Colapso',
    category: 'historia',
    unlockHint: 'Desbloqueado ao iniciar a campanha.',
    isUnlocked: (st) => Boolean(st.intro_seen || st.tutorial_completed || (st.completed_level_ids || []).length > 0),
    body: 'Quando o Núcleo da Eternidade foi rompido, o equilíbrio temporal colapsou e sete fragmentos vitais foram lançados em sete universos distintos.'
  },
  {
    id: 'CHR_BOLT_NEXO',
    title: 'O Encontro de BOLT e NEXO',
    category: 'personagens',
    unlockHint: 'Conclua o Tutorial Interativo.',
    isUnlocked: (st) => Boolean(st.tutorial_completed),
    body: 'Desperto nas ruínas de Cybercore com memórias fragmentadas, BOLT encontrou NEXO — uma unidade temporal dedicada a guiar sua jornada pelos sete universos.'
  },
  {
    id: 'CHR_NEXO_MEMORY',
    title: 'A Proteção das Memórias',
    category: 'historia',
    unlockHint: 'Recupere ao menos 3 Fragmentos Dimensionais.',
    isUnlocked: (st) => (st.fragments || []).length >= 3,
    body: 'Durante o Grande Colapso, NEXO isolou e protegeu as memórias centrais de BOLT para impedir que o Arquiteto Temporal sobrescrevesse sua consciência.'
  },
  {
    id: 'CHR_BOLT_ORIGIN',
    title: 'A Verdadeira Origem de BOLT',
    category: 'personagens',
    unlockHint: 'Recupere ao menos 5 Fragmentos Dimensionais.',
    isUnlocked: (st) => (st.fragments || []).length >= 5,
    body: 'BOLT não foi construído como uma arma de controle, mas como uma ponte empática capaz de ressoar com a imperfeição e a vida de cada universo.'
  },
  {
    id: 'CHR_ARCHITECT_TRUTH',
    title: 'O Projeto do Arquiteto Temporal',
    category: 'historia',
    unlockHint: 'Reúna os 7 Fragmentos Dimensionais.',
    isUnlocked: (st) => (st.fragments || []).length >= 7,
    body: 'O Arquiteto Temporal tentou eliminar toda imperfeição fundindo os sete universos em uma única linha rígida — um projeto que provocou o próprio Grande Colapso.'
  },
  {
    id: 'CHR_FINALE_MESSAGE',
    title: 'Um Futuro Imperfeito e Vivo',
    category: 'historia',
    unlockHint: 'Conclua o Confronto Final contra o Arquiteto Temporal.',
    isUnlocked: (st) => Boolean(st.architect_defeated),
    body: 'Com os sete fragmentos reunidos e o Arquiteto derrotado, o equilíbrio foi restaurado sob uma verdade definitiva: “O universo não precisa ser perfeito para merecer um futuro.”'
  }
]);
