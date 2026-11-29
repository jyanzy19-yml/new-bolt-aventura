import { describe, expect, it } from 'vitest';
import { CanvasRenderer } from '../../src/rendering/canvas-renderer.js';
import { DEFAULT_BOLT_PALETTE } from '../../src/rendering/bolt-palette.js';

function contextRecorder() {
  let fillStyle = '';
  const fills = [];
  return {
    fills,
    set fillStyle(value) { fillStyle = value; },
    get fillStyle() { return fillStyle; },
    fillRect(...rect) { fills.push({ color: fillStyle, rect }); },
  };
}

const player = {
  x: 10, y: 20, grounded: true, facing: 1,
};

describe('CanvasRenderer cosmetic palette', () => {
  it('uses the default Bolt palette when no cosmetic is selected', () => {
    const ctx = contextRecorder();
    CanvasRenderer.prototype.drawBolt.call({}, ctx, player, 0);
    expect(ctx.fills.map((item) => item.color)).toEqual([
      DEFAULT_BOLT_PALETTE.body,
      DEFAULT_BOLT_PALETTE.head,
      DEFAULT_BOLT_PALETTE.eye,
      DEFAULT_BOLT_PALETTE.core,
      DEFAULT_BOLT_PALETTE.feet,
      DEFAULT_BOLT_PALETTE.feet,
    ]);
  });

  it('uses the selected palette for every Bolt visual component', () => {
    const palette = { body: '#111111', head: '#222222', eye: '#333333', core: '#444444', feet: '#555555' };
    const ctx = contextRecorder();
    CanvasRenderer.prototype.drawBolt.call({}, ctx, { ...player, cosmeticPalette: palette }, 0);
    expect(ctx.fills.map((item) => item.color)).toEqual([
      palette.body, palette.head, palette.eye, palette.core, palette.feet, palette.feet,
    ]);
  });
});
