import './styles.css';

import { FixedStepLoop } from './core/fixed-step-loop.js';
import { InputManager } from './input/input-manager.js';
import { TouchControls } from './input/touch-controls.js';
import { PlayerMotor } from './gameplay/player-motor.js';
import { PlayerSceneRuntime } from './gameplay/player-scene-runtime.js';
import { W1L1GameRuntime } from './gameplay/w1-l1-game-runtime.js';
import { CombatSystem } from './gameplay/combat-system.js';
import { W1L2GameRuntime } from './gameplay/w1-l2-game-runtime.js';
import { LevelRuntime } from './levels/level-runtime.js';
import { createLevelCollisionWorld } from './levels/level-collision-adapter.js';
import { W1_L1, W1_L1_KEYBOARD_BINDINGS, W1_L1_PLAYER_TUNING } from './levels/w1-l1.js';
import { validateW1L1Content } from './levels/w1-l1-validation.js';
import { W1_L2, W1_L2_KEYBOARD_BINDINGS, W1_L2_PLAYER_TUNING } from './levels/w1-l2.js';
import { validateW1L2Content } from './levels/w1-l2-validation.js';
import { Camera2D } from './rendering/camera-2d.js';
import { CanvasSurface } from './rendering/canvas-surface.js';
import { W1L1CanvasRenderer } from './rendering/w1-l1-canvas-renderer.js';
import { W1L2CanvasRenderer } from './rendering/w1-l2-canvas-renderer.js';
import { CampaignSession } from './persistence/campaign-session.js';
import { CampaignSaveStore } from './persistence/campaign-save-store.js';
import { LoadingOverlay } from './ui/loading-overlay.js';

const LOGICAL_WIDTH = 800;
const LOGICAL_HEIGHT = 450;
const root = document.querySelector('#app');
let activeDispose = null;
let activeLoadingOverlay = null;
let bootInProgress = false;

if (!root) throw new Error('Elemento raiz #app não encontrado.');

function createCampaignSession() {
  try {
    return new CampaignSession({
      store: new CampaignSaveStore({ storage: globalThis.localStorage }),
    });
  } catch {
    return new CampaignSession();
  }
}

const campaignSession = createCampaignSession();

function nextPaint() {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    } else {
      setTimeout(resolve, 0);
    }
  });
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createSaveWarning(screen) {
  const warning = element('p', 'game-status', '');
  warning.hidden = true;
  screen.appendChild(warning);
  const refresh = () => {
    const error = campaignSession.snapshot.lastError;
    warning.hidden = !error;
    warning.textContent = error ? `SAVE NÃO CONFIRMADO // ${error.message}` : '';
  };
  refresh();
  return refresh;
}


