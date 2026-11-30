import test from 'node:test';
import assert from 'node:assert/strict';
import { SaveSystem, SAVE_KEYS } from '../../src/save/SaveSystem.js';
import { CampaignProgress, computeLevelRank } from '../../src/save/CampaignProgress.js';
import { getLevelOrder } from '../../src/levels/LevelRegistry.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k)
  };
}

test('SaveSystem round-trips, migrates v1->v2, and recovers from primary corruption using backup', async () => {
  const mem = createMemoryStorage();
  const save = new SaveSystem({ storageAdapter: mem });

  // Simulate legacy v1 save
  mem.setItem(SAVE_KEYS.CAMPAIGN, JSON.stringify({
    schemaVersion: 1,
    savedAt: '2026-11-28T00:00:00.000Z',
    data: {
      campaign_id: 'main',
      current_level_id: 'W1-L2',
      active_checkpoint_id: null,
      completed_level_ids: ['W1-L1'],
      unlocked_level_ids: ['TUTORIAL', 'W1-L1', 'W1-L2'],
      fragments: [],
      collected_secrets: ['SEC_W1_L1'],
      unlocked_cosmetics: ['bolt_original'],
      selected_cosmetic: 'bolt_original'
    }
  }));

  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();
  assert.equal(prog.state.current_level_id, 'W1-L2');
  assert.equal(prog.state.chrono_crystals, 0);
  assert.deepEqual(prog.state.level_ranks, {});

  prog.completeLevel('W1-L2', { worldId: 'W1', rank: 'S' });
  await prog.persist();
  prog.completeLevel('W1-L3', { worldId: 'W1', rank: 'A' });
  await prog.persist();

  // Corrupt primary save -> recover from backup
  mem.setItem(SAVE_KEYS.CAMPAIGN, '{BROKEN_JSON');
  const prog2 = new CampaignProgress(save, getLevelOrder);
  await prog2.load();
  assert.equal(prog2.lastLoadMeta.recovered, true);
  assert.equal(prog2.lastLoadMeta.source, 'backup');
  assert.equal(prog2.state.level_ranks['W1-L2'], 'S');

  assert.equal(computeLevelRank({ elapsedSec: 50, parTimeSec: 65, damageTaken: 0, secretFound: true }), 'S');
  assert.equal(computeLevelRank({ elapsedSec: 120, parTimeSec: 65, damageTaken: 80, secretFound: false }), 'B');
});
