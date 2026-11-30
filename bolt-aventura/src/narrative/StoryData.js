// Narrative data strictly aligned with approved Canon.
// Provisional dialogue / bridging text is explicitly flagged with status: 'PROVISIONAL'.
export const CUTSCENES = Object.freeze({
  opening: {
    id: 'opening',
    title: 'ABERTURA — O GRANDE COLAPSO',
    panels: [
      {
        palette: ['#070b14', '#1f2937', '#ff4d6d'],
        motif: 'collapse',
        caption: 'Quando o Grande Colapso atingiu o Núcleo da Eternidade, sete fragmentos vitais se dispersaram por mundos e eras distintas.'
      },
      {
        palette: ['#091326', '#0e7490', '#00e5ff'],
        motif: 'awakening',
        caption: 'Em meio às ruínas de Cybercore, um pequeno robô desperta: BOLT. Seus sistemas essenciais reiniciam em silêncio.'
      },
      {
        palette: ['#0b132b', '#4c1d95', '#ffca28'],
        motif: 'nexo',
        caption: 'Entre os destroços, BOLT encontra NEXO — uma máquina temporal que se une a ele para abrir rotas entre os sete mundos.'
      },
      {
        palette: ['#050811', '#1e1b4b', '#2ee59d'],
        motif: 'mission',
        caption: 'Guiados pelo sinal do Núcleo da Eternidade, BOLT e NEXO partem para recuperar os sete fragmentos e confrontar o Arquiteto.'
      }
    ]
  },
  finale: {
    id: 'finale',
    title: 'CONCLUSÃO — EQUILÍBRIO RESTAURADO',
    panels: [
      {
        palette: ['#090d1f', '#312e81', '#ffd700'],
        motif: 'core_restored',
        caption: 'Com o Arquiteto derrotado, os sete fragmentos — Origem, Memória, Verdade, Medo, Luz, Ilusão e Equilíbrio — convergem no Núcleo da Eternidade.'
      },
      {
        palette: ['#051923', '#006494', '#00e5ff'],
        motif: 'worlds_healed',
        caption: 'As fendas do Grande Colapso começam a se fechar. Cada um dos sete mundos recupera sua estabilidade temporal.'
      },
      {
        palette: ['#091224', '#1d3557', '#2ee59d'],
        motif: 'bolt_nexo_future',
        caption: 'BOLT e NEXO observam o novo horizonte restaurado. A jornada pelos universos chega ao fim — e a aparência lendária Eternidade Dourada foi desbloqueada.'
      }
    ]
  }
});

export const WORLD_INTROS = Object.freeze({
  W1: {
    speaker: 'NEXO',
    status: 'PROVISIONAL',
    lines: [
      'Conexão temporal estabelecida: Mundo 1 — Cybercore (Origem).',
      'Detecto a assinatura do primeiro fragmento além das defesas do setor. Use salto duplo, Dash e alterne entre Pistola, Tríplice e Laser conforme a ameaça.'
    ]
  },
  W2: {
    speaker: 'NEXO',
    status: 'PROVISIONAL',
    lines: [
      'Chegamos ao Mundo 2 — Egito Futurista (Memória).',
      'As pirâmides solares armazenam registros anteriores ao Grande Colapso. Cuidado com lajes de arenito instáveis e saltadores crono.'
    ]
  },
  W3: {
    speaker: 'NEXO',
    status: 'PROVISIONAL',
    lines: [
      'Mundo 3 — Cidade dos Segredos (Verdade).',
      'Chaves de acesso e comportas seladas guardam pistas sobre o Arquiteto. Explore camadas superiores para encontrar relíquias.'
    ]
  },
  W4: {
    speaker: 'NEXO',
    status: 'PROVISIONAL',
    lines: [
      'Mundo 4 — Dark Fantasy (Medo).',
      'A energia instável faz plataformas espectrais piscarem entre planos. Leia os sinais de ataque antes de avançar com o Dash.'
    ]
  },
  W5: {
    speaker: 'NEXO',
    status: 'PROVISIONAL',
    lines: [
      'Mundo 5 — Reino Medieval do Pôr do Sol (Luz).',
      'Bastiões crepusculares e molas luminosas protegem o Fragmento da Luz. Aproveite o impulso vertical para dominar a arena.'
    ]
  },
  W6: {
    speaker: 'NEXO',
    status: 'PROVISIONAL',
    lines: [
      'Mundo 6 — Vaporwave / Las Vegas (Ilusão).',
      'O espetáculo neon esconde decks holográficos e inimigos ilusórios. Confie na leitura espacial, não na distração.'
    ]
  },
  W7: {
    speaker: 'NEXO',
    status: 'PROVISIONAL',
    lines: [
      'Mundo 7 — Natal / Nova York Futurista (Equilíbrio).',
      'Este é o último fragmento antes do Núcleo da Eternidade. O gelo reduz o atrito, mas todos os seus sistemas estão prontos.'
    ]
  },
  FINAL: {
    speaker: 'O ARQUITETO',
    status: 'PROVISIONAL',
    lines: [
      'Você reuniu os sete fragmentos através dos mundos, pequeno robô... e trouxe NEXO diretamente até o Núcleo da Eternidade.',
      'Eu buscava uma realidade única e controlada, livre do caos do Grande Colapso. Prove que o equilíbrio pode sobreviver ao meu projeto!'
    ]
  }
});