async function bootW1L2({ checkpoint = null } = {}) {
  if (bootInProgress) return null;
  bootInProgress = true;
  const screen = element('main', 'game-screen');
  const topbar = element('header', 'game-topbar');
  const brand = element('span', 'game-brand', 'BOLT · AVENTURA');
  const phase = element('span', 'game-phase', 'W1-L2 / CYBERCORE');
  const pauseButton = element('button', 'pause-button', 'PAUSAR');
  pauseButton.type = 'button';
  topbar.append(brand, phase, pauseButton);

  const canvas = element('canvas', 'game-canvas');
  canvas.width = LOGICAL_WIDTH;
  canvas.height = LOGICAL_HEIGHT;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'BOLT em Ruas sem Sinal, segunda fase de Cybercore');

  const orientationHint = element('p', 'orientation-hint', 'Gire o dispositivo para jogar na horizontal.');
  const status = element('p', 'game-status', 'TOUCH: MOVIMENTO · PULAR · DASH · TIRO · ARMA · AÇÃO | TECLADO: A/D · ESPAÇO · F · 1–3 · R');
  const pauseOverlay = element('section', 'pause-overlay');
  const completionOverlay = element('section', 'completion-overlay');
  const defeatOverlay = element('section', 'completion-overlay');
  completionOverlay.hidden = true;
  defeatOverlay.hidden = true;

  const completionPanel = element('div', 'completion-panel');
  const completionTitle = element('h2', '', 'REPETIDOR RESTAURADO');
  const completionCopy = element('p', '', 'A passagem para a Fábrica de Ecos foi localizada. W1-L3 ainda está em produção.');
  const restartButton = element('button', 'primary-button', 'REJOGAR W1-L2');
  restartButton.type = 'button';
  completionPanel.append(completionTitle, completionCopy, restartButton);
  completionOverlay.appendChild(completionPanel);

  const defeatPanel = element('div', 'completion-panel');
  const defeatTitle = element('h2', '', 'SINAL PERDIDO');
  const defeatCopy = element('p', '', 'BOLT precisa reiniciar a travessia. Recomece a fase para tentar novamente.');
  const retryButton = element('button', 'primary-button', 'REAPARECER NO CHECKPOINT');
  retryButton.type = 'button';
  defeatPanel.append(defeatTitle, defeatCopy, retryButton);
  defeatOverlay.appendChild(defeatPanel);

  pauseOverlay.hidden = true;
  const pausePanel = element('div', 'pause-panel');
  const pauseTitle = element('h2', '', 'JOGO PAUSADO');
  const resumeButton = element('button', 'primary-button', 'CONTINUAR');
  resumeButton.type = 'button';
  pausePanel.append(pauseTitle, resumeButton);
  pauseOverlay.appendChild(pausePanel);
  screen.append(topbar, canvas, orientationHint, status, pauseOverlay, completionOverlay, defeatOverlay);
  root.replaceChildren(screen);
  activeLoadingOverlay?.dispose();
  const loadingOverlay = new LoadingOverlay(screen, {
    title: 'PREPARANDO W1-L2',
    message: 'Validando a fase e preparando os sistemas de Cybercore...',
    onCancel: () => {
      if (activeLoadingOverlay === loadingOverlay) activeLoadingOverlay = null;
      showStartScreen();
    },
  });
  activeLoadingOverlay = loadingOverlay;
  await nextPaint();
  if (loadingOverlay.cancelled) {
    bootInProgress = false;
    return null;
  }

  const cleanup = [];
  const runCleanup = () => {
    while (cleanup.length > 0) {
      try { cleanup.pop()(); } catch (cleanupError) { console.warn('Falha ao liberar recurso durante cleanup.', cleanupError); }
    }
  };
  try {
  const refreshSaveWarning = createSaveWarning(screen);

  const surface = new CanvasSurface(canvas, {
    logicalWidth: LOGICAL_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    maxDpr: 1.5,
  });
  const resizeSurface = () => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      surface.resize(rect.width, rect.height, window.devicePixelRatio || 1);
    }
  };
  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(resizeSurface) : null;
  cleanup.push(() => resizeObserver?.disconnect());
  resizeObserver?.observe(canvas);
  cleanup.push(() => window.removeEventListener('resize', resizeSurface));
  window.addEventListener('resize', resizeSurface);

  const inputManager = new InputManager({ keyboardBindings: W1_L2_KEYBOARD_BINDINGS });
  cleanup.push(() => inputManager.dispose());
  const touchControls = new TouchControls({
    inputManager,
    enabledActions: ['move-left', 'move-right', 'jump', 'dash', 'fire', 'weapon-next', 'interact'],
  });
  cleanup.push(() => touchControls.dispose());
  touchControls.mount(screen);

  const levelRuntime = new LevelRuntime();
  cleanup.push(() => levelRuntime.unload());
  const level = levelRuntime.load(validateW1L2Content(W1_L2));
  const collisionWorld = createLevelCollisionWorld(level);
  const combatSystem = new CombatSystem({ collisionWorld, worldBounds: level.bounds });
  const initialCheckpoint = checkpoint?.levelId === 'w1-l2'
    ? { checkpointId: checkpoint.checkpointId, position: checkpoint.position }
    : null;
  const gameRuntime = new W1L2GameRuntime({
    level,
    combatSystem,
    checkpoint: initialCheckpoint,
  });
  const initialSpawn = gameRuntime.snapshot.respawnPosition ?? level.spawn;
  const playerMotor = new PlayerMotor({
    body: { x: initialSpawn.x, y: initialSpawn.y, width: 30, height: 46 },
    collisionWorld,
    config: W1_L2_PLAYER_TUNING,
  });
  const camera = new Camera2D({
    viewportWidth: LOGICAL_WIDTH,
    viewportHeight: LOGICAL_HEIGHT,
    worldBounds: level.bounds,
    deadZone: { x: 280, y: 145, width: 240, height: 150 },
    lookAheadX: 48,
    smoothing: 8,
  });
  const renderer = new W1L2CanvasRenderer(surface);
  let latestInputFrame = { pressed: [], released: [], held: [] };
  const inputAdapter = {
    consume() {
      latestInputFrame = inputManager.consume();
      return latestInputFrame;
    },
  };
  const sceneRuntime = new PlayerSceneRuntime({
    inputManager: inputAdapter,
    playerMotor,
    camera,
    renderer,
    level,
  });

  let loop = null;
  let paused = false;
  let disposed = false;
  let defeated = false;
  let completionPersisted = false;
  let persistedCheckpointId = initialCheckpoint?.checkpointId ?? null;

  const pauseGame = () => {
    if (paused || disposed || gameRuntime.snapshot.completed || defeated) return;
    paused = true;
    loop?.stop();
    inputManager.setEnabled(false);
    pauseOverlay.hidden = false;
    pauseButton.textContent = 'RETOMAR';
  };
  const resumeGame = () => {
    if (!paused || disposed) return;
    paused = false;
    pauseOverlay.hidden = true;
    pauseButton.textContent = 'PAUSAR';
    inputManager.setEnabled(true);
    loop?.start();
  };

  pauseButton.addEventListener('click', () => paused ? resumeGame() : pauseGame());
  resumeButton.addEventListener('click', resumeGame);
  restartButton.addEventListener('click', () => {
    campaignSession.beginLevel('w1-l2');
    refreshSaveWarning();
    const state = gameRuntime.reset();
    completionPersisted = false;
    persistedCheckpointId = null;
    sceneRuntime.reset({
      x: level.spawn.x,
      y: level.spawn.y,
      width: 30,
      height: 46,
    });
    defeated = false;
    paused = false;
    completionOverlay.hidden = true;
    defeatOverlay.hidden = true;
    pauseOverlay.hidden = true;
    pauseButton.hidden = false;
    pauseButton.textContent = 'PAUSAR';
    inputManager.setEnabled(true);
    renderer.setState(state);
    loop.start();
  });
  retryButton.addEventListener('click', () => {
    const respawnPosition = gameRuntime.respawn();
    const currentBody = sceneRuntime.playerSnapshot.body;
    sceneRuntime.reset({
      ...currentBody,
      x: respawnPosition.x,
      y: respawnPosition.y,
    });
    defeated = false;
    defeatOverlay.hidden = true;
    pauseButton.hidden = false;
    inputManager.setEnabled(true);
    renderer.setState(gameRuntime.snapshot);
    loop.start();
  });

  loop = new FixedStepLoop({
    update: (deltaSeconds) => {
      sceneRuntime.update(deltaSeconds);
      const state = gameRuntime.update(deltaSeconds, sceneRuntime.playerSnapshot, latestInputFrame);
      if (state.checkpointId && state.checkpointId !== persistedCheckpointId) {
        campaignSession.setCheckpoint('w1-l2', state.checkpointId, state.respawnPosition);
        persistedCheckpointId = state.checkpointId;
        refreshSaveWarning();
      }
      renderer.setState(state);
      if (state.combat.playerDefeated && !defeated) {
        defeated = true;
        inputManager.setEnabled(false);
        defeatOverlay.hidden = false;
        pauseButton.hidden = true;
        loop.stop();
      }
      if (latestInputFrame.pressed.includes('pause')) pauseGame();
    },
    render: (alpha) => {
      sceneRuntime.render(alpha);
      if (gameRuntime.snapshot.completed) {
        if (!completionPersisted) {
          campaignSession.completeLevel('w1-l2');
          completionPersisted = true;
          refreshSaveWarning();
        }
        completionOverlay.hidden = false;
        pauseButton.hidden = true;
        inputManager.setEnabled(false);
        loop.stop();
      }
    },
    stepMs: 1000 / 60,
    maxFrameDeltaMs: 250,
    maxStepsPerFrame: 5,
  });
  cleanup.push(() => loop?.stop());

  const onVisibilityChange = () => {
    if (document.hidden && !paused && !defeated) pauseGame();
  };
  const onBlur = () => {
    if (!paused && !defeated) pauseGame();
  };
  const onFocus = () => {
    if (document.hidden || paused || disposed || defeated) return;
    inputManager.setEnabled(true);
    loop.start();
  };
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    loop.stop();
    window.removeEventListener('pagehide', dispose);
    resizeObserver?.disconnect();
    window.removeEventListener('resize', resizeSurface);
    window.removeEventListener('blur', onBlur);
    window.removeEventListener('focus', onFocus);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    touchControls.dispose();
    inputManager.dispose();
    levelRuntime.unload();
  };

  activeDispose = dispose;
  document.addEventListener('visibilitychange', onVisibilityChange);
  cleanup.push(() => document.removeEventListener('visibilitychange', onVisibilityChange));
  window.addEventListener('blur', onBlur);
  cleanup.push(() => window.removeEventListener('blur', onBlur));
  window.addEventListener('focus', onFocus);
  cleanup.push(() => window.removeEventListener('focus', onFocus));
  window.addEventListener('pagehide', dispose, { once: true });
  cleanup.push(() => window.removeEventListener('pagehide', dispose));
  resizeSurface();
  loop.start();
  loadingOverlay.complete();
  if (activeLoadingOverlay === loadingOverlay) activeLoadingOverlay = null;
  bootInProgress = false;
  return dispose;
  } catch (error) {
    bootInProgress = false;
    if (activeDispose) {
      try { activeDispose(); } catch (cleanupError) { console.warn('Falha ao encerrar fase anterior.', cleanupError); }
    } else {
      runCleanup();
    }
    activeDispose = null;
    loadingOverlay.fail(error, {
      onRetry: () => { void bootW1L2({ checkpoint }); },
    });
    return null;
  }
}

