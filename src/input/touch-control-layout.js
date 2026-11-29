const STORAGE_KEY = 'bolt_aventura_touch_layout_v1';
const ACTIONS = Object.freeze(['joystick', 'attack', 'interact', 'dash', 'jump']);

export const DEFAULT_TOUCH_LAYOUT = Object.freeze({
  schemaVersion: 1,
  size: 1,
  opacity: 0.82,
  positions: Object.freeze({
    joystick: Object.freeze({ x: 0.22, y: 0.75 }),
    attack: Object.freeze({ x: 0.68, y: 0.82 }),
    interact: Object.freeze({ x: 0.58, y: 0.66 }),
    dash: Object.freeze({ x: 0.80, y: 0.66 }),
    jump: Object.freeze({ x: 0.84, y: 0.82 }),
  }),
});

function safeLocalStorage() {
  try { return globalThis.localStorage ?? null; } catch { return null; }
}
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
}
function createDefaultState() {
  return {
    schemaVersion: DEFAULT_TOUCH_LAYOUT.schemaVersion,
    size: DEFAULT_TOUCH_LAYOUT.size,
    opacity: DEFAULT_TOUCH_LAYOUT.opacity,
    positions: Object.fromEntries(ACTIONS.map((action) => [action, { ...DEFAULT_TOUCH_LAYOUT.positions[action] }])),
  };
}
export function clampNormalizedControlCenter(x, y, controlWidth, controlHeight, stageWidth, stageHeight, margin = 4) {
  if (stageWidth <= 0 || stageHeight <= 0) {
    return { x: clamp(x, 0.10, 0.90), y: clamp(y, 0.15, 0.88) };
  }
  const minX = Math.min(0.49, (Math.max(0, controlWidth) / 2 + margin) / stageWidth);
  const minY = Math.min(0.49, (Math.max(0, controlHeight) / 2 + margin) / stageHeight);
  return {
    x: clamp(x, minX, 1 - minX),
    y: clamp(y, minY, 1 - minY),
  };
}

function sanitizeLayout(value) {
  if (!value || typeof value !== 'object' || value.schemaVersion !== 1) return createDefaultState();
  const clean = createDefaultState();
  clean.size = clamp(value.size, 0.85, 1.4);
  clean.opacity = clamp(value.opacity, 0.35, 1);
  for (const action of ACTIONS) {
    const point = value.positions?.[action];
    if (!point || typeof point !== 'object') continue;
    clean.positions[action] = {
      x: clamp(point.x, 0.10, 0.90),
      y: clamp(point.y, 0.15, 0.88),
    };
  }
  return clean;
}

export class TouchControlLayout {
  constructor({ storage = undefined } = {}) {
    this.storage = storage === undefined ? safeLocalStorage() : storage;
    this.state = this.readStored();
  }

  readStored() {
    try {
      const raw = this.storage?.getItem(STORAGE_KEY);
      return raw ? sanitizeLayout(JSON.parse(raw)) : createDefaultState();
    } catch {
      return createDefaultState();
    }
  }

  reload() {
    this.state = this.readStored();
    return this.getSnapshot();
  }

  getSnapshot() {
    return {
      schemaVersion: this.state.schemaVersion,
      size: this.state.size,
      opacity: this.state.opacity,
      positions: Object.fromEntries(ACTIONS.map((action) => [action, { ...this.state.positions[action] }])),
    };
  }

  setPosition(action, x, y) {
    if (!ACTIONS.includes(action)) return false;
    this.state.positions[action] = { x: clamp(x, 0.10, 0.90), y: clamp(y, 0.15, 0.88) };
    return true;
  }

  setSize(value) {
    this.state.size = clamp(value, 0.85, 1.4);
    return this.state.size;
  }

  setOpacity(value) {
    this.state.opacity = clamp(value, 0.35, 1);
    return this.state.opacity;
  }

  reset() {
    this.state = createDefaultState();
    return this.getSnapshot();
  }

  save() {
    try {
      if (!this.storage) return false;
      this.storage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      return true;
    } catch {
      return false;
    }
  }
}
