// Catálogo integrado de Coleções (14 artefatos — 2 por universo) e 14 Crônicas Narrativas Expandidas (RC86)
// com proteção anti-spoiler baseada em eventos reais da campanha.
export const COLLECTION_CATALOG = Object.freeze([
  { id: 'COL_W1_CHIP', worldId: 'W1', name: 'Microchip de Origem', color: '#00e5ff', hint: 'Conclua a expedição Barramento de Origem (W1).', description: 'Circuito primário da oficina de Lira que conectou BOLT à rede temporal de Cybercore.' },
  { id: 'COL_W1_CORE', worldId: 'W1', name: 'Núcleo de Backup 01', color: '#38bdf8', hint: 'Conclua a expedição Ecos do Despertar (W1).', description: 'Unidade selada com fragmentos de diagnóstico do despertar de BOLT sob o domo de NEXO.' },
  { id: 'COL_W2_SCARAB', worldId: 'W2', name: 'Escaravelho Solar', color: '#fbbf24', hint: 'Conclua a expedição Código da Pirâmide Solar (W2).', description: 'Relíquia fotovoltaica usada pelos antigos escribas para sincronizar obeliscos e oásis.' },
  { id: 'COL_W2_ANKH', worldId: 'W2', name: 'Ankh Crono', color: '#22d3ee', hint: 'Conclua a expedição Memórias sob as Dunas (W2).', description: 'Chave simbólica que ressoa com o Fragmento da Memória e as sementes de lótus suspensas.' },
  { id: 'COL_W3_KEY', worldId: 'W3', name: 'Chave Mestra Art Déco', color: '#f59e0b', hint: 'Conclua a expedição Contradição nos Telhados (W3).', description: 'Selo dos cofres da Cidade dos Segredos onde o Oráculo ocultou os arquivos dos sete segundos.' },
  { id: 'COL_W3_LENS', worldId: 'W3', name: 'Lente da Verdade', color: '#cbd5e1', hint: 'Conclua a expedição Dossiê do Arquiteto (W3).', description: 'Instrumento óptico capaz de distinguir pistas reais das distorções do Projeto Perfeição.' },
  { id: 'COL_W4_LANTERN', worldId: 'W4', name: 'Lanterna das Runas', color: '#c084fc', hint: 'Conclua a expedição Altar de Luz e Sombra (W4).', description: 'Chama compartilhada pelos doze reinos de Dark Fantasy contra o eclipse de Malakor.' },
  { id: 'COL_W4_GRIMOIRE', worldId: 'W4', name: 'Grimório de Obsidiana', color: '#e879f9', hint: 'Conclua a expedição Coragem na Bruma (W4).', description: 'Tomo narrativo que registra o antigo juramento do Protetor do Crepúsculo antes de sua queda.' },
  { id: 'COL_W5_CREST', worldId: 'W5', name: 'Brasão do Crepúsculo', color: '#fb923c', hint: 'Conclua a expedição Farol dos Prismas Solares (W5).', description: 'Emblema dos cavaleiros que mantinham o pôr do sol eterno até conhecerem o viajante azul.' },
  { id: 'COL_W5_CHALICE', worldId: 'W5', name: 'Prisma de Luz Dourada', color: '#fde047', hint: 'Conclua a expedição Crônicas do Bastião (W5).', description: 'Cristal medieval forjado para amplificar pontes luminosas e guiar o retorno das estrelas.' },
  { id: 'COL_W6_PRISM', worldId: 'W6', name: 'Ficha de Prisma Real', color: '#ff4ecd', hint: 'Conclua a expedição Filtro de Miragem Neon (W6).', description: 'Emissor que separa a arquitetura física das miragens sintéticas do Maestro Synthwave.' },
  { id: 'COL_W6_TAPE', worldId: 'W6', name: 'Fita Sintética 198X', color: '#00f5ff', hint: 'Conclua a expedição Frequência Sintética (W6).', description: 'Gravação rara contendo a faixa “Horizonte Real” composta além dos hologramas de Las Vegas.' },
  { id: 'COL_W7_STAR', worldId: 'W7', name: 'Estrela da Aurora', color: '#2dd4bf', hint: 'Conclua a expedição Harmonia da Aurora (W7).', description: 'Condensador que estabiliza os sete sinais antes da Estrada Estelar do Núcleo da Eternidade.' },
  { id: 'COL_W7_GLOBE', worldId: 'W7', name: 'Globo do Equilíbrio', color: '#f8fafc', hint: 'Conclua a expedição Testemunho do Equilíbrio (W7).', description: 'Miniatura luminosa mostrando os sete mundos conectados ao redor de um coração dourado.' }
]);

