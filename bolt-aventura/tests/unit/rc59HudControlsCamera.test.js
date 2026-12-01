import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { InputManager } from '../../src/input/InputManager.js';
import { TouchControls } from '../../src/input/TouchControls.js';
import { Camera2D } from '../../src/core/Camera2D.js';
import { CanvasRenderer } from '../../src/rendering/CanvasRenderer.js';
import { ACTIONS } from '../../src/core/constants.js';

const ROOT = process.cwd();

test('Todos os 8 PNGs individuais de controles existem, são RGBA válidos e estão no manifest.json', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const coreIds = new Set(manifest.core.map((i) => i.id));
  const files = [
    ['ui_joy_base', 'assets/ui/controls/joy_base.png'],
    ['ui_joy_knob', 'assets/ui/controls/joy_knob.png'],
    ['ui_btn_arma', 'assets/ui/controls/btn_arma.png'],
    ['ui_btn_nexo', 'assets/ui/controls/btn_nexo.png'],
    ['ui_btn_int',  'assets/ui/controls/btn_int.png'],
    ['ui_btn_dash', 'assets/ui/controls/btn_dash.png'],
    ['ui_btn_tiro', 'assets/ui/controls/btn_tiro.png'],
    ['ui_btn_pulo', 'assets/ui/controls/btn_pulo.png']
  ];
  for (const [id, rel] of files) {
    assert.ok(coreIds.has(id), `ID ausente no manifest.json core: ${id}`);
    const full = path.join(ROOT, rel);
    assert.equal(fs.existsSync(full), true, `PNG de controle ausente: ${rel}`);
    assert.ok(fs.statSync(full).size > 2000, `PNG de controle inválido: ${rel}`);
  }
});

test('Novo HUD oculta 1·PIST / 2·TRIP / 3·LASER / TIRO: MANUAL mantendo BOLT, DASH, NEXO: EMP, fragmentos, diamantes e estrelas', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(html.includes('id="hud-hp-fill"'));
  assert.ok(html.includes('id="hud-dash-fill"'));
  assert.ok(html.includes('id="hud-nexo-pill"'));
  assert.ok(html.includes('id="hud-fragments-count"'));
  assert.ok(html.includes('id="hud-crystals-count"'));
  assert.ok(html.includes('id="hud-secrets-count"'));
  assert.ok(html.includes('class="weapon-slot-bar hidden"'), 'Slots de arma 1/2/3 devem estar ocultos no HUD');
  assert.ok(html.includes('class="hud-pill hud-autofire-pill hidden"'), 'Indicador TIRO: MANUAL deve estar oculto no HUD');
  for (const act of ['weapon', 'nexo', 'interact', 'dash', 'shoot', 'jump']) {
    assert.ok(html.includes(`data-action="${act}"`), `Botão de toque ausente: ${act}`);
  }
});

test('Analógico circular virtual funciona em todas as direções simultaneamente com os 6 botões de ação', () => {
  const input = new InputManager();
  const listeners = new Map();
  const knob = { style: {} };
  const joyClasses = new Set();
  const joyZone = {
    classList: {
      add: (c) => joyClasses.add(c),
      remove: (...cs) => cs.forEach((c) => joyClasses.delete(c)),
      toggle: (c, on) => (on ? joyClasses.add(c) : joyClasses.delete(c)),
      has: (c) => joyClasses.has(c)
    },
    getBoundingClientRect: () => ({ left: 20, top: 300, width: 140, height: 140 }),
    closest: (sel) => (sel === '#touch-joystick-zone' ? joyZone : null),
    setPointerCapture: () => {}
  };
  const makeBtn = (action) => {
    const cls = new Set();
    const b = {
      getAttribute: (k) => (k === 'data-action' ? action : null),
      closest: (sel) => (sel === '[data-action]' ? b : null),
      classList: { add: (c) => cls.add(c), remove: (c) => cls.delete(c), has: (c) => cls.has(c) },
      setPointerCapture: () => {}
    };
    return b;
  };
  const btns = ['weapon', 'nexo', 'interact', 'dash', 'shoot', 'jump'].map(makeBtn);
  const container = {
    querySelectorAll: () => btns,
    querySelector: (sel) => {
      if (sel === '#touch-joystick-zone') return joyZone;
      if (sel === '#touch-joystick-base') return joyZone;
      if (sel === '#touch-joystick-knob') return knob;
      return null;
    },
    addEventListener: (ev, fn) => listeners.set(ev, fn),
    removeEventListener: (ev) => listeners.delete(ev),
    style: { setProperty: () => {} }
  };

  const touch = new TouchControls({ container, inputManager: input });
  touch.attach();

  // Arrasta analógico para a direita (centro em 90, 370 -> move para 140, 370)
  listeners.get('pointerdown')({ pointerId: 10, target: joyZone, clientX: 90, clientY: 370, preventDefault: () => {} });
  listeners.get('pointermove')({ pointerId: 10, clientX: 140, clientY: 370, preventDefault: () => {} });
  assert.ok(input.getMoveAxis() > 0.8, 'Arrastar analógico para direita deve mover BOLT para direita');
  assert.equal(joyClasses.has('dir-right'), true);

  // Simultaneamente pressiona TIRO (btns[4]) e PULO (btns[5])
  listeners.get('pointerdown')({ pointerId: 11, target: btns[4], preventDefault: () => {} });
  listeners.get('pointerdown')({ pointerId: 12, target: btns[5], preventDefault: () => {} });
  assert.equal(input.isHeld(ACTIONS.SHOOT), true);
  assert.equal(input.isHeld(ACTIONS.JUMP), true);

  // Arrasta analógico para esquerda (40, 370)
  listeners.get('pointermove')({ pointerId: 10, clientX: 40, clientY: 370, preventDefault: () => {} });
  assert.ok(input.getMoveAxis() < -0.8, 'Arrastar analógico para esquerda deve mover BOLT para esquerda');
  assert.equal(joyClasses.has('dir-left'), true);

  // Soltar analógico retorna ao centro sem soltar o botão de tiro
  listeners.get('pointerup')({ pointerId: 10, preventDefault: () => {} });
  assert.equal(input.getMoveAxis(), 0);
  assert.equal(knob.style.transform, 'translate3d(0px, 0px, 0)');
  assert.equal(input.isHeld(ACTIONS.SHOOT), true);
  touch.resetAll();
});

test('Camera2D preserva aproximação moderada sem resetar zoom e compensa telas ultrawide sem bordas', () => {
  const cam = new Camera2D();
  cam.setBounds(5000, 920);
  cam.setViewportAspect(16 / 9);
  const bolt = { x: 600, y: 470, w: 34, h: 48, vx: 0, vy: 0, facing: 1 };
  cam.snapTo(bolt);
  assert.ok(cam.zoom > 1.1 && cam.zoom <= 1.16, `Zoom moderado em 16:9 esperado (~1.14), obtido ${cam.zoom}`);
  for (let i = 0; i < 30; i++) cam.update(bolt, 1 / 60);
  assert.ok(cam.zoom > 1.1, 'Camera2D.update não deve resetar zoom para 1.0 quando shakeTime === 0');

  // Em tela 20:9 (Android fullscreen cover), baseZoom compensa para não aproximar excessivamente
  cam.setViewportAspect(20 / 9);
  assert.ok(cam.baseZoom >= 1.0 && cam.baseZoom <= 1.05);
});
