export class PerformanceMonitor {
  constructor(sampleSize = 120) {
    this.sampleSize = Math.max(10, Math.floor(Number.isFinite(sampleSize) ? sampleSize : 120));
    this._ring = new Float64Array(this.sampleSize);
    this._scratch = new Float64Array(this.sampleSize);
    this._cursor = 0;
    this._count = 0;
    this._framesSinceSort = 0;
    this._slowWindows = 0;
    this._fastWindows = 0;

    this.updateMs = 0;
    this.renderMs = 0;
    this.entityCount = 0;
    this.particleCount = 0;
    this.projectileCount = 0;
    this.drawCalls = 0;
    this.fps = 60;
    this.avgFrameMs = 16.67;
    this.p50FrameMs = 16.67;
    this.p95FrameMs = 16.67;
    this.p99FrameMs = 16.67;
    this.heapMb = null;
    this.lowParticleMode = false;
    this.loadTimeMs = 0;
    this.spikeCount = 0;
  }

  recordFrame(frameMs, updateMs, renderMs) {
    this._ring[this._cursor] = frameMs;
    this._cursor = (this._cursor + 1) % this.sampleSize;
    if (this._count < this.sampleSize) this._count++;

    this.updateMs = updateMs;
    this.renderMs = renderMs;
    if (frameMs > 33.4) this.spikeCount++;
    this._framesSinceSort++;

    if (this._count >= 10 && this._framesSinceSort >= 12) {
      this._framesSinceSort = 0;
      let sum = 0;
      for (let i = 0; i < this._count; i++) {
        const value = this._ring[i];
        this._scratch[i] = value;
        sum += value;
      }
      for (let i = this._count; i < this.sampleSize; i++) this._scratch[i] = Infinity;
      this.avgFrameMs = sum / this._count;
      this.fps = this.avgFrameMs > 0 ? Math.min(240, 1000 / this.avgFrameMs) : 60;

      this._scratch.sort();
      this.p50FrameMs = this._scratch[Math.floor((this._count - 1) * 0.50)];
      this.p95FrameMs = this._scratch[Math.min(this._count - 1, Math.floor((this._count - 1) * 0.95))];
      this.p99FrameMs = this._scratch[Math.min(this._count - 1, Math.floor((this._count - 1) * 0.99))];

      // Hysteresis-controlled adaptive quality suggestion (decorative FX only; never affects physics/controls)
      if (this.p95FrameMs > 26) {
        this._slowWindows++;
        this._fastWindows = 0;
        if (this._slowWindows >= 3) this.lowParticleMode = true;
      } else if (this.p95FrameMs < 19) {
        this._fastWindows++;
        this._slowWindows = 0;
        if (this._fastWindows >= 6) this.lowParticleMode = false;
      }

      if (typeof performance !== 'undefined' && performance.memory?.usedJSHeapSize) {
        this.heapMb = performance.memory.usedJSHeapSize / (1024 * 1024);
      }
    }
  }

  recordLoadTime(ms) {
    if (Number.isFinite(ms) && ms >= 0) this.loadTimeMs = Number(ms.toFixed(1));
  }

  setSceneCounts({ entities = 0, particles = 0, projectiles = 0, drawCalls = 0 }) {
    this.entityCount = entities;
    this.particleCount = particles;
    this.projectileCount = projectiles;
    this.drawCalls = drawCalls;
  }

  getSnapshot() {
    return {
      fps: Math.round(this.fps),
      avgFrameMs: Number(this.avgFrameMs.toFixed(2)),
      p50FrameMs: Number(this.p50FrameMs.toFixed(2)),
      p95FrameMs: Number(this.p95FrameMs.toFixed(2)),
      p99FrameMs: Number(this.p99FrameMs.toFixed(2)),
      updateMs: Number(this.updateMs.toFixed(2)),
      renderMs: Number(this.renderMs.toFixed(2)),
      entities: this.entityCount,
      particles: this.particleCount,
      projectiles: this.projectileCount,
      drawCalls: this.drawCalls,
      heapMb: this.heapMb !== null ? Number(this.heapMb.toFixed(1)) : null,
      lowParticleMode: this.lowParticleMode,
      loadTimeMs: this.loadTimeMs,
      spikeCount: this.spikeCount
    };
  }

  formatBadge() {
    const mem = this.heapMb !== null ? ` | ${this.heapMb.toFixed(0)}MB` : '';
    const eco = this.lowParticleMode ? ' [ECO]' : '';
    return `${Math.round(this.fps)} FPS | p50:${this.p50FrameMs.toFixed(1)} p95:${this.p95FrameMs.toFixed(1)}ms | U:${this.updateMs.toFixed(1)} R:${this.renderMs.toFixed(1)} | DC:${this.drawCalls}${mem}${eco}`;
  }
}
