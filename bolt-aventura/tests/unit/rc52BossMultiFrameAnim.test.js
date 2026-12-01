import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ANIMATION_PIPELINE_SPECS } from '../../src/animation/AnimationCatalog.js';
import { BossAnimator } from '../../src/animation/BossAnimator.js';
import { BossEntity } from '../../src/gameplay/enemies/BossSystem.js';
import { drawBossCharacter } from '../../src/rendering/CharacterArt.js';

const ROOT = process.cwd();

test('BossAnimator possui 16 estados multi-frame e transiciona corretamente em combate, salto, dash, mudança de fase e vulnerabilidade', () => {
  const states = ANIMATION_PIPELINE_SPECS.bosses.states;
  for (const st of ['intro', 'idle', 'reposition', 'dash', 'jump', 'fall', 'land', 'telegraph', 'attack', 'signature_cast', 'phase_shift', 'vulnerable', 'vulnerable_recover', 'hurt', 'defeated', 'victory_pose']) {
    assert.ok(states[st], `Estado obrigatório ausente em ANIMATION_PIPELINE_SPECS.bosses.states: ${st}`);
    assert.ok(states[st].cols.length >= 2, `Estado ${st} deve possuir múltiplos quadros`);
  }

  const boss = new BossEntity('boss_w4_guardian', 500, 362, { minX: 80, maxX: 880, floorY: 440 });
  const anim = boss.animator;
  assert.ok(anim instanceof BossAnimator);

  // 1. Intro
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'intro');

  // 2. Reposition & Idle
  boss.state = 'reposition';
  boss.vx = 120;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'reposition');

  boss.state = 'idle';
  boss.vx = 0;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'idle');

  // 3. Dash
  boss.vx = 340;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'dash');

  // 4. Jump -> Fall -> Land
  boss.vx = 0;
  boss.y = 260;
  boss.vy = -300;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'jump');

  boss.vy = 220;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'fall');

  boss.y = 362;
  boss.vy = 0;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'land');

  // 5. Telegraph -> Signature Cast -> Vulnerable -> Hurt -> Phase Shift
  anim.landTimer = 0;
  boss.state = 'telegraph';
  boss.telegraphing = true;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'telegraph');

  boss.telegraphing = false;
  boss.state = 'attack';
  boss.activePattern = boss.def.signaturePattern;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'signature_cast');

  boss.state = 'vulnerable';
  boss.vulnerable = true;
  boss.stateTimer = 0.8;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'vulnerable');

  boss.stateTimer = 0.15;
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'vulnerable_recover');

  anim.triggerHurt();
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'hurt');

  anim.triggerPhaseShift();
  anim.update(1 / 60, boss);
  assert.equal(anim.state, 'phase_shift');
});

test('Todas as 8 spritesheets de chefes (3072x192) e bosses-atlas.json existem e drawBossCharacter seleciona quadros de 16 colunas', () => {
  const bAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/bosses-atlas.json'), 'utf8'));
  assert.equal(bAtlas.frames.length, 16);

  for (const key of ['boss_w1', 'boss_w2', 'boss_w3', 'boss_w4', 'boss_w5', 'boss_w6', 'boss_w7', 'boss_final']) {
    assert.equal(fs.existsSync(path.join(ROOT, `assets/sprites/${key}.png`)), true);
  }

  const drawn = [];
  const fakeCtx = {
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    drawImage(_img, sx, sy, fw, fh) { drawn.push({ col: sx / fw, sy, fw, fh }); },
    fillRect() {}, fillText() {}, beginPath() {}, arc() {}, stroke() {}, fill() {}
  };
  const fakeAssets = {
    get: (k) => {
      if (k === 'bosses_atlas') return bAtlas;
      if (k === 'boss_w4') return { width: 3072, height: 192 };
      return null;
    }
  };

  const boss = new BossEntity('boss_w4_guardian', 500, 362, { minX: 80, maxX: 880, floorY: 440 });
  boss.animator.triggerPhaseShift();
  boss.animator.update(1 / 60, boss);
  drawBossCharacter(fakeCtx, boss, fakeAssets);
  assert.equal(drawn.length, 1);
  assert.equal(drawn[0].fw, 192);
  assert.equal(drawn[0].fh, 192);
  assert.equal(drawn[0].col, 13, 'Phase shift deve renderizar coluna 13');
});
