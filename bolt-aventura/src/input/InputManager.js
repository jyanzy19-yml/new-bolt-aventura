import { ACTIONS } from '../core/constants.js';
import { ActionBuffer } from './ActionBuffer.js';

const BUFFERED_ACTIONS = new Set([
  ACTIONS.JUMP,
  ACTIONS.DASH,
  ACTIONS.WEAPON,
  ACTIONS.WEAPON_1,
  ACTIONS.WEAPON_2,
  ACTIONS.WEAPON_3,
  ACTIONS.NEXO,
  ACTIONS.INTERACT,
  ACTIONS.PAUSE
]);

export class InputManager {
  constructor() {
    this.buffer = new ActionBuffer(0.12);
    this._sources = {
      touch: new Set()
    };
    this._held = new Set();
    this._justPressed = new Set();
    this._justReleased = new Set();
    this._analogAxes = new Map();
    this._attached = false;
  }

  attach() {
    this._attached = true;
  }

  detach() {
    this.clearAllState();
    this._analogAxes = new Map();
    this._attached = false;
  }

  setSourceAction(source, action, active) {
    if (!this._sources[source]) {
      this._sources[source] = new Set();
    }
    const wasHeld = this.isHeld(action);
    if (active) {
      this._sources[source].add(action);
    } else {
      this._sources[source].delete(action);
    }
    const nowHeld = this._computeHeld(action);
    if (nowHeld && !wasHeld) {
      this._held.add(action);
      this._justPressed.add(action);
      if (BUFFERED_ACTIONS.has(action)) {
        this.buffer.push(action);
      }
    } else if (!nowHeld && wasHeld) {
      this._held.delete(action);
      this._justReleased.add(action);
    }
  }

  isHeld(action) {
    return this._held.has(action);
  }

  wasPressed(action) {
    return this._justPressed.has(action);
  }

  wasReleased(action) {
    return this._justReleased.has(action);
  }

  consumeBuffered(action) {
    return this.buffer.consume(action);
  }

  setAnalogAxis(source, value = 0) {
    const num = Number(value);
    const clamped = Number.isFinite(num) ? Math.max(-1, Math.min(1, num)) : 0;
    if (Math.abs(clamped) < 1e-4) {
      this._analogAxes.delete(source);
    } else {
      this._analogAxes.set(source, clamped);
    }
  }

  getMoveAxis() {
    const left = this.isHeld(ACTIONS.LEFT) ? 1 : 0;
    const right = this.isHeld(ACTIONS.RIGHT) ? 1 : 0;
    const digital = right - left;
    if (digital !== 0) return digital;
    let best = 0;
    for (const v of this._analogAxes.values()) {
      if (Math.abs(v) > Math.abs(best)) best = v;
    }
    return best;
  }

  update(dt) {
    this.buffer.update(dt);
  }

  endFrame() {
    this._justPressed.clear();
    this._justReleased.clear();
  }

  clearAllState() {
    for (const set of Object.values(this._sources)) {
      set.clear();
    }
    this._held.clear();
    this._justPressed.clear();
    this._justReleased.clear();
    this._analogAxes.clear();
    this.buffer.clearPendingEdges();
  }

  _computeHeld(action) {
    for (const set of Object.values(this._sources)) {
      if (set.has(action)) return true;
    }
    return false;
  }
}
