import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildSaveSlotsHtml } from '../../src/ui/SlotAndShopScreens.js';
import { UIManager } from '../../src/ui/UIManager.js';
import { CAMPAIGN_WORLDS } from '../../src/levels/LevelRegistry.js';
import { COSMETICS } from '../../src/gameplay/player/Cosmetics.js';
import { FALLBACK_MANIFEST } from '../../src/core/AssetLoader.js';

const ROOT = process.cwd();

test('Todos os 9 novos assets PNG dos menus holográficos existem e estão sincronizados entre manifest.json e FALLBACK_MANIFEST', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const coreIds = new Set(manifest.core.map((i) => i.id));
  const fbIds = new Set(FALLBACK_MANIFEST.core.map((i) => i.id));
  const expected = [
    ['ui_menus_cosmic_bg', 'assets/ui/menus-cosmic-bg.png'],
    ['ui_skin_pedestal_stage', 'assets/ui/skin-pedestal-stage.png'],
    ['ui_skin_legendary_bg', 'assets/ui/skin-legendary-bg.png'],
    ['ui_stage_w4_l1', 'assets/ui/stages/w4_l1.png'],
    ['ui_stage_w4_l2', 'assets/ui/stages/w4_l2.png'],
    ['ui_stage_w4_l3', 'assets/ui/stages/w4_l3.png'],
    ['ui_stage_w4_l4', 'assets/ui/stages/w4_l4.png'],
    ['ui_stage_w4_l5', 'assets/ui/stages/w4_l5.png'],
    ['ui_stage_w4_l6', 'assets/ui/stages/w4_l6.png']
  ];
  for (const [id, rel] of expected) {
    assert.ok(coreIds.has(id), `Asset ausente em manifest.json: ${id}`);
    assert.ok(fbIds.has(id), `Asset ausente em FALLBACK_MANIFEST: ${id}`);
    const full = path.join(ROOT, rel);
    assert.equal(fs.existsSync(full), true, `Arquivo ausente: ${rel}`);
    assert.ok(fs.statSync(full).size > 2000, `PNG inválido: ${rel}`);
  }
});

test('Menu de Slots (Continuar e Novo Jogo) reproduz os 3 cartões holográficos e preserva todos os seletores DOM', () => {
  const summaries = [
    {
      slotId: 1, label: 'SLOT 01', status: 'completed', occupied: true,
      skinId: 'skin_legendary_eternity', currentWorldId: 'W4', currentLevelId: 'W4-L1',
      worldsCompleted: 1, fragmentsCount: 1, crystals: 549, playtimeSec: 573,
      lastSavedAt: '2026-12-02T13:23:00.000Z', completionPct: 11
    },
    {
      slotId: 2, label: 'SLOT 02', status: 'in_progress', occupied: true,
      skinId: 'bolt_original', currentWorldId: 'W1', currentLevelId: 'W1-L1',
      worldsCompleted: 0, fragmentsCount: 0, crystals: 8, playtimeSec: 49,
      lastSavedAt: '2026-12-02T12:23:00.000Z', completionPct: 2
    },
    {
      slotId: 3, label: 'SLOT 03', status: 'empty', occupied: false,
      skinId: 'bolt_original', currentWorldId: 'W1', currentLevelId: 'W1-L1',
      worldsCompleted: 0, fragmentsCount: 0, crystals: 0, playtimeSec: 0,
      lastSavedAt: null, completionPct: 0
    }
  ];

  const htmlCont = buildSaveSlotsHtml(summaries, 'continue');
  for (const needle of [
    'Continuar Campanha – Selecione seu Slot', 'id="btn-slots-back"', '✓ CONCLUÍDA',
    'EM ANDAMENTO', 'VAZIO', 'Núcleo Disponível', 'data-pick-slot="1"', 'data-delete-slot="1"', 'Slot Vazio'
  ]) {
    assert.ok(htmlCont.includes(needle), `Elemento ausente no Menu de Slots (Continuar): ${needle}`);
  }

  const htmlNew = buildSaveSlotsHtml(summaries, 'new_game');
  assert.ok(htmlNew.includes('▶ Iniciar Novo Jogo'));
  assert.ok(htmlNew.includes('↻ Substituir'));
});

