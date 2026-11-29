const ACTIONS = new Set(['left', 'right', 'jump', 'dash', 'attack', 'interact']);
export class InputState {
  constructor() {
    this.held = new Set();
    this.pressed = new Set();
    this.heldSources = new Map();
  }
  press(action, source = 'default') {
    if (!ACTIONS.has(action)) return;
    let sources = this.heldSources.get(action);
    if (!sources) {
      sources = new Set();
      this.heldSources.set(action, sources);
    }
    const wasHeld = sources.size > 0;
    sources.add(source);
    this.held.add(action);
    if (!wasHeld && sources.size > 0) this.pressed.add(action);
  }
  release(action, source = 'default') {
    if (!ACTIONS.has(action)) return;
    const sources = this.heldSources.get(action);
    if (!sources) return;
    sources.delete(source);
    if (sources.size === 0) {
      this.heldSources.delete(action);
      this.held.delete(action);
    }
  }
  isHeld(action) { return this.held.has(action); }
  wasPressed(action) { return this.pressed.has(action); }
  consumePressed(action = null) {
    if (action) this.pressed.delete(action);
    else this.pressed.clear();
  }
  clear() { this.held.clear(); this.pressed.clear(); this.heldSources.clear(); }
}
const KEY_ACTIONS = new Map([
  ['ArrowLeft', 'left'], ['KeyA', 'left'], ['ArrowRight', 'right'], ['KeyD', 'right'],
  ['Space', 'jump'], ['ArrowUp', 'jump'], ['KeyW', 'jump'],
  ['ShiftLeft', 'dash'], ['ShiftRight', 'dash'], ['KeyK', 'dash'],
  ['KeyJ', 'attack'], ['KeyF', 'attack'], ['Enter', 'attack'], ['KeyE', 'interact'],
]);
export class BrowserInput {
  constructor(root, state = new InputState()) {
    this.root = root; this.state = state; this.pointerActions = new Map(); this.enabled = true;
    this.onKeyDown = (event) => {
      if (!this.enabled) return;
      const action = KEY_ACTIONS.get(event.code);
      if (!action) return;
      event.preventDefault(); this.state.press(action, `keyboard:${event.code}`);
    };
    this.onKeyUp = (event) => {
      if (!this.enabled) return;
      const action = KEY_ACTIONS.get(event.code);
      if (action) this.state.release(action, `keyboard:${event.code}`);
    };
    this.onPointerDown = (event) => {
      if (!this.enabled) return;
      const button = event.target.closest('[data-action]');
      const action = button?.dataset.action;
      if (!ACTIONS.has(action)) return;
      event.preventDefault(); button.setPointerCapture?.(event.pointerId);
      this.pointerActions.set(event.pointerId, action); this.state.press(action, `pointer:${event.pointerId}`);
    };
    this.onPointerEnd = (event) => {
      const action = this.pointerActions.get(event.pointerId);
      if (!action) return;
      this.pointerActions.delete(event.pointerId);
      this.state.release(action, `pointer:${event.pointerId}`);
    };
    this.onBlur = () => this.clear();
    this.onVisibility = () => { if (document.hidden) this.clear(); };
    window.addEventListener('keydown', this.onKeyDown, { passive: false });
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    document.addEventListener('visibilitychange', this.onVisibility);
    root.addEventListener('pointerdown', this.onPointerDown, { passive: false });
    root.addEventListener('pointerup', this.onPointerEnd);
    root.addEventListener('pointercancel', this.onPointerEnd);
    root.addEventListener('lostpointercapture', this.onPointerEnd);
  }
  clear() { this.pointerActions.clear(); this.state.clear(); }
  setEnabled(value) {
    this.enabled = Boolean(value);
    this.clear();
  }
  dispose() {
    window.removeEventListener('keydown', this.onKeyDown); window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur); document.removeEventListener('visibilitychange', this.onVisibility);
    this.root.removeEventListener('pointerdown', this.onPointerDown); this.root.removeEventListener('pointerup', this.onPointerEnd);
    this.root.removeEventListener('pointercancel', this.onPointerEnd); this.root.removeEventListener('lostpointercapture', this.onPointerEnd);
    this.clear();
  }
}
