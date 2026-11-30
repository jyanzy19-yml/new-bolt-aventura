import test from 'node:test';
import assert from 'node:assert/strict';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CollectibleSystem } from '../../src/gameplay/world/CollectibleSystem.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';

test('Unlocked security doors remain unlocked after transient checkpoint respawn (anti-softlock)', () => {
  const world = new PhysicsWorld({ width: 1400, height: 600 });
  world.loadGeometry({
    solids: [{ x: 0, y: 450, w: 1400, h: 150 }],
    specialPlatforms: [{ id: 'cr1', kind: 'crumbling', x: 300, y: 380, w: 100, h: 16 }],
    lockedDoors: [{ id: 'DOOR_1', keyId: 'KEY_1', x: 900, y: 320, w: 24, h: 130 }]
  });
  const bolt = new BoltController(200, 410);
  const col = new CollectibleSystem();
  col.load([{ id: 'k1', kind: 'key', keyId: 'KEY_1', x: 200, y: 410 }], [], []);

  col.update(bolt, world);
  assert.equal(world.lockedDoors[0].unlocked, true);

  // Break crumbling platform then simulate checkpoint respawn reset
  world.specialPlatforms[0].state = 'broken';
  world.specialPlatforms[0].isSolid = false;
  world.resetTransientGeometry();

  assert.equal(world.specialPlatforms[0].state, 'solid', 'Crumbling platforms must regenerate on respawn');
  assert.equal(world.lockedDoors[0].unlocked, true, 'Unlocked door must STAY unlocked on checkpoint respawn');
});

test('CombatSystem supports direct weapon slot selection (0, 1, 2) and all 44 levels carry grounded props', () => {
  const combat = new CombatSystem();
  assert.equal(combat.selectWeapon(2).id, 'laser');
  assert.equal(combat.selectWeapon(1).id, 'triple');
  assert.equal(combat.selectWeapon(0).id, 'pistol');

  assert.equal(ALL_LEVELS.length, 44);
  for (const lvl of ALL_LEVELS) {
    assert.ok(Array.isArray(lvl.props) && lvl.props.length >= 2, `${lvl.level_id} must define environmental props`);
  }
});
