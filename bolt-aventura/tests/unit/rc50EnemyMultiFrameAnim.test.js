import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ANIMATION_PIPELINE_SPECS } from '../../src/animation/AnimationCatalog.js';
import { EnemyAnimator } from '../../src/animation/EnemyAnimator.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { drawEnemyCharacter } from '../../src/rendering/CharacterArt.js';

const ROOT = process.cwd();

test('EnemyAnimator possui paridade completa com as animações multi-frame de BOLT (run, run_shoot, jump, fall, land, air_control, dash, wall_jump, decel)', () => {
  const states = ANIMATION_PIPELINE_SPECS.enemies.states;
  for (const st of ['idle', 'decel', 'accel', 'run', 'run_shoot', 'jump_rise', 'jump_apex', 'double_jump', 'fall', 'long_fall', 'land', 'air_control', 'dash', 'wall_slide', 'wall_jump', 'alert', 'telegraph', 'attack', 'defend', 'hurt', 'defeat']) {
    assert.ok(states[st], `Estado obrigatório ausente em ANIMATION_PIPELINE_SPECS.enemies.states: ${st}`);
    assert.ok(states[st].cols.length >= 2, `Estado ${st} deve possuir múltiplos quadros`);
  }

  const enemy = new EnemyEntity({ id: 'en_mf', archetypeId: 'w4_thorn_knight', x: 300, y: 400 });
  enemy.onGround = true;
  const anim = enemy.animator;
  assert.ok(anim instanceof EnemyAnimator);

  enemy.vx = enemy.def.speed; // velocidade de patrulha do arquétipo (acima de 1,35× vira 'dash' por design)
  for (let i = 0; i < 15; i++) anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'run');
  const phaseBeforeShoot = anim.locomotionPhase;
  assert.ok(phaseBeforeShoot > 0);

  enemy.state = 'attack';
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'run_shoot');
  assert.ok(Math.abs(anim.locomotionPhase - phaseBeforeShoot) < 0.15, 'run_shoot deve preservar fase da corrida');

  enemy.state = 'pursue';
  enemy.vx = (enemy.def.speed || 90) * 1.6;
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'dash');

  enemy.vx = 0;
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'decel');

  enemy.onGround = false;
  enemy.vy = -180;
  enemy.vx = 20;
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'jump_rise');

  enemy.vy = 10;
  enemy.vx = 80;
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'air_control');

  enemy.vy = 140;
  enemy.vx = 10;
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'fall');

  enemy.onGround = true;
  enemy.vy = 0;
  enemy.vx = 0;
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'land');

  enemy.onGround = false;
  enemy.isWallSliding = true;
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'wall_slide');

  enemy.isWallSliding = false;
  enemy.state = 'wall_jump';
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'wall_jump');

  enemy.state = 'patrol';
  enemy.onGround = true;
  enemy.telegraphing = true;
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'telegraph');

  enemy.telegraphing = false;
  enemy.state = 'defend';
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'defend');

  enemy.staggerTimer = 0.12;
  anim.update(1 / 60, enemy);
  assert.equal(anim.state, 'hurt');
});

test('Todas as 14 spritesheets de inimigos existem e drawEnemyCharacter renderiza quadros de 16 colunas', () => {
  const baseAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/enemies-atlas.json'), 'utf8'));
  const expAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/enemies-expanded-atlas.json'), 'utf8'));
  assert.equal(baseAtlas.frames.length, 16);
  assert.equal(expAtlas.frames.length, 16);

  for (let w = 1; w <= 7; w++) {
    assert.equal(fs.existsSync(path.join(ROOT, `assets/sprites/enemies_w${w}.png`)), true);
    assert.equal(fs.existsSync(path.join(ROOT, `assets/sprites/enemies_extra_w${w}.png`)), true);
  }

  const drawn = [];
  const fakeCtx = {
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    drawImage(_img, sx, sy, fw, fh) { drawn.push({ col: sx / fw, row: sy / fh, fw, fh }); },
    fillRect() {}, fillText() {}, beginPath() {}, arc() {}, stroke() {}
  };
  const fakeAssets = {
    get: (k) => {
      if (k === 'enemies_atlas') return baseAtlas;
      if (k === 'enemies_w4') return { width: 1536, height: 480 };
      return null;
    }
  };
  const enemy = new EnemyEntity({ id: 'en_w4', archetypeId: 'w4_gloom_hound', x: 100, y: 300 });
  enemy.onGround = true;
  enemy.vx = 200;
  enemy.animator.update(1 / 60, enemy);
  drawEnemyCharacter(fakeCtx, enemy, fakeAssets);
  assert.equal(drawn.length, 1);
  assert.equal(drawn[0].fw, 96);
  assert.equal(drawn[0].fh, 96);
  assert.equal(drawn[0].col, 12, 'Dash deve selecionar coluna 12');
});
