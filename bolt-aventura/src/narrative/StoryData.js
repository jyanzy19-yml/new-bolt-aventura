// Narrative data strictly aligned with approved Canon (RC86 — História Expandida dos Sete Universos).
// Preserva 6 painéis na Abertura, 3 painéis no Final, falas canônicas e status 'CANON' em todos os diálogos.
export const CUTSCENES = Object.freeze({
  opening: {
    id: 'opening',
    title: 'ABERTURA — OS SETE SEGUNDOS DO COLAPSO',
    finishLabel: 'Iniciar Tutorial ▶',
    panels: [
      {
        artKey: 'cutscene_opening_0',
        palette: ['#070b14', '#1f2937', '#ff4d6d'],
        motif: 'collapse',
        fx: 'shake_sparks',
        sfx: 'boss_phase',
        camera: { z0: 1.0, z1: 1.12, x0: 0, x1: -10, y0: 0, y1: -4 },
        speaker: 'REGISTRO CÓSMICO',
        caption: 'Ao tentar acorrentar a constelação viva em uma realidade sem falhas, o Arquiteto rompeu o Núcleo da Eternidade. O Grande Colapso durou exatos sete segundos.'
      },
      {
        artKey: 'cutscene_opening_0',
        palette: ['#081124', '#1e1b4b', '#00e5ff'],
        motif: 'fragments',
        fx: 'shards',
        sfx: 'crystal',
        camera: { z0: 1.12, z1: 1.02, x0: 14, x1: -14, y0: -4, y1: 4 },
        speaker: 'REGISTRO CÓSMICO',
        caption: 'Sete fragmentos vitais — Origem, Memória, Verdade, Medo, Luz, Ilusão e Equilíbrio — foram lançados por sete universos distintos, mergulhando cada mundo em instabilidade.'
      },
      {
        artKey: 'cutscene_opening_1',
        palette: ['#091326', '#0e7490', '#00e5ff'],
        motif: 'awakening',
        fx: 'rain',
        sfx: 'hit',
        camera: { z0: 1.09, z1: 1.0, x0: -12, x1: 8, y0: -6, y1: 4 },
        speaker: 'CYBERCORE · RUÍNAS DA OFICINA',
        caption: 'Sob a chuva neon de Cybercore, o pequeno robô BOLT desperta em silêncio — sem lembrar da inventora Lira nem da origem do cachecol vermelho amarrado ao seu pescoço.'
      },
      {
        artKey: 'cutscene_opening_2',
        palette: ['#0b132b', '#312e81', '#38bdf8'],
        motif: 'temporal_machine',
        fx: 'sparks',
        sfx: 'checkpoint',
        camera: { z0: 1.0, z1: 1.08, x0: 10, x1: -6, y0: 4, y1: -4 },
        speaker: 'CÂMARA SUBTERRÂNEA',
        caption: 'Entre cabos partidos e bancadas antigas, BOLT encontra uma máquina temporal ainda pulsando — e desperta o drone que drenou a própria energia para salvá-lo.'
      },
      {
        artKey: 'cutscene_opening_2',
        palette: ['#0b132b', '#4c1d95', '#00e5ff'],
        motif: 'nexo_awakens',
        fx: 'nexo_pulse',
        sfx: 'collect',
        nexoPortrait: 'happy',
        camera: { z0: 1.06, z1: 1.12, x0: -6, x1: 6, y0: -2, y1: 2 },
        speaker: 'NEXO',
        caption: 'Finalmente encontrei você. Ainda existe uma possibilidade de restaurar tudo.'
      },
      {
        artKey: 'cutscene_opening_3',
        palette: ['#050811', '#1e1b4b', '#2ee59d'],
        motif: 'mission',
        fx: 'portal_wind',
        sfx: 'dash',
        nexoPortrait: 'cheer',
        camera: { z0: 1.0, z1: 1.10, x0: -12, x1: 12, y0: 4, y1: -4 },
        speaker: 'BOLT & NEXO',
        caption: 'Mesmo partidos, os povos dos sete mundos continuam resistindo. Com o portal reativado, a jornada para reunir os sete fragmentos começa agora!'
      }
    ]
  },
  finale: {
    id: 'finale',
    title: 'CONCLUSÃO — EQUILÍBRIO RESTAURADO',
    finishLabel: 'Seguir ao Epílogo ▶',
    panels: [
      {
        artKey: 'cutscene_finale_0',
        palette: ['#090d1f', '#312e81', '#ffd700'],
        motif: 'core_restored',
        fx: 'shards',
        sfx: 'checkpoint',
        camera: { z0: 1.0, z1: 1.08, x0: -8, x1: 8, y0: 0, y1: -4 },
        speaker: 'NÚCLEO DA ETERNIDADE',
        caption: 'Com o Arquiteto derrotado e sua máscara dourada se desfazendo em poeira estelar, os sete fragmentos — Origem, Memória, Verdade, Medo, Luz, Ilusão e Equilíbrio — convergem novamente no Núcleo da Eternidade.'
      },
      {
        artKey: 'cutscene_finale_1',
        palette: ['#051923', '#006494', '#00e5ff'],
        motif: 'worlds_healed',
        fx: 'sparks',
        sfx: 'crystal',
        camera: { z0: 1.06, z1: 1.0, x0: 12, x1: -12, y0: 0, y1: 0 },
        speaker: 'HARMONIA DIMENSIONAL',
        caption: 'As fendas dos sete segundos se fecham uma a uma. Os oásis florescem, o relógio de Speakeasy cruza a meia-noite e cada universo recupera seu próprio amanhã.'
      },
      {
        artKey: 'cutscene_finale_2',
        palette: ['#091224', '#1d3557', '#2ee59d'],
        motif: 'bolt_nexo_future',
        fx: 'sparks',
        sfx: 'victory',
        nexoPortrait: 'cheer',
        camera: { z0: 1.0, z1: 1.07, x0: -8, x1: 8, y0: 2, y1: -2 },
        speaker: 'NEXO',
        caption: 'BOLT e NEXO observam o novo horizonte restaurado após a derrota do Arquiteto Temporal: “O universo não precisa ser perfeito para merecer um futuro.”'
      }
    ]
  }
});

