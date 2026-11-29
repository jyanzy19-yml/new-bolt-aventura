/** Fixed-step simulation clock with bounded catch-up after frame stalls. */
export class FixedStepClock {
  constructor({ stepSeconds = 1 / 60, maxFrameSeconds = 0.1, maxSteps = 5 } = {}) {
    if (!Number.isFinite(stepSeconds) || stepSeconds <= 0) throw new RangeError('stepSeconds must be positive.');
    if (!Number.isFinite(maxFrameSeconds) || maxFrameSeconds < stepSeconds) throw new RangeError('maxFrameSeconds must be at least one step.');
    if (!Number.isInteger(maxSteps) || maxSteps < 1) throw new RangeError('maxSteps must be a positive integer.');
    this.stepSeconds = stepSeconds; this.maxFrameSeconds = maxFrameSeconds; this.maxSteps = maxSteps;
    this.lastTimeMs = null; this.accumulator = 0; this.droppedSeconds = 0;
  }
  reset(nowMs = null) {
    this.lastTimeMs = Number.isFinite(nowMs) ? nowMs : null;
    this.accumulator = 0;
  }
  advance(nowMs, update) {
    if (!Number.isFinite(nowMs)) throw new TypeError('nowMs must be finite.');
    if (typeof update !== 'function') throw new TypeError('update must be a function.');
    if (this.lastTimeMs === null) {
      this.lastTimeMs = nowMs;
      return { steps: 0, alpha: 0, frameSeconds: 0, droppedSeconds: 0 };
    }
    const rawSeconds = Math.max(0, (nowMs - this.lastTimeMs) / 1000);
    this.lastTimeMs = nowMs;
    const frameSeconds = Math.min(rawSeconds, this.maxFrameSeconds);
    let droppedSeconds = rawSeconds - frameSeconds;
    this.accumulator += frameSeconds;
    let steps = 0;
    while (this.accumulator >= this.stepSeconds && steps < this.maxSteps) {
      update(this.stepSeconds); this.accumulator -= this.stepSeconds; steps += 1;
    }
    if (this.accumulator >= this.stepSeconds) {
      const retained = this.accumulator % this.stepSeconds;
      droppedSeconds += this.accumulator - retained; this.accumulator = retained;
    }
    this.droppedSeconds += droppedSeconds;
    return { steps, alpha: this.accumulator / this.stepSeconds, frameSeconds, droppedSeconds };
  }
}
