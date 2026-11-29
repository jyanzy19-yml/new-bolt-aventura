import { describe, expect, it } from 'vitest';
import { createPatrolEnemy, updatePatrolEnemy, damagePatrolEnemy } from '../../src/entities/patrol-enemy.js';

describe('Cybercore patrol prototype', () => {
  it('patrols between fixed bounds and reverses direction', () => {
    const enemy = createPatrolEnemy(100, 20);
    updatePatrolEnemy(enemy, 2);
    expect(enemy.x).toBe(220);
    expect(enemy.direction).toBe(-1);
    updatePatrolEnemy(enemy, 2);
    expect(enemy.x).toBe(-20);
    expect(enemy.direction).toBe(1);
  });
  it('uses provisional health and becomes inactive on defeat', () => {
    const enemy = createPatrolEnemy(100, 20);
    expect(damagePatrolEnemy(enemy, 1)).toBe(true);
    expect(enemy.health.currentHealth).toBe(2);
    expect(damagePatrolEnemy(enemy, 2)).toBe(true);
    expect(enemy.active).toBe(false);
    expect(damagePatrolEnemy(enemy, 1)).toBe(false);
  });
});
