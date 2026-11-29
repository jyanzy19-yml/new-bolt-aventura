import { describe, expect, it } from 'vitest';
import { createPhaseRegistry } from '../../src/campaign/phase-registry.js';
import { PhaseManager } from '../../src/campaign/phase-manager.js';

const prototype = { id: 'QA-ROOM', worldId: 'qa', type: 'prototype', playerSpawn: { x: 0, y: 0 }, bounds: { width: 100, height: 100 }, platforms: [], enemySpawns: [], checkpoints: [] };
const first = { id: 'W1-L1', worldId: 'cybercore', type: 'blockout', playerSpawn: { x: 0, y: 0 }, bounds: { width: 100, height: 100 }, platforms: [], enemySpawns: [], checkpoints: [] };
const second = { id: 'W1-L2', worldId: 'cybercore', type: 'blockout', playerSpawn: { x: 0, y: 0 }, bounds: { width: 100, height: 100 }, platforms: [], enemySpawns: [], checkpoints: [] };

function manager(options) {
  return new PhaseManager(createPhaseRegistry([prototype, first, second]), options);
}

describe('PhaseManager', () => {
  it('activates a registered phase and returns the previous active phase', () => {
    const phases = manager();
    const initial = phases.activate('W1-L1');
    const next = phases.activate('W1-L2');
    expect(initial.ok).toBe(true);
    expect(initial.phase.id).toBe('W1-L1');
    expect(next.previousPhase.id).toBe('W1-L1');
    expect(phases.getActivePhase().id).toBe('W1-L2');
  });

  it('rejects unknown phases without replacing the current phase', () => {
    const phases = manager();
    phases.activate('W1-L1');
    const result = phases.activate('W9-L9');
    expect(result).toEqual({ ok: false, reason: 'unknown_phase', phase: null });
    expect(phases.getActivePhase().id).toBe('W1-L1');
  });

  it('rejects locked phases without changing the active phase', () => {
    const phases = manager();
    phases.activate('W1-L1');
    const result = phases.activate('W1-L2', { isUnlocked: (id) => id === 'W1-L1' });
    expect(result).toEqual({ ok: false, reason: 'locked_phase', phase: null });
    expect(phases.getActivePhase().id).toBe('W1-L1');
  });

  it('exposes campaign order without QA-only prototype phases by default', () => {
    const phases = manager();
    expect(phases.getPhaseOrder()).toEqual(['W1-L1', 'W1-L2']);
    expect(phases.getPhaseOrder({ includePrototypes: true })).toEqual(['QA-ROOM', 'W1-L1', 'W1-L2']);
  });

  it('deactivates the current phase and returns its previous definition', async () => {
    const phases = manager();
    phases.activate('W1-L1');
    const previous = await phases.deactivate();
    expect(previous.id).toBe('W1-L1');
    expect(phases.getActivePhase()).toBeNull();
  });

  it('prepares the next phase before swapping and disposes the previous resources after commit', async () => {
    const disposed = [];
    const phases = manager({
      preparePhase: async (phase) => ({ phaseId: phase.id }),
      disposePhase: async (resources, phase) => disposed.push([resources.phaseId, phase.id]),
    });
    const firstLoad = await phases.transitionTo('W1-L1');
    const secondLoad = await phases.transitionTo('W1-L2');
    expect(firstLoad.ok).toBe(true);
    expect(secondLoad.ok).toBe(true);
    expect(secondLoad.previousPhase.id).toBe('W1-L1');
    expect(phases.getActivePhase().id).toBe('W1-L2');
    expect(disposed).toEqual([['W1-L1', 'W1-L1']]);
  });

  it('keeps the current phase active when preparation fails', async () => {
    const phases = manager({
      preparePhase: async (phase) => {
        if (phase.id === 'W1-L2') throw new Error('asset load failed');
        return { phaseId: phase.id };
      },
    });
    await phases.transitionTo('W1-L1');
    const result = await phases.transitionTo('W1-L2');
    expect(result.ok).toBe(false);
    expect(result.reason).toBe('prepare_failed');
    expect(phases.getActivePhase().id).toBe('W1-L1');
  });

  it('disposes prepared resources when a pending transition is cancelled', async () => {
    let resolvePreparation;
    const disposed = [];
    const phases = manager({
      preparePhase: () => new Promise((resolve) => { resolvePreparation = resolve; }),
      disposePhase: async (resources) => disposed.push(resources.phaseId),
    });
    const pending = phases.transitionTo('W1-L2');
    await Promise.resolve();
    expect(typeof resolvePreparation).toBe('function');
    expect(phases.cancelTransition()).toBe(true);
    resolvePreparation({ phaseId: 'W1-L2' });
    const result = await pending;
    expect(result.reason).toBe('superseded');
    expect(phases.getActivePhase()).toBeNull();
    expect(disposed).toEqual(['W1-L2']);
  });

  it('an unknown destination invalidates an older pending transition', async () => {
    let resolvePreparation;
    const phases = manager({
      preparePhase: () => new Promise((resolve) => { resolvePreparation = resolve; }),
      disposePhase: async () => {},
    });
    const pending = phases.transitionTo('W1-L2');
    await Promise.resolve();
    const rejected = await phases.transitionTo('W9-L9');
    resolvePreparation({ phaseId: 'W1-L2' });
    const stale = await pending;
    expect(rejected.reason).toBe('unknown_phase');
    expect(stale.reason).toBe('superseded');
    expect(phases.getActivePhase()).toBeNull();
    expect(phases.pendingPhaseId).toBeNull();
  });

  it('allows only the latest concurrent transition to commit', async () => {
    const resolvers = new Map();
    const disposed = [];
    const phases = manager({
      preparePhase: (phase) => new Promise((resolve) => resolvers.set(phase.id, resolve)),
      disposePhase: async (resources) => disposed.push(resources.phaseId),
    });
    const firstPending = phases.transitionTo('W1-L1');
    await Promise.resolve();
    expect(resolvers.has('W1-L1')).toBe(true);
    const secondPending = phases.transitionTo('W1-L2');
    await Promise.resolve();
    expect(resolvers.has('W1-L2')).toBe(true);
    resolvers.get('W1-L2')({ phaseId: 'W1-L2' });
    const secondResult = await secondPending;
    resolvers.get('W1-L1')({ phaseId: 'W1-L1' });
    const firstResult = await firstPending;
    expect(secondResult.ok).toBe(true);
    expect(firstResult.reason).toBe('superseded');
    expect(phases.getActivePhase().id).toBe('W1-L2');
    expect(disposed).toEqual(['W1-L1']);
  });
});
