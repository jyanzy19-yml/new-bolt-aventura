import { describe, expect, it } from 'vitest';
import { createChronoProjectile, updateChronoProjectile } from '../../src/combat/chrono-projectile.js';
import { createPatrolEnemy } from '../../src/entities/patrol-enemy.js';

describe('ChronoProjectile', () => {
  it('damages an enemy once and deactivates on impact', () => {
    const enemy = createPatrolEnemy(10, 0);
    const projectile = createChronoProjectile({ x: 0, y: 10, direction: 1, speed: 120, damage: 1, lifetime: 1 });
    expect(updateChronoProjectile(projectile, 0.1, [enemy], 1000)).toBe(true);
    expect(enemy.health.currentHealth).toBe(2);
    expect(projectile.active).toBe(false);
  });
  it('does not tunnel through a thin solid wall at high speed', () => {
    const projectile = createChronoProjectile({ x: 0, y: 10, direction: 1, speed: 720 });
    updateChronoProjectile(projectile, 0.1, [], 1000, [{ x: 30, y: 0, width: 2, height: 30 }]);
    expect(projectile.active).toBe(false);
    expect(projectile.x).toBeLessThan(30);
  });
  it('expires at lifetime and is removed beyond world bounds', () => {
    const expired = createChronoProjectile({ x: 0, y: 0, direction: 1, lifetime: 0.05 });
    updateChronoProjectile(expired, 0.1, [], 1000);
    expect(expired.active).toBe(false);
    const outside = createChronoProjectile({ x: 990, y: 0, direction: 1, speed: 200, lifetime: 1 });
    updateChronoProjectile(outside, 0.1, [], 1000);
    expect(outside.active).toBe(false);
  });
  it('is blocked by solid terrain but ignores one-way platform undersides', () => {
    const enemy = createPatrolEnemy(10, 0);
    const projectile = createChronoProjectile({ x: 0, y: 10, direction: 1, speed: 120 });
    updateChronoProjectile(projectile, 0.1, [enemy], 1000, [{ x: 20, y: 0, width: 20, height: 30 }]);
    expect(projectile.active).toBe(false);
    expect(enemy.health.currentHealth).toBe(3);
    const through = createChronoProjectile({ x: 0, y: 10, direction: 1, speed: 120 });
    updateChronoProjectile(through, 0.1, [createPatrolEnemy(100, 0)], 1000, [{ x: 20, y: 0, width: 20, height: 30, oneWay: true }]);
    expect(through.active).toBe(true);
  });
});
