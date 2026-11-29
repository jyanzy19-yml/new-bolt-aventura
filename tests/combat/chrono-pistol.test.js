import { describe, expect, it } from 'vitest';
import { createChronoPistol, updateChronoPistol, CHRONO_PISTOL_TUNING } from '../../src/combat/chrono-pistol.js';
import { createPlayer } from '../../src/gameplay/player.js';
function input(pressed = []) {
  return { held: new Set(), pressed: new Set(pressed),
    wasPressed(action) { return this.pressed.has(action); },
    consumePressed(action) { if (action) this.pressed.delete(action); else this.pressed.clear(); } };
}
describe('Pistola Crono prototype', () => {
  it('fires one projectile from an attack edge using provisional tuning', () => {
    const weapon = createChronoPistol(); const player = createPlayer(10, 20); const projectiles = [];
    expect(updateChronoPistol(weapon, 1 / 60, input(['attack']), player, projectiles)).toBe(true);
    expect(projectiles).toHaveLength(1);
    expect(projectiles[0].speed).toBe(CHRONO_PISTOL_TUNING.projectileSpeed);
    expect(projectiles[0].damage).toBe(1);
    expect(projectiles[0].remainingLifetime).toBe(1.4);
  });
  it('buffers an attack briefly while cooldown is almost complete', () => {
    const weapon = createChronoPistol(); weapon.cooldownRemaining = 0.05;
    const player = createPlayer(10, 20); const projectiles = [];
    expect(updateChronoPistol(weapon, 0.025, input(['attack']), player, projectiles)).toBe(false);
    expect(weapon.bufferRemaining).toBeGreaterThan(0);
    expect(updateChronoPistol(weapon, 0.025, input(), player, projectiles)).toBe(true);
    expect(projectiles).toHaveLength(1);
  });
  it('does not fire after the input buffer expires', () => {
    const weapon = createChronoPistol(); weapon.cooldownRemaining = 0.3;
    const player = createPlayer(10, 20); const projectiles = [];
    updateChronoPistol(weapon, 0.01, input(['attack']), player, projectiles);
    updateChronoPistol(weapon, 0.2, input(), player, projectiles);
    expect(projectiles).toHaveLength(0);
    expect(weapon.bufferRemaining).toBe(0);
  });
});
