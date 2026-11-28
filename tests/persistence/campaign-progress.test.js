import { describe, expect, it } from 'vitest';
import { CampaignProgress } from '../../src/persistence/campaign-progress.js';
import { CampaignSaveStore } from '../../src/persistence/campaign-save-store.js';

function createStorage() {
  const values = new Map();
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
  };
}

describe('CampaignProgress', () => {
  it('starts a new campaign at the approved Cybercore opening phase', () => {
    const progress = new CampaignProgress();

    expect(progress.snapshot).toEqual({
      currentWorldId: 'cybercore',
      currentLevelId: 'w1-l1',
      unlockedLevelIds: ['w1-l1'],
      completedLevelIds: [],
      fragmentIds: [],
      checkpoint: null,
      flags: [],
    });
  });

  it('returns isolated snapshots that cannot mutate the domain state', () => {
    const progress = new CampaignProgress();
    const snapshot = progress.snapshot;
    snapshot.unlockedLevelIds.push('w1-l2');

    expect(progress.snapshot.unlockedLevelIds).toEqual(['w1-l1']);
  });

  it('requires a level to be unlocked before it becomes current or complete', () => {
    const progress = new CampaignProgress();

    expect(() => progress.setCurrentLevel('cybercore', 'w1-l2')).toThrow(RangeError);
    expect(() => progress.completeLevel('w1-l2')).toThrow(RangeError);
  });

  it('completes a phase and unlocks its successor idempotently', () => {
    const progress = new CampaignProgress();
    progress.completeLevel('w1-l1', { unlockLevelIds: ['w1-l2'] });
    progress.completeLevel('w1-l1', { unlockLevelIds: ['w1-l2'] });

    expect(progress.snapshot.completedLevelIds).toEqual(['w1-l1']);
    expect(progress.snapshot.unlockedLevelIds).toEqual(['w1-l1', 'w1-l2']);
  });

  it('collects fragments without duplicate rewards', () => {
    const progress = new CampaignProgress();
    progress.collectFragment('fragment-origin');
    progress.collectFragment('fragment-origin');

    expect(progress.snapshot.fragmentIds).toEqual(['fragment-origin']);
  });

  it('stores checkpoints only for the current phase and clears them on transition', () => {
    const progress = new CampaignProgress();
    progress.unlockLevel('w1-l2');
    progress.setCheckpoint({
      worldId: 'cybercore',
      levelId: 'w1-l1',
      checkpointId: 'opening-sync',
      position: { x: 120, y: 240 },
    });

    expect(() => progress.setCheckpoint({
      worldId: 'cybercore',
      levelId: 'w1-l2',
      checkpointId: 'power-station-checkpoint',
    })).toThrow(RangeError);

    progress.setCurrentLevel('cybercore', 'w1-l2');
    expect(progress.snapshot.checkpoint).toBeNull();
  });

  it('sets and clears narrative flags without duplicates', () => {
    const progress = new CampaignProgress();
    progress.setFlag('nexo-introduced');
    progress.setFlag('nexo-introduced');
    expect(progress.snapshot.flags).toEqual(['nexo-introduced']);

    progress.setFlag('nexo-introduced', false);
    expect(progress.snapshot.flags).toEqual([]);
  });

  it('rejects non-boolean narrative flag transitions', () => {
    const progress = new CampaignProgress();
    expect(() => progress.setFlag('nexo-introduced', 'false')).toThrow(TypeError);
    expect(progress.snapshot.flags).toEqual([]);
  });

  it('round-trips campaign progress through the versioned save store', () => {
    const storage = createStorage();
    const store = new CampaignSaveStore({
      storage,
      now: () => '2026-11-28T12:00:00.000Z',
    });
    const progress = new CampaignProgress();
    progress.completeLevel('w1-l1', { unlockLevelIds: ['w1-l2'] });
    progress.setCurrentLevel('cybercore', 'w1-l2');
    progress.collectFragment('fragment-origin');
    progress.setCheckpoint({
      worldId: 'cybercore',
      levelId: 'w1-l2',
      checkpointId: 'power-station-checkpoint',
      position: { x: 1900, y: 504 },
    });

    store.save(progress.toSaveData({
      difficulty: 'historia',
      graphicsProfile: 'normal',
    }));
    const loaded = store.load();
    const restored = CampaignProgress.fromSaveData(loaded.data);

    expect(restored.snapshot).toEqual(progress.snapshot);
  });

  it('rejects duplicate, malformed and inconsistent campaign state', () => {
    expect(() => new CampaignProgress({
      currentWorldId: 'cybercore',
      currentLevelId: 'w1-l1',
      unlockedLevelIds: ['w1-l1', 'w1-l1'],
      completedLevelIds: [],
      fragmentIds: [],
      checkpoint: null,
      flags: [],
    })).toThrow(TypeError);

    expect(() => new CampaignProgress({
      currentWorldId: 'cybercore',
      currentLevelId: 'w1-l2',
      unlockedLevelIds: ['w1-l1'],
      completedLevelIds: [],
      fragmentIds: [],
      checkpoint: null,
      flags: [],
    })).toThrow(TypeError);
  });
});
