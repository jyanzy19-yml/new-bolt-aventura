import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ANIMATION_PIPELINE_SPECS } from '../../src/animation/AnimationCatalog.js';
import { BoltAnimator } from '../../src/animation/BoltAnimator.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { drawEnemyCharacter } from '../../src/rendering/CharacterArt.js';

const ROOT = process.cwd();

test('bolt-atlas.json e AnimationCatalog possuem 20 quadros fluidos (corrida 6-frames, wall_slide, wall_jump, decel, land, idle2)', () => {
  const boltAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/bolt-atlas.json'), 'utf8'));
  assert.equal(boltAtlas.frames.length, 20);
  assert.equal(boltAtlas.skins.length, 9);
  for (const required of ['idle2', 'run2', 'run3', 'run4', 'run5', 'decel', 'land', 'wall_slide', 'wall_jump']) {
    assert.ok(boltAtlas.frames.includes(required), `Quadro obrigatório ausente em bolt-atlas.json: ${required}`);
  }
  assert.equal(ANIMATION_PIPELINE_SPECS.bolt.states.run.frames.length, 6, 'Corrida de BOLT deve possuir ciclo de 6 quadros');

  const anim = new BoltAnimator();
  const bolt = new BoltController(100, 300);
  bolt.isWallSliding = true;
  bolt.onGround = false;
  anim.update(1 / 60, bolt, 1);
  assert.equal(anim.state, 'wall_slide');
  assert.equal(anim.getSpriteFrameName(boltAtlas.frames), 'wall_slide');

  bolt.isWallSliding = false;
  bolt.state = 'wall_jump';
  bolt.vy = -300;
  anim.update(1 / 60, bolt, -1);
  assert.equal(anim.state, 'wall_jump');
  assert.equal(anim.getSpriteFrameName(boltAtlas.frames), 'wall_jump');
});

test('enemies-atlas.json e enemies-expanded-atlas.json possuem 8 quadros fluidos (idle0/1, walk0/1/2, telegraph, attack, hurt) e CharacterArt os seleciona', () => {
  const baseAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/enemies-atlas.json'), 'utf8'));
  const expAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/enemies-expanded-atlas.json'), 'utf8'));
  const expected = ['idle0', 'idle1', 'walk0', 'walk1', 'walk2', 'telegraph', 'attack', 'hurt'];
  assert.deepEqual(baseAtlas.frames, expected);
  assert.deepEqual(expAtlas.frames, expected);

  const drawnCols = [];
  const fakeCtx = {
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    drawImage(_img, sx) { drawnCols.push(sx / 96); },
    fillRect() {}, fillText() {}, beginPath() {}, arc() {}, stroke() {}
  };
  const fakeAssets = {
    get: (k) => {
      if (k === 'enemies_atlas') return baseAtlas;
      if (k === 'enemies_w1') return { width: 768, height: 480 };
      return null;
    }
  };

  const enemy = new EnemyEntity({ id: 'en_anim', archetypeId: 'w1_patrol_bot', x: 200, y: 400 });
  // Estado caminhando -> usa walk0/walk1/walk2 (cols 2..4)
  enemy.vx = 95;
  enemy.animTime = 0.01;
  drawEnemyCharacter(fakeCtx, enemy, fakeAssets);
  assert.ok([2, 3, 4].includes(drawnCols.at(-1)), `Esperado quadro walk (2..4), obtido col ${drawnCols.at(-1)}`);

  // Estado hurt/stagger -> usa hurt (col 7)
  enemy.staggerTimer = 0.1;
  drawEnemyCharacter(fakeCtx, enemy, fakeAssets);
  assert.equal(drawnCols.at(-1), 7, 'Estado hurt/stagger deve usar quadro hurt (col 7)');
});
