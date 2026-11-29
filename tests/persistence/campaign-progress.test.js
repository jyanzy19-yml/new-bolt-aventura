import { describe, expect, it } from 'vitest';
import {
  CampaignProgress, createDefaultCampaignProgress, validateCampaignProgress,
} from '../../src/persistence/campaign-progress.js';
import { SaveSystem } from '../../src/persistence/save-system.js';

function memoryStorage() {
  const values = new Map();
  return {
    values,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}

describe('CampaignProgress', () => {
  it('creates the ADR-compatible minimum domain schema', () => {
    const progress = createDefaultCampaignProgress();
    expect(progress.campaign_id).toBe('main');
    expect(progress.schema_version).toBe(1);
    expect(progress.current_level_id).toBe('W1-L1');
    expect(progress.active_checkpoint_id).toBeNull();
    expect(progress.completed_level_ids).toEqual([]);
    expect(validateCampaignProgress(progress)).toBe(true);
  });

  it('persists checkpoint state inside the root payload and preserves other domains', async () => {
    const storage = memoryStorage();
    const save = new SaveSystem({ storageAdapter: storage });
    await save.save('game_state', {
      settings: { music: 0.4 },
      campaign_progress: createDefaultCampaignProgress(),
    });
    const progress = new CampaignProgress(save, () => ['W1-L1']);
    await progress.load();
    progress.setActiveCheckpoint('W1-L1', 'cybercore_w1_l1_sync_checkpoint');
    await progress.persist();
    const root = JSON.parse(storage.getItem('game_state')).data;
    expect(root.settings.music).toBe(0.4);
    expect(root.campaign_progress.active_checkpoint_id).toBe('cybercore_w1_l1_sync_checkpoint');
  });

  it('imports RC27 legacy campaign saves without deleting the original key or unknown level IDs', async () => {
    const storage = memoryStorage();
    const legacy = {
      ...createDefaultCampaignProgress(),
      schema_version: undefined,
      current_level_id: 'W1-L2',
      completed_level_ids: ['W1-L1'],
    };
    storage.setItem('campaign_progress', JSON.stringify({
      schemaVersion: 2, savedAt: '2026-11-28T00:00:00.000Z', data: legacy,
    }));
    const progress = new CampaignProgress(new SaveSystem({ storageAdapter: storage }), () => ['W1-L1']);
    await progress.load();
    expect(progress.state.current_level_id).toBe('W1-L2');
    expect(progress.state.schema_version).toBe(1);
    expect(storage.getItem('campaign_progress')).not.toBeNull();
    expect(JSON.parse(storage.getItem('game_state')).data.campaign_progress.current_level_id).toBe('W1-L2');
  });

  it('unlocks the next registered phase exactly once when a level is completed', () => {
    const progress = new CampaignProgress(new SaveSystem({ storageAdapter: memoryStorage() }), () => ['W1-L1', 'W1-L2', 'W1-L3']);
    const first = progress.completeLevel('W1-L1');
    const repeated = progress.completeLevel('W1-L1');
    expect(first).toEqual({ completed: true, nextLevelId: 'W1-L2' });
    expect(repeated).toEqual({ completed: true, nextLevelId: 'W1-L2' });
    expect(progress.state.completed_level_ids).toEqual(['W1-L1']);
    expect(progress.state.unlocked_level_ids).toContain('W1-L2');
    expect(progress.state.current_level_id).toBe('W1-L2');
  });

  it('does not relaunch the final registered phase as its own next phase', () => {
    const progress = new CampaignProgress(new SaveSystem({ storageAdapter: memoryStorage() }), () => ['W1-L1']);
    const result = progress.completeLevel('W1-L1');
    expect(result).toEqual({ completed: true, nextLevelId: null });
    expect(progress.state.current_level_id).toBe('W1-L1');
    expect(progress.state.unlocked_level_ids).toEqual(['W1-L1']);
  });

  it('rejects completion requests for unknown phase IDs without mutating progress', () => {
    const progress = new CampaignProgress(new SaveSystem({ storageAdapter: memoryStorage() }), () => ['W1-L1']);
    const result = progress.completeLevel('W1-L99');
    expect(result).toEqual({ completed: false, nextLevelId: null, reason: 'unknown_level' });
    expect(progress.state.completed_level_ids).toEqual([]);
    expect(progress.state.current_level_id).toBe('W1-L1');
  });

  it('resets campaign progress for a new game without deleting other root domains', async () => {
    const storage = memoryStorage();
    const save = new SaveSystem({ storageAdapter: storage });
    await save.save('game_state', {
      settings: { music: 0.25 },
      campaign_progress: { ...createDefaultCampaignProgress(), current_level_id: 'W1-L2' },
    });
    const progress = new CampaignProgress(save, () => ['W1-L1', 'W1-L2']);
    await progress.load();
    await progress.resetNewGame();
    const root = JSON.parse(storage.getItem('game_state')).data;
    expect(root.settings.music).toBe(0.25);
    expect(root.campaign_progress.current_level_id).toBe('W1-L1');
    expect(root.campaign_progress.completed_level_ids).toEqual([]);
  });

  it('advances a previously completed current phase when a real successor is later registered', async () => {
    const storage = memoryStorage();
    const save = new SaveSystem({ storageAdapter: storage });
    await save.save('game_state', {
      campaign_progress: {
        ...createDefaultCampaignProgress(),
        current_level_id: 'W1-L1',
        completed_level_ids: ['W1-L1'],
      },
    });
    const progress = new CampaignProgress(save, () => ['W1-L1', 'W1-L2']);
    await progress.load();
    expect(progress.state.current_level_id).toBe('W1-L2');
    expect(progress.state.unlocked_level_ids).toContain('W1-L2');
    expect(JSON.parse(storage.getItem('game_state')).data.campaign_progress.current_level_id).toBe('W1-L2');
  });

  it('does not infer successors for unknown completed phase IDs', () => {
    const progress = new CampaignProgress(new SaveSystem({ storageAdapter: memoryStorage() }), () => ['W1-L1', 'W1-L2']);
    progress.state.completed_level_ids = ['W9-L9'];
    expect(progress.reconcileProgression()).toBe(false);
    expect(progress.state.unlocked_level_ids).toEqual(['W1-L1']);
    expect(progress.state.current_level_id).toBe('W1-L1');
  });

  it('does not validate malformed campaign payloads', () => {
    expect(validateCampaignProgress({ campaign_id: 'wrong' })).toBe(false);
  });
});
