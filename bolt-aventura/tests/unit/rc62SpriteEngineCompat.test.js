import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MULTI_FRAME_SPRITE_SHEETS,
  resolveSheetFrameMetrics,
  drawSheetFrame,
  drawTiledPlatformClip
} from '../../src/rendering/SpriteSheetRegistry.js';

test('SpriteSheetRegistry calcula dimensões dinamicamente para folhas 1x e 2x com proteção anti-vazamento (inset)', () => {
  const spec = MULTI_FRAME_SPRITE_SHEETS.weapons_and_projectiles;
  const m1 = resolveSheetFrameMetrics({ width: 384, height: 384 }, spec);
  assert.equal(m1.fw, 64);
  assert.equal(m1.fh, 64);
  assert.equal(m1.inset, 0.5);

  const m2 = resolveSheetFrameMetrics({ width: 768, height: 768 }, spec);
  assert.equal(m2.fw, 128);
  assert.equal(m2.fh, 128);
  assert.equal(m2.inset, 0.5);
});

test('drawSheetFrame arredonda coordenadas de destino e aplica recorte seguro sem vazamento de bordas', () => {
  const calls = [];
  const ctx = { drawImage: (...args) => calls.push(args), save() {}, restore() {}, translate() {}, scale() {} };
  const assets = { get: () => ({ width: 384, height: 256 }) };
  assert.equal(drawSheetFrame(ctx, assets, 'particles_and_vfx', 2, 1, 10.4, 20.6, 32.3, 32.7), true);
  assert.equal(calls.length, 1);
  const [, sx, sy, sw, sh, dx, dy, dw, dh] = calls[0];
  assert.equal(sx, 128.5);
  assert.equal(sy, 64.5);
  assert.equal(sw, 63);
  assert.equal(sh, 63);
  assert.equal(dx, 10);
  assert.equal(dy, 21);
  assert.equal(dw, 32);
  assert.equal(dh, 33);
});

test('drawTiledPlatformClip centraliza molas (bounce) sem esticar lateralmente e preserva altura de propulsores/gelo', () => {
  const calls = [];
  const ctx = { drawImage: (...args) => calls.push(args) };
  const assets = { get: () => ({ width: 512, height: 384 }) };

  // Bounce pad (row 5, col 5) deve fazer exatamente 1 drawImage proporcional centralizado
  assert.equal(drawTiledPlatformClip(ctx, assets, 5, 5, 200, 400, 62, 14), true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][7], calls[0][8], 'Mola impulsora deve manter proporção 1:1 sem distorção lateral');

  // Moving platform (row 1, col 0) preserva altura expandida dos propulsores (extraH = 14)
  calls.length = 0;
  assert.equal(drawTiledPlatformClip(ctx, assets, 1, 0, 100, 300, 110, 16), true);
  assert.ok(calls.length >= 2);
  assert.equal(calls[0][8], 30, 'Plataforma móvel deve preservar espaço vertical dos propulsores');
});
