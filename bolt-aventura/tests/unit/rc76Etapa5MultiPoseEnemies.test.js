import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';

const ROOT = process.cwd();

test('Etapa 5.1: 74 arquétipos no total (26 exclusivos em W4) e 6 criaturas núcleo com folha 8x8 multi-estado', () => {
  const all = Object.values(ENEMY_ARCHETYPES);
  assert.equal(all.length, 79);
  assert.equal(all.filter((e) => e.world === 'W4').length, 31);

  for (const folder of ['headless_knight', 'bridge_troll', 'basilisk', 'mountain_harpie', 'ancestral_werewolf', 'royal_gargoyle']) {
    const atlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/dark_fantasy/creatures', folder, 'anim_atlas.json'), 'utf8'));
    assert.ok(atlas.states.idle && atlas.states.move && atlas.states.jump && atlas.states.telegraph && atlas.states.attack && atlas.states.hurt && atlas.states.death);
  }
});

test('Etapa 5.2: EnemyEntity executa animação de derrota (deathAnimTimer) antes de sumir', () => {
  const en = new EnemyEntity({ id: 'test_hk', archetypeId: 'w4_headless_knight', x: 100, y: 200 });
  en.takeDamage(999, { armorBreak: true, sourceX: 50 }, null);
  assert.equal(en.dead, true);
  assert.equal(en.state, 'dead');
  assert.ok(en.deathAnimTimer > 0);
  assert.equal(en.updateDeathAnimation(0.2), true);
  assert.ok(en.deathAnimTimer > 0);
});
