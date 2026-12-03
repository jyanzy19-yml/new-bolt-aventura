// Narrative data strictly aligned with approved Canon.
// Diálogos oficiais finalizados e alinhados ao canon de BOLT · AVENTURA.
export const CUTSCENES = Object.freeze({
  opening: {
    id: 'opening',
    title: 'ABERTURA — O DESPERTAR DOS SETE UNIVERSOS',
    panels: [
      {
        artKey: 'cutscene_opening_0',
        palette: ['#070b14', '#1f2937', '#ff4d6d'],
        motif: 'collapse',
        fx: 'shake_sparks',
        sfx: 'boss_phase',
        camera: { z0: 1.0, z1: 1.12, x0: 0, x1: -10, y0: 0, y1: -4 },
        speaker: 'REGISTRO CÓSMICO',
        caption: 'O Grande Colapso destruiu o equilíbrio temporal e fragmentou o Núcleo da Eternidade em uma onda de ruptura dimensional.'
      },
      {
        artKey: 'cutscene_opening_0',
        palette: ['#081124', '#1e1b4b', '#00e5ff'],
        motif: 'fragments',
        fx: 'shards',
        sfx: 'crystal',
        camera: { z0: 1.12, z1: 1.02, x0: 14, x1: -14, y0: -4, y1: 4 },
        speaker: 'REGISTRO CÓSMICO',
        caption: 'Sete fragmentos vitais foram espalhados por sete universos distintos, mergulhando cada mundo em instabilidade.'
      },
      {
        artKey: 'cutscene_opening_1',
        palette: ['#091326', '#0e7490', '#00e5ff'],
        motif: 'awakening',
        fx: 'rain',
        sfx: 'hit',
        camera: { z0: 1.09, z1: 1.0, x0: -12, x1: 8, y0: -6, y1: 4 },
        speaker: 'CYBERCORE · SETOR DESTRUÍDO',
        caption: 'Em meio às ruínas chuvosas de Cybercore, BOLT desperta em silêncio — com seus bancos de memória danificados.'
      },
      {
        artKey: 'cutscene_opening_2',
        palette: ['#0b132b', '#312e81', '#38bdf8'],
        motif: 'temporal_machine',
        fx: 'sparks',
        sfx: 'checkpoint',
        camera: { z0: 1.0, z1: 1.08, x0: 10, x1: -6, y0: 4, y1: -4 },
        speaker: 'CÂMARA SUBTERRÂNEA',
        caption: 'Entre cabos rompidos e estruturas antigas, BOLT encontra uma máquina temporal ainda emitindo pulsos de energia.'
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
        caption: 'Com o sinal do Núcleo da Eternidade reativado, a jornada para recuperar os sete fragmentos começa agora!'
      }
    ]
  },
  finale: {
    id: 'finale',
    title: 'CONCLUSÃO — EQUILÍBRIO RESTAURADO',
    panels: [
      {
        artKey: 'cutscene_finale_0',
        palette: ['#090d1f', '#312e81', '#ffd700'],
        motif: 'core_restored',
        fx: 'shards',
        sfx: 'checkpoint',
        camera: { z0: 1.0, z1: 1.08, x0: -8, x1: 8, y0: 0, y1: -4 },
        speaker: 'NÚCLEO DA ETERNIDADE',
        caption: 'Com o Arquiteto derrotado, os sete fragmentos — Origem, Memória, Verdade, Medo, Luz, Ilusão e Equilíbrio — convergem no Núcleo da Eternidade.'
      },
      {
        artKey: 'cutscene_finale_1',
        palette: ['#051923', '#006494', '#00e5ff'],
        motif: 'worlds_healed',
        fx: 'sparks',
        sfx: 'crystal',
        camera: { z0: 1.06, z1: 1.0, x0: 12, x1: -12, y0: 0, y1: 0 },
        speaker: 'HARMONIA DIMENSIONAL',
        caption: 'As fendas do Grande Colapso se fecham uma a uma. Cada um dos sete universos recupera sua estabilidade temporal.'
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
      'Conexão temporal estabelecida: Mundo 1 — Cybercore (Origem).',
      'Detecto a assinatura do primeiro fragmento além das defesas do setor. Use PULO duplo, DASH e alterne entre Pistola, Tríplice e Laser com ARMA.'
    ]
  },
  W2: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Chegamos ao Mundo 2 — Egito Futurista (Memória).',
      'As pirâmides solares armazenam registros anteriores ao Grande Colapso. Cuidado com lajes de arenito instáveis e saltadores crono.'
    ]
  },
  W3: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 3 — Cidade dos Segredos (Verdade).',
      'Chaves de acesso e comportas seladas guardam pistas sobre o Arquiteto. Explore plataformas elevadas para encontrar relíquias.'
    ]
  },
  W4: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 4 — Dark Fantasy (Medo).',
      'A energia instável faz plataformas espectrais piscarem entre planos. Leia os sinais de ataque antes de avançar com o DASH.'
    ]
  },
  W5: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 5 — Reino Medieval do Pôr do Sol (Luz).',
      'Bastiões crepusculares e molas luminosas protegem o Fragmento da Luz. Aproveite o impulso vertical para dominar a arena.'
    ]
  },
  W6: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 6 — Vaporwave / Las Vegas (Ilusão).',
      'O espetáculo neon esconde decks holográficos e inimigos ilusórios. Confie na leitura espacial, não na distração.'
    ]
  },
  W7: {
    speaker: 'NEXO',
    status: 'CANON',
    lines: [
      'Mundo 7 — Natal / Nova York Futurista (Equilíbrio).',
      'Este é o último fragmento antes do Núcleo da Eternidade. O gelo reduz o atrito, mas todos os seus sistemas estão prontos.'
    ]
  },
  FINAL: {
    speaker: 'O ARQUITETO',
    status: 'CANON',
    lines: [
      'Você reuniu os sete fragmentos através dos mundos, pequeno robô... e trouxe NEXO diretamente até o Núcleo da Eternidade.',
      'Eu buscava uma realidade única e controlada, livre do caos do Grande Colapso. Prove que o equilíbrio pode sobreviver ao meu projeto!'
    ]
  }
});