export const NARRATIVE_CHRONICLES = Object.freeze([
  {
    id: 'CHR_COLLAPSE',
    title: 'I · Os Sete Segundos do Grande Colapso',
    category: 'historia',
    unlockHint: 'Desbloqueado ao iniciar a campanha.',
    isUnlocked: (st) => Boolean(st.intro_seen || st.tutorial_completed || (st.completed_level_ids || []).length > 0),
    body: 'Quando o Primeiro Cronometrista tentou acorrentar os sete mundos em uma única linha imutável, o Núcleo da Eternidade partiu-se em exatos sete segundos — um segundo para cada universo lançado à deriva.'
  },
  {
    id: 'CHR_BOLT_NEXO',
    title: 'II · O Encontro de BOLT e NEXO',
    category: 'personagens',
    unlockHint: 'Conclua o Tutorial Interativo.',
    isUnlocked: (st) => Boolean(st.tutorial_completed),
    body: 'Desperto sob a chuva neon de Cybercore sem lembranças e usando um cachecol vermelho costurado à mão, BOLT reativou NEXO no subsolo — dando início à parceria que atravessaria a constelação.'
  },
  {
    id: 'CHR_LIVING_MARKETS',
    title: 'III · Os Povos das Feiras Vivas',
    category: 'mundos',
    unlockHint: 'Conclua ao menos 2 fases da campanha.',
    isUnlocked: (st) => (st.completed_level_ids || []).length >= 2,
    body: 'Mesmo partidos pelo Colapso, os habitantes nunca desistiram de viver. Em cada mundo, feiras de células de energia, especiarias, relógios, pão, discos synth e chocolate quente mantêm a esperança acesa.'
  },
  {
    id: 'CHR_LIRA_WORKSHOP',
    title: 'IV · A Oficina de Lira & Mini-B0',
    category: 'personagens',
    unlockHint: 'Recupere ao menos 2 Fragmentos Dimensionais.',
    isUnlocked: (st) => (st.fragments || []).length >= 2,
    body: 'Antes da ruptura, a engenheira-cronista Lira construiu Mini-B0 e depois BOLT — não como uma máquina de controle, mas como um mensageiro capaz de aprender empatia, coragem e cuidado.'
  },
  {
    id: 'CHR_NEXO_MEMORY',
    title: 'V · A Proteção das Memórias & o Sacrifício',
    category: 'historia',
    unlockHint: 'Recupere ao menos 3 Fragmentos Dimensionais.',
    isUnlocked: (st) => (st.fragments || []).length >= 3,
    body: 'Quando a oficina desabou no Grande Colapso, NEXO drenou quase toda a própria energia para erguer um domo hexagonal sobre BOLT adormecido, salvando seu núcleo vital ao custo das lembranças iniciais dos dois.'
  },
  {
    id: 'CHR_SPEAKEASY_2359',
    title: 'VI · A Metrópole Parada às 23h59',
    category: 'mundos',
    unlockHint: 'Recupere o Fragmento da Verdade (Mundo 3).',
    isUnlocked: (st) => (st.fragments || []).includes('FRAG_VERDADE') || (st.fragments || []).length >= 3,
    body: 'Na Cidade dos Segredos, os relógios travaram um minuto antes da meia-noite no meio de um acorde de jazz. O Caderno do Investigador revelou o segredo: o Arquiteto teme o improviso porque não consegue calcular a coragem.'
  },
  {
    id: 'CHR_DARK_FANTASY_REALMS',
    title: 'VII · Os Doze Reinos & a Tragédia de Malakor',
    category: 'mundos',
    unlockHint: 'Recupere o Fragmento do Medo (Mundo 4).',
    isUnlocked: (st) => (st.fragments || []).includes('FRAG_MEDO') || (st.fragments || []).length >= 4,
    body: 'De Eldoria e Sylvandor até Arvand, Aquária, Valtherion, Albéria, Aurelion, Ignis, Noctheria, Oníria e Drakoria, doze povos resistiram com lanternas ao pacto do eclipse que transformou o antigo Protetor Malakor em tirano.'
  },
  {
    id: 'CHR_BOLT_ORIGIN',
    title: 'VIII · A Verdadeira Origem do Viajante Azul',
    category: 'personagens',
    unlockHint: 'Recupere ao menos 5 Fragmentos Dimensionais.',
    isUnlocked: (st) => (st.fragments || []).length >= 5,
    body: 'BOLT não foi construído como uma arma de controle, mas como uma ponte empática capaz de ressoar com a imperfeição e a vida de cada universo — tornando-se conhecido entre os reinos como “o viajante azul”.'
  },
  {
    id: 'CHR_LIGHT_AND_ILLUSION',
    title: 'IX · O Sol Congelado & o Espetáculo Neon',
    category: 'mundos',
    unlockHint: 'Recupere o Fragmento da Ilusão (Mundo 6).',
    isUnlocked: (st) => (st.fragments || []).includes('FRAG_ILUSAO') || (st.fragments || []).length >= 6,
    body: 'No Reino Medieval o Soberano temia a noite; em Las Vegas Neon o Maestro mascarava a dor sob hologramas. Em ambos, BOLT provou que a luz verdadeira e os sonhos reais só florescem quando aceitamos a realidade.'
  },
  {
    id: 'CHR_RED_RIBBON',
    title: 'X · O Fio Vermelho no Observatório',
    category: 'personagens',
    unlockHint: 'Recupere o Fragmento do Equilíbrio (Mundo 7).',
    isUnlocked: (st) => (st.fragments || []).includes('FRAG_EQUILIBRIO') || (st.fragments || []).length >= 7,
    body: 'Amarrada contra a nevasca na antena mais alta de Nova York Futurista, uma fita idêntica ao cachecol de BOLT revelou que Lira atravessou os sete universos deixando pistas vivas antes de alcançar o Núcleo.'
  },
  {
    id: 'CHR_ARCHITECT_TRUTH',
    title: 'XI · A Confissão do Arquiteto Temporal',
    category: 'historia',
    unlockHint: 'Reúna os 7 Fragmentos Dimensionais.',
    isUnlocked: (st) => (st.fragments || []).length >= 7,
    body: 'O Arquiteto Temporal não agiu por crueldade, mas por pavor da dor e da perda. Ao tentar fundir os sete universos numa linha rígida e estática, ele quase apagou aquilo que dava sentido à existência.'
  },
  {
    id: 'CHR_LIVING_BRIDGE',
    title: 'XII · A Ponte Viva dos Sete Mundos',
    category: 'historia',
    unlockHint: 'Conclua o Confronto Final contra o Arquiteto Temporal.',
    isUnlocked: (st) => Boolean(st.architect_defeated),
    body: 'No clímax no Núcleo da Eternidade, os sete fragmentos ressoaram com os ecos de todos os moradores, artesãos e guardiões redimidos que BOLT ajudou — forjando uma ponte estelar mais forte que qualquer corrente.'
  },
  {
    id: 'CHR_FINALE_MESSAGE',
    title: 'XIII · Um Futuro Imperfeito e Vivo',
    category: 'historia',
    unlockHint: 'Conclua o Confronto Final contra o Arquiteto Temporal.',
    isUnlocked: (st) => Boolean(st.architect_defeated),
    body: 'Com os sete fragmentos reunidos e o Arquiteto derrotado, o equilíbrio foi restaurado sob uma verdade definitiva: “O universo não precisa ser perfeito para merecer um futuro.”'
  },
  {
    id: 'CHR_LIRA_SIGNAL',
    title: 'XIV · Pós-Créditos: O Sinal de Lira',
    category: 'personagens',
    unlockHint: 'Conclua o Confronto Final contra o Arquiteto Temporal.',
    isUnlocked: (st) => Boolean(st.architect_defeated),
    body: 'Durante a festa das lanternas no Hub Central, a antena dourada de BOLT captou uma frequência serena vinda de além do horizonte restaurado: Lira sobreviveu do outro lado da fenda, acenando para o próximo capítulo.'
  }
]);
