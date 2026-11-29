import { describe, expect, it } from 'vitest';
import { NarrativeTriggerSystem } from '../../src/narrative/narrative-trigger-system.js';

describe('NarrativeTriggerSystem', () => {
  const trigger = { id: 'signal-01', x: 20, y: 10, width: 30, height: 30, event: 'nexo-fragmented-signal' };
  it('fires once when the actor overlaps the trigger', () => {
    const system = new NarrativeTriggerSystem([trigger]);
    const actor = { x: 25, y: 15, width: 10, height: 10 };
    expect(system.update(actor)).toEqual(trigger);
    expect(system.update(actor)).toBeNull();
    expect(system.firedIds.has(trigger.id)).toBe(true);
  });
  it('restores a previously fired narrative event from campaign flags', () => {
    const system = new NarrativeTriggerSystem([trigger]);
    system.markFired('signal-01');
    expect(system.update({ x: 25, y: 15, width: 10, height: 10 })).toBeNull();
  });
  it('does not fire outside the trigger and can reset for a full phase restart', () => {
    const system = new NarrativeTriggerSystem([trigger]);
    expect(system.update({ x: 0, y: 0, width: 10, height: 10 })).toBeNull();
    system.update({ x: 25, y: 15, width: 10, height: 10 });
    system.reset();
    expect(system.firedIds.size).toBe(0);
  });
});
