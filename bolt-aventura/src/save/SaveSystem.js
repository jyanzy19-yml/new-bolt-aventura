import { SAVE_SCHEMA_VERSION } from '../core/constants.js';

const DB_NAME = 'bolt_aventura_db';
const DB_VERSION = 1;
const STORE_NAME = 'saves';
const PRIMARY_KEY = 'campaign_progress';
const BACKUP_KEY = 'campaign_progress_backup';
const LS_PREFIX = 'bolt_aventura_save_v1_';

export class SaveSystem {
  constructor({ storageAdapter = null } = {}) {
    // Allow injecting in-memory adapter for unit tests
    this._memory = storageAdapter;
    this._dbPromise = null;
  }

  async save(key, payload, validateFn = null) {
    const envelope = {
      schemaVersion: SAVE_SCHEMA_VERSION,
      savedAt: new Date().toISOString(),
      data: payload
    };
    if (validateFn && !validateFn(envelope.data)) {
      throw new Error('SaveSystem: payload falhou na validação antes da gravação.');
    }
    const serialized = JSON.stringify(envelope);

    // Keep previous primary as backup ONLY if it is valid parseable save JSON
    const existingRaw = await this._readRaw(key);
    if (existingRaw && this._isValidEnvelopeRaw(existingRaw)) {
      await this._writeRaw(`${key}_backup`, existingRaw).catch((err) => console.warn('[SaveSystem] Falha assíncrona:', err?.message || err));
    }

    await this._writeRaw(key, serialized);
    return envelope;
  }

  async load(key, { validateFn = null, migrateFn = null, defaultFactory }) {
    const primary = await this._tryParseAndValidate(key, validateFn, migrateFn);
    if (primary.ok) {
      return { data: primary.data, source: 'primary', recovered: false, warnings: primary.warnings };
    }

    const backup = await this._tryParseAndValidate(`${key}_backup`, validateFn, migrateFn);
    if (backup.ok) {
      // Restore primary from valid backup
      await this._writeRaw(key, JSON.stringify({
        schemaVersion: SAVE_SCHEMA_VERSION,
        savedAt: new Date().toISOString(),
        data: backup.data
      })).catch((err) => console.warn('[SaveSystem] Falha assíncrona:', err?.message || err));
      return {
        data: backup.data,
        source: 'backup',
        recovered: true,
        warnings: [primary.reason, ...backup.warnings]
      };
    }

    return {
      data: defaultFactory(),
      source: 'default',
      recovered: primary.reason !== 'not_found',
      warnings: primary.reason === 'not_found' ? [] : [primary.reason, backup.reason]
    };
  }

  /** Retorna true somente se `raw` é um envelope JSON estruturalmente válido (não sobrescreve backup bom com lixo). */
  _isValidEnvelopeRaw(raw) {
    if (typeof raw !== 'string' || !raw) return false;
    try {
      const parsed = JSON.parse(raw);
      return !!parsed && typeof parsed === 'object'
        && typeof parsed.schemaVersion === 'number'
        && parsed.schemaVersion <= SAVE_SCHEMA_VERSION
        && !!parsed.data;
    } catch (_) {
      return false;
    }
  }

  async clear(key) {
    await this._deleteRaw(key);
    await this._deleteRaw(`${key}_backup`);
  }

  async getActiveSlotId() {
    const raw = await this._readRaw(SAVE_KEYS.ACTIVE_SLOT);
    const n = Number(raw);
    return n === 2 || n === 3 ? n : 1;
  }

  async setActiveSlotId(slotId) {
    const safe = Number(slotId) === 2 ? 2 : (Number(slotId) === 3 ? 3 : 1);
    await this._writeRaw(SAVE_KEYS.ACTIVE_SLOT, String(safe));
    return safe;
  }

  async _tryParseAndValidate(key, validateFn, migrateFn) {
    const raw = await this._readRaw(key);
    if (!raw) return { ok: false, reason: 'not_found', warnings: [] };

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (_) {
      return { ok: false, reason: 'corrupted_json', warnings: [] };
    }

    if (!parsed || typeof parsed !== 'object' || typeof parsed.schemaVersion !== 'number' || !parsed.data) {
      return { ok: false, reason: 'invalid_envelope', warnings: [] };
    }

    if (parsed.schemaVersion > SAVE_SCHEMA_VERSION) {
      return { ok: false, reason: `unsupported_future_schema_${parsed.schemaVersion}`, warnings: [] };
    }

    const warnings = [];
    let data = parsed.data;
    if (parsed.schemaVersion < SAVE_SCHEMA_VERSION && migrateFn) {
      data = migrateFn(data, parsed.schemaVersion);
      warnings.push(`migrated_from_v${parsed.schemaVersion}`);
    }

    if (validateFn && !validateFn(data)) {
      return { ok: false, reason: 'invalid_payload', warnings };
    }

    return { ok: true, data, warnings };
  }

  async _openDb() {
    if (this._memory || typeof indexedDB === 'undefined') return null;
    if (!this._dbPromise) {
      this._dbPromise = new Promise((resolve) => {
        try {
          const req = indexedDB.open(DB_NAME, DB_VERSION);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
              db.createObjectStore(STORE_NAME);
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch (_) {
          resolve(null);
        }
      });
    }
    return this._dbPromise;
  }

  async _writeRaw(key, value) {
    if (this._memory) {
      this._memory.setItem(key, value);
      return;
    }
    const db = await this._openDb();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(value, key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (_) {
          resolve(false);
        }
      });
    }
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(LS_PREFIX + key, value);
      }
    } catch (_) {
      // Quota or private mode; IndexedDB remains primary when available
    }
  }

  async _readRaw(key) {
    if (this._memory) {
      return this._memory.getItem(key) || null;
    }
    const db = await this._openDb();
    if (db) {
      const idbValue = await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).get(key);
          req.onsuccess = () => resolve(req.result ?? null);
          req.onerror = () => resolve(null);
        } catch (_) {
          resolve(null);
        }
      });
      if (idbValue !== null) return idbValue;
    }
    try {
      if (typeof localStorage !== 'undefined') {
        return localStorage.getItem(LS_PREFIX + key);
      }
    } catch (_) { console.warn('[SaveSystem] Falha tratada:', _?.message || _); }
    return null;
  }

  async _deleteRaw(key) {
    if (this._memory) {
      this._memory.removeItem(key);
      return;
    }
    const db = await this._openDb();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).delete(key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (_) {
          resolve(false);
        }
      });
    }
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(LS_PREFIX + key);
      }
    } catch (_) { console.warn('[SaveSystem] Falha tratada:', _?.message || _); }
  }
}

export const SAVE_KEYS = Object.freeze({
  CAMPAIGN: PRIMARY_KEY,
  CAMPAIGN_BACKUP: BACKUP_KEY,
  SLOT_1: PRIMARY_KEY,
  SLOT_2: 'campaign_progress_slot_2',
  SLOT_3: 'campaign_progress_slot_3',
  ACTIVE_SLOT: 'active_save_slot'
});

export function getSlotSaveKey(slotId = 1) {
  const n = Number(slotId);
  if (n === 2) return SAVE_KEYS.SLOT_2;
  if (n === 3) return SAVE_KEYS.SLOT_3;
  return SAVE_KEYS.SLOT_1;
}
