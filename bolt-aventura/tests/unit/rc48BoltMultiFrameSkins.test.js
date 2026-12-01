import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { COSMETICS } from '../../src/gameplay/player/Cosmetics.js';
import { ANIMATION_PIPELINE_SPECS, BOLT_SKIN_PREVIEW_MOVEMENTS } from '../../src/animation/AnimationCatalog.js';
import { BoltAnimator } from '../../src/animation/BoltAnimator.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { AssetLoader, SKIN_SPRITESHEET_MAP } from '../../src/core/AssetLoader.js';
import { drawBoltCharacter } from '../../src/rendering/CharacterArt.js';

const ROOT = process.cwd();

test('Existem exatamente 9 spritesheets individuais em assets/sprites/skins/ e atlas compartilhado com os 10 movimentos', () => {
  assert.equal(COSMETICS.length, 9);
  assert.equal(BOLT_SKIN_PREVIEW_MOVEMENTS.length, 10);

  const atlasPath = path.join(ROOT, 'assets/sprites/bolt-skins-atlas.json');
  assert.equal(fs.existsSync(atlasPath), true);
  const atlas = JSON.parse(fs.readFileSync(atlasPath, 'utf8'));
  assert.equal(atlas.frameWidth, 96);
  assert.equal(atlas.frameHeight, 128);
  assert.equal(atlas.cols, 8);
  assert.equal(atlas.rows, 11);

  for (const skin of COSMETICS) {
    const pngPath = path.join(ROOT, `assets/sprites/skins/${skin.id}.png`);
    assert.equal(fs.existsSync(pngPath), true, `Spritesheet ausente: ${pngPath}`);
    assert.ok(fs.statSync(pngPath).size > 50000, `Spritesheet muito pequena: ${pngPath}`);
    assert.ok(SKIN_SPRITESHEET_MAP[skin.id], `Entrada ausente em SKIN_SPRITESHEET_MAP: ${skin.id}`);
  }

  assert.equal(atlas.clips.idle.cols.length + atlas.clips.decel.cols.length, 6);
  assert.equal(atlas.clips.run.cols.length, 6);
  assert.equal(atlas.clips.run_shoot.cols.length, 6);
  assert.equal(atlas.clips.jump.cols.length, 5);
  assert.equal(atlas.clips.double_jump.cols.length, 6);
  assert.equal(atlas.clips.fall.cols.length, 4);
  assert.equal(atlas.clips.land.cols.length, 4);
  assert.equal(atlas.clips.air_control.cols.length, 4);
  assert.equal(atlas.clips.dash.cols.length, 5);
  assert.equal(atlas.clips.wall_slide.cols.length + atlas.clips.wall_jump.cols.length, 6);
});

test('BoltAnimator sincroniza passo das pernas entre run e run_shoot e suporta air_control (avanço e inversão)', () => {
  const anim = new BoltAnimator();
  const bolt = new BoltController(100, 400);
  bolt.onGround = true;
  bolt.vx = 240;
  bolt.facing = 1;

  for (let i = 0; i < 16; i++) anim.update(1 / 60, bolt, 1);
  assert.equal(anim.state, 'run');
  const frameBeforeShoot = anim.getFrameRect().col;
  assert.ok(frameBeforeShoot > 0, 'Ciclo de corrida deve avançar além do quadro 0');

  bolt.recoilTimer = 0.2;
  anim.update(1 / 60, bolt, 1);
  assert.equal(anim.state, 'run_shoot');
  const shootRect = anim.getFrameRect();
  assert.equal(shootRect.row, 2);
  assert.ok(Math.abs(shootRect.col - frameBeforeShoot) <= 1, 'run_shoot deve preservar o passo das pernas sem resetar para 0');

  bolt.onGround = false;
  bolt.recoilTimer = 0;
  bolt.vx = 180;
  bolt.vy = 20;
  anim.update(1 / 60, bolt, -1);
  assert.equal(anim.state, 'air_control');
  assert.equal(anim.airControlMode, 'reverse');
  const airRevRect = anim.getFrameRect();
  assert.equal(airRevRect.row, 7);
  assert.ok([2, 3].includes(airRevRect.col));

  anim.update(1 / 60, bolt, 1);
  assert.equal(anim.state, 'air_control');
  assert.equal(anim.airControlMode, 'forward');
  assert.ok([0, 1].includes(anim.getFrameRect().col));
});

test('AssetLoader carrega sob demanda apenas a skin ativa e descarrega a anterior da memória', async () => {
  const loader = new AssetLoader();
  loader.manifest = {
    version: '1.0.0-rc48',
    core: [],
    worlds: {},
    skins: SKIN_SPRITESHEET_MAP,
    cutscenes: [],
    audio: []
  };
  loader._loadImage = async (id, src) => {
    const fakeImg = { id, src, width: 768, height: 1408, complete: true, naturalWidth: 768 };
    loader.cache.set(id, fakeImg);
    return fakeImg;
  };
  loader._loadItem = async (item) => {
    if (loader.cache.has(item.id)) return loader.cache.get(item.id);
    return loader._loadImage(item.id, item.src);
  };

  await loader.loadSkinSpritesheet('bolt_original');
  assert.equal(loader.activeSkinId, 'bolt_original');
  assert.equal(loader.has('bolt_skin_bolt_original'), true);
  assert.equal(loader.getMemoryFootprintSummary().skinEntries, 1);

  await loader.loadSkinSpritesheet('skin_w4_dark');
  assert.equal(loader.activeSkinId, 'skin_w4_dark');
  assert.equal(loader.has('bolt_skin_skin_w4_dark'), true);
  assert.equal(loader.has('bolt_skin_bolt_original'), false, 'Skin anterior deve ser descarregada ao trocar de skin');
  assert.equal(loader.getMemoryFootprintSummary().skinEntries, 1);

  const atlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/bolt-skins-atlas.json'), 'utf8'));
  loader.cache.set('bolt_skins_atlas', atlas);
  const drawCalls = [];
  const fakeCtx = {
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    beginPath() {}, moveTo() {}, lineTo() {}, arc() {}, ellipse() {}, stroke() {}, fill() {}, fillRect() {},
    drawImage(img, sx, sy, sw, sh) { drawCalls.push({ id: img.id, sx, sy, sw, sh }); }
  };
  const bolt = new BoltController(100, 400);
  bolt.onGround = true;
  bolt.vx = 220;
  bolt.animator.update(1 / 60, bolt, 1);
  drawBoltCharacter(fakeCtx, bolt, 'skin_w4_dark', null, 1, loader, true);
  assert.equal(drawCalls.length, 1);
  assert.equal(drawCalls[0].id, 'bolt_skin_skin_w4_dark');
  assert.equal(drawCalls[0].sy, ANIMATION_PIPELINE_SPECS.bolt.states.run.row * 128);
});
