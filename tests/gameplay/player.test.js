import { describe, expect, it } from 'vitest';
import { createPlayer, updatePlayer } from '../../src/gameplay/player.js';
function input({ held = [], pressed = [] } = {}) {
  return { held: new Set(held), pressed: new Set(pressed),
    isHeld(action) { return this.held.has(action); },
    wasPressed(action) { return this.pressed.has(action); },
    consumePressed() { this.pressed.clear(); } };
}
const floor = [{ x: 0, y: 100, width: 500, height: 50 }];
describe('player movement', () => {
  it('moves horizontally from held input', () => {
    const player = createPlayer(10, 54); player.grounded = true;
    updatePlayer(player, 1 / 60, input({ held: ['right'] }), floor);
    expect(player.x).toBeGreaterThan(10); expect(player.facing).toBe(1);
  });
  it('buffers a jump press while grounded', () => {
    const player = createPlayer(10, 54); player.grounded = true;
    updatePlayer(player, 1 / 60, input({ pressed: ['jump'] }), floor);
    expect(player.vy).toBeLessThan(0); expect(player.grounded).toBe(false);
  });
  it('starts Dash once and prevents repeated Dash until grounded again', () => {
    const player = createPlayer(10, 20);
    updatePlayer(player, 1 / 60, input({ pressed: ['dash'] }), floor);
    expect(player.dashRemaining).toBeGreaterThan(0); expect(player.dashAvailable).toBe(false);
  });
});
