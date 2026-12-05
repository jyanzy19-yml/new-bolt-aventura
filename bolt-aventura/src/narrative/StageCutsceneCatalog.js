// Catálogo Cinematográfico Expandido (RC86 — 84 Cutscenes em Pixel Art 32-Bit):
// - 4 Flashbacks de Memória (Oficina de Lira, Obsessão do Arquiteto, Sacrifício de NEXO, Ponte Viva)
// - 7 Chegadas aos Mundos + 8 Confrontos Pré-Chefe (com Estrada Estelar & Confissão do Arquiteto no Final)
// - 7 Redenções Pós-Chefe exclusivas + Finais de Fase para todas as 48 fases + Batalha Final
// - 40+ Cutscenes de História exclusivas no meio das fases (todos os 7 mundos e os 12 reinos de Dark Fantasy!)
// - Epílogo Expandido em 4 painéis culminando na Cena Pós-Créditos: o Sinal de Lira no Horizonte!

export const EPILOGUE_CUTSCENE = Object.freeze({
  id: 'epilogue',
  title: 'EPÍLOGO — A PONTE VIVA & O SINAL DE LIRA',
  finishLabel: 'Ver Créditos ▶',
  panels: [
    {
      artKey: 'cutscene_memory_living_bridge_0',
      palette: ['#0d0a24', '#312e81', '#fde047'],
      fx: 'shards',
      sfx: 'checkpoint',
      nexoPortrait: 'happy',
      camera: { z0: 1.0, z1: 1.08, x0: -8, x1: 8, y0: 0, y1: -3 },
      speaker: 'MEMÓRIA IV · A PONTE VIVA DOS SETE MUNDOS',
      caption: 'No auge da restauração, os ecos luminosos de cada técnico, escriba, relojoeiro, aldeão, ferreiro, músico e viajante brilham atrás de BOLT e NEXO — provando que o cuidado mútuo venceu o controle absoluto.'
    },
    {
      artKey: 'cutscene_story_final_first_chord_0',
      palette: ['#0a1628', '#0e7490', '#fbbf24'],
      fx: 'sparks',
      sfx: 'crystal',
      nexoPortrait: 'happy',
      camera: { z0: 1.06, z1: 1.0, x0: 10, x1: -10, y0: 0, y1: 0 },
      speaker: 'OS SETE MUNDOS EM HARMONIA',
      caption: 'As águas voltam aos oásis do Egito, os doze reinos de Dark Fantasy celebram sob luar limpo, o sol do Reino Medieval descansa em paz e o acorde de jazz em Speakeasy enfim se completa após a meia-noite.'
    },
    {
      artKey: 'cutscene_epilogue_0',
      palette: ['#1a102b', '#4c1d95', '#fbbf24'],
      fx: 'sparks',
      sfx: 'victory',
      nexoPortrait: 'cheer',
      camera: { z0: 1.0, z1: 1.08, x0: -8, x1: 8, y0: 2, y1: -2 },
      speaker: 'BOLT & NEXO · HUB CENTRAL',
      caption: 'Sob as lanternas douradas do Hub Central, moradores e robôs de todos os universos celebram o retorno do futuro. Obrigado por guiar BOLT nesta aventura!'
    },
    {
      artKey: 'cutscene_story_postcredits_lira_signal_0',
      palette: ['#061326', '#1e1b4b', '#38bdf8'],
      fx: 'nexo_pulse',
      sfx: 'collect',
      nexoPortrait: 'surprised',
      camera: { z0: 1.0, z1: 1.12, x0: -6, x1: 12, y0: 2, y1: -3 },
      speaker: 'CENA PÓS-CRÉDITOS · SINAL NO HORIZONTE',
      caption: 'Na sacada silenciosa do Hub Central, a antena dourada de BOLT brilha em ressonância com um portal turquesa distante... NEXO sussurra com os olhos cheios de luz: “BOLT... é a assinatura da Lira! Ela está viva!”'
    }
  ]
});

export const MEMORY_FLASHBACKS = Object.freeze({
  lira_workshop: {
    artKey: 'cutscene_memory_lira_workshop_0',
    palette: ['#241508', '#78350f', '#fbbf24'],
    fx: 'sparks',
    sfx: 'collect',
    nexoPortrait: 'happy',
    camera: { z0: 1.0, z1: 1.09, x0: -8, x1: 8, y0: 2, y1: -2 },
    speaker: 'MEMÓRIA I · A OFICINA DE LIRA',
    caption: 'Um lampejo morno atravessa os circuitos de BOLT: uma bancada iluminada por lâmpadas âmbar em Cybercore... e uma inventora gentil amarrando um cachecol vermelho em seu pescoço enquanto o pequeno NEXO flutuava feliz ao lado.'
  },
  architect_hubris: {
    artKey: 'cutscene_memory_architect_hubris_0',
    palette: ['#160826', '#581c87', '#f59e0b'],
    fx: 'shake_sparks',
    sfx: 'boss_phase',
    nexoPortrait: 'surprised',
    camera: { z0: 1.02, z1: 1.12, x0: 10, x1: -10, y0: -2, y1: 2 },
    speaker: 'MEMÓRIA II · A OBSESSÃO DO ARQUITETO',
    caption: 'Nos arquivos decifrados surge o passado do Primeiro Cronometrista: incapaz de suportar a dor e o caos dos mundos, o Arquiteto lançou correntes douradas sobre os sete universos — despedaçando o Núcleo em sete segundos.'
  },
  nexo_sacrifice: {
    artKey: 'cutscene_memory_nexo_sacrifice_0',
    palette: ['#09172b', '#1d4ed8', '#38bdf8'],
    fx: 'nexo_pulse',
    sfx: 'shield_absorb',
    nexoPortrait: 'calm',
    camera: { z0: 1.0, z1: 1.10, x0: -6, x1: 6, y0: 2, y1: -3 },
    speaker: 'MEMÓRIA III · O SACRIFÍCIO DE NEXO',
    caption: 'Todas as memórias se completam! Quando a oficina desabou no Grande Colapso, NEXO drenou quase toda a própria energia para erguer um domo hexagonal sobre BOLT adormecido — salvando o coração do amigo.'
  }
});

