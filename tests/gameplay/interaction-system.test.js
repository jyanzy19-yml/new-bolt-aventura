import { describe, expect, it } from 'vitest';
import { InteractionSystem } from '../../src/gameplay/interaction-system.js';

function input(pressed = []) {
  return { pressed: new Set(pressed), wasPressed(action) { return this.pressed.has(action); },
    consumePressed(action) { this.pressed.delete(action); } };
}
describe('InteractionSystem', () => {
  const item = { id: 'anchor-01', x: 20, y: 10, width: 30, height: 30, once: true };
  it('activates an interactable when the actor overlaps and consumes the action edge', () => {
    const system = new InteractionSystem([item]);
    const state = input(['interact']);
    expect(system.update({ x: 25, y: 15, width: 10, height: 10 }, state)).toEqual(item);
    expect(state.wasPressed('interact')).toBe(false);
  });
  it('does not activate outside range and does not repeat one-shot content', () => {
    const system = new InteractionSystem([item]);
    expect(system.update({ x: 0, y: 0, width: 10, height: 10 }, input(['interact']))).toBeNull();
    expect(system.update({ x: 25, y: 15, width: 10, height: 10 }, input(['interact']))).toEqual(item);
    expect(system.update({ x: 25, y: 15, width: 10, height: 10 }, input(['interact']))).toBeNull();
  });
  it('can restore a previously used interaction from saved campaign flags', () => {
    const system = new InteractionSystem([item]);
    system.markUsed('anchor-01');
    expect(system.update({ x: 25, y: 15, width: 10, height: 10 }, input(['interact']))).toBeNull();
  });
  it('resets used interactions for a full phase restart', () => {
    const system = new InteractionSystem([item]);
    const actor = { x: 25, y: 15, width: 10, height: 10 };
    system.update(actor, input(['interact']));
    system.reset();
    expect(system.update(actor, input(['interact']))).toEqual(item);
  });
});
