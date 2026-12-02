import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { drawTexturedSolid } from '../../src/rendering/WorldArt.js';

const ROOT = process.cwd();

test('drawTexturedSolid desenha base estrutural opaca e oculta marcadores de wall-jump em emendas subterrâneas', () => {
  const fillRects = [];
  const drawImages = [];
  const fakeCtx = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    globalAlpha: 1,
    save() {},
    restore() {},
    fillRect(x, y, w, h) { fillRects.push({ x, y, w, h, color: this.fillStyle, alpha: this.globalAlpha }); },
    strokeRect() {},
    drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh) { drawImages.push({ sx, sy, sw, sh, dx, dy, dw, dh }); }
  };
  const fakeAssets = { get: (k) => (k === 'world_tiles' ? { width: 512, height: 192 } : null) };
  const theme = { id: 'W4', platformDark: '#160d26', platformFill: '#24143a', platformTop: '#a855f7', accent: '#c084fc' };

  const s1 = { x: 0, y: 592, w: 416, h: 328 };
  const s2 = { x: 416, y: 547, w: 260, h: 373 };
  drawTexturedSolid(fakeCtx, s1, theme, fakeAssets, [s1, s2]);

  // Base opaca estrutural desenhada antes dos tiles
  assert.ok(fillRects.some((r) => r.x === 0 && r.y === 599 && r.w === 416 && r.h === 321), 'Base estrutural opaca deve ser desenhada atrás dos tiles');
  // Tiles da linha 2 (subsolo, sy=128) desenhados abaixo de y+64
  assert.ok(drawImages.some((d) => d.sx === 192 && d.sy === 128), 'Subsolo de W4 deve usar coluna 3, linha 2 (sy=128)');
  // Nenhum marcador de wall-jump deve ser desenhado na emenda interna (x=416) ou borda esquerda (x=0)
  const markers = fillRects.filter((r) => r.w === 2.5 && r.h === 10);
  assert.equal(markers.length, 0, 'Emendas subterrâneas entre degraus não devem desenhar marcadores de wall-jump');
});

test('CanvasRenderer ignora barreiras invisíveis de borda do mapa e layout.css não trunca objetivo do HUD', () => {
  const cr = fs.readFileSync(path.join(ROOT, 'src/rendering/CanvasRenderer.js'), 'utf8');
  assert.ok(cr.includes('isOuterBoundaryWall'), 'CanvasRenderer deve omitir barreiras invisíveis das extremidades do mapa');
  const css = fs.readFileSync(path.join(ROOT, 'styles/layout.css'), 'utf8');
  assert.ok(css.includes('width: clamp(185px, 28vw, 300px)'), 'HUD superior central deve acomodar objetivo completo');
});
