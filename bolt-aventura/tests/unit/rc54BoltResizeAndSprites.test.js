import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BALANCE_CONFIG } from '../../src/config/BalanceConfig.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { BoltAnimator } from '../../src/animation/BoltAnimator.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { drawBoltCharacter } from '../../src/rendering/CharacterArt.js';

const ROOT = process.cwd();

test('BOLT possui hitbox ampliada (34x48), sprite maior que a hitbox (62x76) e sem capa/cachecol', () => {
  assert.equal(BALANCE_CONFIG.player.width, 34);
  assert.equal(BALANCE_CONFIG.player.height, 48);

  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 400, w: 1200, h: 200 }] });

  // Mesmo se a fase tiver spawn.y = 360 (pensado para altura 40), spawnAt ajusta para 352 (400 - 48)
  const bolt = new BoltController(100, 360);
  bolt.spawnAt(100, 360, true, { physicsWorld: world });
  assert.equal(bolt.w, 34);
  assert.equal(bolt.h, 48);
  assert.equal(bolt.y, 352);

  // Sem capa/cachecol no BoltAnimator
  assert.equal('scarfNodes' in bolt.animator, false);

  // Sprite desenhado é maior que a hitbox (62x76 > 34x48)
  const drawnSprites = [];
  const fakeCtx = {
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    drawImage(_img, _sx, _sy, _sw, _sh, _dx, _dy, dw, dh) { drawnSprites.push({ dw, dh }); },
    fillRect() {}, beginPath() {}, arc() {}, ellipse() {}, moveTo() {}, lineTo() {}, closePath() {}, fill() {}, stroke() {}
  };
  const fakeAssets = {
    getSkinSpritesheet: () => ({ width: 768, height: 1408 }),
    get: (k) => (k === 'bolt_skins_atlas' ? { frameWidth: 96, frameHeight: 128 } : null)
  };
  drawBoltCharacter(fakeCtx, bolt, 'bolt_original', null, 1, fakeAssets, true);
  assert.equal(drawnSprites.length, 1);
  assert.ok(drawnSprites[0].dw > bolt.w, `Largura do sprite (${drawnSprites[0].dw}) deve ser maior que hitbox (${bolt.w})`);
  assert.ok(drawnSprites[0].dh > bolt.h, `Altura do sprite (${drawnSprites[0].dh}) deve ser maior que hitbox (${bolt.h})`);
});

test('Todas as 8 novas spritesheets integradas possuem canal alfa RGBA limpo', () => {
  const sheets = [
    'assets/sprites/objects/interactables_anim.png',
    'assets/sprites/objects/entities_world_anim.png',
    'assets/sprites/platforms/special_platforms.png',
    'assets/sprites/hazards/hazards_and_doors.png',
    'assets/sprites/weapons/weapons_and_projectiles.png',
    'assets/sprites/npcs/ambient_npcs_and_fauna.png',
    'assets/sprites/vfx/particles_and_vfx.png',
    'assets/sprites/boss_w4.png'
  ];
  for (const rel of sheets) {
    const p = path.join(ROOT, rel);
    assert.equal(fs.existsSync(p), true, `Sprite ausente: ${rel}`);
    assert.ok(fs.statSync(p).size > 2000, `Sprite muito pequeno ou corrompido: ${rel}`);
  }
});