// Pre-battle and post-victory dialogues for all 7 World Guardians + O Arquiteto
export const BOSS_DIALOGUES = Object.freeze({
  boss_w1_guardian: {
    intro: {
      speaker: 'GUARDIÃO DA ORIGEM',
      status: 'PROVISIONAL',
      lines: [
        'Protocolo de contenção Cybercore ativado. Unidade BOLT não autorizada na Câmara da Origem.',
        'NEXO: Atenção, BOLT! Observe o brilho amarelo do telegraph e ataque quando o núcleo ficar verde!'
      ]
    },
    victory: {
      speaker: 'NEXO',
      status: 'PROVISIONAL',
      lines: [
        'Fragmento da Origem estabilizado! O portal para o Egito Futurista está aberto — e a aparência Núcleo Cybercore foi desbloqueada.'
      ]
    }
  },
  boss_w2_guardian: {
    intro: {
      speaker: 'GUARDIÃO DA MEMÓRIA',
      status: 'PROVISIONAL',
      lines: [
        'Somente quem honra as memórias do passado pode cruzar o santuário solar.',
        'NEXO: Cuidado com os pilares de areia em arco e com a laje central instável!'
      ]
    },
    victory: {
      speaker: 'NEXO',
      status: 'PROVISIONAL',
      lines: [
        'Fragmento da Memória recuperado! Os registros antigos apontam nossa próxima rota: Cidade dos Segredos.'
      ]
    }
  },
  boss_w3_guardian: {
    intro: {
      speaker: 'GUARDIÃO DA VERDADE',
      status: 'PROVISIONAL',
      lines: [
        'Segredos existem para manter a ordem. Você insiste em descobrir o que o Arquiteto ocultou?',
        'NEXO: Ele vai se teleportar entre os extremos da arena — use o Laser Nexo na janela vulnerável!'
      ]
    },
    victory: {
      speaker: 'NEXO',
      status: 'PROVISIONAL',
      lines: [
        'Fragmento da Verdade assegurado! A assinatura do Arquiteto ficou mais clara. Avance para o Portal de Dark Fantasy.'
      ]
    }
  },
  boss_w4_guardian: {
    intro: {
      speaker: 'GUARDIÃO DO MEDO',
      status: 'PROVISIONAL',
      lines: [
        'As sombras do Colapso se alimentam de hesitação. Enfrente o anel umbral sem recuar!',
        'NEXO: Use o Dash para atravessar as aberturas do anel sombrio e monitore a plataforma espectral central.'
      ]
    },
    victory: {
      speaker: 'NEXO',
      status: 'PROVISIONAL',
      lines: [
        'Fragmento do Medo superado! Quatro fragmentos reunidos — nossa próxima parada é o Reino Medieval do Pôr do Sol.'
      ]
    }
  },
  boss_w5_guardian: {
    intro: {
      speaker: 'GUARDIÃO DA LUZ',
      status: 'PROVISIONAL',
      lines: [
        'Pelas muralhas do crepúsculo, prove que merece empunhar a chama da Luz!',
        'NEXO: Use as Molas Luminosas nas extremidades para escapar das ondas de choque no solo!'
      ]
    },
    victory: {
      speaker: 'NEXO',
      status: 'PROVISIONAL',
      lines: [
        'Fragmento da Luz recuperado! O sinal do sexto fragmento vibra em meio às luzes de Vaporwave / Las Vegas.'
      ]
    }
  },
  boss_w6_guardian: {
    intro: {
      speaker: 'GUARDIÃO DA ILUSÃO',
      status: 'PROVISIONAL',
      lines: [
        'Bem-vindo ao espetáculo final do cassino neon! Consegue distinguir o reflexo do ataque real?',
        'NEXO: Os elevadores laterais oferecem ângulo seguro contra as ondas de prisma.'
      ]
    },
    victory: {
      speaker: 'NEXO',
      status: 'PROVISIONAL',
      lines: [
        'Fragmento da Ilusão conquistado! Falta apenas um fragmento em Natal / Nova York Futurista!'
      ]
    }
  },
  boss_w7_guardian: {
    intro: {
      speaker: 'GUARDIÃO DO EQUILÍBRIO',
      status: 'PROVISIONAL',
      lines: [
        'Aqui repousa o sétimo selo. Se você o tomar, o Núcleo da Eternidade chamará o próprio Arquiteto.',
        'NEXO: Controle sua freada no gelo central e use o salto duplo contra a rajada da aurora!'
      ]
    },
    victory: {
      speaker: 'NEXO',
      status: 'PROVISIONAL',
      lines: [
        'Os sete fragmentos estão conosco! A rota para o Núcleo da Eternidade e o confronto final com o Arquiteto está liberada!'
      ]
    }
  },
  boss_final_architect: {
    intro: {
      speaker: 'O ARQUITETO',
      status: 'PROVISIONAL',
      lines: [
        'Sete mundos, sete fragmentos... Todos convergem agora sob meu controle.',
        'NEXO: BOLT, este é o momento decisivo! Combine tudo que aprendemos nos sete mundos!'
      ]
    },
    victory: {
      speaker: 'NEXO',
      status: 'PROVISIONAL',
      lines: [
        'O Arquiteto cedeu! Atravesse o Portal do Núcleo da Eternidade para restaurar o equilíbrio entre os universos!'
      ]
    }
  }
});
