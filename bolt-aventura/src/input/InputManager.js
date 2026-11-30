import { ACTIONS } from '../core/constants.js';
import { ActionBuffer } from './ActionBuffer.js';

const KEY_BINDINGS = {
  ArrowLeft: ACTIONS.LEFT,
  KeyA: ACTIONS.LEFT,
  ArrowRight: ACTIONS.RIGHT,
  KeyD: ACTIONS.RIGHT,
  Space: ACTIONS.JUMP,
  KeyW: ACTIONS.JUMP,
  ArrowUp: ACTIONS.JUMP,
  KeyZ: ACTIONS.JUMP,
  ShiftLeft: ACTIONS.DASH,
  ShiftRight: ACTIONS.DASH,
  KeyK: ACTIONS.DASH,
  KeyX: ACTIONS.DASH,
  KeyJ: ACTIONS.SHOOT,
  KeyF: ACTIONS.SHOOT,
  Enter: ACTIONS.SHOOT,
  KeyQ: ACTIONS.WEAPON,
  Tab: ACTIONS.WEAPON,
  Digit1: ACTIONS.WEAPON_1,
  Digit2: ACTIONS.WEAPON_2,
  Digit3: ACTIONS.WEAPON_3,
  KeyE: ACTIONS.INTERACT,
  Escape: ACTIONS.PAUSE,
  KeyP: ACTIONS.PAUSE
};

const BUFFERED_ACTIONS = new Set([ACTIONS.JUMP, ACTIONS.DASH, ACTIONS.WEAPON, ACTIONS.WEAPON_1, ACTIONS.WEAPON_2, ACTIONS.WEAPON_3, ACTIONS.INTERACT, ACTIONS.PAUSE]);

export class InputManager {
  constructor() {
    this.buffer = new ActionBuffer(0.12);
    this._sources = {
      keyboard: new Set(),
      touch: new Set()
    };
    this._held = new Set();
    this._justPressed = new Set();
    this._justReleased = new Set();
    this._attached = false;
    this._boundKeyDown = this._onKeyDown.bind(this);
    this._boundKeyUp = this._onKeyUp.bind(this);
  }

  attach(win = window) {
    if (this._attached) return;
    this._win = win;
    win.addEventListener('keydown', this._boundKeyDown);
    win.addEventListener('keyup', this._boundKeyUp);
    this._attached = true;
  }

  detach() {
    if (!this._attached) return;
    this._win.removeEventListener('keydown', this._boundKeyDown);
    this._win.removeEventListener('keyup', this._boundKeyUp);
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

  getMoveAxis() {
    const left = this.isHeld(ACTIONS.LEFT) ? 1 : 0;
    const right = this.isHeld(ACTIONS.RIGHT) ? 1 : 0;
    return right - left;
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
    this.buffer.clearPendingEdges();
  }

  _computeHeld(action) {
    for (const set of Object.values(this._sources)) {
      if (set.has(action)) return true;
    }
    return false;
  }

  _onKeyDown(e) {
    const action = KEY_BINDINGS[e.code];
    if (!action) return;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) {
      e.preventDefault();
    }
    if (e.repeat) return;
    this.setSourceAction('keyboard', action, true);
  }

  _onKeyUp(e) {
    const action = KEY_BINDINGS[e.code];
    if (!action) return;
    this.setSourceAction('keyboard', action, false);
  }
}
