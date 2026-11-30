// 14 Histórias Escondidas e Objetos com Passado (2 por universo).
// Recompensam a curiosidade com micro-histórias ambientais não explicadas diretamente pela trama principal.
export const HIDDEN_STORIES = Object.freeze([
  // W1: Cybercore
  {
    id: 'STORY_W1_TOYBOT',
    worldId: 'W1',
    levelHint: 'W1-L1',
    title: 'Protótipo Mini-B0',
    objectLabel: 'Robô de Brinquedo Abandonado',
    color: '#00e5ff',
    crystals: 8,
    vignette: 'Um pequeno brinquedo mecânico segura um desenho rabiscado de dois robôs olhando as estrelas. Mesmo antes do Colapso, alguém sonhava que as máquinas de Cybercore pudessem sentir amizade.',
    nexoLine: 'Olhe esse desenho, BOLT... acho que sempre fomos feitos para olhar para o alto.'
  },
  {
    id: 'STORY_W1_BENCH',
    worldId: 'W1',
    levelHint: 'W1-L5',
    title: 'Terminal da Última Transmissão',
    objectLabel: 'Console de Rádio Coberto de Musgo',
    color: '#38bdf8',
    crystals: 10,
    vignette: 'Uma mensagem em loop diz: “Se alguma unidade despertar após o desligamento, não procure perfeição — procure quem ficou para trás.” A assinatura foi apagada pelo tempo.',
    nexoLine: 'Essa frequência... é quase idêntica ao meu protocolo de emergência!'
  },
  // W2: Egito Futurista
  {
    id: 'STORY_W2_ASTROLABE',
    worldId: 'W2',
    levelHint: 'W2-L1',
    title: 'Astrolábio da Astrônoma',
    objectLabel: 'Astrolábio Rachado na Areia',
    color: '#fbbf24',
    crystals: 8,
    vignette: 'Gravado em ouro solar: “Contei sete sóis no céu noturno na véspera da ruptura. Nenhum escriba acreditou que eram portas.”',
    nexoLine: 'Ela viu os sete universos alinhados antes mesmo do Grande Colapso!'
  },
  {
    id: 'STORY_W2_OASIS_JAR',
    worldId: 'W2',
    levelHint: 'W2-L5',
    title: 'Ânfora de Sementes Crono',
    objectLabel: 'Vaso Selado com Luz Turquesa',
    color: '#22d3ee',
    crystals: 10,
    vignette: 'Dentro do vaso lacrado, sementes de lótus permanecem suspensas no instante exato em que desabrocham, aguardando o retorno da água aos aquedutos solares.',
    nexoLine: 'Guardar a vida dentro do tempo... que ideia bonita, BOLT.'
  },
  // W3: Speakeasy / Cidade dos Segredos
  {
    id: 'STORY_W3_TICKET',
    worldId: 'W3',
    levelHint: 'W3-L1',
    title: 'Ingresso da Noite Interrompida',
    objectLabel: 'Bilhete de Jazz Rasgado',
    color: '#f59e0b',
    crystals: 8,
    vignette: 'Um ingresso amarelado para o “Clube Eclipse — 23h59”. No verso, uma anotação apressada: “O pianista parou no meio do acorde quando o céu ficou azul.”',
    nexoLine: 'O tempo parou no meio de uma música... quando tudo voltar ao normal, quero ouvir esse acorde final.'
  },
  {
    id: 'STORY_W3_NOTEBOOK',
    worldId: 'W3',
    levelHint: 'W3-L5',
    title: 'Caderno do Investigador Desaparecido',
    objectLabel: 'Diário de Capa Escura',
    color: '#cbd5e1',
    crystals: 10,
    vignette: 'Páginas repletas de mapas ligando telhados e relógios. A última frase diz: “O Arquiteto teme o improviso porque não consegue calcular a coragem.”',
    nexoLine: 'Improviso e coragem... basicamente o nosso plano em todas as fases, né BOLT?'
  },
  // W4: Dark Fantasy
  {
    id: 'STORY_W4_VOW',
    worldId: 'W4',
    levelHint: 'W4-L1',
    title: 'Juramento na Obsidiana',
    objectLabel: 'Espada Cravada com Runas Suaves',
    color: '#c084fc',
    crystals: 9,
    vignette: 'Entalhado na pedra: “Não guardo esta ponte contra monstros, mas contra o esquecimento. Que a lanterna nunca se apague para quem vier depois.”',
    nexoLine: 'Mesmo no lugar mais sombrio, alguém deixou uma luz acesa para nós.'
  },
  {
    id: 'STORY_W4_BELL',
    worldId: 'W4',
    levelHint: 'W4-L5',
    title: 'Sino Silencioso da Torre',
    objectLabel: 'Pequeno Sino de Cristal Violeta',
    color: '#e879f9',
    crystals: 10,
    vignette: 'Quando tocado, o sino não emite som — apenas faz os vaga-lumes da floresta dançarem em círculo por alguns segundos, afastando a névoa fria.',
    nexoLine: 'Viu? Até o medo recua quando a gente acende uma faísca.'
  },
  // W5: Reino Medieval do Pôr do Sol
  {
    id: 'STORY_W5_WINDMILL',
    worldId: 'W5',
    levelHint: 'W5-L1',
    title: 'Catavento Solar de Madeira',
    objectLabel: 'Brinquedo Giratório no Muro',
    color: '#fb923c',
    crystals: 9,
    vignette: 'Um pequeno catavento pintado à mão continua girando na brisa morna do crepúsculo. Crianças do vilarejo faziam pedidos ao sol eterno sempre que suas pás brilhavam.',
    nexoLine: 'O pôr do sol daqui tem cheiro de calma... quase dá vontade de parar um minutinho.'
  },
  {
    id: 'STORY_W5_LETTER',
    worldId: 'W5',
    levelHint: 'W5-L5',
    title: 'Carta do Ferreiro à Filha',
    objectLabel: 'Pergaminho Lacrado em Cera Dourada',
    color: '#fde047',
    crystals: 10,
    vignette: '“Reforcei as molas da ponte norte para que ninguém fique preso do outro lado. Se o viajante azul passar por aqui, diga-lhe que a luz ainda resiste.”',
    nexoLine: 'Eles já ouviam falar de você, BOLT! O “viajante azul”!'
  },
  // W6: Vaporwave / Las Vegas
  {
    id: 'STORY_W6_CLOCK',
    worldId: 'W6',
    levelHint: 'W6-L1',
    title: 'Relógio Neon Congelado',
    objectLabel: 'Mostrador Digital Parado em 00:00:07',
    color: '#ff4ecd',
    crystals: 9,
    vignette: 'Todos os letreiros piscam em festa eterna, mas este mostrador travou exatamente sete segundos após o Grande Colapso — provando que sob o neon existe história real.',
    nexoLine: 'Sete segundos... um segundo para cada universo que se separou.'
  },
  {
    id: 'STORY_W6_MIX',
    worldId: 'W6',
    levelHint: 'W6-L5',
    title: 'Gravação “Horizonte Real”',
    objectLabel: 'Toca-Fitas Holográfico',
    color: '#00f5ff',
    crystals: 10,
    vignette: 'Uma faixa instrumental escondida por um artista local que se recusava a projetar falsas fachadas: “Quando a ilusão acabar, a música verdadeira permanece.”',
    nexoLine: 'Adorei o ritmo! Quase compensa o brilho neon nos meus sensores ópticos.'
  },
  // W7: Natal / Nova York Futurista
  {
    id: 'STORY_W7_GLOBE',
    worldId: 'W7',
    levelHint: 'W7-L1',
    title: 'Globo de Neve dos Sete Céus',
    objectLabel: 'Esfera de Vidro Luminosa',
    color: '#2dd4bf',
    crystals: 10,
    vignette: 'Ao sacudir suavemente, flocos cintilantes revelam miniaturas dos sete universos girando ao redor de um pequeno coração dourado — intactos e conectados.',
    nexoLine: 'É assim que tudo era antes... e é assim que vamos deixar de novo, BOLT.'
  },
  {
    id: 'STORY_W7_SCARF',
    worldId: 'W7',
    levelHint: 'W7-L5',
    title: 'Fio Vermelho do Observatório',
    objectLabel: 'Fita de Tecido Presa à Antena',
    color: '#f8fafc',
    crystals: 12,
    vignette: 'Amarrada contra o vento gelado no topo da torre, uma fita vermelha marca o último posto de vigia antes do Núcleo da Eternidade: “Para que quem chegue ao fim se lembre de onde veio.”',
    nexoLine: 'Igual ao seu cachecol, BOLT... não importa o que o Arquiteto diga, você tem a sua própria história.'
  }
]);

export function getHiddenStoriesForLevel(levelId) {
  return HIDDEN_STORIES.filter((s) => s.levelHint === levelId);
}
