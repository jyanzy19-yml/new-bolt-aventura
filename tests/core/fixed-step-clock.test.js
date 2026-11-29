import { describe, expect, it, vi } from 'vitest';
import { FixedStepClock } from '../../src/core/fixed-step-clock.js';
describe('FixedStepClock', () => {
  it('does not simulate before receiving the first timestamp', () => {
    const clock = new FixedStepClock(); const update = vi.fn();
    expect(clock.advance(1000, update).steps).toBe(0); expect(update).not.toHaveBeenCalled();
  });
  it('runs deterministic fixed steps and exposes interpolation alpha', () => {
    const clock = new FixedStepClock({ stepSeconds: .01, maxFrameSeconds: .1, maxSteps: 10 });
    let steps = 0; clock.advance(0, () => { steps += 1; });
    const result = clock.advance(25, () => { steps += 1; });
    expect(steps).toBe(2); expect(result.alpha).toBeCloseTo(.5);
  });
  it('bounds catch-up and records dropped time after a long stall', () => {
    const clock = new FixedStepClock({ stepSeconds: .01, maxFrameSeconds: .1, maxSteps: 3 });
    clock.advance(0, () => {});
    const result = clock.advance(1000, () => {});
    expect(result.steps).toBe(3); expect(result.droppedSeconds).toBeGreaterThan(.9);
    expect(clock.accumulator).toBeLessThan(clock.stepSeconds);
  });
});
