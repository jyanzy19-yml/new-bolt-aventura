import test from 'node:test';
import assert from 'node:assert/strict';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';

test('3 weapons behave distinctly: Pistola Crono (1 shot), Tríplice Prisma (3-way spread), Laser Nexo (piercing armor-break raycast)', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 450, w: 1200, h: 150 }, { x: 700, y: 300, w: 30, h: 150 }] });

  const bolt = new BoltController(100, 400);
  bolt.facing = 1;
  const combat = new CombatSystem();
  const shieldedEnemy = new EnemyEntity({ id: 'e_shield', archetypeId: 'w1_aegis_unit', x: 260, y: 408 });
  shieldedEnemy.facing = -1; // Facing BOLT with frontal shield active

  // 1. Pistola Crono -> 1 projectile
  assert.equal(combat.currentWeapon.id, 'pistol');
  assert.equal(combat.tryPlayerFire(bolt, [shieldedEnemy], null, world), true);
  assert.equal(combat.projectiles.length, 1);

  // Advance until projectile hits frontal shield (damage reduced)
  for (let i = 0; i < 30; i++) combat.update(1 / 60, bolt, [shieldedEnemy], null, world);
  const hpAfterPistol = shieldedEnemy.health.hp;
  assert.ok(hpAfterPistol > shieldedEnemy.health.maxHp - 15, 'Frontal shield should mitigate standard pistol shot');

  // 2. Tríplice Prisma -> 3 spread projectiles
  combat.cooldown = 0;
  combat.cycleWeapon();
  assert.equal(combat.currentWeapon.id, 'triple');
  assert.equal(combat.tryPlayerFire(bolt, [shieldedEnemy], null, world), true);
  assert.equal(combat.projectiles.length, 3);

  // 3. Laser Nexo -> instant piercing beam stopping at solid wall x=700 and dealing full armorBreak damage
  combat.reset();
  combat.cycleWeapon();
  assert.equal(combat.currentWeapon.id, 'laser');
  const hpBeforeLaser = shieldedEnemy.health.hp;
  assert.equal(combat.tryPlayerFire(bolt, [shieldedEnemy], null, world), true);
  assert.equal(combat.beams.length, 1);
  assert.ok(combat.beams[0].x2 <= 700, 'Laser beam must stop at solid wall');
  assert.equal(hpBeforeLaser - shieldedEnemy.health.hp, 34, 'Laser Nexo must pierce frontal shield for full 34 damage');
});