const WORLD_CINEMA_META = Object.freeze({
  W1: {
    name: 'Cybercore', theme: 'Origem', palette: ['#061326', '#0e7490', '#00e5ff'],
    arrivalCaption: 'As torres de dados de Cybercore pulsam sob a chuva neon. Mesmo sem o Núcleo, moradores mantêm os quiosques de energia vivos nas passarelas suspensas.',
    endCaptions: [
      'O primeiro setor de Cybercore voltou a transmitir luz estável! Os técnicos da estação acenam enquanto o portal dimensional se abre adiante.',
      'As linhas de energia sob a garoa neon foram reconectadas. NEXO confirma que o sinal do Fragmento da Origem está cada vez mais forte.',
      'Os corredores suspensos de Cybercore agora operam sem sobrecarga. Um novo portal azul-safira se ilumina no topo do arranha-céu.',
      'Mesmo sob a tempestade de dados, BOLT superou a linha de montagem! O caminho rumo à Cidadela do Núcleo está livre.',
      'Todas as torres periféricas de Cybercore foram estabilizadas. O Guardião da Origem aguarda na câmara central!',
      'O Núcleo Cybercore foi purificado e o Fragmento da Origem brilha nas mãos de BOLT! A metrópole azul respira em paz.'
    ],
    bossTitle: 'CONFRONTO — GUARDIÃO DA ORIGEM',
    bossCaption: 'O colossal Titã Cybercore acende seu anel de plasma na câmara do reator! BOLT e NEXO se preparam para libertar o Fragmento da Origem.',
    bossRedeemArt: 'cutscene_story_w1_guardian_redeemed_0',
    bossRedeemCaption: 'Ajoelhado sob a luz serena do reator, o Titã Cybercore reconhece no peito de BOLT a assinatura da Oficina de Lira e entrega o Fragmento da Origem com respeito.'
  },
  W2: {
    name: 'Egito Futurista', theme: 'Memória', palette: ['#241506', '#92400e', '#fbbf24'],
    arrivalCaption: 'Sob o sol dourado das pirâmides fotovoltaicas, tendas de especiarias e anéis de turquesa cintilam no horizonte do Egito Futurista.',
    endCaptions: [
      'Os obeliscos do oásis voltaram a refletir luz solar pura! Os mercadores de especiarias celebram enquanto o portal se abre.',
      'As câmaras douradas da memória despertam com harmonia. NEXO traça a rota para a lendária Pirâmide Invertida.',
      'Os espelhos fotovoltaicos alinham-se no deserto crono, revelando uma passagem luminosa até o Arquivo de Memória.',
      'Os templos solares resistiram ao colapso graças à passagem de BOLT. Os guardiões mecânicos recuam diante do portal.',
      'O Salão dos Faraós Crono foi vencido! Acima das pirâmides, a Esfinge Temporal aguarda o duelo decisivo.',
      'A Esfinge Temporal reconhece o valor de BOLT! O Fragmento da Memória restaura os arquivos dourados do Egito Futurista.'
    ],
    bossTitle: 'CONFRONTO — ESFINGE TEMPORAL',
    bossCaption: 'Asas holográficas de turquesa rasgam o céu dourado sobre a pirâmide! A Esfinge Temporal ergue os anéis do tempo diante de BOLT.',
    bossRedeemArt: 'cutscene_story_w2_sphinx_blessing_0',
    bossRedeemCaption: 'Ao pôr do sol do deserto, a Esfinge Temporal recolhe suas asas luminosas e entrega o Fragmento da Memória — despertando a primeira lembrança real de BOLT!',
    bossMemoryKey: 'lira_workshop'
  },
  W3: {
    name: 'Cidade dos Segredos', theme: 'Verdade', palette: ['#0f172a', '#334155', '#f59e0b'],
    arrivalCaption: 'Holofotes âmbar cortam o nevoeiro sobre as pontes Art Déco de 1920. Presa às 23h59, a Cidade dos Segredos guarda a verdade sobre o Arquiteto.',
    endCaptions: [
      'A névoa sobre os becos cede aos holofotes dourados. Os relojoeiros locais acendem novas lanternas enquanto o portal se abre.',
      'Os telhados da vigília e a linha do monotrilho voltam a girar no ritmo certo rumo ao Subsolo das Chaves.',
      'Mesmo em meio à tempestade noir, BOLT atravessou os cofres subterrâneos sem perder o rastro do Fragmento da Verdade.',
      'As engrenagens da Relojoaria Cifrada foram desbloqueadas. O Cofre Central da Verdade aguarda no topo do campanário.',
      'Todos os sinais convergem para o Grande Relógio Central — o Oráculo Cifrado espera por BOLT entre as engrenagens.',
      'O ponteiro enfim cruza a meia-noite! Com o Fragmento da Verdade, a Cidade dos Segredos volta a confiar na luz.'
    ],
    bossTitle: 'CONFRONTO — ORÁCULO CIFRADO',
    bossCaption: 'Os holofotes iluminam o soberano de latão no salão dos relógios! O Oráculo Cifrado gira suas engrenagens para testar BOLT.',
    bossRedeemArt: 'cutscene_story_w3_midnight_restored_0',
    bossRedeemCaption: 'No salão dourado, o Oráculo abaixa seu cajado enquanto o relógio gigante enfim marca a meia-noite — revelando nos arquivos a origem trágica do Arquiteto.',
    bossMemoryKey: 'architect_hubris'
  },
  W4: {
    name: 'Dark Fantasy', theme: 'Medo', palette: ['#0d0a24', '#312e81', '#38bdf8'],
    arrivalCaption: 'Atravessando o arco de pedra musgosa, BOLT e NEXO entram nos doze reinos de Dark Fantasy — onde povos livres acendem lanternas contra o eclipse de Malakor.',
    endCaptions: [
      'A Vila de Eldoria volta a brilhar com suas lanternas de carvalho! Os moradores agradecem a BOLT antes da entrada na Floresta de Sylvandor.',
      'As copas luminosas de Sylvandor foram libertas da névoa! Do alto da Árvore Colossal, o portal se abre rumo às Minas de Arvand.',
      'As pontes e trilhos dos engenheiros anões em Arvand voltam a funcionar. O caminho até a costa de Aquária desponta no horizonte.',
      'Sob a chuva costeira, o farol e os aquedutos de Aquária iluminam o mar! BOLT segue agora para o Palácio de Valtherion.',
      'Os obeliscos de cristal da Grande Biblioteca de Valtherion voltam a levitar em paz. As planícies de Albéria aguardam adiante.',
      'O poente dourado volta a aquecer as muralhas brancas de Albéria! Os cronistas registram a passagem de BOLT rumo às montanhas.',
      'Os ventos gelados de Aurelion se acalmam entre os picos alpinos. Abaixo das nuvens, o brilho das Forjas de Ignis chama por BOLT.',
      'As grandes engrenagens de Ignis forjam luz nova sem ameaça! O portal se abre em direção às muralhas crepusculares de Noctheria.',
      'As torres sombrias de Noctheria já não temem a tormenta. Acima do horizonte, as ilhas estelares de Oníria brilham para BOLT.',
      'Os pilares oníricos de Oníria alinham-se sob as estrelas, abrindo a travessia final para o desfiladeiro de Drakoria.',
      'Os bastiões de Drakoria foram conquistados mesmo sob os rasantes dracônicos! Diante de BOLT ergue-se agora o Castelo de Eclipsia.',
      'Malakor foi libertado do pacto do eclipse! Os doze reinos de Dark Fantasy erguem suas lanternas sob o luar sereno.'
    ],
    bossTitle: 'CONFRONTO — MALAKOR DO ECLIPSE',
    bossCaption: 'Sob o vitral do eclipse em chamas, o antigo Protetor do Crepúsculo ergue sua lâmina rúnica em Eclipsia! BOLT e NEXO encaram a batalha decisiva.',
    bossRedeemArt: 'cutscene_story_w4_malakor_freed_0',
    bossRedeemCaption: 'Com o selo do eclipse rompido, o luar prateado inunda a catedral de Eclipsia. Ajoelhado em paz, Malakor entrega o Fragmento do Medo e devolve a liberdade aos doze reinos.'
  },
  W5: {
    name: 'Reino Medieval Dourado', theme: 'Luz', palette: ['#2b1705', '#b45309', '#fde047'],
    arrivalCaption: 'Bandeiras carmesim e moinhos giram sob um pôr do sol perpétuo. Os moradores do Reino Medieval aguardam a passagem do “viajante azul”.',
    endCaptions: [
      'As crianças da Muralha Dourada celebram com seus cataventos! As portas reais abrem caminho para o Aqueduto Crepuscular.',
      'Os aquedutos e oficinas reais voltam a trabalhar em paz enquanto o portal dourado cintila nas ameias.',
      'Após a garoa do poente, os grifos mecânicos sobrevoam o pátio em formação pacífica! BOLT avança para a Cidadela dos Prismas.',
      'Os bastiões superiores foram libertados dos autômatos descontrolados. A Ascensão do Ocaso desponta no horizonte.',
      'Toda a estrada real está segura! Na ponte mais alta da cidadela, o Soberano do Poente aguarda o desafio de honra.',
      'O Soberano do Poente saúda o pequeno robô com respeito! O Fragmento da Luz devolve as estrelas ao céu medieval.'
    ],
    bossTitle: 'CONFRONTO — SOBERANO DO POENTE',
    bossCaption: 'Com a capa real ao vento, o paladino dourado crava sua alabarda solar na ponte da cidadela! Um duelo luminoso aguarda BOLT.',
    bossRedeemArt: 'cutscene_story_w5_first_twilight_0',
    bossRedeemCaption: 'O Soberano do Poente ergue suas alabardas em saudação enquanto as primeiras estrelas surgem no céu — confiando a BOLT o Fragmento da Luz.'
  },
  W6: {
    name: 'Vaporwave Las Vegas', theme: 'Ilusão', palette: ['#1e0734', '#701a75', '#ff4ecd'],
    arrivalCaption: 'Palmeiras neon, avenidas espelhadas e um sol listrado no horizonte! Uma cidade inteira envolta em hologramas para tentar esquecer o Colapso.',
    endCaptions: [
      'As luzes da Avenida Sintética voltam à frequência harmônica! Os quiosques synth celebram enquanto o portal se acende.',
      'Os espelhos prismáticos do cassino não enganam mais o caminho. NEXO decifra a próxima camada da ilusão.',
      'As passarelas holográficas estabilizaram-se sobre a grade digital, abrindo rota livre para o Circuito de Neon.',
      'Mesmo sob a tempestade neon, BOLT manteve o ritmo perfeito! A Cobertura da Miragem aparece no horizonte.',
      'Todas as fachadas ilusórias foram desfeitas. No palco central de Las Vegas Neon, o Maestro Synthwave prepara o ato final!',
      'As cortinas holográficas se abrem para revelar o céu real! Com o Fragmento da Ilusão, a avenida brilha em verdade.'
    ],
    bossTitle: 'CONFRONTO — MAESTRO SYNTHWAVE',
    bossCaption: 'Holofotes magenta cruzam o palco holográfico enquanto o Maestro Synthwave dispara acordes de laser contra BOLT e NEXO!',
    bossRedeemArt: 'cutscene_story_w6_curtains_parting_0',
    bossRedeemCaption: 'Sob aplausos, o Maestro Synthwave abre as cortinas de neon para revelar a galáxia real acima do palco — entregando o Fragmento da Ilusão a BOLT.'
  },
  W7: {
    name: 'Natal / Nova York Futurista', theme: 'Equilíbrio', palette: ['#061b2e', '#0f766e', '#2ee59d'],
    arrivalCaption: 'Flocos de neve dançam sob a aurora boreal sobre arranha-céus cristalinos e feiras festivas onde desconhecidos compartilham calor em meio ao frio.',
    endCaptions: [
      'As luzes natalinas da Estação Aurora acendem em festa! Os moradores brindam sob a neve enquanto o portal se abre.',
      'Os viadutos nevados voltam a operar com segurança. NEXO detecta o sétimo fragmento pulsando sob a aurora.',
      'BOLT atravessou os Arranha-Céus de Cristal sem vacilar! Do alto das torres, toda a cidade cintila em paz.',
      'A Linha Expressa Temporal foi liberada para os comboios de inverno. Resta apenas escalar o Observatório do Equilíbrio.',
      'No topo do observatório, BOLT reencontrou o fio vermelho de Lira! Na praça sob a aurora, o Titã glacial desperta.',
      'O Titã da Aurora curva-se em equilíbrio! Com os sete fragmentos reunidos, a Estrada Estelar ao Núcleo da Eternidade está aberta!'
    ],
    bossTitle: 'CONFRONTO — TITÃ DA AURORA',
    bossCaption: 'Cristais de gelo irrompem na praça nevada sob a aurora boreal! O colossal Titã da Aurora coloca à prova o equilíbrio de BOLT.',
    bossRedeemArt: 'cutscene_story_w7_titan_blessing_0',
    bossRedeemCaption: 'Ajoelhado sob a aurora boreal, o Titã entrega o sétimo selo. Os sete fragmentos orbitam BOLT — e a memória completa da noite do Colapso enfim retorna!',
    bossMemoryKey: 'nexo_sacrifice'
  },
  FINAL: {
    name: 'Núcleo da Eternidade', theme: 'Eternidade', palette: ['#09061e', '#312e81', '#ffd700'],
    arrivalCaption: 'No centro de todas as galáxias, os sete caminhos convergem diante do Núcleo da Eternidade.',
    endCaptions: ['Os sete feixes de luz se unem novamente no Núcleo da Eternidade! O universo inteiro sente o retorno da harmonia.'],
    bossTitle: 'CONFRONTO FINAL — O ARQUITETO',
    bossCaption: 'Envolto em galáxias e sete gemas orbitantes, O Arquiteto desce sobre o Núcleo da Eternidade. O destino dos sete universos começa agora!'
  }
});

