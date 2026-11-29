import { FixedStepClock } from '../core/fixed-step-clock.js';
export class GameLoop {
  constructor({ update, render, stepSeconds = 1 / 60 }) {
    this.update = update; this.render = render;
    this.clock = new FixedStepClock({ stepSeconds, maxFrameSeconds: 0.1, maxSteps: 5 });
    this.frameId = null; this.running = false; this.elapsedSeconds = 0;
    this.onFrame = this.onFrame.bind(this);
  }
  start() {
    if (this.running) return;
    this.running = true; this.clock.reset();
    this.frameId = requestAnimationFrame(this.onFrame);
  }
  onFrame(nowMs) {
    if (!this.running) return;
    const result = this.clock.advance(nowMs, (step) => {
      this.update(step); this.elapsedSeconds += step;
    });
    this.render(result.alpha, this.elapsedSeconds);
    this.frameId = requestAnimationFrame(this.onFrame);
  }
  stop() {
    this.running = false;
    if (this.frameId !== null) cancelAnimationFrame(this.frameId);
    this.frameId = null; this.clock.reset();
  }
}
