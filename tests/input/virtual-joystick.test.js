import { describe, expect, it } from 'vitest';
import { InputState } from '../../src/input/input-state.js';
import {
  applyJoystickDirection, calculateJoystickOffset,
} from '../../src/input/virtual-joystick.js';

describe('VirtualJoystick math and action mapping', () => {
  it('clamps the knob to the joystick radius while preserving direction', () => {
    expect(calculateJoystickOffset(100, 0, 40)).toEqual({ x: 40, y: 0 });
    expect(calculateJoystickOffset(0, -20, 40)).toEqual({ x: 0, y: -20 });
  });

  it('maps horizontal drag to mutually exclusive left and right actions', () => {
    const input = new InputState();
    applyJoystickDirection(input, -0.8);
    expect(input.isHeld('left')).toBe(true);
    expect(input.isHeld('right')).toBe(false);
    applyJoystickDirection(input, 0.8);
    expect(input.isHeld('left')).toBe(false);
    expect(input.isHeld('right')).toBe(true);
  });

  it('releases both directions inside the deadzone', () => {
    const input = new InputState();
    input.press('left', 'virtual-joystick');
    applyJoystickDirection(input, 0.05);
    expect(input.isHeld('left')).toBe(false);
    expect(input.isHeld('right')).toBe(false);
  });

  it('does not release keyboard movement when the joystick changes direction', () => {
    const input = new InputState();
    input.press('left', 'keyboard:KeyA');
    applyJoystickDirection(input, 0.8);
    expect(input.isHeld('left')).toBe(true);
    expect(input.isHeld('right')).toBe(true);
    input.release('left', 'keyboard:KeyA');
    expect(input.isHeld('left')).toBe(false);
    expect(input.isHeld('right')).toBe(true);
  });

  it('does not produce movement for invalid radius', () => {
    expect(calculateJoystickOffset(20, 10, 0)).toEqual({ x: 0, y: 0 });
  });
});