// Cenas exclusivas de história integradas a fases específicas dos 7 mundos e 12 reinos de Dark Fantasy!
const STAGE_SPECIFIC_STORY_SCENES = Object.freeze({
  'W1-L1': { id: 'story_w1_minib0', artKey: 'cutscene_story_w1_minib0_0', title: 'ECO DE ORIGEM — PROTÓTIPO MINI-B0', speaker: 'BOLT & NEXO · RUÍNAS', fx: 'sparks', sfx: 'collect', palette: ['#07182b', '#0e7490', '#38bdf8'], caption: 'Sob a garoa, BOLT encontra o brinquedo Mini-B0 projetando o holograma de dois pequenos robôs olhando as estrelas. NEXO sorri: “Antes mesmo do Colapso, Lira já sonhava que máquinas pudessem sentir amizade.”' },
  'W1-L2': { id: 'story_w1_market_rain', artKey: 'cutscene_story_w1_market_rain_0', title: 'VIDA EM CYBERCORE — FEIRA SOB A CHUVA', speaker: 'NEXO · SETOR HABITADO', fx: 'rain', sfx: 'checkpoint', palette: ['#07162a', '#155e75', '#22d3ee'], caption: 'Mesmo debaixo da chuva neon, engenheiros e moradores abrem guarda-chuvas e trocam células de energia nos quiosques suspensos. Cybercore se recusou a desligar!' },
  'W1-L5': { id: 'story_w1_lira_radio', artKey: 'cutscene_story_w1_lira_radio_0', title: 'FREQUÊNCIA OCULTA — A ÚLTIMA TRANSMISSÃO', speaker: 'RÁDIO DE LIRA · LOOP', fx: 'nexo_pulse', sfx: 'crystal', palette: ['#061326', '#1e3a5f', '#38bdf8'], caption: 'Do console coberto de musgo ecoa uma voz firme: “Se alguma unidade despertar após o desligamento, não procure perfeição — procure quem ficou para trás.” NEXO estremece: é sua própria frequência de emergência!' },

  'W2-L1': { id: 'story_w2_astrolabe', artKey: 'cutscene_story_w2_astrolabe_0', title: 'PROFECIA SOLAR — OS SETE SÓIS', speaker: 'NEXO · ASTROLÁBIO', fx: 'shards', sfx: 'crystal', palette: ['#1b1106', '#92400e', '#fbbf24'], caption: 'Erguendo o astrolábio rachado sob o céu noturno, BOLT vê o registro de sete sóis coloridos alinhados antes da ruptura: a astrônoma já sabia que os sete universos eram portas conectadas.' },
  'W2-L3': { id: 'story_w2_inverted_pyramid', artKey: 'cutscene_story_w2_inverted_pyramid_0', title: 'MARAVILHA CRONO — A PIRÂMIDE INVERTIDA', speaker: 'NEXO · CÂNION SOLAR', fx: 'sparks', sfx: 'checkpoint', palette: ['#281708', '#b45309', '#22d3ee'], caption: 'No horizonte do desfiladeiro, uma pirâmide dourada flutua de cabeça para baixo presa em anéis turquesa! O tempo aqui gira ao contrário — prepare saltos precisos, BOLT!' },
  'W2-L5': { id: 'story_w2_chrono_seeds', artKey: 'cutscene_story_w2_chrono_seeds_0', title: 'ESPERANÇA NO DESERTO — SEMENTES CRONO', speaker: 'ESCRIBAS DO OÁSIS', fx: 'nexo_pulse', sfx: 'collect', palette: ['#231507', '#0f766e', '#2dd4bf'], caption: 'Dentro da ânfora selada em luz turquesa, flores de lótus permanecem suspensas no instante exato do desabrochar — aguardando o dia em que BOLT devolverá água aos aquedutos solares.' },

  'W3-L1': { id: 'story_w3_frozen_jazz', artKey: 'cutscene_story_w3_frozen_jazz_0', title: '23h59 — O CLUBE DE JAZZ CONGELADO', speaker: 'NEXO · CLUBE ECLIPSE', fx: 'sparks', sfx: 'crystal', palette: ['#1d120a', '#78350f', '#fbbf24'], caption: 'Notas douradas pairam imóveis sobre o piano no Clube Eclipse. Quando o céu rasgou às 23h59, a música parou no meio do acorde final. “Quando tudo voltar ao normal, vamos ouvir esse acorde, BOLT!”' },
  'W3-L2': { id: 'story_w3_midnight_monorail', artKey: 'cutscene_story_w3_midnight_monorail_0', title: 'PERSEGUIÇÃO NOIR — MONOTRILHO DA MEIA-NOITE', speaker: 'NEXO · TELHADOS', fx: 'rain', sfx: 'dash', palette: ['#0d1522', '#334155', '#f59e0b'], caption: 'Holofotes varrem os telhados encharcados enquanto o monotrilho de latão corta o nevoeiro! Mantenha o ritmo sobre as vigas elevadas!' },
  'W3-L5': { id: 'story_w3_detective_desk', artKey: 'cutscene_story_w3_detective_desk_0', title: 'ARQUIVO SECRETO — O CADERNO DO INVESTIGADOR', speaker: 'DIÁRIO DO INVESTIGADOR', fx: 'nexo_pulse', sfx: 'collect', palette: ['#0f1c1e', '#115e59', '#38bdf8'], caption: 'Sob a luminária verde do cofre, BOLT lê a anotação final do investigador desaparecido: “O Arquiteto teme o improviso porque não consegue calcular a coragem.”' },

  'W4-L1': { id: 'story_w4_eldoria_vow', artKey: 'cutscene_story_w4_eldoria_vow_0', title: 'ELDORIA — O JURAMENTO NA OBSIDIANA', speaker: 'INSCRIÇÃO DA PONTE', fx: 'sparks', sfx: 'checkpoint', palette: ['#171026', '#4c1d95', '#38bdf8'], caption: 'Na ponte de Eldoria, uma espada rúnica brilha sob as lanternas da vila: “Não guardo esta ponte contra monstros, mas contra o esquecimento. Que a lanterna nunca se apague.”' },
  'W4-L2': { id: 'story_w4_sylvandor_druid', artKey: 'cutscene_story_w4_sylvandor_druid_0', title: 'SYLVANDOR — O DRUIDA DA ÁRVORE COLOSSAL', speaker: 'DRUIDA DE SYLVANDOR', fx: 'sparks', sfx: 'collect', palette: ['#06221b', '#065f46', '#2dd4bf'], caption: 'No alto dos galhos gigantes iluminados por cogumelos turquesa, o velho druida abençoa BOLT: “A floresta ouviu o passo gentil do viajante de ferro. Siga os vaga-lumes até o topo!”' },
  'W4-L3': { id: 'story_w4_arvand_halls', artKey: 'cutscene_story_w4_arvand_halls_0', title: 'ARVAND — OS SALÕES DE CRISTAL DOS ANÕES', speaker: 'ENGENHEIROS DE ARVAND', fx: 'shake_sparks', sfx: 'checkpoint', palette: ['#0d1229', '#1e3a8a', '#38bdf8'], caption: 'Sob cavernas cravejadas de cristais safira, os engenheiros anões acenam das forjas: suas pontes levadiças e trilhos ainda resistem ao avanço das sombras de Malakor.' },
  'W4-L4': { id: 'story_w4_aquaria_lighthouse', artKey: 'cutscene_story_w4_aquaria_lighthouse_0', title: 'AQUÁRIA — O FAROL SOB A CHUVA COSTEIRA', speaker: 'NEXO · COSTA DE AQUÁRIA', fx: 'rain', sfx: 'checkpoint', palette: ['#06192c', '#0e7490', '#38bdf8'], caption: 'Entre cachoeiras luminosas e a tempestade no oceano, o farol de Aquária projeta um feixe ciano contra a noite — guiando BOLT pelos aquedutos rumo a Valtherion.' },
  'W4-L5': { id: 'story_w4_valtherion_bell', artKey: 'cutscene_story_w4_valtherion_bell_0', title: 'VALTHERION — O SINO SILENCIOSO', speaker: 'NEXO · GRANDE BIBLIOTECA', fx: 'nexo_pulse', sfx: 'crystal', palette: ['#170e2e', '#581c87', '#e879f9'], caption: 'Ao tocar o sino violeta na biblioteca élfica, nenhum som ecoa — mas uma espiral de vaga-lumes dourados dança pelo salão e afasta a névoa fria. “Até o medo recua diante de uma faísca!”' },
  'W4-L6': { id: 'story_w4_alberia_sunset', artKey: 'cutscene_story_w4_alberia_sunset_0', title: 'ALBÉRIA — A CIDADE BRANCA DO POENTE', speaker: 'CRONISTAS DE ALBÉRIA', fx: 'sparks', sfx: 'collect', palette: ['#281808', '#b45309', '#fde047'], caption: 'Os cronistas reais recebem BOLT nas muralhas douradas de Albéria: “Registramos sua passagem em nossos tomos — o pequeno robô que acende esperança por onde passa.”' },
  'W4-L7': { id: 'story_w4_aurelion_peaks', artKey: 'cutscene_story_w4_aurelion_peaks_0', title: 'AURELION — AS FORTALEZAS ACIMA DAS NUVENS', speaker: 'NEXO · PICOS ALPINOS', fx: 'rain', sfx: 'dash', palette: ['#0f1c2e', '#334155', '#bae6fd'], caption: 'Acima de um mar de nuvens geladas, pontes suspensas e polias ligam as cidadelas de Aurelion. O vento uiva contra o cachecol de BOLT, mas as forjas de Ignis brilham logo abaixo!' },
  'W4-L8': { id: 'story_w4_four_champions', artKey: 'cutscene_story_w4_four_champions_0', title: 'IGNIS — OS QUATRO CAMPEÕES CAÍDOS', speaker: 'NEXO · ALERTA DE ELITE', fx: 'shake_sparks', sfx: 'boss_phase', palette: ['#240c0a', '#7f1d1d', '#f97316'], caption: 'Na fumaça das forjas erguem-se as sombras dos quatro antigos defensores corrompidos pelo pavor do eclipse — Grimvold, Morgatha, Tharagon e Valdrik. Só BOLT pode libertá-los!' },
  'W4-L9': { id: 'story_w4_noctheria_ramparts', artKey: 'cutscene_story_w4_noctheria_ramparts_0', title: 'NOCTHERIA — A VIGÍLIA DAS LANTERNAS', speaker: 'SENTINELAS DE NOCTHERIA', fx: 'rain', sfx: 'checkpoint', palette: ['#130926', '#4c1d95', '#38bdf8'], caption: 'Sob relâmpagos violeta, os sentinelas encapuzados mantêm suas lanternas azuis acesas sobre as muralhas de Noctheria, iluminando o avanço de BOLT na tormenta.' },
  'W4-L10': { id: 'story_w4_oniria_isles', artKey: 'cutscene_story_w4_oniria_isles_0', title: 'ONÍRIA — O OCEANO DAS CONSTELAÇÕES', speaker: 'NEXO · REINO DOS SONHOS', fx: 'shards', sfx: 'crystal', palette: ['#090c2b', '#312e81', '#67e8f9'], caption: 'Ilhas de cristal flutuam sobre um céu estrelado sustentado pelos sonhos dos doze reinos! Cada salto sobre os pilares luminosos aproxima BOLT de Drakoria.' },
  'W4-L11': { id: 'story_w4_drakoria_wyvern', artKey: 'cutscene_story_w4_drakoria_wyvern_0', title: 'DRAKORIA — O VOO DO DRAGÃO WYVERN', speaker: 'NEXO · PONTE VULCÂNICA', fx: 'shake_sparks', sfx: 'boss_phase', palette: ['#26090c', '#991b1b', '#fbbf24'], caption: 'Um majestoso Dragão Wyvern rasga as nuvens carmesim sobre a ponte de Drakoria! Prepare esquivas rápidas — além deste desfiladeiro ergue-se o Castelo de Eclipsia!' },

  'W5-L1': { id: 'story_w5_solar_pinwheel', artKey: 'cutscene_story_w5_solar_pinwheel_0', title: 'MURALHA DOURADA — O CATAVENTO SOLAR', speaker: 'CRIANÇAS DO VILAREJO', fx: 'sparks', sfx: 'collect', palette: ['#2b1806', '#b45309', '#fde047'], caption: 'Sentado no muro dourado ao lado das crianças do vilarejo, BOLT sorri ao ver o catavento de madeira girar na brisa morna — um pequeno lembrete de por que lutar por cada mundo.' },
  'W5-L3': { id: 'story_w5_griffin_flight', artKey: 'cutscene_story_w5_griffin_flight_0', title: 'AQUEDUTOS — O VOO DOS GRIFOS MECÂNICOS', speaker: 'NEXO · PÁTIO DOS GRIFOS', fx: 'sparks', sfx: 'dash', palette: ['#291605', '#c2410c', '#fbbf24'], caption: 'Grifos dourados planam sobre os vales verdes em eterna tarde dourada! Use as molas reais e o pulo duplo para cruzar os arcos sem perder embalo!' },
  'W5-L5': { id: 'story_w5_blacksmith_letter', artKey: 'cutscene_story_w5_blacksmith_letter_0', title: 'A LENDA DO VIAJANTE AZUL', speaker: 'MESTRE FERREIRO', fx: 'sparks', sfx: 'checkpoint', palette: ['#261408', '#9a3412', '#fde047'], caption: 'Na oficina iluminada pelo poente, o ferreiro entrega um pergaminho selado em cera dourada: “Reforcei as molas da ponte norte para o viajante azul. Diga a todos que a luz ainda resiste.”' },

  'W6-L1': { id: 'story_w6_neon_chronometer', artKey: 'cutscene_story_w6_neon_chronometer_0', title: '00:00:07 — O CRONÔMETRO CONGELADO', speaker: 'NEXO · AVENIDA SINTÉTICA', fx: 'shards', sfx: 'crystal', palette: ['#1d0632', '#701a75', '#22d3ee'], caption: 'Sob as palmeiras neon, uma ampulheta cristalina travou exatamente sete segundos após o Grande Colapso — um segundo para cada universo que se separou da constelação.' },
  'W6-L2': { id: 'story_w6_prism_mirrors', artKey: 'cutscene_story_w6_prism_mirrors_0', title: 'CASSINO DE ESPELHOS — ALÉM DA MIRAGEM', speaker: 'NEXO · VARREDURA ÓPTICA', fx: 'nexo_pulse', sfx: 'checkpoint', palette: ['#1c0936', '#6b21a8', '#38bdf8'], caption: 'Centenas de reflexos magenta tentam confundir a rota no salão de cristal — mas o feixe ciano de NEXO revela imediatamente o piso verdadeiro para BOLT!' },
  'W6-L5': { id: 'story_w6_rooftop_music', artKey: 'cutscene_story_w6_rooftop_music_0', title: 'COBERTURA — A MÚSICA VERDADEIRA', speaker: 'GRAVAÇÃO “HORIZONTE REAL”', fx: 'sparks', sfx: 'collect', palette: ['#220933', '#9d174d', '#22d3ee'], caption: 'Num terraço silencioso diante do sol listrado, um toca-fitas holográfico toca uma melodia pura: “Quando a ilusão acabar, a música verdadeira permanece.”' },

  'W7-L1': { id: 'story_w7_snowglobe', artKey: 'cutscene_story_w7_snowglobe_0', title: 'ESTAÇÃO AURORA — O GLOBO DOS SETE CÉUS', speaker: 'NEXO · FEIRA DE INVERNO', fx: 'sparks', sfx: 'collect', palette: ['#0a1d32', '#0f766e', '#fde047'], caption: 'Na barraca iluminada por pisca-piscas, um globo de neve revela miniaturas dos sete universos orbitando um pequeno coração dourado. “É assim que vamos deixar tudo de novo, BOLT!”' },
  'W7-L4': { id: 'story_w7_aurora_express', artKey: 'cutscene_story_w7_aurora_express_0', title: 'VELOCIDADE GLACIAL — O EXPRESSO DA AURORA', speaker: 'NEXO · VIADUTOS NEVADOS', fx: 'rain', sfx: 'dash', palette: ['#061a2e', '#0369a1', '#2dd4bf'], caption: 'O trem expresso rasga a nevasca sob a aurora boreal verde-ciano! BOLT salta sobre os vagões rumo ao topo do Observatório do Equilíbrio!' },
  'W7-L5': { id: 'story_w7_red_ribbon', artKey: 'cutscene_story_w7_red_ribbon_0', title: 'OBSERVATÓRIO — O FIO VERMELHO DE LIRA', speaker: 'BILHETE NA ANTENA', fx: 'nexo_pulse', sfx: 'crystal', palette: ['#07162b', '#1e3a8a', '#f87171'], caption: 'Contra a ventania no topo da torre, uma fita vermelha idêntica ao cachecol de BOLT tremula na antena: “Para que quem chegue ao fim se lembre de onde veio.” Lira passou por aqui!' }
});

