import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { MULTI_FRAME_SPRITE_SHEETS, drawSheetFrame, drawTiledPlatformClip } from '../../src/rendering/SpriteSheetRegistry.js';
import { DestructibleAndChestSystem } from '../../src/gameplay/world/DestructibleAndChestSystem.js';

const ROOT = process.cwd();

test('Todas as 9 novas spritesheets multi-frame PNG e seus 9 atlas JSON existem nas novas pastas organizadas', () => {
  const expectedFiles = [
    'assets/sprites/objects/interactables_anim.png',
    'assets/sprites/objects/interactables-anim-atlas.json',
    'assets/sprites/objects/entities_world_anim.png',
    'assets/sprites/objects/entities-world-anim-atlas.json',
    'assets/sprites/objects/world_decor_anim.png',
    'assets/sprites/objects/world-decor-anim-atlas.json',
    'assets/sprites/objects/world_props_anim.png',
    'assets/sprites/objects/world-props-anim-atlas.json',
    'assets/sprites/platforms/special_platforms.png',
    'assets/sprites/platforms/special-platforms-atlas.json',
    'assets/sprites/hazards/hazards_and_doors.png',
    'assets/sprites/hazards/hazards-doors-atlas.json',
    'assets/sprites/weapons/weapons_and_projectiles.png',
    'assets/sprites/weapons/weapons-projectiles-atlas.json',
    'assets/sprites/npcs/ambient_npcs_and_fauna.png',
    'assets/sprites/npcs/ambient-npcs-atlas.json',
    'assets/sprites/vfx/particles_and_vfx.png',
    'assets/sprites/vfx/vfx-atlas.json'
  ];
  for (const rel of expectedFiles) {
    const full = path.join(ROOT, rel);
    assert.equal(fs.existsSync(full), true, `Arquivo PNG/JSON ausente: ${rel}`);
    assert.ok(fs.statSync(full).size > 100, `Arquivo vazio: ${rel}`);
  }
  assert.equal(Object.keys(MULTI_FRAME_SPRITE_SHEETS).length, 9);
});

test('SpriteSheetRegistry e DestructibleAndChestSystem selecionam quadros multi-frame das novas folhas PNG', () => {
  const calls = [];
  const fakeCtx = {
    save() {}, restore() {}, translate() {}, scale() {},
    drawImage(_img, sx, sy, sw, sh, dx, dy, dw, dh) {
      calls.push({ sx, sy, sw, sh, dx, dy, dw, dh });
    },
    beginPath() {}, arc() {}, stroke() {}, moveTo() {}, lineTo() {}, setLineDash() {}, fillRect() {}
  };
  const fakeImg = { width: 384, height: 384 }; // grade 6×6 de quadros 64px (frame = largura real / colunas desde o rc62)
  const fakeAssets = {
    get: (id) => {
      if (id === 'interactables_anim_atlas') return { cols: 6, rows: 6, clips: ['chest_closed', 'chest_open', 'crate_intact', 'crate_damaged', 'relay_off', 'relay_on'] };
      return fakeImg;
    }
  };

  assert.equal(drawSheetFrame(fakeCtx, fakeAssets, 'weapons_and_projectiles', 3, 2, 10, 20, 32, 32), true);
  assert.equal(calls.at(-1).sx, 3 * 64 + 0.5); // +0.5 = inset anti-vazamento entre quadros
  assert.equal(calls.at(-1).sy, 2 * 64 + 0.5);

  assert.equal(drawTiledPlatformClip(fakeCtx, fakeAssets, 4, 5, 0, 100, 96, 16), true);
  assert.ok(Math.abs(calls.at(-1).sy - (4 * 64 + 64 * 0.20)) < 1e-6); // faixa vertical da linha 4 (conveyor) em PLATFORM_ROW_BANDS

  const sys = new DestructibleAndChestSystem();
  sys.chests.push({ id: 'c1', x: 50, y: 100, w: 32, h: 28, opened: true, openAnim: 0.75 });
  const cam = { isVisible: () => true };
  sys.render(fakeCtx, cam, 1.2, fakeAssets);
  assert.equal(calls.at(-1).sy, 64.5, 'chest_open deve renderizar linha 1 de interactables_anim.png');
  assert.equal(calls.at(-1).sx, 4 * 64 + 0.5, 'openAnim 0.75 deve selecionar quadro 4 de abertura do baú');
});