export const BOSS_DIALOGUES = Object.freeze({
  boss_w1_guardian: { intro: { speaker: 'GUARDIÃO DA ORIGEM', status: 'CANON', lines: ['Protocolo de contenção Cybercore ativado. Unidade BOLT não autorizada na Câmara da Origem.', 'NEXO: Observe o brilho amarelo do telegraph e ataque quando o núcleo ficar verde!'] }, victory: { speaker: 'GUARDIÃO DA ORIGEM · NEXO', status: 'CANON', lines: ['GUARDIÃO DA ORIGEM: “Meus circuitos de contenção cederam... Você carrega o pulso do primeiro despertar, BOLT.”', 'NEXO: “O Fragmento da Origem está seguro e registrado! As torres de Cybercore voltaram a estabilizar.”', 'NEXO: “Um sinal antigo vibra além das dunas fotovoltaicas — o Egito Futurista nos aguarda!”'] } },
  boss_w2_guardian: { intro: { speaker: 'GUARDIÃO DA MEMÓRIA', status: 'CANON', lines: ['Somente quem honra as memórias do passado pode cruzar o santuário solar.', 'NEXO: Cuidado com os pilares de areia em arco e com a laje central instável!'] }, victory: { speaker: 'GUARDIÃO DA MEMÓRIA · NEXO', status: 'CANON', lines: ['GUARDIÃO DA MEMÓRIA: “As areias do tempo se curvam diante da sua perseverança. Guarde a chama solar deste império.”', 'NEXO: “Fragmento da Memória conquistado! Os hieróglifos revelam a assinatura oculta do Grande Colapso.”', 'NEXO: “A pista aponta para os cofres enevoados da Cidade dos Segredos!”'] } },
  boss_w3_guardian: { intro: { speaker: 'GUARDIÃO DA VERDADE', status: 'CANON', lines: ['Segredos existem para manter a ordem. Você insiste em descobrir o que o Arquiteto ocultou?', 'NEXO: Ele vai se teleportar entre os extremos da arena — use o Laser Nexo na janela vulnerável!'] }, victory: { speaker: 'GUARDIÃO DA VERDADE · NEXO', status: 'CANON', lines: ['GUARDIÃO DA VERDADE: “As cifras caíram... Talvez a verdade nunca devesse permanecer trancada sob o silêncio da noite.”', 'NEXO: “Fragmento da Verdade registrado! O Arquiteto fragmentou os mundos para tentar controlar o caos.”', 'NEXO: “Prepare-se, BOLT — a fenda seguinte leva às catedrais sombrias de Dark Fantasy!”'] } },
  boss_w4_guardian: { intro: { speaker: 'GUARDIÃO DO MEDO', status: 'CANON', lines: ['As sombras do Colapso se alimentam de hesitação. Enfrente o anel umbral sem recuar!', 'NEXO: Use o DASH para atravessar as aberturas do anel sombrio!'] }, victory: { speaker: 'GUARDIÃO DO MEDO · NEXO', status: 'CANON', lines: ['GUARDIÃO DO MEDO: “Mesmo sob o eclipse e a rosácea partida, você não recuou diante das sombras... Meu reinado termina aqui.”', 'NEXO: “O Fragmento do Medo brilha acima de nós! A maldição das torres e catacumbas de Dark Fantasy está se dissipando.”', 'NEXO: “Quatro fragmentos reunidos! Adiante, os bastiões dourados do Reino Medieval do Pôr do Sol nos chamam.”'] } },
  boss_w5_guardian: { intro: { speaker: 'GUARDIÃO DA LUZ', status: 'CANON', lines: ['Pelas muralhas do crepúsculo, prove que merece empunhar a chama da Luz!', 'NEXO: Use as Molas Luminosas nas extremidades para escapar das ondas de choque!'] }, victory: { speaker: 'GUARDIÃO DA LUZ · NEXO', status: 'CANON', lines: ['GUARDIÃO DA LUZ: “Sua coragem honra os antigos cavaleiros do crepúsculo. Leve nossa luz contra as ilusões.”', 'NEXO: “Fragmento da Luz conquistado e salvo! Os aquedutos dourados do Reino Medieval estão livres.”', 'NEXO: “Detecto uma distorção prismática intensa no próximo universo: Vaporwave / Las Vegas nos espera!”'] } },
  boss_w6_guardian: { intro: { speaker: 'GUARDIÃO DA ILUSÃO', status: 'CANON', lines: ['Bem-vindo ao espetáculo final do cassino neon! Consegue distinguir o reflexo do ataque real?', 'NEXO: Os elevadores laterais oferecem ângulo seguro contra as ondas de prisma.'] }, victory: { speaker: 'GUARDIÃO DA ILUSÃO · NEXO', status: 'CANON', lines: ['GUARDIÃO DA ILUSÃO: “As cortinas de neon se fecham... Nem meus espelhos mais perfeitos conseguiram enganá-lo.”', 'NEXO: “Fragmento da Ilusão obtido! Falta apenas um único selo para alcançarmos o Arquiteto.”', 'NEXO: “O sétimo sinal pulsa sob a aurora congelada de Natal / Nova York Futurista!”'] } },
  boss_w7_guardian: { intro: { speaker: 'GUARDIÃO DO EQUILÍBRIO', status: 'CANON', lines: ['Aqui repousa o sétimo selo. Se você o tomar, o Núcleo da Eternidade chamará o próprio Arquiteto.', 'NEXO: Controle sua movimentação no gelo central e use o PULO duplo!'] }, victory: { speaker: 'GUARDIÃO DO EQUILÍBRIO · NEXO', status: 'CANON', lines: ['GUARDIÃO DO EQUILÍBRIO: “A harmonia nasce da união entre mundos diferentes. Você provou ser digno do sétimo selo.”', 'NEXO: “Todos os sete fragmentos estão reunidos e registrados! O selo do Núcleo da Eternidade se abriu!”', 'NEXO: “BOLT, o confronto decisivo contra O Arquiteto nos espera!”'] } },
  boss_final_architect: { intro: { speaker: 'O ARQUITETO', status: 'CANON', lines: ['Sete mundos, sete fragmentos... Todos convergem agora sob meu controle.', 'NEXO: BOLT, combine tudo que aprendemos nos sete mundos!'] }, victory: { speaker: 'O ARQUITETO · NEXO', status: 'CANON', lines: ['O ARQUITETO: “Inacreditável... Vocês forjaram um equilíbrio mais forte que o meu projeto.”', 'NEXO: “Conseguimos, BOLT! O Núcleo da Eternidade estabilizou e os sete mundos finalmente respiram em paz!”', 'NEXO: “Atravesse o Portal da Eternidade para selar nossa vitória definitiva!”'] } }
});
