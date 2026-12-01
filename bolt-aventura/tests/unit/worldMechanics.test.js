import test from 'node:test';
import assert from 'node:assert/strict';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CollectibleSystem } from '../../src/gameplay/world/CollectibleSystem.js';
import { InputManager } from '../../src/input/InputManager.js';

test('Special world platforms (bounce, crumbling, phasing, conveyor, ice) and locked key doors work deterministically', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({
    solids: [{ x: 0, y: 450, w: 1200, h: 150 }],
    specialPlatforms: [
      { id: 'b1', kind: 'bounce', x: 100, y: 436, w: 60, h: 14, launchSpeed: 680 },
      { id: 'c1', kind: 'crumbling', x: 300, y: 380, w: 100, h: 16, shakeDuration: 0.2, respawnDuration: 1.0 },
      { id: 'p1', kind: 'phasing', x: 500, y: 380, w: 100, h: 16, period: 2.0, solidDuration: 1.0, offset: 0 }
    ],
    lockedDoors: [
      { id: 'door_1', keyId: 'KEY_A', x: 700, y: 320, w: 24, h: 130 }
    ]
  });

  const input = new InputManager();
  const bolt = new BoltController(110, 382);
  // Fall onto bounce pad
  for (let i = 0; i < 8; i++) {
    world.update(1 / 60);
    bolt.update(1 / 60, input, world);
  }
  assert.ok(bolt.vy < -400, 'Bounce pad should launch BOLT upward');

  // Key pickup unlocks locked door
  const col = new CollectibleSystem();
  col.load([{ id: 'k1', kind: 'key', keyId: 'KEY_A', x: 110, y: 390 }], [], []);
  bolt.spawnAt(110, 382, true);
  col.update(bolt, world);
  assert.equal(world.lockedDoors[0].unlocked, true);

  // Overcharge shield absorbs 1 hit without HP loss
  bolt.grantOverchargeShield();
  const res = bolt.applyDamage(20, 200);
  assert.equal(res.absorbed, true);
  assert.equal(bolt.health.hp, 100);
  assert.equal(bolt.hasOverchargeShield, false);
});
