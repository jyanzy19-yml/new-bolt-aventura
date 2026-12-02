import test from 'node:test';
import assert from 'node:assert/strict';
import { GameLoop } from '../../src/core/GameLoop.js';
import { PerformanceMonitor } from '../../src/core/PerformanceMonitor.js';
import { GameStateMachine, canTransitionState } from '../../src/core/GameStateMachine.js';
import { GAME_STATES } from '../../src/core/constants.js';

test('GameLoop registra frameErrorCount, pilha dos últimos erros e sincroniza com PerformanceMonitor sem travar', () => {
  const perf = new PerformanceMonitor(30);
  const origErr = console.error;
  const origRaf = globalThis.requestAnimationFrame;
  const origCaf = globalThis.cancelAnimationFrame;
  console.error = () => {};
  globalThis.requestAnimationFrame = () => 1;
  globalThis.cancelAnimationFrame = () => {};
  try {
    const loop = new GameLoop({ onUpdate: () => { throw new Error('Falha simulada'); }, onRender: () => {}, performanceMonitor: perf });
    loop._running = true;
    loop._lastTime = 0;
    loop._tick(20);
    loop._tick(40);
    assert.equal(loop.frameErrorCount, 2);
    assert.equal(perf.frameErrorCount, 2);
    const report = loop.getErrorReport();
    assert.equal(report.count, 2);
    assert.ok(report.recent[0].message.includes('Falha simulada'));
    loop.clearFrameErrors();
    assert.equal(loop.frameErrorCount, 0);
  } finally {
    console.error = origErr;
    globalThis.requestAnimationFrame = origRaf;
    globalThis.cancelAnimationFrame = origCaf;
  }
});

test('GameLoop suporta modo Economia de Bateria (30 FPS) mantendo simulação determinística', () => {
  let renders = 0;
  const origRaf = globalThis.requestAnimationFrame;
  globalThis.requestAnimationFrame = () => 1;
  try {
    const loop = new GameLoop({ onUpdate: () => {}, onRender: () => { renders++; } });
    loop.setTargetFps(30);
    loop._running = true;
    loop._lastTime = 0;
    loop._tick(16);
    assert.equal(renders, 0);
    loop._tick(33);
    assert.equal(renders, 1);
  } finally {
    globalThis.requestAnimationFrame = origRaf;
  }
});

test('GameStateMachine valida transições e reconcilia DIALOGUE preso sem overlay', () => {
  const sm = new GameStateMachine(GAME_STATES.BOOT);
  assert.equal(canTransitionState(GAME_STATES.BOOT, GAME_STATES.MENU), true);
  assert.equal(canTransitionState(GAME_STATES.BOOT, GAME_STATES.VICTORY), false);
  sm.transition(GAME_STATES.MENU);
  sm.transition(GAME_STATES.LOADING);
  sm.transition(GAME_STATES.PLAYING);
  sm.transition(GAME_STATES.DIALOGUE);
  assert.equal(sm.reconcile({ dialogueActive: true, hasLevel: true }), false);
  assert.equal(sm.reconcile({ dialogueActive: false, hasLevel: true }), true);
  assert.equal(sm.current, GAME_STATES.PLAYING);
});
