import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../../core/constants.js';

/**
 * Sistema leve de VFX Ambientais Exclusivos por Nível dos 12 Reinos do Universo 4 (Dark Fantasy).
 * Zero alocação de memória no loop de renderização (posições determinísticas por tempo e índice)
 * e respeito estrito ao modo `reduceEffects` para 60 FPS estáveis no Android.
 */
export const W4_BIOME_AMBIENT_VFX = Object.freeze({
  'W4-L1':  { kind: 'lantern_dust',    color: '#fbbf24', altColor: '#38bdf8', count: 16, vx: 12,  vy: -14, size: 2 },
  'W4-L2':  { kind: 'crystal_leaves',  color: '#34d399', altColor: '#38bdf8', count: 22, vx: -18, vy: 22,  size: 3 },
  'W4-L3':  { kind: 'mineral_sparks',  color: '#2dd4bf', altColor: '#a78bfa', count: 18, vx: 6,   vy: -10, size: 2 },
  'W4-L4':  { kind: 'water_mist',      color: '#67e8f9', altColor: '#e0f2fe', count: 20, vx: -14, vy: 18,  size: 2 },
  'W4-L5':  { kind: 'arcane_glyphs',   color: '#60a5fa', altColor: '#fde047', count: 18, vx: 4,   vy: -16, size: 3 },
  'W4-L6':  { kind: 'sunset_petals',   color: '#fb7185', altColor: '#fde047', count: 22, vx: -20, vy: 14,  size: 3 },
  'W4-L7':  { kind: 'alpine_snow',     color: '#93c5fd', altColor: '#34d399', count: 26, vx: -20, vy: 22,  size: 2 },
  'W4-L8':  { kind: 'forge_embers',    color: '#fb923c', altColor: '#fde047', count: 26, vx: 16,  vy: -38, size: 2 },
  'W4-L9':  { kind: 'twilight_ash',    color: '#c084fc', altColor: '#fda4af', count: 22, vx: -22, vy: 16,  size: 2 },
  'W4-L10': { kind: 'dream_stardust',  color: '#38bdf8', altColor: '#fde047', count: 26, vx: 10,  vy: -20, size: 3 },
  'W4-L11': { kind: 'dragon_cinders',  color: '#f97316', altColor: '#34d399', count: 24, vx: -18, vy: -28, size: 2 },
  'W4-L12': { kind: 'eclipse_wisps',   color: '#a855f7', altColor: '#22d3ee', count: 24, vx: -8,  vy: -24, size: 3 }
});

export function getDarkFantasyAmbientVfx(levelId = 'W4-L1') {
  return W4_BIOME_AMBIENT_VFX[levelId] || W4_BIOME_AMBIENT_VFX['W4-L1'];
}

export function renderDarkFantasyAmbientVfx(ctx, camera, time, levelId = 'W4-L1', reduceEffects = false) {
  if (!ctx || typeof ctx.fillRect !== 'function') return 0;
  const spec = getDarkFantasyAmbientVfx(levelId);
  const count = reduceEffects ? Math.max(4, Math.floor(spec.count * 0.35)) : spec.count;
  const t = time || 0;
  const cx = (camera?.x || 0) * 0.35;
  const cy = (camera?.y || 0) * 0.25;

  ctx.save();
  for (let i = 0; i < count; i++) {
    const seedX = (i * 197 + 43) % LOGICAL_WIDTH;
    const seedY = (i * 113 + 29) % LOGICAL_HEIGHT;
    const sway = Math.sin(t * (1.4 + (i % 4) * 0.35) + i * 1.7) * 14;
    const px = (((seedX + t * spec.vx + sway - cx) % LOGICAL_WIDTH) + LOGICAL_WIDTH) % LOGICAL_WIDTH;
    const py = (((seedY + t * spec.vy - cy) % LOGICAL_HEIGHT) + LOGICAL_HEIGHT) % LOGICAL_HEIGHT;
    const pulse = 0.42 + 0.46 * (0.5 + 0.5 * Math.sin(t * 3.2 + i * 2.1));
    ctx.globalAlpha = pulse;
    ctx.fillStyle = (i % 3 === 0) ? spec.altColor : spec.color;
    const sz = (i % 4 === 0) ? spec.size + 1 : spec.size;
    ctx.fillRect(Math.round(px), Math.round(py), sz, sz);
  }
  ctx.restore();
  return count;
}
