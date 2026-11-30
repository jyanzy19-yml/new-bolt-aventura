import test from 'node:test';
import assert from 'node:assert/strict';
import { CanvasRenderer } from '../../src/rendering/CanvasRenderer.js';

// Regressão rc18: `new CanvasRenderer()` lançava "ctx is not defined" e o jogo inteiro não iniciava.
test('CanvasRenderer constructs with a 2D context and disables image smoothing (boot regression)', () => {
  const ctx = { imageSmoothingEnabled: true, setTransform() {} };
  const canvas = { getContext: () => ctx, style: {}, width: 0, height: 0, parentElement: null };
  const renderer = new CanvasRenderer(canvas);
  assert.equal(renderer.ctx, ctx);
  assert.equal(ctx.imageSmoothingEnabled, false, 'pixel art exige imageSmoothingEnabled=false');
});
