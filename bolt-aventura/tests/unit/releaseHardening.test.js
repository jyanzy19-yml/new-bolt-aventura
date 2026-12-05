import test from 'node:test';
import assert from 'node:assert/strict';
import { SaveSystem, SAVE_KEYS } from '../../src/save/SaveSystem.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { InputManager } from '../../src/input/InputManager.js';
import { AudioManager } from '../../src/audio/AudioManager.js';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';
import { ACTIONS } from '../../src/core/constants.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('SaveSystem never overwrites a valid backup with corrupted primary JSON during save()', async () => {
  const mem = createMem();
  const save = new SaveSystem({ storageAdapter: mem });
  await save.save(SAVE_KEYS.CAMPAIGN, { step: 1 });
  await save.save(SAVE_KEYS.CAMPAIGN, { step: 2 });
  mem.setItem(SAVE_KEYS.CAMPAIGN, '{CORRUPT_PRIMARY');
  await save.save(SAVE_KEYS.CAMPAIGN, { step: 3 });
  const backupRaw = mem.getItem(`${SAVE_KEYS.CAMPAIGN}_backup`);
  assert.ok(backupRaw && backupRaw.includes('"step":1'), 'Valid backup must be preserved when primary was corrupt');
});

test('CombatSystem.clearEnemyProjectiles() removes only enemy shots and leaves player shots intact', () => {
  const combat = new CombatSystem();
  combat.spawnProjectile({ owner: 'player', x: 100, y: 200, vx: 300, vy: 0, damage: 20, color: '#00e5ff' });
  combat.spawnProjectile({ owner: 'enemy', x: 300, y: 200, vx: -200, vy: 0, damage: 15, color: '#ff4d6d' });
  combat.spawnProjectile({ owner: 'enemy', x: 320, y: 210, vx: -200, vy: 0, damage: 15, color: '#ff4d6d' });
  assert.equal(combat.projectiles.length, 3);
  combat.clearEnemyProjectiles();
  assert.equal(combat.projectiles.length, 1);
  assert.equal(combat.projectiles[0].owner, 'player');
});

test('Ground enemy falling into a pit is cleanly marked dead instead of falling forever', () => {
  const world = new PhysicsWorld({ width: 1000, height: 500 });
  world.loadGeometry({ solids: [{ x: 0, y: 400, w: 200, h: 100 }] });
  const bolt = new BoltController(50, 350);
  const combat = new CombatSystem();
  const enemy = new EnemyEntity({ id: 'pit_en', archetypeId: 'w1_patrol_bot', x: 400, y: 460 });
  for (let i = 0; i < 60 && !enemy.dead; i++) {
    enemy.update(1 / 60, bolt, world, combat);
  }
  assert.equal(enemy.dead, true);
});

test('PhysicsWorld cleanly pushes BOLT out if a TimedEnergyGate closes directly on top of him', () => {
  const world = new PhysicsWorld({ width: 1000, height: 500 });
  world.loadGeometry({
    solids: [{ x: 0, y: 400, w: 1000, h: 100 }],
    energyGates: [{ x: 300, y: 290, w: 22, h: 110, period: 4.0, openDuration: 0.5, offset: 1.0 }]
  });
  world.update(1 / 60);
  assert.equal(world.energyGates[0].isOpen, false);

  const bolt = new BoltController(296, 350); // Overlapping closed gate
  bolt.vx = 0;
  bolt.vy = 0;
  world.moveAndCollide(bolt, 1 / 60);
  assert.ok(bolt.x + bolt.w <= 300 || bolt.x >= 322, 'BOLT must be pushed cleanly outside a closed energy gate');
});

test('BoltController resolves animation state immediately on the final tick of Dash', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 400, w: 1200, h: 200 }] });
  const input = new InputManager();
  const bolt = new BoltController(100, 350);
  for (let i = 0; i < 15; i++) bolt.update(1 / 60, input, world);

  input.setSourceAction('touch', ACTIONS.DASH, true);
  bolt.update(1 / 60, input, world);
  assert.equal(bolt.state, 'dash');
  input.setSourceAction('touch', ACTIONS.DASH, false);
  input.endFrame();

  for (let i = 0; i < 15 && bolt.isDashing; i++) {
    bolt.update(1 / 60, input, world);
  }
  assert.equal(bolt.isDashing, false);
  assert.notEqual(bolt.state, 'dash', 'State must transition out of dash on the final dash tick');
});

test('blink_and_cast enemy never teleports inside a solid wall', () => {
  const world = new PhysicsWorld({ width: 1000, height: 500 });
  world.loadGeometry({
    solids: [
      { x: 0, y: 400, w: 1000, h: 100 },
      { x: 160, y: 260, w: 80, h: 140 } // Solid wall right where blink target would land
    ]
  });
  new BoltController(420, 350);
  const combat = new CombatSystem();
  const caster = new EnemyEntity({ id: 'c1', archetypeId: 'w2_hieroglyph_caster', x: 300, y: 360, patrolWidth: 300 });
  caster._executeAttack(120, 0, 120, world, combat);
  assert.ok(caster.x >= 240 || caster.x + caster.w <= 160, 'Caster must not blink inside a solid wall');
});

test('AudioManager upgrades playing procedural world track to WAV buffer after late unlock', async () => {
  const audio = new AudioManager();
  let worldFetchCalls = 0;
  let bufferStarted = false;
  const fakeCtx = {
    currentTime: 1.0,
    state: 'running',
    createGain: () => ({ gain: { value: 1, setTargetAtTime: () => {}, setValueAtTime: () => {}, linearRampToValueAtTime: () => {}, cancelScheduledValues: () => {} }, connect: () => {} }),
    createBufferSource: () => ({ buffer: null, loop: false, connect: () => {}, start: () => { bufferStarted = true; }, stop: () => {} })
  };
  const fakeLoader = {
    get: () => null,
    loadWorldAudioBuffer: async () => { worldFetchCalls++; return { duration: 4.0 }; }
  };

  try {
    audio.startWorldMusic('W1', false, fakeLoader);
    assert.ok(audio._musicTimer !== null);

    audio.ctx = fakeCtx;
    audio.musicGain = fakeCtx.createGain();
    audio.startWorldMusic('W1', false, fakeLoader);
    await new Promise((r) => setTimeout(r, 10));
    assert.equal(worldFetchCalls, 1);
    assert.equal(bufferStarted, true);
  } finally {
    audio.stopMusic();
  }
});

test('All 16 lockedDoors have overhead bulkheads and zero EnergyGates intersect OneWay platforms', () => {
  let verifiedDoors = 0;
  for (const lvl of ALL_LEVELS) {
    for (const door of lvl.lockedDoors || []) {
      const hasBulkhead = lvl.solids.some(
        (s) => s.x <= door.x && s.x + s.w >= door.x + door.w && s.y === 0 && s.h >= door.y
      );
      assert.equal(hasBulkhead, true, `${lvl.level_id} door ${door.id} must have an overhead bulkhead`);
      verifiedDoors++;
    }
    for (const g of lvl.energyGates || []) {
      for (const ow of lvl.oneWay || []) {
        const overlaps = ow.x < g.x + g.w && ow.x + ow.w > g.x && ow.y >= g.y - 10 && ow.y <= g.y + g.h;
        assert.equal(overlaps, false, `${lvl.level_id}: oneWay platform overlaps energyGate at x=${g.x}`);
      }
    }
  }
  assert.equal(verifiedDoors, 19);
});
