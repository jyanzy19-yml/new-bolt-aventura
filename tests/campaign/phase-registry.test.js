import { describe, expect, it } from 'vitest';
import { createPhaseRegistry } from '../../src/campaign/phase-registry.js';
import { validatePhaseDefinition } from '../../src/campaign/phase-schema.js';
import { CYBERCORE_PROTOTYPE_PHASE } from '../../src/campaign/phases/cybercore-prototype.js';
import { CheckpointManager } from '../../src/campaign/checkpoint-manager.js';

describe('phase definition and registry', () => {
  it('accepts the test-only Cybercore phase definition', () => {
    expect(validatePhaseDefinition(CYBERCORE_PROTOTYPE_PHASE).valid).toBe(true);
  });
  it('rejects invalid geometry and duplicate platform identifiers', () => {
    const invalid = { ...CYBERCORE_PROTOTYPE_PHASE, platforms: [
      { id: 'duplicate', x: 0, y: 0, width: 10, height: 10 },
      { id: 'duplicate', x: 20, y: 0, width: -1, height: 10 },
    ] };
    const result = validatePhaseDefinition(invalid);
    expect(result.valid).toBe(false);
    expect(result.errors.some((error) => error.includes('duplicate platform id'))).toBe(true);
    expect(result.errors.some((error) => error.includes('invalid geometry'))).toBe(true);
  });
  it('registers immutable definitions and rejects duplicate IDs', () => {
    const registry = createPhaseRegistry([CYBERCORE_PROTOTYPE_PHASE]);
    const phase = registry.get('cybercore-prototype');
    expect(phase).not.toBeNull();
    expect(Object.isFrozen(phase.platforms)).toBe(true);
    expect(registry.has('missing-phase')).toBe(false);
    expect(() => registry.register(CYBERCORE_PROTOTYPE_PHASE)).toThrow('already registered');
  });
  it('activates a checkpoint once and returns its respawn location', () => {
    const manager = new CheckpointManager(CYBERCORE_PROTOTYPE_PHASE);
    const player = { x: 695, y: 380, width: 34, height: 46 };
    const activated = manager.update(player);
    expect(activated.id).toBe('checkpoint-prototype-01');
    expect(manager.update(player)).toBeNull();
    expect(manager.getRespawnPoint()).toEqual({ x: 660, y: 374 });
    manager.reset();
    expect(manager.restoreCheckpoint('checkpoint-prototype-01')).toBe(true);
    expect(manager.restoreCheckpoint('missing-checkpoint')).toBe(false);
    expect(manager.getRespawnPoint()).toEqual({ x: 660, y: 374 });
    manager.reset();
    expect(manager.getRespawnPoint()).toEqual(CYBERCORE_PROTOTYPE_PHASE.playerSpawn);
  });
});