export const WORLD_INTROS = Object.freeze({
  W1: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Conexão temporal estabelecida: Mundo 1 — Cybercore (Origem), a cidade que se recusou a desligar.',
      'Engenheiros civis ainda mantêm feiras de energia sob a chuva neon. O Fragmento da Origem pulsa além das torres — use PULO duplo, DASH e alterne entre Pistola, Tríplice e Laser com ARMA.'
    ]
  },
  W2: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Chegamos ao Mundo 2 — Egito Futurista (Memória), onde as pirâmides fotovoltaicas guardam arquivos anteriores ao Grande Colapso.',
      'Os escribas protegem sementes vivas em ânforas crono enquanto esperam o retorno das águas. Atenção às lajes quebradiças e aos saltadores solares!'
    ]
  },
  W3: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 3 — Cidade dos Segredos (Verdade). Os relógios Art Déco travaram às 23h59 no instante exato em que o céu rasgou.',
      'Entre becos chuvosos e mercados clandestinos de engrenagens, há provas do Projeto Perfeição do Arquiteto. Explore os telhados iluminados pelos holofotes!'
    ]
  },
  W4: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 4 — Dark Fantasy (Medo): doze reinos vivos resistindo sob um eclipse imposto por Malakor, o antigo Protetor do Crepúsculo.',
      'Das feiras de Eldoria às forjas de Ignis e às torres de Eclipsia, cada lanterna acesa pelos moradores é um ato de coragem. Leia os ataques antes de usar o DASH!'
    ]
  },
  W5: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 5 — Reino Medieval do Pôr do Sol (Luz). Aqui o sol recusou se pôr desde o Colapso, deixando vilarejos e muralhas presos num crepúsculo eterno.',
      'Os moradores já chamam você de “o viajante azul”! Use as molas douradas nos bastiões para alcançar as torres mais altas.'
    ]
  },
  W6: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 6 — Vaporwave / Las Vegas (Ilusão): um festival neon infinito erguido para anestesiar a cidade e esconder as cicatrizes da ruptura.',
      'Sob o brilho dos cassinos e da chuva synthwave existe história real. Confie na leitura espacial — não nos reflexos!'
    ]
  },
  W7: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 7 — Natal / Nova York Futurista (Equilíbrio). Sob a aurora boreal e a neve, desconhecidos aquecem uns aos outros nas feiras de inverno.',
      'Meus bancos de memória estão quase 100% sincronizados, BOLT... o último fragmento e a verdade sobre quem nos criou estão logo adiante!'
    ]
  },
  FINAL: {
    speaker: 'O ARQUITETO',
    status: 'CANON',
    lines: [
      'Você atravessou os sete universos, pequeno robô de Lira... e trouxe NEXO e os sete fragmentos diretamente ao Núcleo da Eternidade.',
      'Durante eras ouvi mundos chorarem sob tempestades, guerras e perdas. Eu só quis silenciar o caos em uma única linha perfeita — prove que a vida imperfeita merece continuar!'
    ]
  }
});

