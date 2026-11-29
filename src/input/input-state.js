const ACTIONS = new Set(['left', 'right', 'jump', 'dash', 'attack', 'interact']);
export class InputState {
  constructor() { this.held = new Set(); this.pressed = new Set(); }
  press(action) {
    if (!ACTIONS.has(action)) return;
    if (!this.held.has(action)) this.pressed.add(action);
    this.held.add(action);
  }
  release(action) { if (ACTIONS.has(action)) this.held.delete(action); }
  isHeld(action) { return this.held.has(action); }
  wasPressed(action) { return this.pressed.has(action); }
  consumePressed(action = null) {
    if (action) this.pressed.delete(action);
    else this.pressed.clear();
  }
  clear() { this.held.clear(); this.pressed.clear(); }
}
const KEY_ACTIONS = new Map([
  ['ArrowLeft', 'left'], ['KeyA', 'left'], ['ArrowRight', 'right'], ['KeyD', 'right'],
  ['Space', 'jump'], ['ArrowUp', 'jump'], ['KeyW', 'jump'],
  ['ShiftLeft', 'dash'], ['ShiftRight', 'dash'], ['KeyK', 'dash'],
  ['KeyJ', 'attack'], ['KeyF', 'attack'], ['Enter', 'attack'], ['KeyE', 'interact'],
]);
export class BrowserInput {
  constructor(root, state = new InputState()) {
    this.root = root; this.state = state; this.pointerActions = new Map();
    this.onKeyDown = (event) => {
      const action = KEY_ACTIONS.get(event.code);
      if (!action) return;
      event.preventDefault(); this.state.press(action);
    };
    this.onKeyUp = (event) => {
      const action = KEY_ACTIONS.get(event.code);
      if (action) this.state.release(action);
    };
    this.onPointerDown = (event) => {
      const button = event.target.closest('[data-action]');
      const action = button?.dataset.action;
      if (!ACTIONS.has(action)) return;
      event.preventDefault(); button.setPointerCapture?.(event.pointerId);
      this.pointerActions.set(event.pointerId, action); this.state.press(action);
    };
    this.onPointerEnd = (event) => {
      const action = this.pointerActions.get(event.pointerId);
      if (!action) return;
      this.pointerActions.delete(event.pointerId);
      if (![...this.pointerActions.values()].includes(action)) this.state.release(action);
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
  dispose() {
    window.removeEventListener('keydown', this.onKeyDown); window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur); document.removeEventListener('visibilitychange', this.onVisibility);
    this.root.removeEventListener('pointerdown', this.onPointerDown); this.root.removeEventListener('pointerup', this.onPointerEnd);
    this.root.removeEventListener('pointercancel', this.onPointerEnd); this.root.removeEventListener('lostpointercapture', this.onPointerEnd);
    this.clear();
  }
}