const MID_EVENT_TEMPLATES = Object.freeze({
  bridge_collapse:  { artKey: 'cutscene_event_bridge_collapse_0',  title: 'EVENTO — RUPTURA NA PASSARELA!',      speaker: 'NEXO · ALERTA ESTRUTURAL',  fx: 'shake_sparks', sfx: 'crumble',    palette: ['#1e1612', '#7c2d12', '#f97316'], caption: 'Cuidado, BOLT! O tremor dimensional rachou a estrutura adiante — prepare saltos precisos para cruzar o setor elevado!' },
  storm_onset:      { artKey: 'cutscene_event_storm_onset_0',      title: 'EVENTO — TEMPESTADE REPENTINA!',      speaker: 'NEXO · RADAR CLIMÁTICO',    fx: 'rain',         sfx: 'boss_phase', palette: ['#0b192c', '#1e3a5f', '#38bdf8'], caption: 'Relâmpagos rasgam o céu! A tempestade atingiu o distrito — os moradores estão abrindo guarda-chuvas enquanto avançamos.' },
  guardian_ambush:  { artKey: 'cutscene_event_guardian_ambush_0',  title: 'EVENTO — PATRULHA DE ELITE À FRENTE!',speaker: 'NEXO · SENSOR TÁTICO',      fx: 'shake_sparks', sfx: 'hit',        palette: ['#1c0a16', '#7f1d1d', '#f43f5e'], caption: 'Atenção, BOLT! Uma patrulha de elite bloqueou a travessia principal — carregue sua arma e observe a rota superior!' },
  beacon_awakening: { artKey: 'cutscene_event_beacon_awakening_0', title: 'EVENTO — FAROL ANTIGO DESPERTADO!',   speaker: 'NEXO · RESSONÂNCIA',        fx: 'nexo_pulse',   sfx: 'checkpoint', palette: ['#06202b', '#0f766e', '#2dd4bf'], caption: 'Um antigo farol de energia acaba de acender no setor! Sua luz revela rotas elevadas e reforça os circuitos de BOLT.' },
  market_alert:     { artKey: 'cutscene_event_market_alert_0',     title: 'EVENTO — ALERTA NA PRAÇA DO MERCADO!',speaker: 'MORADORES DO SETOR',        fx: 'shards',       sfx: 'collect',    palette: ['#1f1428', '#5b21b6', '#38bdf8'], caption: 'Os mercadores e artesãos apontam para uma fenda no horizonte! Eles confiam em BOLT para proteger a feira e restaurar a região.' },
  secret_vault:     { artKey: 'cutscene_event_secret_vault_0',     title: 'EVENTO — CÂMARA SECRETA DETECTADA!',  speaker: 'NEXO · VARREDURA',          fx: 'nexo_pulse',   sfx: 'crystal',    palette: ['#071a24', '#155e75', '#67e8f9'], caption: 'Meus sensores encontraram uma galeria antiga com cristais e rotas alternativas! Vale explorar as plataformas superiores.' },
  forge_ignition:   { artKey: 'cutscene_event_forge_ignition_0',   title: 'EVENTO — A GRANDE FORJA DESPERTA!',   speaker: 'NEXO · ENERGIA TÉRMICA',    fx: 'shake_sparks', sfx: 'checkpoint', palette: ['#241108', '#9a3412', '#fbbf24'], caption: 'As engrenagens colossais e a forja central ganharam vida! Aproveite o impulso das plataformas para alcançar o topo.' },
  eclipse_omen:     { artKey: 'cutscene_event_eclipse_omen_0',     title: 'EVENTO — PRESSÁGIO DO ECLIPSE!',      speaker: 'NEXO · ALERTA DIMENSIONAL', fx: 'shards',       sfx: 'boss_phase', palette: ['#130824', '#4c1d95', '#f43f5e'], caption: 'O eclipse arde sobre as torres sombrias de Eclipsia! A presença de Malakor cresce — cada passo agora nos aproxima do confronto final.' },
  lantern_festival: { artKey: 'cutscene_event_lantern_festival_0', title: 'EVENTO — FESTIVAL DAS LANTERNAS!',    speaker: 'HABITANTES DA VILA',        fx: 'sparks',       sfx: 'collect',    palette: ['#24130a', '#92400e', '#fde047'], caption: 'Os habitantes acenderam as lanternas de celebração na praça do mercado! O ânimo da comunidade renova a determinação de BOLT.' }
});

