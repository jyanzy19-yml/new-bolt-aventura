import test from 'node:test';
import assert from 'node:assert/strict';
import { WorldSelectScreen, WORLD_SELECT_DEFS } from '../../src/ui/WorldSelectScreen.js';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder } from '../../src/levels/LevelRegistry.js';
import { FALLBACK_MANIFEST } from '../../src/core/AssetLoader.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

function createFakeHost() {
  const classes = new Set();
  const children = new Map();
  return {
    innerHTML: '',
    classList: {
      add: (...cs) => cs.forEach((c) => classes.add(c)),
      remove: (...cs) => cs.forEach((c) => classes.delete(c)),
      contains: (c) => classes.has(c)
    },
    querySelector: (sel) => children.get(sel) || null,
    querySelectorAll: () => []
  };
}

test('WorldSelectScreen define exatamente os 7 mundos oficiais e fragmentos corretos em português', () => {
  assert.equal(WORLD_SELECT_DEFS.length, 7);
  assert.deepEqual(
    WORLD_SELECT_DEFS.map((w) => w.displayName),
    ['CYBERCORE', 'EGITO FUTURISTA', 'SPEAKEASY', 'DARK FANTASY', 'MEDIEVAL', 'VAPORWAVE LAS VEGAS', 'NATAL + NOVA YORK']
  );
  assert.deepEqual(
    WORLD_SELECT_DEFS.map((w) => w.fragmentLabel),
    ['ORIGEM', 'MEMÓRIA', 'VERDADE', 'MEDO', 'LUZ', 'ILUSÃO', 'EQUILÍBRIO']
  );

  const fbIds = new Set(FALLBACK_MANIFEST.core.map((c) => c.id));
  assert.ok(fbIds.has('world_select_bg'));
  assert.ok(fbIds.has('world_select_cards'));
  assert.ok(fbIds.has('nexo_sheet'));
});

test('WorldSelectScreen navega pelos 7 mundos, respeita progressão de desbloqueio e limpa estado ao desmontar', async () => {
  const save = new SaveSystem({ storageAdapter: createMem() });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  let enteredWorld = null;
  let backedOut = false;
  const sounds = [];
  const toasts = [];

  const screen = new WorldSelectScreen({
    onEnterWorld: (wid) => { enteredWorld = wid; },
    onBackToMenu: () => { backedOut = true; },
    onUiSound: (cue) => sounds.push(cue),
    onShowToast: (msg) => toasts.push(msg)
  });

  const host = createFakeHost();
  screen.mount(host, prog, { graphicsQuality: 'medium' }, 'W1');
  assert.equal(screen.mounted, true);
  assert.equal(host.classList.contains('world-select-mode'), true);
  assert.ok(host.innerHTML.includes('SELEÇÃO DE MUNDOS'));
  assert.ok(host.innerHTML.includes('data-open-world="W1"'));
  assert.ok(host.innerHTML.includes('data-open-world="W7"'));

  // Selecionar W2 (bloqueado no save inicial) -> atualiza seleção mas bloqueia ENTRAR sem forjar progresso
  screen.selectWorldByIndex(1);
  assert.equal(screen.selectedWorld.id, 'W2');
  assert.equal(screen.confirmEnterSelected(), false);
  assert.equal(enteredWorld, null);
  assert.ok(sounds.includes('shop_denied'));
  assert.ok(toasts.length >= 1);

  // Navegação por teclado (ArrowLeft volta para W1 desbloqueado)
  screen._onKeydown({ key: 'ArrowLeft', preventDefault() {} });
  assert.equal(screen.selectedWorld.id, 'W1');
  assert.equal(screen.confirmEnterSelected(), true);

  await new Promise((r) => setTimeout(r, 220));
  assert.equal(enteredWorld, 'W1');
  assert.equal(screen.mounted, false);
  assert.equal(host.classList.contains('world-select-mode'), false);

  // Remontar e validar botão VOLTAR (Escape)
  screen.mount(host, prog, {}, 'W1');
  screen._onKeydown({ key: 'Escape', preventDefault() {} });
  assert.equal(backedOut, true);
  assert.equal(screen.mounted, false);
});
