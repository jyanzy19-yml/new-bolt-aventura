import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  loops: [],
  l1Runtimes: [],
  l2Runtimes: [],
  sceneRuntimes: [],
  inputManagers: [],
  reloadCalls: 0,
}));

vi.mock('../../src/core/fixed-step-loop.js', () => ({
  FixedStepLoop: class {
    constructor(options) {
      this.options = options;
      this.startCalls = 0;
      this.stopCalls = 0;
      mocks.loops.push(this);
    }

    start() {
      this.startCalls += 1;
      return true;
    }

    stop() {
      this.stopCalls += 1;
      return true;
    }
  },
}));

vi.mock('../../src/input/input-manager.js', () => ({
  InputManager: class {
    constructor() {
      this.enabled = true;
      this.enabledHistory = [];
      mocks.inputManagers.push(this);
    }

    consume() {
      return { pressed: [], released: [], held: [] };
    }

    setEnabled(enabled) {
      this.enabled = enabled;
      this.enabledHistory.push(enabled);
    }

    dispose() {}
  },
}));

vi.mock('../../src/input/touch-controls.js', () => ({
  TouchControls: class {
    mount() {}
    dispose() {}
  },
}));

vi.mock('../../src/gameplay/player-motor.js', () => ({
  PlayerMotor: class {
    constructor({ body }) {
      this.currentBody = { ...body };
      this.snapshot = {
        body: { ...body },
        velocity: { x: 0, y: 0 },
        facing: 1,
      };
    }

    update() {
      return this.snapshot;
    }

    reset(body) {
      this.currentBody = { ...body };
      this.snapshot = {
        ...this.snapshot,
        body: { ...body },
        velocity: { x: 0, y: 0 },
      };
      return this.snapshot;
    }
  },
}));

vi.mock('../../src/gameplay/player-scene-runtime.js', () => ({
  PlayerSceneRuntime: class {
    constructor() {
      this.current = {
        body: { x: 0, y: 0, width: 30, height: 46 },
        velocity: { x: 0, y: 0 },
      };
      this.resetCalls = [];
      mocks.sceneRuntimes.push(this);
    }

    get playerSnapshot() {
      return this.current;
    }

    update() {
      return this.current;
    }

    render() {}

    reset(body) {
      this.resetCalls.push({ ...body });
      this.current = {
        body: { ...body },
        velocity: { x: 0, y: 0 },
      };
      return this.current;
    }
  },
}));

vi.mock('../../src/gameplay/w1-l1-game-runtime.js', () => ({
  W1L1GameRuntime: class {
    constructor() {
      this.state = { completed: false };
      this.resetCalls = 0;
      mocks.l1Runtimes.push(this);
    }

    get snapshot() {
      return this.state;
    }

    update() {
      return this.state;
    }

    reset() {
      this.resetCalls += 1;
      this.state = { completed: false };
      return this.state;
    }
  },
}));

vi.mock('../../src/gameplay/combat-system.js', () => ({
  CombatSystem: class {
    constructor() {
      this.snapshot = {};
    }
  },
}));

vi.mock('../../src/gameplay/w1-l2-game-runtime.js', () => ({
  W1L2GameRuntime: class {
    constructor() {
      this.state = { completed: false };
      this.resetCalls = 0;
      mocks.l2Runtimes.push(this);
    }

    get snapshot() {
      return this.state;
    }

    update() {
      return this.state;
    }

    reset() {
      this.resetCalls += 1;
      this.state = { completed: false };
      return this.state;
    }

    respawn() {
      return { x: 100, y: 200 };
    }
  },
}));

vi.mock('../../src/levels/level-runtime.js', () => ({
  LevelRuntime: class {
    load(level) {
      return level;
    }

    unload() {}
  },
}));

vi.mock('../../src/levels/level-collision-adapter.js', () => ({
  createLevelCollisionWorld: () => ({}),
}));

