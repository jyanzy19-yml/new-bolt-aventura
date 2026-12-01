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

test('bolt-skins-atlas.json e AnimationCatalog suportam corrida 6-frames, wall_slide, wall_jump, decel e land', () => {
  const skinsAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/bolt-skins-atlas.json'), 'utf8'));
  assert.equal(skinsAtlas.skins.length, 9);
  for (const required of ['idle', 'decel', 'run', 'run_shoot', 'jump', 'double_jump', 'fall', 'land', 'air_control', 'dash', 'wall_slide', 'wall_jump']) {
    assert.ok(skinsAtlas.clips[required], `Clipe obrigatório ausente em bolt-skins-atlas.json: ${required}`);
  }
  assert.equal(ANIMATION_PIPELINE_SPECS.bolt.states.run.cols.length, 6);

  const anim = new BoltAnimator();
  const bolt = new BoltController(100, 300);
  bolt.isWallSliding = true;
  bolt.onGround = false;
  anim.update(1 / 60, bolt, 1);
  assert.equal(anim.state, 'wall_slide');
  assert.equal(anim.getFrameRect(skinsAtlas).row, 9);

  bolt.isWallSliding = false;
  bolt.state = 'wall_jump';
  bolt.vy = -300;
  anim.update(1 / 60, bolt, -1);
  assert.equal(anim.state, 'wall_jump');
  assert.equal(anim.getFrameRect(skinsAtlas).col, 3);
});

test('enemies-atlas.json e enemies-expanded-atlas.json possuem 16 quadros multi-frame e CharacterArt os seleciona', () => {
  const baseAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/enemies-atlas.json'), 'utf8'));
  const expAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/enemies-expanded-atlas.json'), 'utf8'));
  assert.equal(baseAtlas.frames.length, 16);
  assert.equal(expAtlas.frames.length, 16);

  const drawnCols = [];
  const fakeCtx = {
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    drawImage(_img, sx) { drawnCols.push(sx / 96); },
    fillRect() {}, fillText() {}, beginPath() {}, arc() {}, stroke() {}
  };
  const fakeAssets = {
    get: (k) => {
      if (k === 'enemies_atlas') return baseAtlas;
      if (k === 'enemies_w1') return { width: 1536, height: 480 };
      return null;
    }
  };

  const enemy = new EnemyEntity({ id: 'en_anim', archetypeId: 'w1_patrol_bot', x: 200, y: 400 });
  enemy.onGround = true;
  enemy.vx = 95;
  enemy.animator.update(1 / 60, enemy);
  drawEnemyCharacter(fakeCtx, enemy, fakeAssets);
  assert.ok([3, 4, 5, 6].includes(drawnCols.at(-1)), `Esperado quadro run (3..6), obtido col ${drawnCols.at(-1)}`);

  enemy.staggerTimer = 0.1;
  drawEnemyCharacter(fakeCtx, enemy, fakeAssets);
  assert.equal(drawnCols.at(-1), 15, 'Estado hurt/stagger deve usar quadro hurt (col 15)');
});
