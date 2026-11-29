import { describe, expect, it } from 'vitest';
import { createPhaseRegistry } from '../../src/campaign/phase-registry.js';
import { PhaseManager } from '../../src/campaign/phase-manager.js';

const prototype = { id: 'QA-ROOM', worldId: 'qa', type: 'prototype', playerSpawn: { x: 0, y: 0 }, bounds: { width: 100, height: 100 }, platforms: [], enemySpawns: [], checkpoints: [] };
const first = { id: 'W1-L1', worldId: 'cybercore', type: 'blockout', playerSpawn: { x: 0, y: 0 }, bounds: { width: 100, height: 100 }, platforms: [], enemySpawns: [], checkpoints: [] };
const second = { id: 'W1-L2', worldId: 'cybercore', type: 'blockout', playerSpawn: { x: 0, y: 0 }, bounds: { width: 100, height: 100 }, platforms: [], enemySpawns: [], checkpoints: [] };

function manager() {
  return new PhaseManager(createPhaseRegistry([prototype, first, second]));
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

  it('deactivates the current phase and returns its previous definition', () => {
    const phases = manager();
    phases.activate('W1-L1');
    const previous = phases.deactivate();
    expect(previous.id).toBe('W1-L1');
    expect(phases.getActivePhase()).toBeNull();
  });
});