const WORLD_EVENT_CYCLE = Object.freeze({
  W1: ['market_alert', 'storm_onset', 'secret_vault', 'guardian_ambush', 'beacon_awakening'],
  W2: ['beacon_awakening', 'secret_vault', 'bridge_collapse', 'market_alert', 'guardian_ambush'],
  W3: ['storm_onset', 'market_alert', 'bridge_collapse', 'secret_vault', 'guardian_ambush'],
  W4: ['lantern_festival', 'secret_vault', 'forge_ignition', 'storm_onset', 'beacon_awakening', 'market_alert', 'bridge_collapse', 'forge_ignition', 'storm_onset', 'secret_vault', 'guardian_ambush', 'eclipse_omen'],
  W5: ['lantern_festival', 'market_alert', 'storm_onset', 'bridge_collapse', 'guardian_ambush'],
  W6: ['market_alert', 'storm_onset', 'beacon_awakening', 'secret_vault', 'guardian_ambush'],
  W7: ['lantern_festival', 'beacon_awakening', 'storm_onset', 'secret_vault', 'guardian_ambush']
});

export function getWorldArrivalCutscene(worldId) {
  const wid = String(worldId || 'W1').toUpperCase();
  if (!WORLD_CINEMA_META[wid] || wid === 'FINAL') return null;
  const meta = WORLD_CINEMA_META[wid];
  const wl = wid.toLowerCase();
  return {
    id: `arrival_${wl}`,
    title: `CHEGADA — ${meta.name.toUpperCase()} (${meta.theme.toUpperCase()})`,
    finishLabel: 'Explorar Mundo ▶',
    panels: [{ artKey: `cutscene_arrival_${wl}_0`, palette: meta.palette, fx: (wid === 'W1' || wid === 'W3') ? 'rain' : 'sparks', sfx: 'checkpoint', nexoPortrait: 'happy', camera: { z0: 1.0, z1: 1.09, x0: -10, x1: 10, y0: 0, y1: -3 }, speaker: `NEXO · ${meta.name.toUpperCase()}`, caption: meta.arrivalCaption }]
  };
}

