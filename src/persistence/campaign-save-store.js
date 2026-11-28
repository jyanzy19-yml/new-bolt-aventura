import {
  createSaveEnvelope,
  validateSaveEnvelope,
} from './save-envelope.js';

export class SaveStoreError extends Error {
  constructor(message, code, options = {}) {
    super(message, options);
    this.name = 'SaveStoreError';
    this.code = code;
  }
}

const SLOT_NAMES = Object.freeze(['a', 'b']);

function cloneEnvelope(envelope) {
  return JSON.parse(JSON.stringify(envelope));
}

function compareCandidates(left, right, activeSlot) {
  if (left.envelope.revision !== right.envelope.revision) {
    return right.envelope.revision - left.envelope.revision;
  }
  if (left.slot === activeSlot) return -1;
  if (right.slot === activeSlot) return 1;
  return left.slot.localeCompare(right.slot);
}

/**
 * Small, milestone-based campaign saves using a two-slot LocalStorage journal.
 *
 * The caller supplies a Storage-compatible adapter. Writes go to the inactive
 * slot, are read back and validated, and only then update the active pointer.
 * The previous valid slot is retained as a recovery point.
 */
export class CampaignSaveStore {
  #storage;
  #namespace;
  #now;

  constructor({
    storage,
    namespace = 'bolt-aventura',
    now = () => new Date().toISOString(),
  }) {
    if (!storage || typeof storage.getItem !== 'function' ||
        typeof storage.setItem !== 'function') {
      throw new TypeError('storage deve implementar getItem() e setItem().');
    }
    if (typeof namespace !== 'string' || namespace.trim().length === 0) {
      throw new TypeError('namespace deve ser uma string não vazia.');
    }
    if (typeof now !== 'function') {
      throw new TypeError('now deve ser uma função.');
    }

    this.#storage = storage;
    this.#namespace = namespace;
    this.#now = now;
  }

  load() {
    let activeSlot;
    try {
      activeSlot = this.#storage.getItem(this.#key('active'));
    } catch (error) {
      throw new SaveStoreError('Não foi possível consultar o índice do save.', 'storage-read-failed', {
        cause: error,
      });
    }

    const candidates = SLOT_NAMES.map((slot) => this.#readSlot(slot));
    const unsupported = candidates.find((candidate) => candidate.status === 'unsupported');
    if (unsupported) {
      return {
        status: 'unsupported',
        schemaVersion: unsupported.schemaVersion,
        slot: unsupported.slot,
      };
    }

    const valid = candidates.filter((candidate) => candidate.status === 'valid');
    if (valid.length === 0) {
      const hasCorruptData = candidates.some((candidate) => candidate.status === 'corrupt');
      return { status: hasCorruptData ? 'corrupt' : 'empty' };
    }

    valid.sort((left, right) => compareCandidates(left, right, activeSlot));
    const selected = valid[0];
    const activePointerMatches = selected.slot === activeSlot;

    return {
      status: activePointerMatches ? 'loaded' : 'recovered',
      slot: selected.slot,
      revision: selected.envelope.revision,
      savedAt: selected.envelope.savedAt,
      data: cloneEnvelope(selected.envelope).data,
      degraded: candidates.some((candidate) => candidate.status === 'corrupt'),
    };
  }

  save(data, { replaceCorrupt = false } = {}) {
    const current = this.load();
    if (current.status === 'unsupported') {
      throw new SaveStoreError(
        'O save usa uma versão de schema não suportada; os dados foram preservados.',
        'unsupported-schema-version',
      );
    }
    if (current.status === 'corrupt' && !replaceCorrupt) {
      throw new SaveStoreError(
        'O save existente está corrompido; substituição exige decisão explícita.',
        'corrupt-save-protected',
      );
    }

    const revision = current.status === 'empty' || current.status === 'corrupt'
      ? 1
      : current.revision + 1;
    const targetSlot = current.slot === 'a' ? 'b' : 'a';
    const envelope = createSaveEnvelope(data, {
      revision,
      savedAt: this.#now(),
    });
    const serialized = JSON.stringify(envelope);
    const targetKey = this.#key(targetSlot);

    try {
      this.#storage.setItem(targetKey, serialized);
      const readBack = this.#storage.getItem(targetKey);
      if (readBack !== serialized) {
        throw new Error('A leitura de confirmação diverge do conteúdo escrito.');
      }
      const parsed = JSON.parse(readBack);
      const validation = validateSaveEnvelope(parsed);
      if (!validation.valid) {
        throw new Error(`A validação de leitura falhou: ${validation.reason}.`);
      }
    } catch (error) {
      throw new SaveStoreError(
        'Não foi possível gravar e validar o novo slot; o slot anterior foi preservado.',
        'save-write-failed',
        { cause: error },
      );
    }

    let pointerCommitted = true;
    try {
      this.#storage.setItem(this.#key('active'), targetSlot);
      pointerCommitted = this.#storage.getItem(this.#key('active')) === targetSlot;
    } catch {
      pointerCommitted = false;
    }

    return {
      status: 'saved',
      slot: targetSlot,
      revision,
      savedAt: envelope.savedAt,
      pointerCommitted,
    };
  }

  #readSlot(slot) {
    let serialized;
    try {
      serialized = this.#storage.getItem(this.#key(slot));
    } catch (error) {
      throw new SaveStoreError(`Não foi possível ler o slot ${slot}.`, 'storage-read-failed', {
        cause: error,
      });
    }

    if (serialized === null) return { status: 'empty', slot };

    let envelope;
    try {
      envelope = JSON.parse(serialized);
    } catch {
      return { status: 'corrupt', slot };
    }

    const validation = validateSaveEnvelope(envelope);
    if (validation.reason === 'unsupported-schema-version') {
      return {
        status: 'unsupported',
        slot,
        schemaVersion: validation.schemaVersion,
      };
    }
    if (!validation.valid) return { status: 'corrupt', slot };

    return { status: 'valid', slot, envelope };
  }

  #key(suffix) {
    return `${this.#namespace}:${suffix}`;
  }
}
