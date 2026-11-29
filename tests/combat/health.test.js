import { describe, expect, it } from 'vitest';
import { HealthComponent } from '../../src/combat/health.js';

describe('HealthComponent', () => {
  it('initializes at maximum and clamps damage at zero', () => {
    const health = new HealthComponent(3);
    expect(health.currentHealth).toBe(3);
    expect(health.applyDamage(2)).toBe(true);
    expect(health.currentHealth).toBe(1);
    expect(health.applyDamage(9)).toBe(true);
    expect(health.currentHealth).toBe(0);
    expect(health.depleted).toBe(true);
    expect(health.applyDamage(1)).toBe(false);
  });
  it('restores full health without changing the maximum', () => {
    const health = new HealthComponent(3);
    health.applyDamage(3);
    expect(health.restoreFull()).toBe(3);
    expect(health.depleted).toBe(false);
    expect(health.maxHealth).toBe(3);
  });
  it('rejects invalid maximum health and damage amounts', () => {
    expect(() => new HealthComponent(0)).toThrow(RangeError);
    const health = new HealthComponent(2);
    expect(health.applyDamage(0)).toBe(false);
    expect(health.applyDamage(1.5)).toBe(false);
  });
});
