import { describe, expect, it } from 'vitest';
import { createPhaseRegistry } from '../../src/campaign/phase-registry.js';
import { validatePhaseDefinition } from '../../src/campaign/phase-schema.js';
import { CYBERCORE_PROTOTYPE_PHASE } from '../../src/campaign/phases/cybercore-prototype.js';

describe('phase definition and registry', () => {
  it('accepts the test-only Cybercore phase definition', () => {
    expect(validatePhaseDefinition(CYBERCORE_PROTOTYPE_PHASE).valid).toBe(true);
  });
  it('rejects invalid geometry and duplicate platform identifiers', () => {
    const invalid = {
      ...CYBERCORE_PROTOTYPE_PHASE,
      platforms: [
        { id: 'duplicate', x: 0, y: 0, width: 10, height: 10 },
        { id: 'duplicate', x: 20, y: 0, width: -1, height: 10 },
      ],
    };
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
});
