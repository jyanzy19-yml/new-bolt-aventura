const SAVE_SCHEMA_VERSION = 2;
const DB_NAME = 'bolt_aventura_db';
const DB_VERSION = 1;
const STORE_NAME = 'saves';
const LS_PREFIX = 'bolt_aventura_save_v1_';

function safeBrowserStorage(name) {
  try { return globalThis[name] ?? null; } catch { return null; }
}

export const SAVE_KEYS = Object.freeze({
  ROOT: 'game_state',
  LEGACY_CAMPAIGN: 'campaign_progress',
  LEGACY_CAMPAIGN_BACKUP: 'campaign_progress_backup',
});

/** Versioned IndexedDB store with localStorage fallback and validated backup recovery. */
export class SaveSystem {
  constructor({ storageAdapter = null, indexedDBFactory = undefined, localStorageAdapter = undefined } = {}) {
    this.memory = storageAdapter;
    this.indexedDBFactory = indexedDBFactory === undefined ? safeBrowserStorage('indexedDB') : indexedDBFactory;
    this.localStorageAdapter = localStorageAdapter === undefined ? safeBrowserStorage('localStorage') : localStorageAdapter;
    this.databasePromise = null;
    this.saveQueue = Promise.resolve();
    this.lastBackend = 'unavailable';
  }

  save(key, payload, validateFn = null) {
    const operation = this.saveQueue.then(() => this.writeSave(key, payload, validateFn));
    this.saveQueue = operation.catch(() => {});
    return operation;
  }

  async writeSave(key, payload, validateFn = null) {
    if (validateFn && !validateFn(payload)) throw new Error('SaveSystem: payload falhou na validação antes da gravação.');
    const envelope = { schemaVersion: SAVE_SCHEMA_VERSION, savedAt: new Date().toISOString(), data: payload };
    const serialized = JSON.stringify(envelope);
    const previous = await this.readRaw(key);
    if (previous && this.isValidEnvelopeRaw(previous)) {
      await this.writeRaw(`${key}_backup`, previous).catch(() => {});
    }
    await this.writeRaw(key, serialized);
    return envelope;
  }

  async load(key, { validateFn = null, migrateFn = null, defaultFactory } = {}) {
    if (typeof defaultFactory !== 'function') throw new TypeError('SaveSystem.load requires defaultFactory.');
    const primary = await this.tryParseAndValidate(key, validateFn, migrateFn);
    if (primary.ok) {
      if (primary.warnings.length > 0) {
        await this.writeRaw(key, JSON.stringify({ schemaVersion: SAVE_SCHEMA_VERSION, savedAt: new Date().toISOString(), data: primary.data })).catch(() => {});
      }
      return { data: primary.data, source: 'primary', recovered: false, warnings: primary.warnings };
    }

    const backup = await this.tryParseAndValidate(`${key}_backup`, validateFn, migrateFn);
    if (backup.ok) {
      await this.writeRaw(key, JSON.stringify({
        schemaVersion: SAVE_SCHEMA_VERSION, savedAt: new Date().toISOString(), data: backup.data,
      })).catch(() => {});
      return { data: backup.data, source: 'backup', recovered: true, warnings: [primary.reason, ...backup.warnings] };
    }
    return {
      data: defaultFactory(),
      source: 'default',
      recovered: primary.reason !== 'not_found',
      warnings: primary.reason === 'not_found' ? [] : [primary.reason, backup.reason],
    };
  }

  async clear(key) {
    await this.deleteRaw(key);
    await this.deleteRaw(`${key}_backup`);
  }

  isValidEnvelopeRaw(raw) {
    if (typeof raw !== 'string' || !raw) return false;
    try {
      const parsed = JSON.parse(raw);
      return !!parsed && typeof parsed === 'object'
        && Number.isInteger(parsed.schemaVersion)
        && parsed.schemaVersion > 0 && parsed.schemaVersion <= SAVE_SCHEMA_VERSION
        && Object.prototype.hasOwnProperty.call(parsed, 'data');
    } catch {
      return false;
    }
  }

  async tryParseAndValidate(key, validateFn, migrateFn) {
    const raw = await this.readRaw(key);
    if (!raw) return { ok: false, reason: 'not_found', warnings: [] };
    let parsed;
    try { parsed = JSON.parse(raw); } catch { return { ok: false, reason: 'corrupted_json', warnings: [] }; }
    if (!parsed || typeof parsed !== 'object' || !Number.isInteger(parsed.schemaVersion)
      || !Object.prototype.hasOwnProperty.call(parsed, 'data')) {
      return { ok: false, reason: 'invalid_envelope', warnings: [] };
    }
    if (parsed.schemaVersion > SAVE_SCHEMA_VERSION) {
      return { ok: false, reason: `unsupported_future_schema_${parsed.schemaVersion}`, warnings: [] };
    }
    let data = parsed.data;
    const warnings = [];
    if (parsed.schemaVersion < SAVE_SCHEMA_VERSION && migrateFn) {
      try {
        data = migrateFn(data, parsed.schemaVersion);
        warnings.push(`migrated_from_v${parsed.schemaVersion}`);
      } catch {
        return { ok: false, reason: 'migration_failed', warnings };
      }
    }
    if (validateFn && !validateFn(data)) return { ok: false, reason: 'invalid_payload', warnings };
    return { ok: true, data, warnings };
  }

