import test from 'node:test';
import assert from 'node:assert/strict';
import { InputManager } from '../../src/input/InputManager.js';
import { TouchControls } from '../../src/input/TouchControls.js';
import { ACTIONS } from '../../src/core/constants.js';

function createFakeButton(action) {
  const classes = new Set();
  return {
    getAttribute: (k) => (k === 'data-action' ? action : null),
    closest: (sel) => (sel === '[data-action]' ? { getAttribute: () => action, setPointerCapture: () => {} } : null),
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      has: (c) => classes.has(c)
    },
    setPointerCapture: () => {}
  };
}

function createFakeTouchContainer(actions) {
  const buttons = actions.map(createFakeButton);
  const listeners = new Map();
  return {
    buttons,
    querySelectorAll: () => buttons,
    querySelector: () => null,
    addEventListener: (ev, fn) => listeners.set(ev, fn),
    removeEventListener: (ev) => listeners.delete(ev),
    dispatch: (ev, payload) => listeners.get(ev)?.(payload),
    style: { setProperty: () => {} }
  };
}

test('TouchControls supports simultaneous multitouch pointerId (Move + Jump + Dash + Shoot) and cleans up on cancel/reset', () => {
  const input = new InputManager();
  const container = createFakeTouchContainer(['left', 'right', 'jump', 'dash', 'shoot']);
  const touch = new TouchControls({ container, inputManager: input });
  touch.attach();

  const btnRight = container.buttons[1];
  const btnJump = container.buttons[2];
  const btnDash = container.buttons[3];
  const btnShoot = container.buttons[4];

  // Finger 1 holds Right, Finger 2 taps Jump, Finger 3 taps Dash, Finger 4 holds Shoot simultaneously
  container.dispatch('pointerdown', { pointerId: 1, target: btnRight, preventDefault: () => {} });
  container.dispatch('pointerdown', { pointerId: 2, target: btnJump, preventDefault: () => {} });
  container.dispatch('pointerdown', { pointerId: 3, target: btnDash, preventDefault: () => {} });
  container.dispatch('pointerdown', { pointerId: 4, target: btnShoot, preventDefault: () => {} });

  assert.equal(input.isHeld(ACTIONS.RIGHT), true);
  assert.equal(input.isHeld(ACTIONS.JUMP), true);
  assert.equal(input.isHeld(ACTIONS.DASH), true);
  assert.equal(input.isHeld(ACTIONS.SHOOT), true);

  // Releasing Finger 2 (Jump) must NOT release Finger 1 (Right) or Finger 4 (Shoot)
  container.dispatch('pointerup', { pointerId: 2, preventDefault: () => {} });
  assert.equal(input.isHeld(ACTIONS.JUMP), false);
  assert.equal(input.isHeld(ACTIONS.RIGHT), true);
  assert.equal(input.isHeld(ACTIONS.SHOOT), true);

  // pointercancel on Finger 3 clears Dash cleanly
  container.dispatch('pointercancel', { pointerId: 3 });
  assert.equal(input.isHeld(ACTIONS.DASH), false);

  // resetAll() on suspend/blur leaves zero stuck buttons
  touch.resetAll();
  assert.equal(input.isHeld(ACTIONS.RIGHT), false);
  assert.equal(input.isHeld(ACTIONS.SHOOT), false);
});
