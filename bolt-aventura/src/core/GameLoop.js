import { FIXED_DT, MAX_FRAME_DELTA, MAX_SIM_STEPS } from './constants.js';

const MAX_RECORDED_FRAME_ERRORS = 20;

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
    this._renderElapsedMs = 0;
    this.targetFps = 60;
    this.frameErrorCount = 0;
    this.frameErrors = [];
    this.lastFrameError = null;
    this._boundTick = this._tick.bind(this);
  }

  setTargetFps(fps) {
    this.targetFps = Number(fps) === 30 ? 30 : 60;
  }

  start() {
    if (this._running) return;
    this._running = true;
    this._paused = false;
    this._lastTime = performance.now();
    this._accumulator = 0;
    this._renderElapsedMs = 0;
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
      this._renderElapsedMs = 0;
    }
  }

  resetClock() {
    this._lastTime = performance.now();
    this._accumulator = 0;
    this._renderElapsedMs = 0;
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

  getErrorReport() {
    return {
      count: this.frameErrorCount,
      lastFrameError: this.lastFrameError,
      recent: this.frameErrors.map((e) => ({ ...e }))
    };
  }

  clearFrameErrors() {
    this.frameErrorCount = 0;
    this.frameErrors.length = 0;
    this.lastFrameError = null;
  }

  _tick(now) {
    if (!this._running) return;
    const rawDeltaMs = Math.max(0, now - this._lastTime);
    this._lastTime = now;
    const clampedSec = Math.min(rawDeltaMs / 1000, MAX_FRAME_DELTA);

    if (this.targetFps === 30) {
      this._renderElapsedMs += rawDeltaMs;
      if (this._renderElapsedMs < 31.5) {
        if (this._running) this._rafId = requestAnimationFrame(this._boundTick);
        return;
      }
      const frameSpanMs = this._renderElapsedMs;
      this._renderElapsedMs = 0;
      this._executeFrame(frameSpanMs, Math.min(frameSpanMs / 1000, MAX_FRAME_DELTA));
      return;
    }

    this._executeFrame(rawDeltaMs, clampedSec);
  }

  _executeFrame(rawDeltaMs, clampedSec) {
    const canMark = typeof performance !== 'undefined' && typeof performance.mark === 'function' && typeof performance.measure === 'function';
    let t0 = performance.now();
    let t1 = t0;
    let t2 = t0;
    try {
      if (canMark) performance.mark('bolt:update:start');
      if (!this._paused) {
        this.stepDeterministic(clampedSec);
      }
      t1 = performance.now();
      if (canMark) {
        performance.mark('bolt:update:end');
        performance.measure('bolt:update', 'bolt:update:start', 'bolt:update:end');
        performance.mark('bolt:render:start');
      }

      const alpha = this._paused ? 0 : Math.min(1, this._accumulator / FIXED_DT);
      this.onRender(alpha);
      t2 = performance.now();
      if (canMark) {
        performance.mark('bolt:render:end');
        performance.measure('bolt:render', 'bolt:render:start', 'bolt:render:end');
      }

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
    this.frameErrorCount += 1;
    const entry = {
      count: this.frameErrorCount,
      message: err?.message ? String(err.message) : String(err),
      stack: typeof err?.stack === 'string' ? err.stack : '',
      time: Date.now()
    };
    this.lastFrameError = entry.message;
    this.frameErrors.push(entry);
    if (this.frameErrors.length > MAX_RECORDED_FRAME_ERRORS) {
      this.frameErrors.shift();
    }
    if (this.perf) {
      this.perf.frameErrorCount = this.frameErrorCount;
    }
    if (this.frameErrorCount <= 3 || this.frameErrorCount % 600 === 0) {
      console.error(`[GameLoop] erro no frame (#${this.frameErrorCount}):`, err);
    }
  }
}
