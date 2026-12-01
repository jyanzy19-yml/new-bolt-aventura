// Perfis Gráficos Centralizados (RC49): ECO, NORMAL, ALTO, ULTRA + Automático.
// Nunca altera o tamanho lógico dos pixels nem a física/balanceamento do jogo.

export const GRAPHICS_PROFILES = Object.freeze({
  eco: {
    id: 'eco',
    label: 'ECO',
    maxParticles: 65,
    maxDpr: 1.0,
    ambientFx: false,
    parallaxDetail: 'low',
    particleScale: 0.45
  },
  normal: {
    id: 'normal',
    label: 'NORMAL',
    maxParticles: 130,
    maxDpr: 1.5,
    ambientFx: true,
    parallaxDetail: 'medium',
    particleScale: 0.78
  },
  high: {
    id: 'high',
    label: 'ALTO',
    maxParticles: 210,
    maxDpr: 2.0,
    ambientFx: true,
    parallaxDetail: 'high',
    particleScale: 1.0
  },
  ultra: {
    id: 'ultra',
    label: 'ULTRA',
    maxParticles: 320,
    maxDpr: 2.5,
    ambientFx: true,
    parallaxDetail: 'ultra',
    particleScale: 1.2
  }
});

export function resolveGraphicsProfile(profileId = 'normal', autoLowSuggested = false) {
  const normalized = profileId === 'low' ? 'eco' : (profileId === 'medium' ? 'normal' : profileId);
  if (autoLowSuggested) return GRAPHICS_PROFILES.eco;
  return GRAPHICS_PROFILES[normalized] || GRAPHICS_PROFILES.normal;
}