export function getBossIntroCutscene(bossId, worldId = 'W1') {
  const isFinal = bossId === 'boss_final_architect' || worldId === 'FINAL';
  const wid = isFinal ? 'FINAL' : String(worldId || 'W1').toUpperCase();
  const meta = WORLD_CINEMA_META[wid] || WORLD_CINEMA_META.W1;
  if (isFinal) {
    return {
      id: 'boss_intro_final',
      title: 'NÚCLEO DA ETERNIDADE — O CONFRONTO FINAL',
      finishLabel: 'Iniciar Batalha Final ▶',
      panels: [
        { artKey: 'cutscene_story_final_starlight_road_0', palette: ['#09061e', '#4c1d95', '#38bdf8'], fx: 'shards', sfx: 'dash', nexoPortrait: 'cheer', camera: { z0: 1.0, z1: 1.10, x0: -10, x1: 10, y0: 0, y1: -2 }, speaker: 'ESTRADA ESTELAR', caption: 'Com os sete fragmentos brilhando em harmonia, BOLT e NEXO correm pela ponte de arco-íris entre as galáxias até as portas do Núcleo da Eternidade!' },
        { artKey: 'cutscene_story_final_architect_confession_0', palette: ['#160a24', '#78350f', '#fbbf24'], fx: 'sparks', sfx: 'checkpoint', nexoPortrait: 'calm', camera: { z0: 1.02, z1: 1.09, x0: 8, x1: -8, y0: 0, y1: -2 }, speaker: 'O ARQUITETO · CONFISSÃO', caption: '“Eu vi tempestades, guerras e reinos ruírem... Só quis construir uma realidade onde ninguém jamais perdesse nada. Por que você insiste em defender um mundo imperfeito, pequeno robô?”' },
        { artKey: 'cutscene_boss_intro_final_0', palette: meta.palette, fx: 'shake_sparks', sfx: 'boss_phase', nexoPortrait: 'surprised', camera: { z0: 1.02, z1: 1.12, x0: -8, x1: 12, y0: 2, y1: -4 }, speaker: 'NEXO · CONFRONTO FINAL', caption: meta.bossCaption }
      ]
    };
  }
  const artKey = `cutscene_boss_intro_${wid.toLowerCase()}_0`;
  return {
    id: `boss_intro_${wid.toLowerCase()}`,
    title: meta.bossTitle,
    finishLabel: 'Iniciar Batalha ▶',
    panels: [{ artKey, palette: meta.palette, fx: 'shake_sparks', sfx: 'boss_phase', nexoPortrait: 'surprised', camera: { z0: 1.02, z1: 1.12, x0: -8, x1: 12, y0: 2, y1: -4 }, speaker: 'NEXO · ALERTA DE GUARDIÃO', caption: meta.bossCaption }]
  };
}