function showStartScreen() {
  bootInProgress = false;
  activeLoadingOverlay?.dispose();
  activeLoadingOverlay = null;
  activeDispose?.();
  activeDispose = null;
  const screen = element('main', 'start-screen');
  const panel = element('section', 'start-panel');
  const eyebrow = element('p', 'start-eyebrow', 'UMA AVENTURA COMEÇA');
  const title = element('h1', 'start-title', 'BOLT · AVENTURA');
  const phase = element('h2', 'start-phase', 'DESPERTAR ENTRE RUÍNAS');
  const copy = element('p', 'start-copy', 'BOLT desperta em Cybercore sem memória. Um sinal fragmentado aponta o caminho para fora das ruínas.');
  const start = element('button', 'primary-button', 'NOVO JOGO');
  start.type = 'button';
  const continueButton = element('button', 'primary-button', 'CONTINUAR');
  continueButton.type = 'button';
  const sessionState = campaignSession.snapshot;
  continueButton.hidden = !sessionState.canContinue || !sessionState.resumeLevelId;
  const saveNoticeText = sessionState.saveStatus === 'unsupported'
    ? 'SAVE DE VERSÃO MAIS NOVA DETECTADO. OS DADOS FORAM PRESERVADOS.'
    : sessionState.saveStatus === 'corrupt'
      ? 'SAVE CORROMPIDO. UM NOVO JOGO SÓ SUBSTITUIRÁ ESSA CÓPIA APÓS SUA ESCOLHA.'
      : sessionState.saveStatus === 'unavailable'
        ? 'ARMAZENAMENTO INDISPONÍVEL. O PROGRESSO DESTA SESSÃO NÃO SERÁ PERSISTIDO.'
        : sessionState.saveStatus === 'save-failed'
          ? 'FALHA AO SALVAR. O PROGRESSO NÃO FOI CONFIRMADO.'
          : sessionState.canContinue
            ? `PROGRESSO DISPONÍVEL — ${sessionState.progress.currentLevelId.toUpperCase()}.`
            : 'NENHUM PROGRESSO SALVO.';
  const saveNotice = element('p', 'start-copy', saveNoticeText);
  const controls = element('p', 'start-controls', 'TECLADO: A/D ou setas · Espaço: pular · Shift/C: Dash · E: interagir · P: pausar');
  panel.append(eyebrow, title, phase, copy, start, continueButton, saveNotice, controls);
  screen.appendChild(panel);
  root.replaceChildren(screen);
  start.addEventListener('click', () => {
    campaignSession.startNewGame();
    void bootLevel();
  });
  continueButton.addEventListener('click', () => {
    const state = campaignSession.snapshot;
    if (!state.canContinue || !state.resumeLevelId) return;
    if (state.resumeLevelId === 'w1-l2') {
      campaignSession.beginLevel('w1-l2');
      void bootW1L2({ checkpoint: state.progress.checkpoint });
    } else {
      campaignSession.beginLevel('w1-l1');
      void bootLevel();
    }
  });
}