export const BOSS_DIALOGUES = Object.freeze({
  boss_w1_guardian: {
    intro: { speaker: 'GUARDIÃO DA ORIGEM', status: 'CANON', lines: ['Protocolo de contenção Cybercore ativado. Unidades autônomas fora de registro causam instabilidade — identifique-se, BOLT.', 'NEXO: Observe o brilho amarelo do telegraph e ataque quando o núcleo ficar verde!'] },
    victory: { speaker: 'GUARDIÃO DA ORIGEM · NEXO', status: 'CANON', lines: ['GUARDIÃO DA ORIGEM: “Meus circuitos reconheceram a assinatura da Oficina de Lira no seu núcleo... Você carrega o pulso do primeiro despertar, BOLT.”', 'NEXO: “O Fragmento da Origem está seguro e registrado! As torres de Cybercore voltaram a estabilizar.”', 'NEXO: “Um sinal antigo vibra além das dunas fotovoltaicas — o Egito Futurista nos aguarda!”'] }
  },
  boss_w2_guardian: {
    intro: { speaker: 'GUARDIÃO DA MEMÓRIA', status: 'CANON', lines: ['Eu guardo as memórias anteriores aos sete segundos da ruptura. Você busca o passado por medo de esquecer, ou para devolver futuro aos vivos?', 'NEXO: Cuidado com os pilares de areia em arco e com a laje central instável!'] },
    victory: { speaker: 'GUARDIÃO DA MEMÓRIA · NEXO', status: 'CANON', lines: ['GUARDIÃO DA MEMÓRIA: “As areias do tempo se curvam diante da sua empatia. Veja o primeiro fragmento da sua própria origem.”', 'NEXO: “Fragmento da Memória conquistado! Os hieróglifos revelam a assinatura do Arquiteto e um vislumbre da bancada onde você despertou!”', 'NEXO: “A pista aponta para a metrópole parada às 23h59 — a Cidade dos Segredos!”'] }
  },
  boss_w3_guardian: {
    intro: { speaker: 'GUARDIÃO DA VERDADE', status: 'CANON', lines: ['Tranquei os arquivos do Colapso para poupar esta cidade do pânico. Você insiste em destravar o relógio e expor o Projeto Perfeição?', 'NEXO: Ele vai se teleportar entre os extremos da arena — use o Laser Nexo na janela vulnerável!'] },
    victory: { speaker: 'GUARDIÃO DA VERDADE · NEXO', status: 'CANON', lines: ['GUARDIÃO DA VERDADE: “As cifras caíram e o ponteiro finalmente se moveu... Talvez a verdade nunca devesse permanecer trancada no escuro.”', 'NEXO: “Fragmento da Verdade registrado! Agora sabemos: o Arquiteto era o Primeiro Cronometrista que acorrentou os mundos para tentar apagar o caos.”', 'NEXO: “Prepare-se, BOLT — a fenda seguinte leva aos doze reinos sombrios de Dark Fantasy!”'] }
  },
  boss_w4_guardian: {
    intro: { speaker: 'MALAKOR · GUARDIÃO DO MEDO', status: 'CANON', lines: ['Aceitei o pacto do eclipse para impedir que o tempo apagasse meus doze reinos! Se o medo é o preço da sobrevivência, que seja eterno!', 'NEXO: Ele se perdeu tentando proteger o que amava... Use o DASH para atravessar as aberturas do anel sombrio!'] },
    victory: { speaker: 'MALAKOR · NEXO', status: 'CANON', lines: ['MALAKOR: “Sob o vitral partido, você encarou a noite sem perder a gentileza... O eclipse se desfaz, e meus reinos enfim podem respirar livres.”', 'NEXO: “O Fragmento do Medo brilha acima de nós! A coragem de Eldoria a Eclipsia venceu a maldição.”', 'NEXO: “Quatro fragmentos reunidos! Adiante, os bastiões dourados do Reino Medieval do Pôr do Sol nos chamam.”'] }
  },
  boss_w5_guardian: {
    intro: { speaker: 'SOBERANO DO POENTE · GUARDIÃO DA LUZ', status: 'CANON', lines: ['Impedi o sol de se pôr para que nenhuma sombra voltasse a tocar nossos vales! Mostre-me, viajante azul, que coragem sobrevive à noite!', 'NEXO: Use as Molas Luminosas nas extremidades para escapar das ondas de choque!'] },
    victory: { speaker: 'SOBERANO DO POENTE · NEXO', status: 'CANON', lines: ['SOBERANO DO POENTE: “Olhe o céu... pela primeira vez desde o Colapso, as estrelas brilham sem nos assustar. Leve nossa luz contra as ilusões.”', 'NEXO: “Fragmento da Luz conquistado e salvo! Os aquedutos dourados do Reino Medieval voltaram ao seu ciclo natural.”', 'NEXO: “Detecto uma distorção prismática intensa no próximo universo: Vaporwave / Las Vegas nos espera!”'] }
  },
  boss_w6_guardian: {
    intro: { speaker: 'MAESTRO SYNTHWAVE · GUARDIÃO DA ILUSÃO', status: 'CANON', lines: ['Por que acordar uma cidade inteira para um universo partido quando posso mantê-los dançando sob o neon? Consegue distinguir o reflexo do real?', 'NEXO: Os elevadores laterais oferecem ângulo seguro contra as ondas de prisma.'] },
    victory: { speaker: 'MAESTRO SYNTHWAVE · NEXO', status: 'CANON', lines: ['MAESTRO SYNTHWAVE: “As cortinas holográficas se abrem... E o céu real lá fora é mais bonito que todos os meus espelhos.”', 'NEXO: “Fragmento da Ilusão obtido! Falta apenas um único selo para alcançarmos o Arquiteto.”', 'NEXO: “O sétimo sinal pulsa sob a aurora congelada de Natal / Nova York Futurista!”'] }
  },
  boss_w7_guardian: {
    intro: { speaker: 'TITÃ DA AURORA · GUARDIÃO DO EQUILÍBRIO', status: 'CANON', lines: ['Frio e calor, máquina e coração, perda e esperança — aqui repousa o sétimo selo. Ao tomá-lo, o Núcleo da Eternidade chamará o próprio Arquiteto.', 'NEXO: Controle sua movimentação no gelo central e use o PULO duplo!'] },
    victory: { speaker: 'TITÃ DA AURORA · NEXO', status: 'CANON', lines: ['TITÃ DA AURORA: “O fio vermelho no alto do observatório não foi deixado em vão. A harmonia nasce da união entre mundos diferentes.”', 'NEXO: “Todos os sete fragmentos estão reunidos — e minhas memórias da noite do Colapso voltaram por inteiro, BOLT!”', 'NEXO: “A Estrada Estelar se abriu! O confronto decisivo contra O Arquiteto nos espera!”'] }
  },
  boss_final_architect: {
    intro: { speaker: 'O ARQUITETO', status: 'CANON', lines: ['Sete mundos, sete fragmentos... A inventora Lira apostou no improviso de um pequeno robô contra toda a minha geometria. Vejamos o que resta quando o caos termina!', 'NEXO: BOLT, todos os povos dos sete universos ressoam conosco — combine tudo o que aprendemos!'] },
    victory: { speaker: 'O ARQUITETO · NEXO', status: 'CANON', lines: ['O ARQUITETO: “Inacreditável... A ponte de vocês não é feita de correntes, mas de escolhas livres. Talvez a imperfeição fosse o único equilíbrio possível.”', 'NEXO: “Conseguimos, BOLT! O Núcleo da Eternidade estabilizou e os sete mundos finalmente respiram em paz!”', 'NEXO: “Atravesse o Portal da Eternidade para selar nossa vitória definitiva!”'] }
  }
});
