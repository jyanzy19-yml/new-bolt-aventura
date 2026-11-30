import { FIXED_DT, MAX_FRAME_DELTA, MAX_SIM_STEPS } from './constants.js';

export class GameLoop {
  constructor({ onUpdate, onRender, performanceMonitor = null }) {
    this.onUpdate = onUpdate;
    this.onRender = onRender;
    this.perf = performanceMonitor;
    this._rafId = null;
    this._running = false;
    this._paused = false;
    this._lastTime = 0;
    this._accumulator = 0;
    this._boundTick = this._tick.bind(this);
  }

  start() {
    if (this._running) return;
    this._running = true;
    this._paused = false;
    this._lastTime = performance.now();
    this._accumulator = 0;
    this._rafId = requestAnimationFrame(this._boundTick);
  }

  stop() {
    this._running = false;
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  setPaused(paused) {
    this._paused = Boolean(paused);
    if (!this._paused) {
      this._lastTime = performance.now();
      this._accumulator = 0;
    }
  }

  resetClock() {
    this._lastTime = performance.now();
    this._accumulator = 0;
  }

  stepDeterministic(dt) {
    const clamped = Math.min(Math.max(dt, 0), MAX_FRAME_DELTA);
    this._accumulator += clamped;
    let steps = 0;
    while (this._accumulator >= FIXED_DT && steps < MAX_SIM_STEPS) {
      this.onUpdate(FIXED_DT);
      this._accumulator -= FIXED_DT;
      steps++;
    }
    if (steps === MAX_SIM_STEPS && this._accumulator > FIXED_DT) {
      this._accumulator = 0;
    }
    return steps;
  }

  _tick(now) {
    if (!this._running) return;
    const rawDeltaMs = Math.max(0, now - this._lastTime);
    this._lastTime = now;
    const clampedSec = Math.min(rawDeltaMs / 1000, MAX_FRAME_DELTA);

    // Uma exceção em update/render NUNCA pode impedir o próximo frame (senão o jogo congela para sempre).
    // O erro é reportado via console.error (o smoke/CI falha por isso), limitado para não inundar o console.
    let t0 = performance.now(); let t1 = t0; let t2 = t0;
    try {
      if (!this._paused) {
        this.stepDeterministic(clampedSec);
      }
      t1 = performance.now();

      const alpha = this._paused ? 0 : Math.min(1, this._accumulator / FIXED_DT);
      this.onRender(alpha);
      t2 = performance.now();

      if (this.perf) {
        this.perf.recordFrame(rawDeltaMs, t1 - t0, t2 - t1);
      }
    } catch (err) {
      this._reportFrameError(err);
    } finally {
      if (this._running) this._rafId = requestAnimationFrame(this._boundTick);
    }
  }

  _reportFrameError(err) {
    this.frameErrorCount = (this.frameErrorCount || 0) + 1;
    if (this.frameErrorCount <= 3 || this.frameErrorCount % 600 === 0) {
      console.error(`[GameLoop] erro no frame (#${this.frameErrorCount}):`, err);
    }
  }
}
