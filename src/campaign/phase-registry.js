import { assertPhaseDefinition } from './phase-schema.js';

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const child of Object.values(value)) deepFreeze(child);
  }
  return value;
}

export function createPhaseRegistry(definitions = []) {
  const phases = new Map();
  const register = (definition) => {
    assertPhaseDefinition(definition);
    if (phases.has(definition.id)) throw new Error(`Phase already registered: ${definition.id}`);
    const immutable = deepFreeze(JSON.parse(JSON.stringify(definition)));
    phases.set(immutable.id, immutable);
    return immutable;
  };
  for (const definition of definitions) register(definition);
  return Object.freeze({
    register,
    get: (id) => phases.get(id) ?? null,
    list: () => [...phases.values()],
    has: (id) => phases.has(id),
  });
}
