// Structured item & collectible definitions integrated with HUD, gameplay, Archive, and SaveSystem.
export const ITEM_CATEGORIES = Object.freeze({
  heal: {
    id: 'heal',
    name: 'Célula de Energia',
    category: 'recuperacao',
    persistent: false,
    color: '#2ee59d',
    description: 'Restaura integridade estrutural de BOLT imediatamente.'
  },
  shield: {
    id: 'shield',
    name: 'Sobrecarga de Escudo',
    category: 'tatico',
    persistent: false,
    color: '#38bdf8',
    description: 'Cria uma barreira temporária que absorve integralmente o próximo impacto.'
  },
  key: {
    id: 'key',
    name: 'Chave de Acesso',
    category: 'mecanismo',
    persistent: false,
    color: '#fbbf24',
    description: 'Destrava comportas e barreiras de segurança na fase atual.'
  },
  crystal: {
    id: 'crystal',
    name: 'Cristal Crono',
    category: 'exploracao',
    persistent: true,
    color: '#00e5ff',
    description: 'Fragmento energético de exploração que marca rotas ótimas e contribui para o Rank da fase.'
  },
  secret: {
    id: 'secret',
    name: 'Registro de Memória',
    category: 'narrativa',
    persistent: true,
    color: '#ffd700',
    description: 'Relíquia escondida em rotas opcionais contendo dados históricos dos mundos (provisórios onde sinalizado).'
  }
});

export const FRAGMENT_CATALOG = Object.freeze([
  {
    id: 'FRAG_ORIGEM',
    worldId: 'W1',
    name: 'Fragmento da Origem',
    worldName: 'Cybercore',
    lore: 'Primeiro dos sete fragmentos do Núcleo da Eternidade, preservado nas ruínas tecnológicas onde BOLT despertou e encontrou NEXO.'
  },
  {
    id: 'FRAG_MEMORIA',
    worldId: 'W2',
    name: 'Fragmento da Memória',
    worldName: 'Egito Futurista',
    lore: 'Armazenado sob pirâmides fotovoltaicas, preserva ecos temporais do estado dos universos antes do Grande Colapso.'
  },
  {
    id: 'FRAG_VERDADE',
    worldId: 'W3',
    name: 'Fragmento da Verdade',
    worldName: 'Cidade dos Segredos',
    lore: 'Protegido entre cofres cifrados e telhados vigiados, revela os rastros do projeto de controle do Arquiteto.'
  },
  {
    id: 'FRAG_MEDO',
    worldId: 'W4',
    name: 'Fragmento do Medo',
    worldName: 'Dark Fantasy',
    lore: 'Resgatado das torres sombrias, demonstra que a instabilidade dos mundos pode ser enfrentada com precisão e coragem.'
  },
  {
    id: 'FRAG_LUZ',
    worldId: 'W5',
    name: 'Fragmento da Luz',
    worldName: 'Reino Medieval do Pôr do Sol',
    lore: 'Mantido pelos bastiões do crepúsculo, simboliza a energia luminosa que conecta as pontes entre eras.'
  },
  {
    id: 'FRAG_ILUSAO',
    worldId: 'W6',
    name: 'Fragmento da Ilusão',
    worldName: 'Vaporwave / Las Vegas',
    lore: 'Recuperado em meio a estruturas holográficas, separa a percepção real da distorção sintética.'
  },
  {
    id: 'FRAG_EQUILIBRIO',
    worldId: 'W7',
    name: 'Fragmento do Equilíbrio',
    worldName: 'Natal / Nova York Futurista',
    lore: 'Último dos sete fragmentos; reunido aos demais, abre o acesso direto ao Núcleo da Eternidade e ao Arquiteto.'
  }
]);

export function getItemCategoryDef(kind) {
  return ITEM_CATEGORIES[kind] || ITEM_CATEGORIES.heal;
}
