import test from 'node:test';
import assert from 'node:assert/strict';
import { AssetLoader } from '../../src/core/AssetLoader.js';

test('AssetLoader prepares and disposes per-world level bundles cleanly while preserving shared core assets', async () => {
  const loader = new AssetLoader();
  loader.manifest = {
    version: '1.4.0-v5.2',
    core: [{ id: 'core_atlas', type: 'json', src: './core.json' }],
    worlds: {
      W1: [{ id: 'w1_meta', type: 'json', src: './w1.json' }],
      W2: [{ id: 'w2_meta', type: 'json', src: './w2.json' }]
    },
    cutscenes: [],
    audio: []
  };

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => ({ ok: true, json: async () => ({ loadedFrom: url }) });

  try {
    // Load core manually into cache via _loadItem
    await loader._loadItem(loader.manifest.core[0]);
    loader.coreKeys.add('core_atlas');

    const r1 = await loader.prepareLevelAssets({ level_id: 'W1-L1', world_id: 'W1' });
    assert.equal(r1.loadedAssets, 1);
    assert.equal(loader.has('w1_meta'), true);
    assert.equal(loader.has('theme:W1'), true);

    await loader.prepareLevelAssets({ level_id: 'W2-L1', world_id: 'W2' });
    const evicted = loader.disposeLevelCache('W2');
    assert.ok(evicted >= 2, 'Eviction should remove both world asset and theme metadata');
    assert.equal(loader.has('w1_meta'), false, 'Previous world asset must be evicted from cache');
    assert.equal(loader.has('theme:W1'), false);
    assert.equal(loader.has('w2_meta'), true, 'Active world asset must remain cached');
    assert.equal(loader.has('core_atlas'), true, 'Shared core asset must NOT be evicted');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('AssetLoader deduplicates concurrent requests for the same JSON asset', async () => {
  const originalFetch = globalThis.fetch;
  let requests = 0;
  globalThis.fetch = async () => {
    requests++;
    await new Promise((resolve) => setTimeout(resolve, 5));
    return { ok: true, json: async () => ({ atlas: 'ok' }) };
  };

  try {
    const loader = new AssetLoader();
    const item = { id: 'shared-atlas', type: 'json', src: './atlas.json' };
    const [first, second] = await Promise.all([
      loader._loadItem(item),
      loader._loadItem(item)
    ]);
    assert.deepEqual(first, { atlas: 'ok' });
    assert.equal(second, first);
    assert.equal(requests, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('AssetLoader rejects malformed level descriptors instead of caching invalid world metadata', async () => {
  const loader = new AssetLoader();
  await assert.rejects(
    loader.prepareLevelAssets({ world_id: 'W1' }),
    /level_id e world_id/
  );
  assert.equal(loader.has('theme:W1'), false);
});
