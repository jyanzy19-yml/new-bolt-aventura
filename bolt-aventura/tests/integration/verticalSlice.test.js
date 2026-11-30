import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_LEVELS, CAMPAIGN_WORLDS, getLevelById, getLevelOrder } from '../../src/levels/LevelRegistry.js';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { BOSS_DEFS } from '../../src/gameplay/enemies/BossSystem.js';
import { COSMETICS } from '../../src/gameplay/player/Cosmetics.js';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { FINAL_BOSS_LEVEL_ID } from '../../src/core/constants.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('Full end-to-end campaign progression: Tutorial -> 42 levels -> 7 Fragments -> Unlock & Defeat Architect -> Save/Reload', async () => {
  assert.equal(CAMPAIGN_WORLDS.length, 7);
  assert.equal(ALL_LEVELS.length, 44);
  assert.equal(Object.keys(ENEMY_ARCHETYPES).length, 56);
  assert.equal(Object.keys(BOSS_DEFS).length, 8);
  assert.equal(COSMETICS.length, 9);

  const mem = createMem();
  const save = new SaveSystem({ storageAdapter: mem });
  const prog = new CampaignProgress(save, getLevelOrder);

  // Clear Tutorial + all 42 levels across the 7 worlds
  for (const lvl of ALL_LEVELS) {
    assert.ok(getLevelById(lvl.level_id));
    if (lvl.level_id === FINAL_BOSS_LEVEL_ID) continue;
    prog.completeLevel(lvl.level_id, {
      worldId: lvl.world_id,
      grantedFragment: lvl.granted_fragment || null,
      rank: 'S'
    });
  }

  assert.equal(prog.state.fragments.length, 7, 'All 7 campaign fragments must be collected');
  assert.equal(prog.isLevelUnlocked(FINAL_BOSS_LEVEL_ID), true, 'Final Architect level must unlock after 7 fragments');
  assert.equal(prog.state.unlocked_cosmetics.length, 8, 'Original + 7 world cosmetics unlocked before Architect');

  // Defeat O Arquiteto -> unlocks 9th Secret Legendary cosmetic
  prog.completeLevel(FINAL_BOSS_LEVEL_ID, { worldId: 'FINAL', rank: 'S' });
  await prog.persist();

  // Reload from storage into fresh instance
  const reloaded = new CampaignProgress(save, getLevelOrder);
  await reloaded.load();
  assert.equal(reloaded.state.architect_defeated, true);
  assert.equal(reloaded.state.unlocked_cosmetics.length, 9);
  assert.ok(reloaded.state.unlocked_cosmetics.includes('skin_legendary_eternity'));
});
