import { describe, expect, it } from 'vitest';
import { createPlayer, updatePlayer, takePlayerDamage, defeatPlayer } from '../../src/gameplay/player.js';
import { moveAndCollide } from '../../src/physics/aabb.js';

function input({ held = [], pressed = [] } = {}) {
  return { held: new Set(held), pressed: new Set(pressed),
    isHeld(action) { return this.held.has(action); },
    wasPressed(action) { return this.pressed.has(action); },
    consumePressed(action) { if (action) this.pressed.delete(action); else this.pressed.clear(); } };
}
const floor = [{ x: 0, y: 100, width: 500, height: 50 }];

describe('player movement and damage', () => {
  it('accelerates horizontally from held input and remains grounded', () => {
    const player = createPlayer(10, 54); player.grounded = true;
    updatePlayer(player, 1 / 60, input({ held: ['right'] }), floor);
    expect(player.x).toBeGreaterThan(10);
    expect(player.vx).toBeGreaterThan(0);
    expect(player.grounded).toBe(true);
  });
  it('jumps from the floor when the jump edge is pressed', () => {
    const player = createPlayer(10, 54); player.grounded = true;
    updatePlayer(player, 1 / 60, input({ held: ['jump'], pressed: ['jump'] }), floor);
    expect(player.vy).toBeLessThan(0);
    expect(player.grounded).toBe(false);
  });
  it('supports variable jump height by cutting upward velocity on early release', () => {
    const held = createPlayer(10, 54); held.grounded = true;
    updatePlayer(held, 1 / 60, input({ held: ['jump'], pressed: ['jump'] }), floor);
    const released = createPlayer(10, 54); released.grounded = true;
    updatePlayer(released, 1 / 60, input({ pressed: ['jump'] }), floor);
    expect(Math.abs(released.vy)).toBeLessThan(Math.abs(held.vy));
  });

  it('allows one additional air jump after the ground jump and rejects a third', () => {
    const player = createPlayer(10, 54);
    player.grounded = true;
    updatePlayer(player, 1 / 60, input({ held: ['jump'], pressed: ['jump'] }), floor);
    expect(player.airJumpsRemaining).toBe(1);
    for (let tick = 0; tick < 7; tick += 1) updatePlayer(player, 1 / 60, input(), floor);
    expect(player.coyoteRemaining).toBe(0);
    updatePlayer(player, 1 / 60, input({ held: ['jump'], pressed: ['jump'] }), floor);
    expect(player.airJumpsRemaining).toBe(0);
    const velocityAfterAirJump = player.vy;
    updatePlayer(player, 1 / 60, input({ held: ['jump'], pressed: ['jump'] }), floor);
    expect(player.airJumpsRemaining).toBe(0);
    expect(player.vy).toBeGreaterThan(velocityAfterAirJump);
  });
  it('restores the air jump after landing', () => {
    const player = createPlayer(10, 54);
    player.grounded = true;
    player.airJumpsRemaining = 0;
    updatePlayer(player, 1 / 60, input(), floor);
    expect(player.grounded).toBe(true);
    expect(player.airJumpsRemaining).toBe(1);
  });
  it('allows a jump during the coyote-time window after leaving an edge', () => {
    const player = createPlayer(500, 54); player.grounded = true;
    updatePlayer(player, 1 / 60, input({ held: ['jump'], pressed: ['jump'] }), floor);
    expect(player.vy).toBeLessThan(0);
  });
  it('buffers a jump shortly before landing and executes it on the next tick', () => {
    const player = createPlayer(10, 50); player.vy = 200; player.airJumpsRemaining = 0;
    updatePlayer(player, 1 / 60, input({ pressed: ['jump'] }), floor);
    expect(player.jumpBufferRemaining).toBeGreaterThan(0);
    updatePlayer(player, 1 / 60, input(), floor);
    expect(player.grounded).toBe(true);
    updatePlayer(player, 1 / 60, input(), floor);
    expect(player.vy).toBeLessThan(0);
  });
  it('starts Dash and stops it when a solid wall blocks the path', () => {
    const player = createPlayer(10, 20);
    updatePlayer(player, 1 / 60, input({ pressed: ['dash'] }), [{ x: 45, y: 0, width: 20, height: 100 }]);
    expect(player.x).toBe(11);
    expect(player.dashRemaining).toBe(0);
    expect(player.dashCooldownRemaining).toBeGreaterThan(0);
    expect(player.airDashAvailable).toBe(false);
  });
  it('applies health damage once during invulnerability and rejects further hits', () => {
    const player = createPlayer();
    expect(takePlayerDamage(player, 1, 1)).toBe(true);
    expect(player.health.currentHealth).toBe(2);
    expect(player.invulnerabilityRemaining).toBeGreaterThan(0);
    expect(takePlayerDamage(player, 1, -1)).toBe(false);
    expect(player.health.currentHealth).toBe(2);
  });
  it('forces defeat when the player falls below the phase death boundary', () => {
    const player = createPlayer();
    expect(defeatPlayer(player)).toBe(true);
    expect(player.health.currentHealth).toBe(0);
    expect(player.defeated).toBe(true);
    expect(defeatPlayer(player)).toBe(false);
  });
  it('enters defeated state at zero health', () => {
    const player = createPlayer();
    takePlayerDamage(player, 3, 1);
    expect(player.health.currentHealth).toBe(0);
    expect(player.defeated).toBe(true);
    expect(player.state).toBe('DEAD');
  });
});

describe('AABB platform collision', () => {
  it('prevents tunneling through a thin wall at high displacement', () => {
    const body = { x: 0, y: 0, width: 10, height: 10 };
    const result = moveAndCollide(body, 40, 0, [{ x: 20, y: 0, width: 2, height: 20 }]);
    expect(body.x).toBe(10);
    expect(result.hitWall).toBe(true);
  });
  it('resolves horizontal movement against a solid wall', () => {
    const body = { x: 0, y: 0, width: 10, height: 10 };
    const result = moveAndCollide(body, 15, 0, [{ x: 20, y: 0, width: 10, height: 30 }]);
    expect(body.x).toBe(10); expect(result.hitWall).toBe(true);
  });
  it('resolves upward movement against a solid ceiling', () => {
    const body = { x: 0, y: 20, width: 10, height: 10 };
    const result = moveAndCollide(body, 0, -15, [{ x: 0, y: 0, width: 20, height: 10 }]);
    expect(body.y).toBe(10); expect(result.hitCeiling).toBe(true);
  });
  it('lands on a platform while descending', () => {
    const body = { x: 0, y: 0, width: 10, height: 10 };
    const result = moveAndCollide(body, 0, 15, [{ x: 0, y: 20, width: 20, height: 10 }]);
    expect(body.y).toBe(10); expect(result.grounded).toBe(true);
  });
  it('allows upward passage through one-way platforms and lands from above', () => {
    const oneWay = { x: 0, y: 20, width: 20, height: 4, oneWay: true };
    const ascending = { x: 0, y: 25, width: 10, height: 10 };
    const up = moveAndCollide(ascending, 0, -10, [oneWay]);
    expect(ascending.y).toBe(15); expect(up.grounded).toBe(false);
    const descending = { x: 0, y: 0, width: 10, height: 10 };
    const down = moveAndCollide(descending, 0, 15, [oneWay]);
    expect(descending.y).toBe(10); expect(down.grounded).toBe(true);
  });
});
