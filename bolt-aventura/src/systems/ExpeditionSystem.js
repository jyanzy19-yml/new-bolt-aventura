// 14 Expedições e Missões Secundárias distribuídas pelos 7 universos (2 por universo).
// Integradas à campanha principal — sem modo pós-campanha nem estrutura paralela.
export const EXPEDITION_MISSIONS = Object.freeze([
  // W1: Cybercore
  {
    id: 'MIS_W1_CIRCUIT',
    worldId: 'W1',
    category: 'Ativação de Estrutura',
    title: 'Barramento de Origem',
    context: 'O Engenheiro de Condutos detectou um nó de energia interrompido nas ruínas de Cybercore.',
    objective: 'Resolva o puzzle de circuito exclusivo de Cybercore.',
    locationHint: 'Terminal de Puzzle em Cybercore (W1-L2 ou W1-L4)',
    reward: { crystals: 15, components: 1, collectionId: 'COL_W1_CHIP' },
    check: (st) => (st.solved_puzzles || []).includes('PUZ_W1')
  },
  {
    id: 'MIS_W1_LOGS',
    worldId: 'W1',
    category: 'Registros do Colapso',
    title: 'Ecos do Despertar',
    context: 'Bancos de memória preservam os primeiros segundos do Grande Colapso em Cybercore.',
    objective: 'Recupere 2 Registros de Memória nas fases de Cybercore.',
    locationHint: 'Rotas elevadas e subterrâneas de W1-L1..W1-L5',
    reward: { crystals: 12, components: 1, collectionId: 'COL_W1_CORE' },
    check: (st) => (st.collected_secrets || []).filter((id) => id.includes('W1')).length >= 2
  },
  // W2: Egito Futurista
  {
    id: 'MIS_W2_GLYPHS',
    worldId: 'W2',
    category: 'Investigação Ambiental',
    title: 'Código da Pirâmide Solar',
    context: 'Os escribas fotovoltaicos perderam a sequência de ativação dos obeliscos.',
    objective: 'Decifre o puzzle de sequência de glifos no Egito Futurista.',
    locationHint: 'Terminal de Puzzle em W2-L2 ou W2-L4',
    reward: { crystals: 16, components: 1, collectionId: 'COL_W2_SCARAB' },
    check: (st) => (st.solved_puzzles || []).includes('PUZ_W2')
  },
  {
    id: 'MIS_W2_RELICS',
    worldId: 'W2',
    category: 'Recuperação de Artefato',
    title: 'Memórias sob as Dunas',
    context: 'Estelas antigas foram soterradas após a ruptura temporal nas dunas.',
    objective: 'Colete 2 Registros de Memória no Egito Futurista.',
    locationHint: 'Mirantes e cânions de W2-L1..W2-L5',
    reward: { crystals: 14, components: 1, collectionId: 'COL_W2_ANKH' },
    check: (st) => (st.collected_secrets || []).filter((id) => id.includes('W2')).length >= 2
  },
  // W3: Speakeasy / Cidade dos Segredos
  {
    id: 'MIS_W3_TRUTH',
    worldId: 'W3',
    category: 'Investigação Ambiental',
    title: 'Contradição nos Telhados',
    context: 'Informantes da Cidade dos Segredos transmitem pistas conflitantes sobre o Arquiteto.',
    objective: 'Resolva o puzzle de dedução de verdade em Speakeasy.',
    locationHint: 'Terminal de Puzzle em W3-L2 ou W3-L4',
    reward: { crystals: 18, components: 1, collectionId: 'COL_W3_KEY' },
    check: (st) => (st.solved_puzzles || []).includes('PUZ_W3')
  },
  {
    id: 'MIS_W3_DOSSIER',
    worldId: 'W3',
    category: 'Busca por Registros',
    title: 'Dossiê do Arquiteto',
    context: 'Arquivos cifrados nos cofres revelam como NEXO ocultou as memórias de BOLT.',
    objective: 'Encontre 2 Registros de Memória em W3.',
    locationHint: 'Rotas secretas de W3-L1..W3-L5',
    reward: { crystals: 15, components: 1, collectionId: 'COL_W3_LENS' },
    check: (st) => (st.collected_secrets || []).filter((id) => id.includes('W3')).length >= 2
  },
  // W4: Dark Fantasy
  {
    id: 'MIS_W4_RUNES',
    worldId: 'W4',
    category: 'Resolução Ambiental',
    title: 'Altar de Luz e Sombra',
    context: 'Runas antigas nas catacumbas de obsidiana bloqueiam o fluxo luminoso.',
    objective: 'Equilibre as runas de Luz e Sombra no puzzle de Dark Fantasy.',
    locationHint: 'Terminal de Puzzle em W4-L2 ou W4-L4',
    reward: { crystals: 18, components: 1, collectionId: 'COL_W4_LANTERN' },
    check: (st) => (st.solved_puzzles || []).includes('PUZ_W4')
  },
  {
    id: 'MIS_W4_GRIMOIRE',
    worldId: 'W4',
    category: 'Exploração Secreta',
    title: 'Coragem na Bruma',
    context: 'A Guardiã da Bruma pediu que os registros sombrios fossem catalogados.',
    objective: 'Colete 2 Registros de Memória em Dark Fantasy.',
    locationHint: 'Torres e catacumbas de W4-L1..W4-L5',
    reward: { crystals: 16, components: 1, collectionId: 'COL_W4_GRIMOIRE' },
    check: (st) => (st.collected_secrets || []).filter((id) => id.includes('W4')).length >= 2
  },
  // W5: Reino Medieval do Pôr do Sol
  {
    id: 'MIS_W5_MIRRORS',
    worldId: 'W5',
    category: 'Ativação de Estrutura',
    title: 'Farol dos Prismas Solares',
    context: 'Os espelhos da cidadela desalinharam e o farol do crepúsculo apagou.',
    objective: 'Alinhe os prismas de reflexão no puzzle do Reino Medieval.',
    locationHint: 'Terminal de Puzzle em W5-L2 ou W5-L4',
    reward: { crystals: 20, components: 1, collectionId: 'COL_W5_CREST' },
    check: (st) => (st.solved_puzzles || []).includes('PUZ_W5')
  },
  {
    id: 'MIS_W5_CHRONICLE',
    worldId: 'W5',
    category: 'Resgate de Informações',
    title: 'Crônicas do Bastião',
    context: 'O Ferreiro do Crepúsculo quer preservar as crônicas das pontes dimensionais.',
    objective: 'Recupere 2 Registros de Memória no Reino Medieval.',
    locationHint: 'Muralhas e aquedutos de W5-L1..W5-L5',
    reward: { crystals: 18, components: 1, collectionId: 'COL_W5_CHALICE' },
    check: (st) => (st.collected_secrets || []).filter((id) => id.includes('W5')).length >= 2
  },
  // W6: Vaporwave / Las Vegas
  {
    id: 'MIS_W6_HOLO',
    worldId: 'W6',
    category: 'Resolução Ambiental',
    title: 'Filtro de Miragem Neon',
    context: 'Hologramas falsos estão distorcendo o mapa do cassino sintético.',
    objective: 'Decodifique o padrão holográfico real no puzzle de Vaporwave.',
    locationHint: 'Terminal de Puzzle em W6-L2 ou W6-L4',
    reward: { crystals: 20, components: 1, collectionId: 'COL_W6_PRISM' },
    check: (st) => (st.solved_puzzles || []).includes('PUZ_W6')
  },
  {
    id: 'MIS_W6_CASSETTE',
    worldId: 'W6',
    category: 'Exploração Secreta',
    title: 'Frequência Sintética',
    context: 'O Curador Holográfico procura arquivos originais ocultos atrás dos letreiros.',
    objective: 'Encontre 2 Registros de Memória em W6.',
    locationHint: 'Decks superiores de W6-L1..W6-L5',
    reward: { crystals: 18, components: 1, collectionId: 'COL_W6_TAPE' },
    check: (st) => (st.collected_secrets || []).filter((id) => id.includes('W6')).length >= 2
  },
  // W7: Natal / Nova York Futurista
  {
    id: 'MIS_W7_SYNC',
    worldId: 'W7',
    category: 'Ativação de Estrutura',
    title: 'Harmonia da Aurora',
    context: 'A Engenheira da Aurora precisa sincronizar os sensores antes do confronto final.',
    objective: 'Complete o puzzle de sincronização dimensional em W7.',
    locationHint: 'Terminal de Puzzle em W7-L2 ou W7-L4',
    reward: { crystals: 24, components: 2, collectionId: 'COL_W7_STAR' },
    check: (st) => (st.solved_puzzles || []).includes('PUZ_W7')
  },
  {
    id: 'MIS_W7_ARCHIVE',
    worldId: 'W7',
    category: 'Registros do Colapso',
    title: 'Testemunho do Equilíbrio',
    context: 'Os últimos registros antes do Núcleo da Eternidade esclarecem o papel de BOLT.',
    objective: 'Colete 2 Registros de Memória em W7.',
    locationHint: 'Arranha-céus e observatório de W7-L1..W7-L5',
    reward: { crystals: 22, components: 1, collectionId: 'COL_W7_GLOBE' },
    check: (st) => (st.collected_secrets || []).filter((id) => id.includes('W7')).length >= 2
  }
]);

export function evaluateExpeditions(progress) {
  const newlyCompleted = [];
  const state = progress?.state;
  if (!state) return newlyCompleted;

  for (const m of EXPEDITION_MISSIONS) {
    if ((state.completed_missions || []).includes(m.id)) continue;
    if (m.check(state)) {
      progress.completeMission(m.id, m.reward);
      newlyCompleted.push(m);
    }
  }
  return newlyCompleted;
}