  async openDatabase() {
    if (this.memory || !this.indexedDBFactory) return null;
    if (!this.databasePromise) {
      this.databasePromise = new Promise((resolve) => {
        try {
          const request = this.indexedDBFactory.open(DB_NAME, DB_VERSION);
          request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
          };
          request.onsuccess = () => {
            const db = request.result;
            db.onversionchange = () => { db.close(); this.databasePromise = null; };
            resolve(db);
          };
          request.onerror = () => resolve(null);
          request.onblocked = () => resolve(null);
        } catch { resolve(null); }
      });
    }
    return this.databasePromise;
  }

  async writeRaw(key, value) {
    if (this.memory) {
      this.memory.setItem(key, value);
      this.lastBackend = 'memory-test-adapter';
      return;
    }
    let indexedDbStored = false;
    const db = await this.openDatabase();
    if (db) {
      indexedDbStored = await new Promise((resolve) => {
        try {
          const transaction = db.transaction(STORE_NAME, 'readwrite');
          transaction.objectStore(STORE_NAME).put(value, key);
          transaction.oncomplete = () => resolve(true);
          transaction.onerror = () => resolve(false);
          transaction.onabort = () => resolve(false);
        } catch { resolve(false); }
      });
    }
    let localStorageStored = false;
    try {
      if (this.localStorageAdapter) {
        this.localStorageAdapter.setItem(LS_PREFIX + key, value);
        localStorageStored = true;
      }
    } catch { /* quota/private-mode: keep IndexedDB if it succeeded */ }
    if (!indexedDbStored && !localStorageStored) throw new Error('SaveSystem: nenhum backend de armazenamento disponível.');
    this.lastBackend = indexedDbStored && localStorageStored ? 'indexeddb+localStorage'
      : indexedDbStored ? 'indexeddb' : 'localStorage-fallback';
  }

  async readRaw(key) {
    if (this.memory) return this.memory.getItem(key) || null;
    const db = await this.openDatabase();
    let indexedDbValue = null;
    if (db) {
      indexedDbValue = await new Promise((resolve) => {
        try {
          const transaction = db.transaction(STORE_NAME, 'readonly');
          const request = transaction.objectStore(STORE_NAME).get(key);
          request.onsuccess = () => resolve(request.result ?? null);
          request.onerror = () => resolve(null);
        } catch { resolve(null); }
      });
    }
    let localStorageValue = null;
    try { localStorageValue = this.localStorageAdapter?.getItem(LS_PREFIX + key) ?? null; } catch { /* use IndexedDB if available */ }
    return this.selectNewestEnvelope(indexedDbValue, localStorageValue);
  }

  selectNewestEnvelope(indexedDbValue, localStorageValue) {
    if (indexedDbValue === null) return localStorageValue;
    if (localStorageValue === null) return indexedDbValue;
    const indexedMeta = this.getEnvelopeMeta(indexedDbValue);
    const localMeta = this.getEnvelopeMeta(localStorageValue);
    if (!indexedMeta && localMeta) return localStorageValue;
    if (indexedMeta && !localMeta) return indexedDbValue;
    if (!indexedMeta && !localMeta) return indexedDbValue;
    if (localMeta.schemaVersion !== indexedMeta.schemaVersion) {
      return localMeta.schemaVersion > indexedMeta.schemaVersion ? localStorageValue : indexedDbValue;
    }
    if (localMeta.savedAt !== null && indexedMeta.savedAt !== null
      && localMeta.savedAt > indexedMeta.savedAt) return localStorageValue;
    return indexedDbValue;
  }

  getEnvelopeMeta(raw) {
    if (typeof raw !== 'string' || !raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !Number.isInteger(parsed.schemaVersion)
        || parsed.schemaVersion < 1 || !Object.prototype.hasOwnProperty.call(parsed, 'data')) return null;
      const timestamp = Date.parse(parsed.savedAt);
      return {
        schemaVersion: parsed.schemaVersion,
        savedAt: Number.isFinite(timestamp) ? timestamp : null,
      };
    } catch {
      return null;
    }
  }

  async deleteRaw(key) {
    if (this.memory) { this.memory.removeItem(key); return; }
    const db = await this.openDatabase();
    if (db) {
      await new Promise((resolve) => {
        try {
          const transaction = db.transaction(STORE_NAME, 'readwrite');
          transaction.objectStore(STORE_NAME).delete(key);
          transaction.oncomplete = () => resolve(true);
          transaction.onerror = () => resolve(false);
          transaction.onabort = () => resolve(false);
        } catch { resolve(false); }
      });
    }
    try { this.localStorageAdapter?.removeItem(LS_PREFIX + key); } catch { /* best effort */ }
  }
}