export function getStageEndCutscene(level, { rank = 'A', grantedFragment = null } = {}) {
  if (!level || level.level_id === 'TUTORIAL') return null;
  const isFinal = level.world_id === 'FINAL' || level.level_id === 'FINAL-ARCHITECT';
  const wid = isFinal ? 'FINAL' : String(level.world_id || 'W1').toUpperCase();
  const meta = WORLD_CINEMA_META[wid] || WORLD_CINEMA_META.W1;
  const stageNum = Math.max(1, parseInt(String(level.level_id).split('L')[1] || '1', 10) || 1);
  const captionText = meta.endCaptions[Math.min(meta.endCaptions.length - 1, stageNum - 1)] || meta.endCaptions[0];
  const artKey = isFinal ? 'cutscene_stage_end_final_0' : `cutscene_stage_end_${wid.toLowerCase()}_0`;
  const rankNote = grantedFragment ? `Fragmento recuperado! Classificação obtida: Rank ${rank}.` : `Setor ${level.level_id} concluído com Rank ${rank}!`;

  const panels = [];
  // Em fases de Chefe (W1-L6..W7-L6 e W4-L12): exibe primeiro a Cena de Redenção do Guardião + eventual Flashback de Memória!
  if (level.boss && !isFinal && meta.bossRedeemArt) {
    panels.push({
      artKey: meta.bossRedeemArt,
      palette: meta.palette,
      fx: 'shards',
      sfx: 'victory',
      nexoPortrait: 'happy',
      camera: { z0: 1.0, z1: 1.09, x0: -8, x1: 8, y0: 0, y1: -2 },
      speaker: `GUARDIÃO REDIMIDO · ${meta.name.toUpperCase()}`,
      caption: meta.bossRedeemCaption
    });
    if (meta.bossMemoryKey && MEMORY_FLASHBACKS[meta.bossMemoryKey]) {
      panels.push({ ...MEMORY_FLASHBACKS[meta.bossMemoryKey] });
    }
  }
  panels.push({
    artKey,
    palette: meta.palette,
    fx: grantedFragment ? 'shards' : 'sparks',
    sfx: 'victory',
    nexoPortrait: 'cheer',
    camera: { z0: 1.0, z1: 1.08, x0: -10, x1: 10, y0: 2, y1: -3 },
    speaker: `BOLT & NEXO · ${meta.name.toUpperCase()}`,
    caption: `${captionText} ${rankNote}`
  });

  return {
    id: `stage_end_${level.level_id}`,
    title: `FASE CONCLUÍDA — ${level.title || level.level_id}`,
    finishLabel: 'Ver Resultados ▶',
    panels
  };
}