vi.mock('../../src/levels/w1-l1.js', () => ({
  W1_L1: {
    id: 'w1-l1',
    spawn: { x: 100, y: 200 },
    bounds: { x: 0, y: 0, width: 5000, height: 450 },
    geometry: { solids: [], oneWayPlatforms: [] },
    objectives: [],
    enemy: { x: 400, y: 200, width: 30, height: 30 },
    interactables: [],
  },
  W1_L1_KEYBOARD_BINDINGS: {},
  W1_L1_PLAYER_TUNING: {},
  validateW1L1Content: (level) => level,
}));

vi.mock('../../src/levels/w1-l1-validation.js', () => ({
  validateW1L1Content: (level) => level,
}));

vi.mock('../../src/levels/w1-l2.js', () => ({
  W1_L2: {
    id: 'w1-l2',
    spawn: { x: 120, y: 210 },
    bounds: { x: 0, y: 0, width: 5000, height: 450 },
    geometry: { solids: [], oneWayPlatforms: [] },
    objectives: [],
    checkpoints: [],
    enemies: [],
    interactables: [],
  },
  W1_L2_KEYBOARD_BINDINGS: {},
  W1_L2_PLAYER_TUNING: {},
}));

vi.mock('../../src/levels/w1-l2-validation.js', () => ({
  validateW1L2Content: (level) => level,
}));

vi.mock('../../src/rendering/camera-2d.js', () => ({
  Camera2D: class {
    reset(body) {
      return { x: body.x, y: body.y };
    }

    update(body) {
      return { x: body.x, y: body.y };
    }
  },
}));

vi.mock('../../src/rendering/canvas-surface.js', () => ({
  CanvasSurface: class {
    resize() {}
  },
}));

vi.mock('../../src/rendering/w1-l1-canvas-renderer.js', () => ({
  W1L1CanvasRenderer: class {
    setState() {}
    render() {}
  },
}));

vi.mock('../../src/rendering/w1-l2-canvas-renderer.js', () => ({
  W1L2CanvasRenderer: class {
    setState() {}
    render() {}
  },
}));

class FakeElement {
  constructor(tagName) {
    this.tagName = tagName.toUpperCase();
    this.className = '';
    this.textContent = '';
    this.children = [];
    this.listeners = new Map();
    this.hidden = false;
    this.style = {};
    this.attributes = new Map();
  }

  append(...nodes) {
    for (const node of nodes) {
      node.parentNode = this;
      this.children.push(node);
    }
  }

  appendChild(node) {
    node.parentNode = this;
    this.children.push(node);
    return node;
  }

  removeChild(node) {
    const index = this.children.indexOf(node);
    if (index >= 0) this.children.splice(index, 1);
    node.parentNode = null;
    return node;
  }

  replaceChildren(...nodes) {
    for (const child of this.children) child.parentNode = null;
    this.children = [];
    this.append(...nodes);
  }

  addEventListener(type, callback) {
    const callbacks = this.listeners.get(type) ?? [];
    callbacks.push(callback);
    this.listeners.set(type, callbacks);
  }

  setAttribute(name, value) {
    this.attributes.set(name, value);
  }

  getBoundingClientRect() {
    return { width: 800, height: 450, left: 0, top: 0, right: 800, bottom: 450 };
  }

  click() {
    for (const callback of this.listeners.get('click') ?? []) {
      callback({ target: this });
    }
  }
}

function findButton(root, label) {
  if (root.tagName === 'BUTTON' && root.textContent === label) return root;
  for (const child of root.children) {
    const match = findButton(child, label);
    if (match) return match;
  }
  return null;
}

function createDocument() {
  const root = new FakeElement('div');
  return {
    root,
    document: {
      hidden: false,
      querySelector: (selector) => selector === '#app' ? root : null,
      createElement: (tagName) => new FakeElement(tagName),
      addEventListener() {},
      removeEventListener() {},
    },
  };
}

