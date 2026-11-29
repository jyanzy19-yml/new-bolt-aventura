import { describe, expect, it } from 'vitest';
import { DialogueSystem } from '../../src/narrative/dialogue-system.js';
import { W1_L1_NEXO_SIGNAL_DIALOGUE } from '../../src/narrative/dialogues/w1-l1-nexo-signal.js';

const dialogue = {
  id: 'intro',
  speakerName: 'NEXO',
  lines: [
    { id: 'line-01', text: 'Primeira linha.' },
    { id: 'line-02', text: 'Segunda linha.' },
  ],
};

function input(pressed = []) {
  const actions = new Set(pressed);
  const consumed = new Set();
  return {
    wasPressed: (action) => actions.has(action) && !consumed.has(action),
    consumePressed: (action) => consumed.add(action),
  };
}

describe('DialogueSystem', () => {
  it('starts a known dialogue at its first stable line ID', () => {
    const system = new DialogueSystem([dialogue]);
    const result = system.start('intro');
    expect(result.ok).toBe(true);
    expect(result.line.id).toBe('line-01');
    expect(system.isActive()).toBe(true);
  });

  it('advances lines and completes exactly once', () => {
    const system = new DialogueSystem([dialogue]);
    system.start('intro');
    expect(system.update(input(['interact'])).line.id).toBe('line-02');
    const completed = system.update(input(['interact']));
    expect(completed.completed).toBe(true);
    expect(completed.skipped).toBe(false);
    expect(system.isActive()).toBe(false);
    expect(system.advance()).toBeNull();
  });

  it('consumes the interaction press edge while dialogue is active', () => {
    const system = new DialogueSystem([dialogue]);
    system.start('intro');
    const state = input(['interact']);
    system.update(state);
    expect(state.wasPressed('interact')).toBe(false);
  });

  it('supports skip as the same completion boundary', () => {
    const system = new DialogueSystem([dialogue]);
    system.start('intro');
    const result = system.skip();
    expect(result.completed).toBe(true);
    expect(result.skipped).toBe(true);
    expect(system.isActive()).toBe(false);
  });

  it('rejects unknown or overlapping dialogues', () => {
    const system = new DialogueSystem([dialogue]);
    expect(system.start('missing')).toEqual({ ok: false, reason: 'unknown_dialogue' });
    system.start('intro');
    expect(system.start('intro')).toEqual({ ok: false, reason: 'dialogue_already_active' });
  });

  it('rejects invalid dialogue definitions, duplicate dialogue IDs and duplicate line IDs', () => {
    expect(() => new DialogueSystem([{ id: 'empty', speakerName: 'NEXO', lines: [] }])).toThrow('at least one line');
    expect(() => new DialogueSystem([dialogue, dialogue])).toThrow('Duplicate dialogue ID');
    expect(() => new DialogueSystem([{ id: 'bad-lines', speakerName: 'NEXO', lines: [
      { id: 'same', text: 'A' }, { id: 'same', text: 'B' },
    ] }])).toThrow('Duplicate line ID');
  });

  it('contains the approved stable W1-L1 NEXO opening line', () => {
    const system = new DialogueSystem([W1_L1_NEXO_SIGNAL_DIALOGUE]);
    const result = system.start('dialogue-w1-l1-nexo-signal');
    expect(result.line.id).toBe('nexo-w1-l1-signal-001');
    expect(result.line.text).toBe('Finalmente encontrei você. Ainda existe uma possibilidade de restaurar tudo.');
  });
});