export function getMidStageEventCutscenes(level) {
  if (!level || level.level_id === 'TUTORIAL' || (level.boss && level.level_id !== 'W4-L12')) return [];
  const wid = String(level.world_id || 'W1').toUpperCase();
  const cycle = WORLD_EVENT_CYCLE[wid] || WORLD_EVENT_CYCLE.W1;
  const stageNum = Math.max(1, parseInt(String(level.level_id).split('L')[1] || '1', 10) || 1);
  const w = level.bounds?.width || 9000;
  const triggers = [];

  // Trigger 1 (36% da fase): Cena de História EXCLUSIVA da fase (se houver em STAGE_SPECIFIC_STORY_SCENES) ou evento temático do mundo!
  const bespoke = STAGE_SPECIFIC_STORY_SCENES[level.level_id];
  if (bespoke) {
    triggers.push({
      flagId: `mid_cs_${level.level_id}_1`,
      triggerX: Math.round(w * 0.34),
      cutscene: {
        id: bespoke.id,
        title: `${bespoke.title} · ${level.level_id}`,
        finishLabel: 'Retomar Missão ▶',
        panels: [{
          artKey: bespoke.artKey,
          palette: bespoke.palette,
          fx: bespoke.fx,
          sfx: bespoke.sfx,
          nexoPortrait: 'happy',
          camera: { z0: 1.0, z1: 1.09, x0: -10, x1: 10, y0: 0, y1: -2 },
          speaker: bespoke.speaker,
          caption: bespoke.caption
        }]
      }
    });
  } else {
    const ev1Key = cycle[(stageNum - 1) % cycle.length];
    const t1 = MID_EVENT_TEMPLATES[ev1Key];
    if (t1) {
      triggers.push({
        flagId: `mid_cs_${level.level_id}_1`,
        triggerX: Math.round(w * 0.36),
        cutscene: {
          id: `event_${ev1Key}`,
          title: `${t1.title} · ${level.level_id}`,
          finishLabel: 'Retomar Missão ▶',
          panels: [{ artKey: t1.artKey, palette: t1.palette, fx: t1.fx, sfx: t1.sfx, nexoPortrait: 'surprised', camera: { z0: 1.0, z1: 1.09, x0: -10, x1: 10, y0: 0, y1: -2 }, speaker: t1.speaker, caption: t1.caption }]
        }
      });
    }
  }

  // Trigger 2 (72% da fase): Cenas cinematográficas definitivas de Dark Fantasy (L2 Raposa de Prata, L4 Vespera, L7 Auren, L11 Dragão Colossal) ou evento dinâmico!
  const DF_CINEMATIC_MOMENTS = {
    'W4-L2':  { id: 'df_cin_silver_fox_alcove', artKey: 'cutscene_df_cin_silver_fox_alcove_0', title: 'ALCOVA SECRETA — A RAPOSA DE PRATA', speaker: 'NEXO · DESCOBERTA RARA', fx: 'nexo_pulse', sfx: 'crystal', palette: ['#062022', '#0f766e', '#bae6fd'], caption: 'Atrás da queda d’água luminosa, a Raposa de Prata olha suavemente sobre o ombro para BOLT — revelando um monólito intacto dos antigos Cronistas!' },
    'W4-L4':  { id: 'df_cin_vespera_fortress',  artKey: 'cutscene_df_cin_vespera_fortress_0',  title: 'FORTALEZA DAS CACHOEIRAS — VESPERA', speaker: 'VESPERA · HIDROMANTE', fx: 'rain', sfx: 'boss_phase', palette: ['#061d2e', '#0e7490', '#2dd4bf'], caption: 'Das cortinas turquesa da Fortaleza das Cachoeiras ergue-se Vespera empunhando seu tridente cristalino — guardiã das marés de Aquária!' },
    'W4-L7':  { id: 'df_cin_auren_peaks',       artKey: 'cutscene_df_cin_auren_peaks_0',       title: 'PICOS DE AURELION — CAVALEIRO GRIFO AUREN', speaker: 'AUREN · GUARDIÃO DOS VENTOS', fx: 'shake_sparks', sfx: 'boss_phase', palette: ['#161830', '#4c1d95', '#38bdf8'], caption: 'Acima do mar de nuvens douradas, o colossal cavaleiro grifo Auren abre suas asas carregadas de tempestade e ergue a lança dos ventos diante de BOLT!' },
    'W4-L11': { id: 'df_cin_colossal_dragon',   artKey: 'cutscene_df_cin_colossal_dragon_0',   title: 'HORIZONTE DE DRAKORIA — O DRAGÃO COLOSSAL', speaker: 'NEXO · EVENTO AMBIENTAL', fx: 'shake_sparks', sfx: 'w4_roar', palette: ['#280c0d', '#9a3412', '#fbbf24'], caption: 'Um dragão colossal atravessa as nuvens de Drakoria, projetando sua imensa sombra sobre as pontes antes de mergulhar atrás das montanhas vulcânicas!' }
  };
  const dfCin = DF_CINEMATIC_MOMENTS[level.level_id];
  if (dfCin) {
    triggers.push({
      flagId: `mid_cs_${level.level_id}_2`,
      triggerX: Math.round(w * 0.68),
      cutscene: {
        id: dfCin.id,
        title: `${dfCin.title} · ${level.level_id}`,
        finishLabel: 'Continuar Exploração ▶',
        panels: [{ artKey: dfCin.artKey, palette: dfCin.palette, fx: dfCin.fx, sfx: dfCin.sfx, nexoPortrait: 'surprised', camera: { z0: 1.0, z1: 1.10, x0: -8, x1: 10, y0: 0, y1: -3 }, speaker: dfCin.speaker, caption: dfCin.caption }]
      }
    });
  } else {
    const ev2Key = cycle[(stageNum + 1) % cycle.length];
    const t2 = MID_EVENT_TEMPLATES[ev2Key];
    if (t2 && w >= 10000) {
      triggers.push({
        flagId: `mid_cs_${level.level_id}_2`,
        triggerX: Math.round(w * 0.72),
        cutscene: {
          id: `event_${ev2Key}`,
          title: `${t2.title} · ${level.level_id}`,
          finishLabel: 'Avançar ▶',
          panels: [{ artKey: t2.artKey, palette: t2.palette, fx: t2.fx, sfx: t2.sfx, nexoPortrait: 'happy', camera: { z0: 1.02, z1: 1.10, x0: 10, x1: -10, y0: -2, y1: 2 }, speaker: t2.speaker, caption: t2.caption }]
        }
      });
    }
  }
  return triggers;
}