describe('main application flow composition', () => {
  beforeEach(() => {
    mocks.loops.length = 0;
    mocks.l1Runtimes.length = 0;
    mocks.l2Runtimes.length = 0;
    mocks.sceneRuntimes.length = 0;
    mocks.inputManagers.length = 0;
    mocks.reloadCalls = 0;

    const { root, document } = createDocument();
    globalThis.document = document;
    globalThis.window = {
      devicePixelRatio: 1,
      location: {
        reload: () => {
          mocks.reloadCalls += 1;
        },
      },
      addEventListener() {},
      removeEventListener() {},
    };
    globalThis.ResizeObserver = class {
      observe() {}
      disconnect() {}
    };
    globalThis.requestAnimationFrame = (callback) => {
      callback(0);
      return 1;
    };
    globalThis.__boltTestRoot = root;
  });

  it('shows honest loading state and can cancel before synchronous phase bootstrap', async () => {
    const pendingFrames = [];
    globalThis.requestAnimationFrame = (callback) => {
      pendingFrames.push(callback);
      return pendingFrames.length;
    };

    vi.resetModules();
    await import('../../src/main.js');

    const root = globalThis.__boltTestRoot;
    const newGameButton = findButton(root, 'NOVO JOGO');
    newGameButton.click();
    newGameButton.click();

    expect(pendingFrames).toHaveLength(1);
    expect(root.children[0].className).toBe('game-screen');
    expect(findButton(root, 'CANCELAR')).not.toBeNull();
    expect(root.children[0].children.some((child) => child.className === 'loading-overlay')).toBe(true);

    pendingFrames[0](0);
    expect(pendingFrames).toHaveLength(2);
    findButton(root, 'CANCELAR').click();
    expect(root.children[0].className).toBe('start-screen');
    expect(findButton(root, 'CANCELAR')).toBeNull();

    pendingFrames[1](0);
    await Promise.resolve();
    expect(mocks.loops).toHaveLength(0);
  });

  it('replays W1-L1 and W1-L2 in place and preserves the phase transition', async () => {
    vi.resetModules();
    await import('../../src/main.js');

    const root = globalThis.__boltTestRoot;
    expect(findButton(root, 'NOVO JOGO')).not.toBeNull();
    findButton(root, 'NOVO JOGO').click();
    await Promise.resolve();

    expect(mocks.loops).toHaveLength(1);
    expect(mocks.l1Runtimes).toHaveLength(1);
    const firstLoop = mocks.loops[0];
    const firstRuntime = mocks.l1Runtimes[0];
    const firstScene = mocks.sceneRuntimes[0];

    firstRuntime.state.completed = true;
    firstLoop.options.render(1);
    findButton(root, 'REJOGAR W1-L1').click();

    expect(firstRuntime.resetCalls).toBe(1);
    expect(firstScene.resetCalls.at(-1)).toEqual({
      x: 100,
      y: 200,
      width: 30,
      height: 46,
    });
    expect(firstLoop.startCalls).toBe(2);
    expect(root.children[0].className).toBe('game-screen');

    firstRuntime.state.completed = true;
    firstLoop.options.render(1);
    findButton(root, 'CONTINUAR PARA W1-L2').click();
    await Promise.resolve();

    expect(mocks.loops).toHaveLength(2);
    expect(mocks.l2Runtimes).toHaveLength(1);
    expect(root.children[0].className).toBe('game-screen');

    const secondLoop = mocks.loops[1];
    const secondRuntime = mocks.l2Runtimes[0];
    const secondScene = mocks.sceneRuntimes[1];
    secondRuntime.state.completed = true;
    secondLoop.options.render(1);
    findButton(root, 'REJOGAR W1-L2').click();

    expect(secondRuntime.resetCalls).toBe(1);
    expect(secondScene.resetCalls.at(-1)).toEqual({
      x: 120,
      y: 210,
      width: 30,
      height: 46,
    });
    expect(secondLoop.startCalls).toBe(2);
    expect(root.children[0].className).toBe('game-screen');
    expect(mocks.reloadCalls).toBe(0);
  });
});
