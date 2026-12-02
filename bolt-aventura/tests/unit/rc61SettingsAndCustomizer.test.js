import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_SETTINGS, SettingsStore } from '../../src/save/SettingsStore.js';
import { buildSettingsHtml } from '../../src/ui/SettingsAndUtilityViews.js';
import { TouchCustomizer } from '../../src/ui/TouchCustomizer.js';
import { TouchControls } from '../../src/input/TouchControls.js';
import { InputManager } from '../../src/input/InputManager.js';
import { PerformanceMonitor } from '../../src/core/PerformanceMonitor.js';

const ROOT = process.cwd();

test('Tela de Configurações reproduz todos os painéis, controles, valores padrão e o banner dourado da referência', () => {
  assert.equal(DEFAULT_SETTINGS.masterVolume, 0.75);
  assert.equal(DEFAULT_SETTINGS.musicVolume, 0.55);
  assert.equal(DEFAULT_SETTINGS.sfxVolume, 0.85);
  assert.equal(DEFAULT_SETTINGS.voiceVolume, 0.80);
  assert.equal(DEFAULT_SETTINGS.touchScale, 1.0);
  assert.equal(DEFAULT_SETTINGS.touchOpacity, 0.64);
  assert.equal(DEFAULT_SETTINGS.graphicsQuality, 'ultra');
  assert.equal(DEFAULT_SETTINGS.adaptiveQuality, true);
  assert.equal(DEFAULT_SETTINGS.showPerfHud, false);

  const html = buildSettingsHtml(DEFAULT_SETTINGS, { qaAvailable: false, allContentUnlocked: false });
  for (const needle of [
    'CONFIGURAÇÕES', 'ÁUDIO', 'CONTROLES TOUCH', 'GRÁFICO E DESEMPENHO', 'LIBERAR TODO O CONTEÚDO',
    'Volume Geral', 'Música', 'Efeitos Sonoros', 'Vozes de BOLT', 'Silenciar todo o áudio',
    'Escala dos Controles', 'Opacidade dos Controles', 'Padrão Destro (Esquerda)', 'Padrão Canhoto (Direita)',
    'Vibração Tátil', 'TESTAR', 'Alta Nitidez · 2.0x DPR', 'Qualidade adaptativa automática',
    'Exibir Telemetria FPS / Frame Time', 'LIBERAR MUNDOS, FASES E SKINS', 'settings-unlock-banner.png'
  ]) {
    assert.ok(html.includes(needle), `Elemento ausente no novo menu de configurações: ${needle}`);
  }
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/ui/settings-unlock-banner.png')), true);
});

test('TouchCustomizer gerencia o Analógico Virtual Circular e os 6 botões PNG e aplica layout customizado em TouchControls', () => {
  const customizer = new TouchCustomizer({ onSave: () => {}, onCancel: () => {} });
  assert.ok(customizer.layout.joystick, 'TouchCustomizer deve incluir o analógico virtual circular');
  for (const key of ['joystick', 'weapon', 'nexo', 'interact', 'dash', 'shoot', 'jump']) {
    assert.equal(typeof customizer.layout[key].xPct, 'number', `Layout ausente para ${key}`);
  }

  const joyStyle = {};
  const jumpStyle = {};
  const fakeJoy = { style: joyStyle };
  const fakeJump = { getAttribute: () => 'jump', style: jumpStyle, classList: { add() {}, remove() {}, toggle() {} }, setPointerCapture() {} };
  const container = {
    style: { setProperty() {} },
    classList: { toggle() {} },
    querySelector: (sel) => (sel === '#touch-joystick-zone' ? fakeJoy : null),
    querySelectorAll: () => [fakeJump],
    addEventListener() {},
    removeEventListener() {}
  };
  const touch = new TouchControls({ container, inputManager: new InputManager() });
  touch.applyVisualSettings({
    scale: 1.15,
    opacity: 0.72,
    leftHanded: false,
    customLayout: {
      joystick: { xPct: 0.08, yPct: 0.62, scale: 1.2 },
      jump: { xPct: 0.85, yPct: 0.74, scale: 1.1 }
    }
  });
  assert.equal(joyStyle.position, 'fixed');
  assert.equal(joyStyle.left, '8.00%');
  assert.equal(jumpStyle.position, 'fixed');
  assert.equal(jumpStyle.left, '85.00%');

  // Telemetria inclui FPS, Frame Time, Draw Calls e Memória
  const perf = new PerformanceMonitor(20);
  perf.setSceneCounts({ drawCalls: 42 });
  const badge = perf.formatBadge();
  assert.ok(badge.includes('FPS') && badge.includes('FT ') && badge.includes('DC 42') && badge.includes('MEM'));
});
