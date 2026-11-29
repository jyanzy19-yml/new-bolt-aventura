import { describe, expect, it } from 'vitest';
import { InputState } from '../../src/input/input-state.js';
describe('InputState', () => {
  it('keeps a press edge until simulation consumes it', () => {
    const input = new InputState(); input.press('jump');
    expect(input.isHeld('jump')).toBe(true); expect(input.wasPressed('jump')).toBe(true);
    input.consumePressed('jump'); expect(input.wasPressed('jump')).toBe(false); expect(input.isHeld('jump')).toBe(true);
  });
  it('allows gameplay systems to consume only their own action edge', () => {
    const input = new InputState(); input.press('jump'); input.press('attack');
    input.consumePressed('jump');
    expect(input.wasPressed('jump')).toBe(false);
    expect(input.wasPressed('attack')).toBe(true);
  });
  it('does not create repeated press edges while an action remains held', () => {
    const input = new InputState(); input.press('dash'); input.consumePressed('dash'); input.press('dash');
    expect(input.wasPressed('dash')).toBe(false);
  });
  it('recognizes the interact action independently from movement and combat', () => {
    const input = new InputState(); input.press('interact');
    expect(input.wasPressed('interact')).toBe(true);
    input.consumePressed('interact');
    expect(input.wasPressed('interact')).toBe(false);
  });
  it('keeps an action held until every independent input source releases it', () => {
    const input = new InputState();
    input.press('left', 'keyboard:KeyA');
    input.press('left', 'virtual-joystick');
    input.release('left', 'virtual-joystick');
    expect(input.isHeld('left')).toBe(true);
    input.release('left', 'keyboard:KeyA');
    expect(input.isHeld('left')).toBe(false);
  });
  it('does not create a second press edge when another source already holds the action', () => {
    const input = new InputState();
    input.press('jump', 'keyboard:Space');
    input.consumePressed('jump');
    input.press('jump', 'pointer:7');
    expect(input.wasPressed('jump')).toBe(false);
    input.release('jump', 'keyboard:Space');
    expect(input.isHeld('jump')).toBe(true);
  });
  it('clears held and pressed actions on lifecycle loss', () => {
    const input = new InputState(); input.press('left'); input.clear();
    expect(input.isHeld('left')).toBe(false); expect(input.wasPressed('left')).toBe(false);
  });
});
