import test from 'node:test';
import assert from 'node:assert/strict';
import { traceRoundedRect } from '../../src/rendering/CanvasPrimitives.js';
import { CanvasRenderer } from '../../src/rendering/CanvasRenderer.js';
import { AudioManager } from '../../src/audio/AudioManager.js';

test('traceRoundedRect funciona em Android WebView legado (sem ctx.roundRect) e usa nativo quando presente', () => {
  const calls = [];
  const legacyCtx = {
    beginPath: () => calls.push('beginPath'),
    moveTo: () => calls.push('moveTo'),
    lineTo: () => calls.push('lineTo'),
    quadraticCurveTo: () => calls.push('quadraticCurveTo'),
    closePath: () => calls.push('closePath')
  };
  traceRoundedRect(legacyCtx, 10, 20, 120, 40, 8);
  assert.equal(calls.filter((c) => c === 'quadraticCurveTo').length, 4);
  assert.equal(calls.at(-1), 'closePath');

  let nativeCalled = false;
  const modernCtx = {
    beginPath: () => {},
    roundRect: () => { nativeCalled = true; }
  };
  traceRoundedRect(modernCtx, 10, 20, 120, 40, 8);
  assert.equal(nativeCalled, true);
});

test('CanvasRenderer faz cache do layout e measureText do balão do NEXO (recalcula apenas quando o texto muda)', () => {
  let measureCount = 0;
  const fakeCtx = {
    imageSmoothingEnabled: true,
    font: '',
    setTransform() {},
    measureText(str) {
      measureCount++;
      return { width: String(str).length * 6.5 };
    }
  };
  const canvas = { getContext: () => fakeCtx, style: {}, width: 0, height: 0, parentElement: null };
  const renderer = new CanvasRenderer(canvas);

  const speechA = { text: 'Olá BOLT! Use PULO duplo sobre o vão.', stepLabel: 'ETAPA 3/7' };
  const layout1 = renderer._getCachedNexoBubbleLayout(fakeCtx, speechA, 244, 14);
  const callsAfterFirst = measureCount;
  assert.ok(callsAfterFirst > 0);
  assert.ok(layout1.lines.length >= 1);
  // O cache devolve o MESMO objeto mutável (sem alocar por frame); guarda a cópia do texto para comparar depois.
  const firstLineA = layout1.lines[0];

  // 20 frames consecutivos com o mesmo texto: ZERO chamadas adicionais de measureText
  for (let i = 0; i < 20; i++) {
    const same = renderer._getCachedNexoBubbleLayout(fakeCtx, speechA, 244, 14);
    assert.equal(same, layout1);
  }
  assert.equal(measureCount, callsAfterFirst);

  // Novo texto invalida o cache e recalcula
  const speechB = { text: 'Novo aviso tático de NEXO!', stepLabel: 'NEXO' };
  const layout2 = renderer._getCachedNexoBubbleLayout(fakeCtx, speechB, 244, 14);
  assert.ok(measureCount > callsAfterFirst);
  assert.notEqual(layout2.lines[0], firstLineA);
});

test('AudioManager.suspend() pausa o timer de AdaptiveMusicEngine em segundo plano e resume() o retoma', () => {
  const audio = new AudioManager();
  const fakeCtx = {
    state: 'running',
    currentTime: 1.0,
    createGain: () => ({
      gain: { value: 1, setTargetAtTime: () => {}, setValueAtTime: () => {}, linearRampToValueAtTime: () => {}, cancelScheduledValues: () => {} },
      connect: () => {}
    }),
    suspend: async () => { fakeCtx.state = 'suspended'; },
    resume: async () => { fakeCtx.state = 'running'; }
  };
  audio.ctx = fakeCtx;
  audio.masterGain = fakeCtx.createGain();
  audio.musicGain = fakeCtx.createGain();
  audio.ambientGain = fakeCtx.createGain();
  audio.sfxGain = fakeCtx.createGain();
  audio.adaptive.attach(fakeCtx, audio.musicGain);
  audio.unlocked = true;

  audio.startWorldMusic('W1', false);
  assert.ok(audio.adaptive._timer !== null, 'Timer adaptativo deve estar ativo durante gameplay');

  audio.suspend();
  assert.equal(audio.adaptive._timer, null, 'Timer adaptativo deve ser suspenso em segundo plano (economia de CPU/bateria)');
  assert.equal(audio.adaptive._paused, true);

  audio.resume();
  assert.ok(audio.adaptive._timer !== null, 'Timer adaptativo deve retomar ao voltar do segundo plano');
  assert.equal(audio.adaptive._paused, false);

  try { audio.stopMusic(); } finally { audio.stopAmbience?.(); }
  assert.equal(audio.adaptive._timer, null);
});
