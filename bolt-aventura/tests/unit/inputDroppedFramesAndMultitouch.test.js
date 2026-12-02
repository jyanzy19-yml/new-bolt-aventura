import test from 'node:test';
import assert from 'node:assert/strict';
import { InputManager } from '../../src/input/InputManager.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { GameLoop } from '../../src/core/GameLoop.js';
import { ACTIONS } from '../../src/core/constants.js';

test('Buffer de Pulo e Dash não se perde sob queda severa de FPS (dt grandes e irregulares)', () => {
  const world = new PhysicsWorld({ width: 1600, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 420, w: 1600, h: 180 }] });
  const input = new InputManager();
  const bolt = new BoltController(100, 372);
  bolt.spawnAt(100, 372, true, { physicsWorld: world });

  let jumped = false;
  let dashed = false;
  const events = { emit: (name) => { if (name === 'player:jump') jumped = true; if (name === 'player:dash') dashed = true; } };
  const loop = new GameLoop({
    onUpdate: (dt) => { input.update(dt); bolt.update(dt, input, world, events); input.endFrame(); },
    onRender: () => {}
  });

  loop.stepDeterministic(0.05);
  assert.equal(bolt.onGround, true);

  input.setSourceAction('touch', ACTIONS.JUMP, true);
  input.setSourceAction('touch', ACTIONS.JUMP, false);
  loop.stepDeterministic(0.09);
  assert.equal(jumped, true);

  input.setSourceAction('touch', ACTIONS.DASH, true);
  input.setSourceAction('touch', ACTIONS.DASH, false);
  loop.stepDeterministic(0.075);
  assert.equal(dashed, true);
});
