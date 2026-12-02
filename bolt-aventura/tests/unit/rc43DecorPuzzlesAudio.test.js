import test from 'node:test';
import assert from 'node:assert/strict';
import { WORLD_ENVIRONMENT_SPECS, drawWorldFloraItem } from '../../src/worlds/WorldEnvironments.js';
import { drawForegroundDepthLayer, drawForegroundVignette } from '../../src/rendering/WorldArt.js';
import { WORLD_PUZZLES } from '../../src/gameplay/puzzles/WorldPuzzleSystem.js';
import { AudioManager } from '../../src/audio/AudioManager.js';
import { WORLD_IDS } from '../../src/core/constants.js';

function createFakeCtx() {
  let ops = 0;
  return {
    get ops() { return ops; },
    save() {}, restore() {},
    beginPath() {}, closePath() {},
    moveTo() {}, lineTo() {}, quadraticCurveTo() {},
    arc() {}, ellipse() {},
    fill() { ops++; },
    stroke() { ops++; },
    fillRect() { ops++; },
    strokeRect() { ops++; },
    createLinearGradient() { return { addColorStop() {} }; },
    createRadialGradient() { return { addColorStop() {} }; }
  };
}

test('Todos os 7 universos possuem decoração cultural de chão (Camada 5) e moldura de primeiro plano (Camada 7)', () => {
  for (const wid of WORLD_IDS) {
    const spec = WORLD_ENVIRONMENT_SPECS[wid];
    assert.ok(spec && spec.floraKinds.length >= 4, `${wid} deve possuir >= 4 tipos de decoração cultural`);

    for (const kind of spec.floraKinds) {
      const ctx = createFakeCtx();
      drawWorldFloraItem(ctx, { x: 200, y: 460, h: 18, kind, color: '#00e5ff', accent: '#ffca28', phase: 0.5, bend: 0 }, 1.2);
      assert.ok(ctx.ops > 0, `${wid}:${kind} deve desenhar elementos visuais`);
    }

    // Camada 7 removida intencionalmente (design limpo estilo Apple Knight 2); vinheta degradê nas bordas ativa
    const fgCtx = createFakeCtx();
    assert.equal(drawForegroundDepthLayer(fgCtx, { id: wid }, { x: 120 }, false), false);
    assert.equal(fgCtx.ops, 0, 'Camada 7 não deve obstruir a tela');

    const vigCtx = createFakeCtx();
    assert.equal(drawForegroundVignette(vigCtx), true);
    assert.equal(vigCtx.ops, 5, 'Vinheta escura fraca com degradê deve desenhar as 4 bordas + cantos radiais');
  }
});

test('Todos os 7 puzzles cooperativos BOLT + NEXO possuem categoria, dica de sensor e highlight dinâmico', () => {
  for (const wid of WORLD_IDS) {
    const p = WORLD_PUZZLES[wid];
    assert.ok(p.coopCategory && p.coopCategory.length > 5, `${wid} deve possuir coopCategory`);
    assert.ok(p.nexoScanHint && p.nexoScanHint.startsWith('NEXO:'), `${wid} deve possuir dica de sensor de NEXO`);
    assert.ok(p.nexoReaction && p.nexoReaction.startsWith('NEXO:'), `${wid} deve possuir reação de NEXO`);
    assert.equal(typeof p.getNexoTargetHighlight, 'function', `${wid} deve destacar alvos ao analisar com NEXO`);

    const initialSample = p.initial ?? (p.mechanic === 'glyph_memory' || p.mechanic === 'hologram_filter' ? [] : null);
    const hl = p.getNexoTargetHighlight(initialSample);
    assert.ok(Array.isArray(hl) && hl.length > 0, `${wid} deve retornar alvos de destaque no estado inicial`);
  }
});

test('AudioManager sintetiza passos/aterrissagens por material de piso (8 materiais) e sons dedicados de UI/Loja/Puzzle', () => {
  const audio = new AudioManager();
  let oscStarted = 0;
  const fakeCtx = {
    state: 'running',
    currentTime: 1.0,
    createGain: () => ({
      gain: { value: 1, setTargetAtTime() {}, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} },
      connect() {}
    }),
    createOscillator: () => ({
      type: 'sine',
      frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
      connect() {},
      start() { oscStarted++; },
      stop() {}
    })
  };
  audio.ctx = fakeCtx;
  audio.sfxGain = fakeCtx.createGain();
  audio.unlocked = true;

  for (const mat of ['metal', 'sand', 'stone', 'obsidian', 'wood', 'neon_glass', 'ice', 'astral']) {
    fakeCtx.currentTime += 0.2;
    audio.playSurfaceStep(mat);
    fakeCtx.currentTime += 0.2;
    audio.playSurfaceLand(mat);
  }
  assert.equal(oscStarted, 16, 'Todos os 8 materiais devem sintetizar passo e aterrissagem distintos');

  const beforeUi = oscStarted;
  for (const cue of ['ui_confirm', 'ui_cancel', 'ui_slot', 'ui_skin', 'shop_buy', 'shop_denied', 'puzzle_tick', 'puzzle_scan', 'puzzle_solve', 'save_ok']) {
    fakeCtx.currentTime += 0.2;
    audio.playSfx(cue);
  }
  assert.ok(oscStarted > beforeUi + 10, 'Todos os cues dedicados de UI/Loja/Puzzle devem disparar som');
});
