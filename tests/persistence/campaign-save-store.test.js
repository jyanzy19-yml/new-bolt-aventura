import { describe, expect, it } from 'vitest';
import {
  CampaignSaveStore,
  SaveStoreError,
} from '../../src/persistence/campaign-save-store.js';
import { SAVE_SCHEMA_VERSION } from '../../src/persistence/save-envelope.js';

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

function createData(overrides = {}) {
  return {
    campaign: {
      currentWorldId: 'cybercore',
      currentLevelId: 'w1-l1',
      completedLevelIds: [],
      fragmentIds: [],
      checkpoint: null,
      ...overrides.campaign,
    },
    settings: {
      difficulty: 'historia',
      graphicsProfile: 'normal',
      ...overrides.settings,
    },
  };
}

function createStore(storage, timestamp = '2026-11-28T12:00:00.000Z') {
  return new CampaignSaveStore({
    storage,
    now: () => timestamp,
  });
}

describe('CampaignSaveStore', () => {
  it('reports an empty store without creating or deleting data', () => {
    const storage = createStorage();
    const store = createStore(storage);

    expect(store.load()).toEqual({ status: 'empty' });
    expect(storage.values.size).toBe(0);
  });

  it('writes a versioned envelope and reads it back', () => {
    const storage = createStorage();
    const store = createStore(storage);
    const result = store.save(createData());

    expect(result).toMatchObject({
      status: 'saved',
      slot: 'a',
      revision: 1,
      pointerCommitted: true,
    });
    expect(JSON.parse(storage.getItem('bolt-aventura:a')).schemaVersion)
      .toBe(SAVE_SCHEMA_VERSION);
    expect(store.load()).toMatchObject({
      status: 'loaded',
      slot: 'a',
      revision: 1,
      data: createData(),
    });
  });

  it('alternates slots and increments the revision without deleting the previous slot', () => {
    const storage = createStorage();
    const store = createStore(storage);
    store.save(createData());
    const second = store.save(createData({
      campaign: { completedLevelIds: ['w1-l1'] },
    }));

    expect(second).toMatchObject({ slot: 'b', revision: 2 });
    expect(storage.getItem('bolt-aventura:a')).not.toBeNull();
    expect(storage.getItem('bolt-aventura:b')).not.toBeNull();
    expect(store.load()).toMatchObject({
      status: 'loaded',
      slot: 'b',
      revision: 2,
      data: createData({ campaign: { completedLevelIds: ['w1-l1'] } }),
    });
  });

  it('recovers the newest valid slot when the active slot is corrupt', () => {
    const storage = createStorage();
    const store = createStore(storage);
    store.save(createData());
    store.save(createData({ campaign: { completedLevelIds: ['w1-l1'] } }));
    storage.setItem('bolt-aventura:b', '{invalid');

    expect(store.load()).toMatchObject({
      status: 'recovered',
      slot: 'a',
      revision: 1,
      degraded: true,
    });
  });

  it('does not overwrite corrupt data unless replacement is explicit', () => {
    const storage = createStorage({
      'bolt-aventura:a': '{broken',
      'bolt-aventura:b': 'not-json',
    });
    const store = createStore(storage);

    expect(store.load()).toEqual({ status: 'corrupt' });
    expect(() => store.save(createData())).toThrowError(
      expect.objectContaining({ code: 'corrupt-save-protected' }),
    );

    const result = store.save(createData(), { replaceCorrupt: true });
    expect(result).toMatchObject({ status: 'saved', slot: 'a', revision: 1 });
  });

  it('preserves unsupported future schemas and refuses downgrade writes', () => {
    const storage = createStorage({
      'bolt-aventura:a': JSON.stringify({
        schemaVersion: SAVE_SCHEMA_VERSION + 1,
        revision: 8,
        savedAt: '2026-11-28T12:00:00.000Z',
        data: createData(),
      }),
    });
    const store = createStore(storage);

    expect(store.load()).toEqual({
      status: 'unsupported',
      schemaVersion: SAVE_SCHEMA_VERSION + 1,
      slot: 'a',
    });
    expect(() => store.save(createData())).toThrowError(
      expect.objectContaining({ code: 'unsupported-schema-version' }),
    );
    expect(storage.getItem('bolt-aventura:a')).not.toBeNull();
  });

  it('keeps the previous valid slot when a new slot write fails', () => {
    const storage = createStorage();
    const store = createStore(storage);
    store.save(createData());
    const originalSetItem = storage.setItem.bind(storage);
    storage.setItem = (key, value) => {
      if (key === 'bolt-aventura:b') throw new Error('quota exceeded');
      originalSetItem(key, value);
    };

    expect(() => store.save(createData({
      campaign: { completedLevelIds: ['w1-l1'] },
    }))).toThrowError(expect.objectContaining({ code: 'save-write-failed' }));
    expect(store.load()).toMatchObject({ status: 'loaded', slot: 'a', revision: 1 });
  });

  it('recovers a verified newer slot when the active-pointer write fails', () => {
    const storage = createStorage();
    const store = createStore(storage);
    store.save(createData());
    const originalSetItem = storage.setItem.bind(storage);
    storage.setItem = (key, value) => {
      if (key === 'bolt-aventura:active') throw new Error('pointer write failed');
      originalSetItem(key, value);
    };

    const result = store.save(createData({
      campaign: { completedLevelIds: ['w1-l1'] },
    }));
    expect(result).toMatchObject({
      status: 'saved',
      slot: 'b',
      revision: 2,
      pointerCommitted: false,
    });
    expect(store.load()).toMatchObject({ status: 'recovered', slot: 'b', revision: 2 });
  });

  it('rejects invalid campaign/settings payloads before touching storage', () => {
    const storage = createStorage();
    const store = createStore(storage);

    expect(() => store.save({ campaign: [], settings: {} })).toThrow(TypeError);
    expect(storage.values.size).toBe(0);
  });

  it('rejects values that cannot be represented losslessly as JSON', () => {
    const storage = createStorage();
    const store = createStore(storage);
    const withUndefined = createData({
      campaign: { optionalValue: undefined },
    });
    const withFunction = createData({
      settings: { callback: () => true },
    });
    const cyclic = createData();
    cyclic.campaign.self = cyclic.campaign;

    expect(() => store.save(withUndefined)).toThrow(TypeError);
    expect(() => store.save(withFunction)).toThrow(TypeError);
    expect(() => store.save(cyclic)).toThrow(TypeError);
    expect(storage.values.size).toBe(0);
  });

  it('requires a Storage-compatible adapter', () => {
    expect(() => new CampaignSaveStore({ storage: {} })).toThrow(TypeError);
  });
});
