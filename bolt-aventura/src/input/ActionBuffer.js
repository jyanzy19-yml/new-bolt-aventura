export class ActionBuffer {
  constructor(defaultWindowSec = 0.12) {
    this.defaultWindowSec = defaultWindowSec;
    this._timers = new Map();
  }

  push(action, windowSec = this.defaultWindowSec) {
    this._timers.set(action, Math.max(windowSec, this._timers.get(action) || 0));
  }

  update(dt) {
    for (const [action, remaining] of this._timers.entries()) {
      const next = remaining - dt;
      if (next <= 0) {
        this._timers.delete(action);
      } else {
        this._timers.set(action, next);
      }
    }
  }

  consume(action) {
    if (this._timers.has(action)) {
      this._timers.delete(action);
      return true;
    }
    return false;
  }

  has(action) {
    return this._timers.has(action);
  }

  clearPendingEdges() {
    this._timers.clear();
  }
}
