import { describe, expect, it } from 'vitest';
import { validatePhaseDefinition } from '../../src/campaign/phase-schema.js';
import { W1_L1_BLOCKOUT } from '../../src/campaign/phases/w1-l1-blockout.js';

describe('W1-L1 blockout data', () => {
  it('is a valid blockout and remains distinct from a validated campaign release', () => {
    expect(validatePhaseDefinition(W1_L1_BLOCKOUT).valid).toBe(true);
    expect(W1_L1_BLOCKOUT.id).toBe('W1-L1');
    expect(W1_L1_BLOCKOUT.type).toBe('blockout');
    expect(W1_L1_BLOCKOUT.designStatus).toBe('BLOCKOUT_PROVISIONAL');
  });
  it('preserves the four approved route sections and first shelter checkpoint', () => {
    expect(W1_L1_BLOCKOUT.sections.map((section) => section.id)).toEqual([
      'awakening-chamber', 'collapsed-corridor', 'open-courtyard', 'maintenance-shelter',
    ]);
    expect(W1_L1_BLOCKOUT.checkpoints[0].id).toBe('cybercore_w1_l1_sync_checkpoint');
    expect(W1_L1_BLOCKOUT.narrativeTriggers[0].event).toBe('nexo-fragmented-signal');
    expect(W1_L1_BLOCKOUT.tutorialPrompts).toHaveLength(5);
    expect(W1_L1_BLOCKOUT.tutorialPrompts.at(-1).id).toBe('tutorial-double-jump');
    expect(W1_L1_BLOCKOUT.interactables[0].canonical).toBe(false);
    expect(W1_L1_BLOCKOUT.interactables[0].contentStatus).toBe('placeholder');
    expect(W1_L1_BLOCKOUT.pendingSystems).toContain('nexo-dialogue');
  });
  it('keeps the first maintenance encounter optional and explicitly non-canonical', () => {
    expect(W1_L1_BLOCKOUT.enemySpawns[0].role).toBe('optional-low-introduction');
    expect(W1_L1_BLOCKOUT.enemySpawns[0].canonicalArchetype).toBe(false);
  });
});
