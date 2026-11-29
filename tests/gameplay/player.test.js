import { describe, expect, it } from 'vitest';
import { createPlayer, updatePlayer } from '../../src/gameplay/player.js';
import { moveAndCollide } from '../../src/physics/aabb.js';

function input({ held = [], pressed = [] } = {}) {
  return { held: new Set(held), pressed: new Set(pressed),
    isHeld(action) { return this.held.has(action); },
    wasPressed(action) { return this.pressed.has(action); },
    consumePressed() { this.pressed.clear(); } };
}
const floor = [{ x: 0, y: 100, width: 500, height: 50 }];

describe('player movement', () => {
  it('moves horizontally and remains grounded on a floor', () => {
    const player = createPlayer(10, 54); player.grounded = true;
    updatePlayer(player, 1 / 60, input({ held: ['right'] }), floor);
    expect(player.x).toBeGreaterThan(10);
    expect(player.grounded).toBe(true);
  });
  it('jumps from the floor when the jump edge is pressed', () => {
    const player = createPlayer(10, 54); player.grounded = true;
    updatePlayer(player, 1 / 60, input({ pressed: ['jump'] }), floor);
    expect(player.vy).toBeLessThan(0);
    expect(player.grounded).toBe(false);
  });
  it('starts Dash and cancels it when a solid wall blocks the path', () => {
    const player = createPlayer(10, 20);
    const wall = { x: 45, y: 0, width: 20, height: 100 };
    updatePlayer(player, 1 / 60, input({ pressed: ['dash'] }), [wall]);
    expect(player.x).toBe(11);
    expect(player.dashRemaining).toBe(0);
    expect(player.dashAvailable).toBe(false);
  });
  it('allows a jump during the coyote-time window after leaving an edge', () => {
    const player = createPlayer(500, 54);
    player.grounded = true;
    updatePlayer(player, 1 / 60, input({ pressed: ['jump'] }), floor);
    expect(player.vy).toBeLessThan(0);
  });
  it('buffers a jump shortly before landing and executes it on the next tick', () => {
    const player = createPlayer(10, 50);
    player.vy = 200;
    updatePlayer(player, 1 / 60, input({ pressed: ['jump'] }), floor);
    expect(player.jumpBufferRemaining).toBeGreaterThan(0);
    updatePlayer(player, 1 / 60, input(), floor);
    expect(player.grounded).toBe(true);
    updatePlayer(player, 1 / 60, input(), floor);
    expect(player.vy).toBeLessThan(0);
  });

});

describe('AABB platform collision', () => {
  it('resolves horizontal movement against a solid wall', () => {
    const body = { x: 0, y: 0, width: 10, height: 10 };
    const result = moveAndCollide(body, 15, 0, [{ x: 20, y: 0, width: 10, height: 30 }]);
    expect(body.x).toBe(10);
    expect(result.hitWall).toBe(true);
  });
  it('resolves upward movement against a solid ceiling', () => {
    const body = { x: 0, y: 20, width: 10, height: 10 };
    const result = moveAndCollide(body, 0, -15, [{ x: 0, y: 0, width: 20, height: 10 }]);
    expect(body.y).toBe(10);
    expect(result.hitCeiling).toBe(true);
  });
  it('lands on a platform while descending', () => {
    const body = { x: 0, y: 0, width: 10, height: 10 };
    const result = moveAndCollide(body, 0, 15, [{ x: 0, y: 20, width: 20, height: 10 }]);
    expect(body.y).toBe(10);
    expect(result.grounded).toBe(true);
  });
  it('allows upward passage through one-way platforms and lands from above', () => {
    const oneWay = { x: 0, y: 20, width: 20, height: 4, oneWay: true };
    const ascending = { x: 0, y: 25, width: 10, height: 10 };
    const up = moveAndCollide(ascending, 0, -10, [oneWay]);
    expect(ascending.y).toBe(15);
    expect(up.grounded).toBe(false);
    const descending = { x: 0, y: 0, width: 10, height: 10 };
    const down = moveAndCollide(descending, 0, 15, [oneWay]);
    expect(descending.y).toBe(10);
    expect(down.grounded).toBe(true);
  });
});