test('Seleção de Fases aplica o layout holográfico 3x2 em TODOS os 7 mundos e Galeria de Skins preserva palco animado e 9 cartões', () => {
  const origDoc = globalThis.document;
  globalThis.document = { getElementById: () => null, addEventListener() {}, removeEventListener() {} };
  try {
    let mounted = '';
    const classes = new Set();
    const screenLayer = {
      set innerHTML(v) { mounted = v; },
      get innerHTML() { return mounted; },
      classList: {
        add: (c) => classes.add(c),
        remove: (c) => classes.delete(c),
        toggle: (c, f) => (f ? classes.add(c) : classes.delete(c))
      },
      querySelectorAll: () => []
    };
    const ui = new UIManager({ screenLayer }, {
      onOpenLevelSelect: () => {},
      onStartLevel: () => {},
      onReturnToMenu: () => {},
      getSkinVoiceInfo: () => ({ name: 'Voz Teste', label: 'Hup!' })
    });

    const progress = {
      activeSlotId: 1,
      state: {
        completed_level_ids: ['W4-L1', 'W4-L2'],
        level_ranks: { 'W4-L1': 'S', 'W4-L2': 'A' },
        fragments: [],
        collected_secrets: [],
        unlocked_cosmetics: ['bolt_original', 'skin_w4_dark'],
        selected_cosmetic: 'skin_w4_dark',
        recently_unlocked_cosmetics: []
      },
      isLevelUnlocked: (id) => id.endsWith('-L1') || id.endsWith('-L2') || id.endsWith('-L3')
    };

    // Todos os 7 mundos devem renderizar com o novo layout holográfico 3x2 e 6 fases
    for (const world of CAMPAIGN_WORLDS) {
      ui.renderWorldStages(world.id, progress, { qaUnlockAllLevels: false });
      assert.ok(mounted.includes('bolt-stages-grid'), `Grade holográfica ausente em ${world.id}`);
      assert.ok(mounted.includes('id="btn-back-worlds"'), `Botão voltar ausente em ${world.id}`);
      for (const lvl of world.levels) {
        assert.ok(mounted.includes(`data-level-id="${lvl.level_id}"`), `Fase ${lvl.level_id} ausente em ${world.id}`);
      }
      if (world.id === 'W4') {
        assert.ok(mounted.includes('assets/ui/stages/w4_l1.png'), 'W4 deve usar miniaturas extraídas de 106696.png');
      } else {
        assert.ok(mounted.includes(`assets/backgrounds/bg_${world.id.toLowerCase()}.png`), `${world.id} deve usar parallax do próprio universo`);
      }
    }

    // Galeria de Skins (fluxo Continuar)
    ui.renderCosmetics(progress, 'skin_w4_dark', { continueFlow: true, returnTo: 'menu' });
    for (const needle of [
      'id="skin-preview-canvas"', 'id="btn-confirm-skin-continue"', 'id="btn-back-menu"',
      'id="btn-preview-voice"', 'id="btn-equip-inspected"', 'bolt-skins-grid-3x3', 'is-legendary'
    ]) {
      assert.ok(mounted.includes(needle), `Elemento ausente na Seleção de Skins: ${needle}`);
    }
    for (const skin of COSMETICS) {
      assert.ok(mounted.includes(`data-inspect-skin="${skin.id}"`), `Cartão ausente para skin ${skin.id}`);
      assert.ok(mounted.includes(`data-skin-id="${skin.id}"`), `Botão equipar ausente para skin ${skin.id}`);
    }
  } finally {
    if (origDoc === undefined) delete globalThis.document; else globalThis.document = origDoc;
  }
});