async function bootLevel() {
  if (bootInProgress) return null;
  bootInProgress = true;
  const screen = element('main', 'game-screen');
  const topbar = element('header', 'game-topbar');
  const brand = element('span', 'game-brand', 'BOLT · AVENTURA');
  const phase = element('span', 'game-phase', 'W1-L1 / CYBERCORE');
  const pauseButton = element('button', 'pause-button', 'PAUSAR');
  pauseButton.type = 'button';
  topbar.append(brand, phase, pauseButton);

  const canvas = element('canvas', 'game-canvas');
  canvas.width = LOGICAL_WIDTH;
  canvas.height = LOGICAL_HEIGHT;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'BOLT em Despertar entre Ruínas, primeira fase de Cybercore');

  const orientationHint = element('p', 'orientation-hint', 'Gire o dispositivo para jogar na horizontal.');
  const status = element('p', 'game-status', 'TOUCH: movimento · PULAR · DASH · AÇÃO   |   TECLADO: A/D · Espaço · Shift · E');
  const pauseOverlay = element('section', 'pause-overlay');
  const completionOverlay = element('section', 'completion-overlay');
  completionOverlay.hidden = true;
  const completionPanel = element('div', 'completion-panel');
  const completionTitle = element('h2', '', 'FASE CONCLUÍDA');
  const completionCopy = element('p', '', 'O primeiro ponto de sincronização foi ativado. A rota para Ruas sem Sinal está liberada.');
  const restartButton = element('button', 'primary-button', 'REJOGAR W1-L1');
  restartButton.type = 'button';
  const continueButton = element('button', 'primary-button', 'CONTINUAR PARA W1-L2');
  continueButton.type = 'button';
  completionPanel.append(completionTitle, completionCopy, restartButton, continueButton);
  completionOverlay.appendChild(completionPanel);
  pauseOverlay.hidden = true;
  const pausePanel = element('div', 'pause-panel');
  const pauseTitle = element('h2', '', 'JOGO PAUSADO');
  const resumeButton = element('button', 'primary-button', 'CONTINUAR');
  resumeButton.type = 'button';
  pausePanel.append(pauseTitle, resumeButton);
  pauseOverlay.appendChild(pausePanel);
  screen.append(topbar, canvas, orientationHint, status, pauseOverlay, completionOverlay);
  root.replaceChildren(screen);
  activeLoadingOverlay?.dispose();
  const loadingOverlay = new LoadingOverlay(screen, {
    title: 'PREPARANDO W1-L1',
    message: 'Validando a fase e preparando os sistemas de Cybercore...',
    onCancel: () => {
      if (activeLoadingOverlay === loadingOverlay) activeLoadingOverlay = null;
      showStartScreen();
    },
  });
  activeLoadingOverlay = loadingOverlay;
  await nextPaint();
  if (loadingOverlay.cancelled) {
    bootInProgress = false;
    return null;
  }

  const cleanup = [];
  const runCleanup = () => {
    while (cleanup.length > 0) {
      try { cleanup.pop()(); } catch (cleanupError) { console.warn('Falha ao liberar recurso durante cleanup.', cleanupError); }
    }
  };
  try {
  const refreshSaveWarning = createSaveWarning(screen);

  const surface = new CanvasSurface(canvas, {
    logicalWidth: LOGICAL_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    maxDpr: 1.5,
  });
  const resizeSurface = () => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      surface.resize(rect.width, rect.height, window.devicePixelRatio || 1);
    }
  };
  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(resizeSurface) : null;
  resizeObserver?.observe(canvas);
  cleanup.push(() => resizeObserver?.disconnect());
  window.addEventListener('resize', resizeSurface);
  cleanup.push(() => window.removeEventListener('resize', resizeSurface));

  const inputManager = new InputManager({ keyboardBindings: W1_L1_KEYBOARD_BINDINGS });
  cleanup.push(() => inputManager.dispose());
  const touchControls = new TouchControls({
    inputManager,
    enabledActions: ['move-left', 'move-right', 'jump', 'dash', 'interact'],
  });
  cleanup.push(() => touchControls.dispose());
  touchControls.mount(screen);

  const levelRuntime = new LevelRuntime();
  cleanup.push(() => levelRuntime.unload());
  const level = levelRuntime.load(validateW1L1Content(W1_L1));
  const collisionWorld = createLevelCollisionWorld(level);
  const playerMotor = new PlayerMotor({
    body: { x: level.spawn.x, y: level.spawn.y, width: 30, height: 46 },
    collisionWorld,
    config: W1_L1_PLAYER_TUNING,
  });
  const camera = new Camera2D({
    viewportWidth: LOGICAL_WIDTH,
    viewportHeight: LOGICAL_HEIGHT,
    worldBounds: level.bounds,
    deadZone: { x: 280, y: 145, width: 240, height: 150 },
    lookAheadX: 48,
    smoothing: 8,
  });
  const renderer = new W1L1CanvasRenderer(surface);
  const gameRuntime = new W1L1GameRuntime(level);
  let latestInputFrame = { pressed: [], released: [], held: [] };
  const inputAdapter = {
    consume() {
      latestInputFrame = inputManager.consume();
      return latestInputFrame;
    },
  };
  const sceneRuntime = new PlayerSceneRuntime({
    inputManager: inputAdapter,
    playerMotor,
    camera,
    renderer,
    level,
  });

  let loop = null;
  let paused = false;
  let disposed = false;
  let completionPersisted = false;

  const pauseGame = () => {
    if (paused || disposed || gameRuntime.snapshot.completed) return;
    paused = true;
    loop?.stop();
    inputManager.setEnabled(false);
    pauseOverlay.hidden = false;
    pauseButton.textContent = 'RETOMAR';
  };
  const resumeGame = () => {
    if (!paused || disposed) return;
    paused = false;
    pauseOverlay.hidden = true;
    pauseButton.textContent = 'PAUSAR';
    inputManager.setEnabled(true);
    loop?.start();
  };

  pauseButton.addEventListener('click', () => paused ? resumeGame() : pauseGame());
  resumeButton.addEventListener('click', resumeGame);
  restartButton.addEventListener('click', () => {
    campaignSession.beginLevel('w1-l1');
    refreshSaveWarning();
    const state = gameRuntime.reset();
    completionPersisted = false;
    sceneRuntime.reset({
      x: level.spawn.x,
      y: level.spawn.y,
      width: 30,
      height: 46,
    });
    paused = false;
    completionOverlay.hidden = true;
    pauseOverlay.hidden = true;
    pauseButton.hidden = false;
    pauseButton.textContent = 'PAUSAR';
    inputManager.setEnabled(true);
    renderer.setState(state);
    loop.start();
  });
  continueButton.addEventListener('click', () => {
    campaignSession.beginLevel('w1-l2');
    activeDispose?.();
    activeDispose = null;
    void bootW1L2();
  });

  loop = new FixedStepLoop({
    update: (deltaSeconds) => {
      sceneRuntime.update(deltaSeconds);
      const state = gameRuntime.update(deltaSeconds, sceneRuntime.playerSnapshot, latestInputFrame);
      if (state.contactResolution) {
        const currentBody = sceneRuntime.playerSnapshot.body;
        sceneRuntime.reset(
          { ...currentBody, x: state.contactResolution.x, y: state.contactResolution.y },
          { facing: state.contactResolution.facing },
        );
      }
      renderer.setState(state);
      if (latestInputFrame.pressed.includes('pause')) pauseGame();
    },
    render: (alpha) => {
      sceneRuntime.render(alpha);
      if (gameRuntime.snapshot.completed) {
        if (!completionPersisted) {
          campaignSession.completeLevel('w1-l1', { nextLevelId: 'w1-l2' });
          completionPersisted = true;
          refreshSaveWarning();
        }
        completionOverlay.hidden = false;
        pauseButton.hidden = true;
        inputManager.setEnabled(false);
        loop.stop();
      }
    },
    stepMs: 1000 / 60,
    maxFrameDeltaMs: 250,
    maxStepsPerFrame: 5,
  });
  cleanup.push(() => loop?.stop());

  const onVisibilityChange = () => {
    if (document.hidden) {
      if (!paused) pauseGame();
    }
  };
  const onBlur = () => {
    if (!paused) pauseGame();
  };
  const onFocus = () => {
    if (document.hidden || paused || disposed) return;
    inputManager.setEnabled(true);
    loop.start();
  };
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    loop.stop();
    window.removeEventListener('pagehide', dispose);
    resizeObserver?.disconnect();
    window.removeEventListener('resize', resizeSurface);
    window.removeEventListener('blur', onBlur);
    window.removeEventListener('focus', onFocus);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    touchControls.dispose();
    inputManager.dispose();
    levelRuntime.unload();
  };

  activeDispose = dispose;
  document.addEventListener('visibilitychange', onVisibilityChange);
  cleanup.push(() => document.removeEventListener('visibilitychange', onVisibilityChange));
  window.addEventListener('blur', onBlur);
  cleanup.push(() => window.removeEventListener('blur', onBlur));
  window.addEventListener('focus', onFocus);
  cleanup.push(() => window.removeEventListener('focus', onFocus));
  window.addEventListener('pagehide', dispose, { once: true });
  cleanup.push(() => window.removeEventListener('pagehide', dispose));
  resizeSurface();
  loop.start();
  loadingOverlay.complete();
  if (activeLoadingOverlay === loadingOverlay) activeLoadingOverlay = null;
  bootInProgress = false;

  return dispose;
  } catch (error) {
    bootInProgress = false;
    if (activeDispose) {
      try { activeDispose(); } catch (cleanupError) { console.warn('Falha ao encerrar fase anterior.', cleanupError); }
    } else {
      runCleanup();
    }
    activeDispose = null;
    loadingOverlay.fail(error, {
      onRetry: () => { void bootLevel(); },
    });
    return null;
  }
}

showStartScreen();
