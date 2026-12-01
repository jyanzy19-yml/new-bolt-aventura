import test from 'node:test';
import assert from 'node:assert/strict';
import { InputManager } from '../../src/input/InputManager.js';
import { TouchControls } from '../../src/input/TouchControls.js';
import { GRAPHICS_PROFILES, resolveGraphicsProfile } from '../../src/config/GraphicsProfiles.js';
import { PerformanceMonitor } from '../../src/core/PerformanceMonitor.js';
import { ACTIONS } from '../../src/core/constants.js';

test('Analógico Virtual (TouchControls + InputManager): eixo -1..+1, deadzone, multitoque verdadeiro e reset sem travamento', () => {
  const input = new InputManager();
  const listeners = new Map();
  const joyClasses = new Set();
  const knobStyle = { transform: '' };
  const joyZone = {
    classList: {
      add: (...cs) => cs.forEach((c) => joyClasses.add(c)),
      remove: (...cs) => cs.forEach((c) => joyClasses.delete(c)),
      toggle: (c, f) => (f ? joyClasses.add(c) : joyClasses.delete(c))
    },
    getBoundingClientRect: () => ({ left: 10, top: 200, width: 100, height: 100 }),
    setPointerCapture() {}
  };
  const jumpBtn = {
    getAttribute: () => ACTIONS.JUMP,
    classList: { add() {}, remove() {}, toggle() {} },
    setPointerCapture() {}
  };

  const container = {
    style: { setProperty() {} },
    classList: { toggle() {} },
    querySelectorAll: () => [jumpBtn],
    querySelector: (sel) => {
      if (sel === '#touch-joystick-zone') return joyZone;
      if (sel === '#touch-joystick-base') return joyZone;
      if (sel === '#touch-joystick-knob') return { style: knobStyle };
      if (sel === '#touch-joystick-dir') return { textContent: '' };
      return null;
    },
    addEventListener: (ev, fn) => listeners.set(ev, fn),
    removeEventListener: (ev) => listeners.delete(ev)
  };

  const touch = new TouchControls({ container, inputManager: input, deadzone: 0.14, maxRadiusPx: 42 });
  touch.attach();

  // Dedo 1 toca no analógico e arrasta para a direita (+1)
  listeners.get('pointerdown')({ pointerId: 1, clientX: 60, clientY: 250, preventDefault() {}, target: { closest: (s) => (s === '#touch-joystick-zone' ? joyZone : null) } });
  assert.equal(input.getMoveAxis(), 0, 'Toque no centro (dentro da deadzone) deve manter eixo neutro 0');

  listeners.get('pointermove')({ pointerId: 1, clientX: 110, clientY: 250, preventDefault() {} });
  assert.equal(input.getMoveAxis(), 1, 'Arraste total para direita deve produzir +1');

  // Dedo 2 aciona PULO simultaneamente sem cancelar o analógico (multitoque real)
  listeners.get('pointerdown')({ pointerId: 2, clientX: 700, clientY: 260, preventDefault() {}, target: { closest: (s) => (s === '[data-action]' ? jumpBtn : null) } });
  assert.equal(input.isHeld(ACTIONS.JUMP), true);
  assert.equal(input.getMoveAxis(), 1, 'Pulo simultâneo não pode cancelar o analógico');

  // Dedo 3 tenta tocar na zona do analógico enquanto Dedo 1 está ativo -> ignorado (sem roubo de ponteiro)
  listeners.get('pointerdown')({ pointerId: 3, clientX: 20, clientY: 250, preventDefault() {}, target: { closest: (s) => (s === '#touch-joystick-zone' ? joyZone : null) } });
  assert.equal(input.getMoveAxis(), 1, 'Segundo dedo não pode roubar controle do analógico');

  // Soltar Dedo 1 retorna eixo imediatamente a 0 sem soltar PULO
  listeners.get('pointerup')({ pointerId: 1, preventDefault() {} });
  assert.equal(input.getMoveAxis(), 0);
  assert.equal(input.isHeld(ACTIONS.JUMP), true);

  // Interrupção / resetAll limpa tudo sem comandos presos
  touch.resetAll();
  assert.equal(input.isHeld(ACTIONS.JUMP), false);
  assert.equal(input.getMoveAxis(), 0);
});

test('Perfis Gráficos (ECO, NORMAL, ALTO, ULTRA) e PerformanceMonitor registram métricas reais', () => {
  assert.deepEqual(Object.keys(GRAPHICS_PROFILES), ['eco', 'normal', 'high', 'ultra']);
  assert.equal(resolveGraphicsProfile('ultra', false).label, 'ULTRA');
  assert.equal(resolveGraphicsProfile('ultra', true).label, 'ECO');

  const perf = new PerformanceMonitor(30);
  perf.recordLoadTime(412.6);
  perf.recordFrame(40.2, 4.1, 8.3);
  const snap = perf.getSnapshot();
  assert.equal(snap.loadTimeMs, 412.6);
  assert.equal(snap.spikeCount, 1);
});
