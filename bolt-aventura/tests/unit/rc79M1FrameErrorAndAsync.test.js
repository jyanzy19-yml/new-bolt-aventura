import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { GameLoop } from '../../src/core/GameLoop.js';
import { AudioManager } from '../../src/audio/AudioManager.js';
import { CanvasRenderer } from '../../src/rendering/CanvasRenderer.js';

const ROOT = process.cwd();

test('M1.1: GameLoop registra frameErrorCount e lastFrameError ao injetar erro no render e smoke.mjs falha com frameErrors > 0', () => {
  const origErr = console.error;
  const logged = [];
  console.error = (...args) => logged.push(args.join(' '));
  const loop = new GameLoop({
    onUpdate() {},
    onRender() { throw new Error('ERRO_INJETADO_RENDER_M1'); }
  });
  try {
    loop._executeFrame(16.6, 1 / 60);
    assert.equal(loop.frameErrorCount, 1);
    assert.equal(loop.lastFrameError, 'ERRO_INJETADO_RENDER_M1');
    assert.equal(loop.getErrorReport().lastFrameError, 'ERRO_INJETADO_RENDER_M1');
    assert.ok(logged.length >= 1, 'Erro de frame deve ser registrado em console.error');
  } finally {
    loop.stop();
    console.error = origErr;
  }
  const smokeSrc = fs.readFileSync(path.join(ROOT, 'scripts/smoke.mjs'), 'utf8');
  assert.ok(smokeSrc.includes('if (st.frameErrors > 0)'), 'smoke.mjs deve reprovar se frameErrors > 0');
});

test('M1.2: AudioManager upgrade tardio de WAV (sem TDZ em mySeq) substitui timer procedural no caminho de sucesso', async () => {
  const audio = new AudioManager();
  let startedBuf = false;
  audio.ctx = {
    state: 'running', currentTime: 1, destination: {},
    createGain: () => ({ gain: { value: 1, setValueAtTime() {}, setTargetAtTime() {}, linearRampToValueAtTime() {}, cancelScheduledValues() {} }, connect() {} }),
    createBufferSource: () => ({ buffer: null, loop: false, connect() {}, start() { startedBuf = true; }, stop() {} }),
    createOscillator: () => ({ type: 'sine', frequency: { value: 440, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, start() {}, stop() {} })
  };
  audio.masterGain = audio.ctx.createGain();
  audio.musicGain = audio.ctx.createGain();
  audio.ambientGain = audio.ctx.createGain();
  audio.sfxGain = audio.ctx.createGain();
  audio.voiceGain = audio.ctx.createGain();
  let fetchCount = 0;
  const fakeLoader = { get: () => null, loadWorldAudioBuffer: async () => { fetchCount++; return { duration: 40 }; } };
  try {
    audio.startWorldMusic('W4', false, null);
    assert.ok(audio._musicTimer !== null);
    audio.startWorldMusic('W4', false, fakeLoader);
    await new Promise((r) => setTimeout(r, 15));
    assert.equal(fetchCount, 1);
    assert.equal(startedBuf, true, 'Trilha WAV deve iniciar no upgrade tardio');
  } finally {
    audio.stopMusic();
  }
});

test('M1.3 + M9: CanvasRenderer.validateFrameState rejeita frameState incompleto', () => {
  const noop = () => {};
  const ctx = {
    save: noop, restore: noop, setTransform: noop, translate: noop, scale: noop,
    clearRect: noop, fillRect: noop, strokeRect: noop, beginPath: noop, closePath: noop,
    moveTo: noop, lineTo: noop, arc: noop, fill: noop, stroke: noop, drawImage: noop, fillText: noop,
    createLinearGradient: () => ({ addColorStop: noop }), createRadialGradient: () => ({ addColorStop: noop }),
    imageSmoothingEnabled: false
  };
  const renderer = new CanvasRenderer({ width: 960, height: 540, getContext: () => ctx, style: {} });
  assert.throws(() => renderer.validateFrameState(null), TypeError);
  assert.throws(() => renderer.validateFrameState({ theme: {} }), TypeError);
});
