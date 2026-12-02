import test from 'node:test';
import assert from 'node:assert/strict';
import { PauseController } from '../../src/app/PauseController.js';
import { RunState } from '../../src/app/RunState.js';
import { Camera2D } from '../../src/core/Camera2D.js';
import { GAME_STATES } from '../../src/core/constants.js';

test('PauseController suspende com segurança, salva progresso, pausa áudio/loop e retoma sem duplicação', () => {
  let persistCalls = 0;
  let audioSuspend = 0;
  let audioResume = 0;
  let loopPaused = false;
  let clockResets = 0;
  let pauseRendered = 0;

  const fakeGame = {
    state: GAME_STATES.PLAYING,
    currentLevel: { level_id: 'W1-L1', title: 'W1-L1' },
    elapsedLevelTime: 18.5,
    collectibles: { crystalsCollectedInSession: 12 },
    progress: { state: { active_checkpoint_id: 'cp1' }, hasSavedCampaign: () => true, persist: async () => { persistCalls++; } },
    combat: { setAutoFire() {} },
    input: { clearAllState() {} },
    touchControls: { resetAll() {} },
    ui: { setTouchVisible() {}, renderPauseMenu() { pauseRendered++; }, hideScreens() {} },
    audio: { suspend() { audioSuspend++; }, resume() { audioResume++; } },
    loop: { setPaused(p) { loopPaused = p; }, resetClock() { clockResets++; } },
    _shouldShowTouchControls: () => true
  };

  const ctrl = new PauseController(fakeGame);
  ctrl.handleSuspend();
  ctrl.handleSuspend();
  assert.equal(fakeGame.state, GAME_STATES.PAUSED);
  assert.equal(audioSuspend, 1);
  assert.equal(persistCalls, 1);
  assert.equal(pauseRendered, 1);
  assert.equal(loopPaused, true);

  ctrl.handleResume();
  assert.equal(audioResume, 1);
  assert.equal(loopPaused, false);
  assert.equal(clockResets, 1);
  ctrl.resumeGameplay();
  assert.equal(fakeGame.state, GAME_STATES.PLAYING);
});

test('Camera2D nunca exibe fora dos limites do mundo e mantém foco cinemático independente do shake (ADR-006)', () => {
  const cam = new Camera2D();
  cam.setBounds(2400, 720);
  cam.setViewportAspect(16 / 9);
  const target = { x: -50, y: -40, w: 34, h: 48, vx: -280, vy: -300, facing: -1 };
  cam.snapTo(target);
  for (let i = 0; i < 40; i++) cam.update(target, 1 / 60);
  assert.ok(cam.x >= 0 && cam.x <= 2400 - cam.width);
  assert.ok(cam.y >= 0 && cam.y <= 720 - cam.height);

  cam.triggerCinematicFocus({ duration: 1.5, zoom: 1.24 });
  for (let i = 0; i < 30; i++) cam.update({ x: 2390, y: 700, w: 34, h: 48, vx: 200, vy: 200, facing: 1 }, 1 / 60);
  assert.ok(cam.zoom > 1.18);
});

test('RunState entrega recompensas de derrota de chefe, libera portal e abre diálogo de vitória', () => {
  let crystalsAdded = 0;
  let goalUnlocked = false;
  let dlgOpened = false;
  const fakeGame = {
    state: GAME_STATES.PLAYING, hitStopTimer: 0, slowMoTimer: 0, timeScale: 1,
    settingsStore: { values: { reduceEffects: false } },
    combat: { clearEnemyProjectiles() {} }, camera: { shake() {} }, audio: { playSfx() {} },
    progress: { addCrystals(n) { crystalsAdded += n; } }, collectibles: { recordBonusCrystals() {} },
    boss: { x: 400, y: 300, w: 72, h: 80 }, particles: { burst() {}, spawnText() {} },
    interactions: { unlockGoal() { goalUnlocked = true; } }, cinematic: { showFragmentFlourish() {} },
    ui: { showToast() {} }, input: { clearAllState() {} }, touchControls: { resetAll() {} },
    dialogue: { open() { dlgOpened = true; } }
  };
  const run = new RunState(fakeGame);
  run.handleBossDefeated({ id: 'boss_w1_guardian', fragmentName: 'Fragmento da Origem' });
  assert.equal(crystalsAdded, 40);
  assert.equal(goalUnlocked, true);
  assert.equal(dlgOpened, true);
});
