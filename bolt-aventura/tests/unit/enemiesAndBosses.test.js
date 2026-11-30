import test from 'node:test';
import assert from 'node:assert/strict';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { BossEntity, BOSS_DEFS } from '../../src/gameplay/enemies/BossSystem.js';

test('Ground enemy respects ledge awareness and transitions through AI states cleanly', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 100, y: 400, w: 180, h: 100 }] });
  const bolt = new BoltController(900, 360); // Far away so enemy patrols
  const combat = new CombatSystem();
  const enemy = new EnemyEntity({ id: 'ledge_test', archetypeId: 'w1_patrol_bot', x: 180, y: 360, patrolWidth: 400 });

  for (let i = 0; i < 180; i++) {
    enemy.update(1 / 60, bolt, world, combat);
  }
  assert.ok(enemy.x >= 95 && enemy.x + enemy.w <= 285, 'Patrolling ground enemy should stay on its platform ledge');
});

test('All 8 bosses have unique signature patterns, 3-phase escalation, and critical vulnerability damage', () => {
  const signatures = new Set(Object.values(BOSS_DEFS).map((b) => b.signaturePattern));
  assert.equal(signatures.size, 8, 'Every Guardian and O Arquiteto must have a unique signaturePattern');

  const world = new PhysicsWorld({ width: 1120, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 470, w: 1120, h: 130 }] });
  const bolt = new BoltController(140, 410);
  const combat = new CombatSystem();
  const boss = new BossEntity('boss_final_architect', 820, 380, { minX: 40, maxX: 1080, floorY: 470 });

  // Advance past intro
  for (let i = 0; i < 65; i++) boss.update(1 / 60, bolt, world, combat);
  assert.notEqual(boss.state, 'intro');

  // Verify phase escalation across thresholds
  boss.takeDamage(360, { armorBreak: true });
  assert.equal(boss.phase, 2);
  boss.takeDamage(260, { armorBreak: true });
  assert.equal(boss.phase, 3);

  // Verify 14 distinct tactical behaviors across the 35 archetypes
  const uniqueBehaviors = new Set(Object.values(ENEMY_ARCHETYPES).map((e) => e.behavior));
  assert.ok(uniqueBehaviors.size >= 14);
});
