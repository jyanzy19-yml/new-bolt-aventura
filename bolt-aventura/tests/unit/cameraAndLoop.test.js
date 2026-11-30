import test from 'node:test';
import assert from 'node:assert/strict';
import { GameLoop } from '../../src/core/GameLoop.js';
import { Camera2D } from '../../src/core/Camera2D.js';
import { MAX_SIM_STEPS } from '../../src/core/constants.js';

test('GameLoop clamps large resume deltas and caps steps to prevent spiral of death', () => {
  let updates = 0;
  const loop = new GameLoop({ onUpdate: () => { updates++; }, onRender: () => {} });
  // Simulate returning from 15 seconds in Android background
  const steps = loop.stepDeterministic(15.0);
  assert.ok(steps <= MAX_SIM_STEPS, 'Simulation steps must never exceed MAX_SIM_STEPS after background resume');
  assert.equal(updates, steps);
});

test('Camera2D respects world bounds, dead zone, and boss arena framing', () => {
  const cam = new Camera2D();
  cam.setBounds(2400, 620);
  cam.snapTo({ x: 500, y: 380, w: 28, h: 40, facing: 1 });
  const initialX = cam.x;
  assert.ok(initialX >= 0 && initialX <= 2400 - 960);

  cam.setBossArenaLock({ minX: 40, maxX: 1080, floorY: 470 });
  cam.snapTo({ x: 100, y: 410, w: 28, h: 40, facing: 1 });
  assert.ok(cam.x >= 0 && cam.x <= 160, 'Boss arena lock should frame the full arena');
});
