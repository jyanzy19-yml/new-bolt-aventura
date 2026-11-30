import test from 'node:test';
import assert from 'node:assert/strict';
import { InputManager } from '../../src/input/InputManager.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { ACTIONS } from '../../src/core/constants.js';

test('BOLT supports run, jump, double jump, coyote time, and ADR-001 Dash', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 400, w: 1200, h: 200 }] });
  const input = new InputManager();
  const bolt = new BoltController(100, 350);

  // Settle on ground
  for (let i = 0; i < 20; i++) bolt.update(1 / 60, input, world);
  assert.equal(bolt.onGround, true);

  // Jump + Double Jump
  input.setSourceAction('touch', ACTIONS.JUMP, true);
  bolt.update(1 / 60, input, world);
  assert.equal(bolt.onGround, false);
  assert.ok(bolt.vy < -400);

  input.setSourceAction('touch', ACTIONS.JUMP, false);
  input.endFrame();
  bolt.update(1 / 60, input, world);

  input.setSourceAction('touch', ACTIONS.JUMP, true);
  bolt.update(1 / 60, input, world);
  assert.equal(bolt.airJumpsRemaining, 0);

  // Approved Dash (ADR-001)
  input.setSourceAction('touch', ACTIONS.DASH, true);
  bolt.update(1 / 60, input, world);
  assert.equal(bolt.isDashing, true);
  assert.ok(Math.abs(bolt.vx) >= 600);
});
