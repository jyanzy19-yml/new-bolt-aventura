import test from 'node:test';
import assert from 'node:assert/strict';
import { getAllWorldDomains, getWorldDomain, auditWorldDomainCompleteness } from '../../src/app/WorldDomainRegistry.js';
import { AssetLoader, FALLBACK_MANIFEST } from '../../src/core/AssetLoader.js';
import { HudController } from '../../src/ui/HudController.js';
import { wireGameplayEvents } from '../../src/app/GameplayEventBridge.js';
import { EventBus } from '../../src/core/EventBus.js';

test('WorldDomainRegistry agrega os 7 universos com paridade completa de conteúdo e sem lacunas', () => {
  const all = getAllWorldDomains();
  assert.equal(all.length, 7);
  const audit = auditWorldDomainCompleteness();
  assert.deepEqual(audit.issues, []);
  assert.equal(audit.ok, true);

  const w1 = getWorldDomain('W1');
  assert.equal(w1.levels.length, 6);
  assert.ok(w1.boss && w1.puzzle && w1.music && w1.bossMusic && w1.setPiece);
  assert.equal(w1.hiddenStories.length, 2);
  assert.equal(w1.expeditions.length, 2);
});

test('AssetLoader gerencia ciclo de vida de cutscenes (loadCutsceneArt -> releaseCutsceneArt) preservando core', async () => {
  const loader = new AssetLoader();
  assert.ok(FALLBACK_MANIFEST.core.some((c) => c.id === 'nexo_sheet'));
  assert.ok(FALLBACK_MANIFEST.core.some((c) => c.id === 'menu_backdrop'));

  loader.manifest = {
    version: '1.0.0-rc46',
    core: [{ id: 'core_meta', type: 'json', src: './core.json' }],
    cutscenes: [
      { id: 'cutscene_opening_0', type: 'json', src: './cs0.json' },
      { id: 'cutscene_opening_1', type: 'json', src: './cs1.json' }
    ],
    worlds: {},
    audio: []
  };

  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url) => ({ ok: true, json: async () => ({ url }) });
  try {
    await loader._loadItem(loader.manifest.core[0]);
    loader.coreKeys.add('core_meta');

    const loaded = await loader.loadCutsceneArt('opening');
    assert.equal(loaded.loaded, 2);
    assert.equal(loader.getMemoryFootprintSummary().cutsceneEntries, 2);

    const evicted = loader.releaseCutsceneArt('opening');
    assert.equal(evicted, 2);
    assert.equal(loader.has('cutscene_opening_0'), false);
    assert.equal(loader.has('core_meta'), true, 'Recursos core não podem ser removidos ao liberar cutscene');
    assert.equal(loader.getMemoryFootprintSummary().cutsceneEntries, 0);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('HudController atualiza progresso real de loading (0%..100%) e exibe estado de erro com retry', () => {
  const cls = new Set(['hidden']);
  const retryCls = new Set(['hidden']);
  const fillStyle = { width: '' };
  const dom = {
    loadingStatus: { textContent: '' },
    loadingFill: { style: fillStyle },
    loadingPercent: { textContent: '' },
    loadingTip: { textContent: '' },
    loadingLayer: { classList: { remove: (c) => cls.delete(c), add: (c) => cls.add(c) } },
    loadingRetryBtn: { addEventListener() {}, classList: { remove: (c) => retryCls.delete(c), add: (c) => retryCls.add(c) } }
  };
  const hud = new HudController(dom, {});
  hud.showLoading('Carregando...');
  assert.equal(dom.loadingPercent.textContent, '0%');
  assert.equal(fillStyle.width, '0%');

  hud.setLoadingProgress(0.65, 'Recursos 65%');
  assert.equal(dom.loadingPercent.textContent, '65%');
  assert.equal(fillStyle.width, '65%');

  hud.showLoadingError('Erro de rede');
  assert.equal(retryCls.has('hidden'), false);
});

test('GameplayEventBridge conecta eventos do EventBus sem acoplar detalhes diretamente em Game.js', () => {
  const events = new EventBus();
  let bossDefeatedCalled = false;
  let burstCalled = false;
  const fakeGame = {
    events,
    particles: { burst: () => { burstCalled = true; }, spawnText: () => {} },
    audio: { playSfx: () => {} },
    camera: { shake: () => {} },
    _handleBossDefeated: () => { bossDefeatedCalled = true; }
  };
  wireGameplayEvents(fakeGame);
  events.emit('platform:bounce', { x: 100, y: 200 });
  events.emit('boss:defeated', { id: 'boss_w1_guardian', fragmentName: 'Fragmento da Origem' });
  assert.equal(burstCalled, true);
  assert.equal(bossDefeatedCalled, true);
});
