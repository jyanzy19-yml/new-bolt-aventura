import test from 'node:test';
import assert from 'node:assert/strict';
import { drawDarkFantasyAutoTiledSolid } from '../../src/worlds/dark_fantasy/DarkFantasyTilesetRenderer.js';

test('RC80 Tiles: Auto-tiler recorta corretamente a quina direita em larguras não-múltiplas de 64 e usa acabamento em lajes finas', () => {
  const calls = [];
  const rects = [];
  const ctx = {
    fillStyle: '',
    drawImage(_img, sx, sy, sw, sh, dx, dy) { calls.push({ sx, sy, sw, sh, dx, dy }); },
    fillRect(x, y, w, h) { rects.push({ x, y, w, h }); }
  };
  const assets = { get: () => ({ width: 256, height: 256 }) };
  const s = { x: 0, y: 400, w: 220, h: 192 };
  drawDarkFantasyAutoTiledSolid(ctx, s, assets, [s], { x: 0, y: 200, width: 960, height: 540 }, 'W4-L6');

  const rightCorner = calls.find((c) => c.dx === 192 && c.dy === 400);
  assert.ok(rightCorner, 'Quina superior direita deve ser desenhada em dx=192');
  assert.equal(rightCorner.sw, 28);
  assert.equal(rightCorner.sx, 64 + (64 - 28), 'Quina direita parcial deve amostrar a borda DIREITA do tile (sx=100)');

  const rightWall = calls.find((c) => c.dx === 192 && c.dy === 464);
  assert.ok(rightWall, 'Parede direita deve ser desenhada em dx=192, dy=464');
  assert.equal(rightWall.sx, 192 + (64 - 28), 'Parede direita parcial deve amostrar a borda DIREITA do tile (sx=228)');

  const slab = { x: 100, y: 240, w: 256, h: 36 };
  drawDarkFantasyAutoTiledSolid(ctx, slab, assets, [slab], { x: 0, y: 100, width: 960, height: 540 }, 'W4-L1');
  assert.ok(rects.some((r) => r.y === 240 + 36 - 3 && r.h === 3), 'Laje fina deve receber acabamento inferior de 3px');
});
