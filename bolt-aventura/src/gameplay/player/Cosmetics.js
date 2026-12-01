// 9 cosmetic appearances per Bible: Original BOLT + 7 World themes + 1 Secret Legendary.
// Strictly visual — ZERO effect on hitbox, physics, speed, Dash, or damage.
export const COSMETICS = Object.freeze([
  {
    id: 'bolt_original',
    name: 'BOLT Original',
    unlockHint: 'Disponível desde o início',
    worldId: null,
    body: '#dce8ff',
    trim: '#00e5ff',
    visor: '#00e5ff',
    accent: '#ffca28'
  },
  {
    id: 'skin_w1_cybercore',
    name: 'Núcleo Cybercore',
    unlockHint: 'Conclua o Mundo 1 (Cybercore)',
    worldId: 'W1',
    body: '#1e2c48',
    trim: '#00f5d4',
    visor: '#00f5d4',
    accent: '#7c4dff'
  },
  {
    id: 'skin_w2_egito',
    name: 'Faraó Solar',
    unlockHint: 'Conclua o Mundo 2 (Egito Futurista)',
    worldId: 'W2',
    body: '#f5d27a',
    trim: '#00c2ff',
    visor: '#38ef7d',
    accent: '#d97706'
  },
  {
    id: 'skin_w3_segredos',
    name: 'Detetive Sombra',
    unlockHint: 'Conclua o Mundo 3 (Cidade dos Segredos)',
    worldId: 'W3',
    body: '#334155',
    trim: '#f59e0b',
    visor: '#fbbf24',
    accent: '#e2e8f0'
  },
  {
    id: 'skin_w4_dark',
    name: 'Guardião do Vitral Lunar',
    unlockHint: 'Conclua o Mundo 4 (Dark Fantasy)',
    worldId: 'W4',
    body: '#94a3b8',
    trim: '#a855f7',
    visor: '#00e5ff',
    accent: '#e11d48'
  },
  {
    id: 'skin_w5_medieval',
    name: 'Cavaleiro Medieval',
    unlockHint: 'Conclua o Mundo 5 (Reino Medieval do Pôr do Sol)',
    worldId: 'W5',
    body: '#cbd5e1',
    trim: '#fbbf24',
    visor: '#38bdf8',
    accent: '#ef4444'
  },
  {
    id: 'skin_w6_vaporwave',
    name: 'Miragem Neon',
    unlockHint: 'Conclua o Mundo 6 (Vaporwave / Las Vegas)',
    worldId: 'W6',
    body: '#ff4ecd',
    trim: '#00f0ff',
    visor: '#fffb00',
    accent: '#9b5de5'
  },
  {
    id: 'skin_w7_natal',
    name: 'Guardião do Equilíbrio',
    unlockHint: 'Conclua o Mundo 7 (Natal / Nova York Futurista)',
    worldId: 'W7',
    body: '#e63946',
    trim: '#f8fafc',
    visor: '#38bdf8',
    accent: '#2ec4b6'
  },
  {
    id: 'skin_legendary_eternity',
    name: 'Unidade Infinita (Secreta)',
    unlockHint: 'Reúna os 7 Fragmentos e derrote o Arquiteto',
    worldId: 'SECRET',
    body: '#161622',
    trim: '#8b5cf6',
    visor: '#00e5ff',
    accent: '#f8fafc'
  }
]);

export function getCosmeticById(id) {
  return COSMETICS.find((c) => c.id === id) || COSMETICS[0];
}
