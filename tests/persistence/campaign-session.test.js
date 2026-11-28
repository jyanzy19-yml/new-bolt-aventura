import { describe, expect, it } from 'vitest';
import { CampaignSaveStore } from '../../src/persistence/campaign-save-store.js';
import { CampaignSession } from '../../src/persistence/campaign-session.js';
import { createSaveEnvelope } from '../../src/persistence/save-envelope.js';

function createStorage(seed = {}) {
  const values = new Map(Object.entries(seed));
  return {
    values,
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
  };
}

function createStore(storage) {
  return new CampaignSaveStore({
    storage,
    now: () => '2026-11-28T12:00:00.000Z',
  });
}

describe('CampaignSession', () => {
  it('persists a new campaign and exposes it to Continue after reload', () => {
    const storage = createStorage();
    const first = new CampaignSession({ store: createStore(storage) });

    expect(first.snapshot.resumeLevelId).toBe('w1-l1');
    expect(first.snapshot.canContinue).toBe(false);

    first.startNewGame();

    const restored = new CampaignSession({ store: createStore(storage) });
    expect(restored.snapshot.saveStatus).toBe('loaded');
    expect(restored.snapshot.canContinue).toBe(true);
    expect(restored.snapshot.resumeLevelId).toBe('w1-l1');
    expect(restored.snapshot.progress.unlockedLevelIds).toEqual(['w1-l1']);
  });

  it('persists W1-L1 completion and unlocks W1-L2 without starting it implicitly', () => {
    const storage = createStorage();
    const session = new CampaignSession({ store: createStore(storage) });
    session.startNewGame();

    const state = session.completeLevel('w1-l1', { nextLevelId: 'w1-l2' });

    expect(state.progress.completedLevelIds).toEqual(['w1-l1']);
    expect(state.progress.unlockedLevelIds).toEqual(['w1-l1', 'w1-l2']);
    expect(state.progress.currentLevelId).toBe('w1-l2');
    expect(state.resumeLevelId).toBe('w1-l2');

    const restored = new CampaignSession({ store: createStore(storage) });
    expect(restored.snapshot.resumeLevelId).toBe('w1-l2');
    expect(restored.snapshot.progress.completedLevelIds).toContain('w1-l1');
  });

  it('persists W1-L2 checkpoints and avoids duplicate writes for an unchanged checkpoint', () => {
    const storage = createStorage();
    const session = new CampaignSession({ store: createStore(storage) });
    session.startNewGame();
    session.completeLevel('w1-l1', { nextLevelId: 'w1-l2' });
    session.beginLevel('w1-l2');

    const checkpoint = {
      checkpointId: 'power-station-sync',
      position: { x: 1885, y: 504 },
    };
    session.setCheckpoint('w1-l2', checkpoint.checkpointId, checkpoint.position);
    const firstRevision = createStore(storage).load().revision;

    session.setCheckpoint('w1-l2', checkpoint.checkpointId, checkpoint.position);
    expect(createStore(storage).load().revision).toBe(firstRevision);

    const restored = new CampaignSession({ store: createStore(storage) });
    expect(restored.snapshot.progress.checkpoint).toEqual({
      worldId: 'cybercore',
      levelId: 'w1-l2',
      checkpointId: 'power-station-sync',
      position: { x: 1885, y: 504 },
    });
  });

  it('rejects completion events for a phase that is no longer current', () => {
    const session = new CampaignSession({ store: createStore(createStorage()) });
    session.startNewGame();
    session.completeLevel('w1-l1', { nextLevelId: 'w1-l2' });

    expect(() => session.completeLevel('w1-l1', { nextLevelId: 'w1-l2' }))
      .toThrow('Somente a fase atual');
  });

  it('keeps W1-L2 as the last supported destination and clears its checkpoint on completion', () => {
    const storage = createStorage();
    const session = new CampaignSession({ store: createStore(storage) });
    session.startNewGame();
    session.completeLevel('w1-l1', { nextLevelId: 'w1-l2' });
    session.beginLevel('w1-l2');
    session.setCheckpoint('w1-l2', 'communications-plaza-checkpoint', {
      x: 3540,
      y: 504,
    });

    const completed = session.completeLevel('w1-l2');
    expect(completed.progress.currentLevelId).toBe('w1-l2');
    expect(completed.progress.completedLevelIds).toContain('w1-l2');
    expect(completed.progress.checkpoint).toBeNull();

    const restored = new CampaignSession({ store: createStore(storage) });
    expect(restored.snapshot.resumeLevelId).toBe('w1-l2');
    expect(restored.snapshot.progress.checkpoint).toBeNull();
  });

  it('protects corrupt data until New Game is explicitly selected', () => {
    const storage = createStorage({ 'bolt-aventura:a': '{invalid-json' });
    const session = new CampaignSession({ store: createStore(storage) });

    expect(session.snapshot.saveStatus).toBe('corrupt');
    expect(session.snapshot.canContinue).toBe(false);
    expect(storage.getItem('bolt-aventura:a')).toBe('{invalid-json');

    session.startNewGame();

    expect(session.snapshot.saveStatus).toBe('saved');
    expect(createStore(storage).load().status).toBe('loaded');
  });

  it('treats a structurally invalid campaign domain as corrupt and waits for explicit New Game', () => {
    const invalidDomain = createSaveEnvelope({
      campaign: {},
      settings: {},
    }, {
      revision: 3,
      savedAt: '2026-11-28T12:00:00.000Z',
    });
    const serialized = JSON.stringify(invalidDomain);
    const storage = createStorage({ 'bolt-aventura:a': serialized });
    const session = new CampaignSession({ store: createStore(storage) });

    expect(session.snapshot.saveStatus).toBe('corrupt');
    expect(session.snapshot.lastError.code).toBe('invalid-campaign-domain');
    expect(storage.getItem('bolt-aventura:a')).toBe(serialized);

    session.startNewGame();
    expect(session.snapshot.saveStatus).toBe('saved');
    expect(createStore(storage).load().status).toBe('loaded');
  });

  it('reports recoverable slot writes when the active pointer cannot be committed', () => {
    const values = new Map();
    const storage = {
      getItem(key) {
        return values.has(key) ? values.get(key) : null;
      },
      setItem(key, value) {
        if (key === 'bolt-aventura:active') throw new Error('pointer write denied');
        values.set(key, String(value));
      },
    };
    const session = new CampaignSession({ store: createStore(storage) });

    session.startNewGame();

    expect(session.snapshot.saveStatus).toBe('recovered');
    expect(session.snapshot.canContinue).toBe(true);
    expect(createStore(storage).load().status).toBe('recovered');
  });

  it('does not expose mutable internal save errors through its snapshot', () => {
    const storage = {
      getItem() { return null; },
      setItem() { throw new Error('quota exceeded'); },
    };
    const session = new CampaignSession({ store: createStore(storage) });
    session.startNewGame();

    const exposed = session.snapshot;
    exposed.lastError.message = 'tampered';

    expect(session.snapshot.lastError.message).toBe('Não foi possível gravar e validar o novo slot; o slot anterior foi preservado.');
  });

  it('keeps the in-memory campaign usable when a storage write fails', () => {
    const storage = {
      getItem() { return null; },
      setItem() { throw new Error('quota exceeded'); },
    };
    const session = new CampaignSession({ store: createStore(storage) });

    session.startNewGame();

    expect(session.snapshot.progress.currentLevelId).toBe('w1-l1');
    expect(session.snapshot.saveStatus).toBe('save-failed');
    expect(session.snapshot.lastError.code).toBe('save-write-failed');
  });

  it('never overwrites a save created by a newer unsupported schema', () => {
    const futureEnvelope = createSaveEnvelope({
      campaign: {
        currentWorldId: 'cybercore',
        currentLevelId: 'w1-l1',
        unlockedLevelIds: ['w1-l1'],
        completedLevelIds: [],
        fragmentIds: [],
        checkpoint: null,
        flags: [],
      },
      settings: {},
    }, {
      revision: 7,
      savedAt: '2026-11-28T12:00:00.000Z',
    });
    futureEnvelope.schemaVersion = 999;
    const serialized = JSON.stringify(futureEnvelope);
    const storage = createStorage({ 'bolt-aventura:a': serialized });
    const session = new CampaignSession({ store: createStore(storage) });

    expect(session.snapshot.saveStatus).toBe('unsupported');
    session.startNewGame();

    expect(session.snapshot.saveStatus).toBe('unsupported');
    expect(storage.getItem('bolt-aventura:a')).toBe(serialized);
  });

  it('keeps gameplay usable when browser storage is unavailable', () => {
    const session = new CampaignSession();

    session.startNewGame();
    expect(session.snapshot.progress.currentLevelId).toBe('w1-l1');
    expect(session.snapshot.saveStatus).toBe('unavailable');
    expect(session.snapshot.lastError).toBeNull();
  });

  it('rejects attempts to enter phases outside the implemented Cybercore slice', () => {
    const session = new CampaignSession({ store: createStore(createStorage()) });

    expect(() => session.beginLevel('w1-l3')).toThrow(RangeError);
    expect(() => session.completeLevel('w1-l2')).toThrow(RangeError);
  });
});
