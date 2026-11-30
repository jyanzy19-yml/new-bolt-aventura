import test from 'node:test';
import assert from 'node:assert/strict';
import { PerformanceMonitor } from '../../src/core/PerformanceMonitor.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';

test('PerformanceMonitor computes p50/p95/p99 and activates adaptive eco mode on sustained high p95', () => {
  const pm = new PerformanceMonitor(60);
  // 3 slow windows (36 frames @ 30ms) trigger lowParticleMode
  for (let i = 0; i < 36; i++) {
    pm.recordFrame(30.0, 5.2, 12.1);
  }
  pm.setSceneCounts({ entities: 7, particles: 14, projectiles: 3, drawCalls: 42 });
  const snap = pm.getSnapshot();
  assert.ok(snap.p95FrameMs >= 29);
  assert.equal(snap.lowParticleMode, true);
  assert.ok(pm.formatBadge().includes('[ECO]'));

  // Sustained fast frames recover back to full quality
  for (let i = 0; i < 120; i++) {
    pm.recordFrame(15.5, 1.8, 3.4);
  }
  assert.equal(pm.lowParticleMode, false);
});

test('PhysicsWorld reuses preallocated active solids buffer with zero per-call reallocations', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({
    solids: [{ x: 0, y: 450, w: 1200, h: 150 }],
    lockedDoors: [{ id: 'd1', keyId: 'K1', x: 500, y: 320, w: 24, h: 130 }]
  });
  const refA = world.getActiveSolids();
  const refB = world.getActiveSolids();
  assert.equal(refA, refB, 'getActiveSolids must reuse cached internal array reference');
  assert.equal(refA.length, 2);

  world.unlockDoorsByKey('K1');
  const refC = world.getActiveSolids();
  assert.equal(refC, refA);
  assert.equal(refC.length, 1);
});
