import { describe, expect, it } from 'vitest';
import { W1L1GameRuntime } from '../../src/gameplay/w1-l1-game-runtime.js';
import { W1_L1 } from '../../src/levels/w1-l1.js';

const frame = (pressed = []) => ({ pressed, released: [], held: [] });
const playerAt = (x, y = 504, extra = {}) => ({ body: { x, y, width: 30, height: 46 }, ...extra });

describe('W1L1GameRuntime', () => {
  it('advances the main objective sequence from spatial progress', () => {
    const runtime = new W1L1GameRuntime(W1_L1);
    expect(runtime.snapshot.objectiveIndex).toBe(0);
    runtime.update(1 / 60, playerAt(800));
    expect(runtime.snapshot.objectiveIndex).toBe(1);
    runtime.update(1 / 60, playerAt(1600));
    expect(runtime.snapshot.objectiveIndex).toBe(2);
    runtime.update(1 / 60, playerAt(2800));
    expect(runtime.snapshot.objectiveIndex).toBe(3);
  });

  it('introduces movement, variable-jump, double-jump and Dash cues contextually', () => {
    const runtime = new W1L1GameRuntime(W1_L1);
    runtime.update(1 / 60, playerAt(160));
    expect(runtime.snapshot.message).toContain('MOVIMENTO');

    runtime.update(1 / 60, playerAt(220, 420, { jumpsRemaining: 1 }), frame(['jump']));
    expect(runtime.snapshot.message).toContain('SEGURE PULAR');

    runtime.update(1 / 60, playerAt(260, 350, { jumpsRemaining: 0 }), frame(['jump']));
    expect(runtime.snapshot.message).toContain('PULO DUPLO');

    runtime.update(1 / 60, playerAt(1600, 400, { jumpsRemaining: 0 }));
    runtime.update(1 / 60, playerAt(1600, 400, { jumpsRemaining: 0 }), frame(['dash']));
    expect(runtime.snapshot.message).toContain('DASH');
  });

  it('allows the optional diagnostic secret without completing the phase', () => {
    const runtime = new W1L1GameRuntime(W1_L1);
    runtime.update(1 / 60, playerAt(2210, 230));
    expect(runtime.snapshot.interactPrompt).toContain('DIAGNÓSTICO');
    runtime.update(1 / 60, playerAt(2210, 230), frame(['interact']));
    expect(runtime.snapshot.secretFound).toBe(true);
    expect(runtime.snapshot.completed).toBe(false);
  });

  it('completes only when the first synchronization point is activated', () => {
    const runtime = new W1L1GameRuntime(W1_L1);
    runtime.update(1 / 60, playerAt(3230, 500));
    expect(runtime.snapshot.interactPrompt).toContain('SINCRONIZAÇÃO');
    runtime.update(1 / 60, playerAt(3230, 500), frame(['interact']));
    expect(runtime.snapshot.checkpointActive).toBe(true);
    expect(runtime.snapshot.completed).toBe(true);
  });

  it('resolves side contact with a non-damaging bump and keeps the player outside the unit', () => {
    const runtime = new W1L1GameRuntime(W1_L1);
    const result = runtime.update(1 / 60, playerAt(1810, 506));
    expect(result.enemyContact).toBe(true);
    expect(result.contactResolution).not.toBeNull();
    expect(result.contactResolution.x + 30).toBeLessThanOrEqual(result.enemy.x + 0.001);
  });

  it('resets all phase progress and patrol state for replay', () => {
    const runtime = new W1L1GameRuntime(W1_L1);
    runtime.update(1 / 60, playerAt(2210, 230), frame(['interact']));
    runtime.update(1 / 60, playerAt(3230, 500), frame(['interact']));
    expect(runtime.snapshot.completed).toBe(true);
    expect(runtime.snapshot.secretFound).toBe(true);

    const state = runtime.reset();

    expect(state.objectiveIndex).toBe(0);
    expect(state.secretFound).toBe(false);
    expect(state.checkpointActive).toBe(false);
    expect(state.completed).toBe(false);
    expect(state.time).toBe(0);
    expect(state.enemy.x).toBe(W1_L1.enemy.x);
  });

  it('keeps the maintenance unit inside its patrol bounds', () => {
    const runtime = new W1L1GameRuntime(W1_L1);
    for (let index = 0; index < 500; index += 1) {
      runtime.update(1 / 60, playerAt(100));
    }
    const enemy = runtime.snapshot.enemy;
    expect(enemy.x).toBeGreaterThanOrEqual(enemy.patrolMin);
    expect(enemy.x + enemy.width).toBeLessThanOrEqual(enemy.patrolMax);
  });
});
