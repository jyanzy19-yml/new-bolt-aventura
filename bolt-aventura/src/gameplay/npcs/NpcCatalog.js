// População variada de NPCs por universo com silhuetas, vestimentas, cores,
// comportamentos ambientais (walk, work, rest, observe) e diálogos opcionais.
export const WORLD_NPC_TEMPLATES = Object.freeze({
  W1: [
    {
      name: 'Engenheiro de Condutos',
      blessing: { kind: 'shield', label: 'Escudo de Sobrecarga calibrado!' },
      role: 'work',
      bodyColor: '#1e3a8a',
      cloakColor: '#00e5ff',
      headStyle: 'visor',
      height: 44,
      lines: [
        'Os servidores de Cybercore oscilaram desde o Grande Colapso. Fique atento aos condutos elevados!',
        'Dica: alternar para o Laser Nexo rompe escudos frontais de unidades blindadas.'
      ]
    },
    {
      name: 'Batedor Digital',
      blessing: { kind: 'crystals', amount: 10, label: '+10 Cristais Crono encontrados!' },
      role: 'walk',
      bodyColor: '#0f172a',
      cloakColor: '#7c4dff',
      headStyle: 'antenna',
      height: 40,
      lines: [
        'Vi pequenos drones de faísca fugindo em direção às torres superiores — costuma haver Registros de Memória lá em cima.'
      ]
    }
  ],
  W2: [
    {
      name: 'Escriba Fotovoltaico',
      blessing: { kind: 'heal', amount: 35, label: 'Bênção Solar (+35 HP)!' },
      role: 'observe',
      bodyColor: '#92400e',
      cloakColor: '#fbbf24',
      headStyle: 'pharaoh',
      height: 46,
      lines: [
        'As pirâmides solares guardam memórias do tempo anterior ao Colapso.',
        'Cuidado com as lajes quebradiças sobre os cânions — salte antes que terminem de vibrar!'
      ]
    },
    {
      name: 'Artífice de Obeliscos',
      blessing: { kind: 'crystals', amount: 12, label: '+12 Cristais das Dunas!' },
      role: 'work',
      bodyColor: '#78350f',
      cloakColor: '#22d3ee',
      headStyle: 'hood',
      height: 42,
      lines: [
        'As molas ocultas nos cânions subterrâneos ajudam a voltar rapidamente para as rotas principais.'
      ]
    }
  ],
  W3: [
    {
      name: 'Vigia do Speakeasy',
      blessing: { kind: 'shield', label: 'Amuleto Escudo ativado!' },
      role: 'observe',
      bodyColor: '#334155',
      cloakColor: '#f59e0b',
      headStyle: 'hat',
      height: 46,
      lines: [
        'Na Cidade dos Segredos, chaves de acesso ficam quase sempre nas passarelas mais altas.',
        'Mantenha os olhos nos telhados iluminados pelos holofotes.'
      ]
    },
    {
      name: 'Relojoeiro Oculto',
      blessing: { kind: 'heal', amount: 35, label: 'Tônico de Engrenagem (+35 HP)!' },
      role: 'work',
      bodyColor: '#1e293b',
      cloakColor: '#cbd5e1',
      headStyle: 'hat',
      height: 41,
      lines: [
        'O Arquiteto tentou silenciar nossos registros. Cada memória recuperada enfraquece o plano dele.'
      ]
    }
  ],
  W4: [
    {
      name: 'Guardiã da Bruma',
      blessing: { kind: 'heal', amount: 40, label: 'Luz do Vitral (+40 HP)!' },
      role: 'rest',
      bodyColor: '#3b0764',
      cloakColor: '#e879f9',
      headStyle: 'hood',
      height: 44,
      lines: [
        'Não tema as plataformas espectrais — observe o brilho intermitente para sincronizar seu salto duplo.'
      ]
    },
    {
      name: 'Eremita das Catacumbas',
      blessing: { kind: 'shield', label: 'Barreira Rúnica ativada!' },
      role: 'observe',
      bodyColor: '#1e1b4b',
      cloakColor: '#c084fc',
      headStyle: 'crown',
      height: 46,
      lines: [
        'Os cogumelos luminosos e vagalumes sempre marcam passagens seguras nas galerias escuras.'
      ]
    }
  ],
  W5: [
    {
      name: 'Ferreiro do Crepúsculo',
      blessing: { kind: 'shield', label: 'Armadura Polida (Escudo ativo)!' },
      role: 'work',
      bodyColor: '#7c2d12',
      cloakColor: '#fde047',
      headStyle: 'helmet',
      height: 46,
      lines: [
        'As molas douradas nos bastiões foram forjadas para alcançar as muralhas mais altas do reino!'
      ]
    },
    {
      name: 'Mensageira do Vilarejo',
      blessing: { kind: 'heal', amount: 35, label: 'Provisões Reais (+35 HP)!' },
      role: 'walk',
      bodyColor: '#9a3412',
      cloakColor: '#fb923c',
      headStyle: 'hood',
      height: 40,
      lines: [
        'Os pássaros solares sobrevoam os aquedutos quando o caminho está livre de perigos.'
      ]
    }
  ],
  W6: [
    {
      name: 'Curador Holográfico',
      blessing: { kind: 'crystals', amount: 14, label: '+14 Cristais Prismáticos!' },
      role: 'observe',
      bodyColor: '#581c87',
      cloakColor: '#00f5ff',
      headStyle: 'visor',
      height: 44,
      lines: [
        'Entre o brilho neon de Las Vegas, plataformas reais sempre mantêm contorno firme. Use o Dash com confiança!'
      ]
    },
    {
      name: 'Técnica de Palco Neon',
      blessing: { kind: 'heal', amount: 35, label: 'Recarga Neon (+35 HP)!' },
      role: 'walk',
      bodyColor: '#831843',
      cloakColor: '#ff4ecd',
      headStyle: 'antenna',
      height: 41,
      lines: [
        'Ative o disparo contínuo no botão TIRO para focar 100% nas esquivas aéreas.'
      ]
    }
  ],
  W7: [
    {
      name: 'Engenheira da Aurora',
      role: 'work',
      bodyColor: '#0f172a',
      cloakColor: '#2dd4bf',
      headStyle: 'hat',
      height: 44,
      lines: [
        'O gelo reduz o atrito dos pés de BOLT — antecipe os saltos e use o Pulo Duplo para corrigir a aterrissagem.'
      ]
    },
    {
      name: 'Viajante de Inverno',
      role: 'rest',
      bodyColor: '#1e3a8a',
      cloakColor: '#f8fafc',
      headStyle: 'hood',
      height: 42,
      lines: [
        'Com o sétimo fragmento reunido, o Núcleo da Eternidade abrirá suas portas. Boa sorte, BOLT!'
      ]
    }
  ]
});

export function getWorldNpcTemplates(worldId) {
  return WORLD_NPC_TEMPLATES[worldId] || WORLD_NPC_TEMPLATES.W1;
}
