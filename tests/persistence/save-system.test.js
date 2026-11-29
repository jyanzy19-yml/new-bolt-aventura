import { describe, expect, it } from 'vitest';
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

describe('SaveSystem', () => {
  it('round-trips versioned envelopes through an injected storage adapter', async () => {
    const storage = memoryStorage();
    const system = new SaveSystem({ storageAdapter: storage });
    await system.save('test', { score: 42 }, (value) => value.score === 42);
    const result = await system.load('test', {
      validateFn: (value) => Number.isFinite(value.score),
      defaultFactory: () => ({ score: 0 }),
    });
    expect(result.source).toBe('primary');
    expect(result.data.score).toBe(42);
    expect(system.lastBackend).toBe('memory-test-adapter');
  });

  it('migrates older envelopes and rewrites the primary using the current envelope version', async () => {
    const storage = memoryStorage();
    storage.setItem('legacy', JSON.stringify({ schemaVersion: 1, savedAt: 'old', data: { value: 3 } }));
    const system = new SaveSystem({ storageAdapter: storage });
    const result = await system.load('legacy', {
      validateFn: (value) => value.value === 3 && value.migrated === true,
      migrateFn: (value, fromVersion) => ({ ...value, migrated: fromVersion === 1 }),
      defaultFactory: () => ({ value: 0 }),
    });
    expect(result.data.migrated).toBe(true);
    expect(result.warnings).toContain('migrated_from_v1');
    expect(JSON.parse(storage.getItem('legacy')).schemaVersion).toBe(2);
  });

  it('recovers from a corrupted primary using the last valid backup', async () => {
    const storage = memoryStorage();
    const system = new SaveSystem({ storageAdapter: storage });
    const valid = (value) => Number.isFinite(value.score);
    await system.save('campaign', { score: 10 }, valid);
    await system.save('campaign', { score: 20 }, valid);
    storage.setItem('campaign', '{broken-json');
    const result = await system.load('campaign', { validateFn: valid, defaultFactory: () => ({ score: 0 }) });
    expect(result.source).toBe('backup');
    expect(result.recovered).toBe(true);
    expect(result.data.score).toBe(10);
    expect(JSON.parse(storage.getItem('campaign')).data.score).toBe(10);
  });

  it('serializes concurrent saves so the backup captures the immediately previous committed state', async () => {
    const storage = memoryStorage();
    const system = new SaveSystem({ storageAdapter: storage });
    const validate = (value) => Number.isFinite(value.score);
    await Promise.all([
      system.save('campaign', { score: 1 }, validate),
      system.save('campaign', { score: 2 }, validate),
      system.save('campaign', { score: 3 }, validate),
    ]);
    const current = await system.load('campaign', { validateFn: validate, defaultFactory: () => ({ score: 0 }) });
    const backup = JSON.parse(storage.getItem('campaign_backup'));
    expect(current.data.score).toBe(3);
    expect(backup.data.score).toBe(2);
  });

  it('selects the newest valid envelope when IndexedDB and localStorage diverge', () => {
    const system = new SaveSystem({ indexedDBFactory: null, localStorageAdapter: null });
    const older = JSON.stringify({ schemaVersion: 2, savedAt: '2026-11-28T10:00:00.000Z', data: { score: 1 } });
    const newer = JSON.stringify({ schemaVersion: 2, savedAt: '2026-11-28T11:00:00.000Z', data: { score: 2 } });
    expect(JSON.parse(system.selectNewestEnvelope(older, newer)).data.score).toBe(2);
  });

  it('prefers a valid fallback envelope over a corrupted IndexedDB value', () => {
    const system = new SaveSystem({ indexedDBFactory: null, localStorageAdapter: null });
    const valid = JSON.stringify({ schemaVersion: 2, savedAt: '2026-11-28T10:00:00.000Z', data: { score: 9 } });
    expect(JSON.parse(system.selectNewestEnvelope('{corrupt', valid)).data.score).toBe(9);
  });

  it('does not hide a future schema envelope behind an older backend copy', async () => {
    const system = new SaveSystem({ indexedDBFactory: null, localStorageAdapter: null });
    const future = JSON.stringify({ schemaVersion: 99, savedAt: '2026-11-28T12:00:00.000Z', data: { score: 99 } });
    const current = JSON.stringify({ schemaVersion: 2, savedAt: '2026-11-28T11:00:00.000Z', data: { score: 2 } });
    const selected = system.selectNewestEnvelope(future, current);
    expect(JSON.parse(selected).schemaVersion).toBe(99);
  });

  it('uses localStorage fallback when IndexedDB is unavailable', async () => {
    const storage = memoryStorage();
    const system = new SaveSystem({ indexedDBFactory: null, localStorageAdapter: storage });
    await system.save('fallback', { value: 5 });
    expect(system.lastBackend).toBe('localStorage-fallback');
    const result = await system.load('fallback', { defaultFactory: () => ({ value: 0 }) });
    expect(result.data.value).toBe(5);
  });

  it('degrades gracefully when neither browser storage backend is available', async () => {
    const system = new SaveSystem({ indexedDBFactory: null, localStorageAdapter: null });
    const result = await system.load('unavailable', { defaultFactory: () => ({ score: 0 }) });
    expect(result.source).toBe('default');
    await expect(system.save('unavailable', { score: 1 })).rejects.toThrow('nenhum backend');
  });

  it('rejects invalid payloads before writing and refuses future envelope versions', async () => {
    const storage = memoryStorage();
    const system = new SaveSystem({ storageAdapter: storage });
    await expect(system.save('invalid', { score: 'bad' }, (value) => Number.isFinite(value.score))).rejects.toThrow('validação');
    storage.setItem('future', JSON.stringify({ schemaVersion: 99, data: { score: 1 } }));
    const result = await system.load('future', {
      validateFn: (value) => Number.isFinite(value.score),
      defaultFactory: () => ({ score: 0 }),
    });
    expect(result.source).toBe('default');
    expect(result.warnings).toContain('unsupported_future_schema_99');
  });
});
