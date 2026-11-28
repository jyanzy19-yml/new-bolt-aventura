import { CampaignProgress } from './campaign-progress.js';

const DEFAULT_SETTINGS = Object.freeze({
  difficulty: 'historia',
  graphicsProfile: 'normal',
});

const SUPPORTED_LEVELS = new Set(['w1-l1', 'w1-l2']);

function copy(value) {
  return JSON.parse(JSON.stringify(value));
}

/**
 * Coordinates campaign-domain state with the versioned two-slot save store.
 * Save operations happen only at explicit milestones, never per frame.
 */
export class CampaignSession {
  #store;
  #progress;
  #settings;
  #status;
  #lastError = null;
  #replaceCorrupt = false;

  constructor({ store = null, settings = DEFAULT_SETTINGS } = {}) {
    this.#store = store;
    this.#settings = copy(settings);

    if (!store) {
      this.#progress = new CampaignProgress();
      this.#status = 'unavailable';
      return;
    }

    const loaded = store.load();
    this.#status = loaded.status;

    if (loaded.status === 'loaded' || loaded.status === 'recovered') {
      try {
        this.#progress = CampaignProgress.fromSaveData(loaded.data);
        this.#settings = { ...this.#settings, ...copy(loaded.data.settings) };
      } catch (error) {
        this.#progress = new CampaignProgress();
        this.#status = 'corrupt';
        this.#lastError = {
          name: error?.name ?? 'Error',
          code: 'invalid-campaign-domain',
          message: error?.message ?? 'O domínio da campanha salvo é inválido.',
        };
      }
    } else {
      this.#progress = new CampaignProgress();
    }
  }

  get snapshot() {
    const progress = this.#progress.snapshot;
    return {
      progress,
      settings: copy(this.#settings),
      saveStatus: this.#status,
      lastError: this.#lastError ? { ...this.#lastError } : null,
      canContinue: this.#status === 'loaded' || this.#status === 'recovered' ||
        this.#status === 'saved',
      resumeLevelId: SUPPORTED_LEVELS.has(progress.currentLevelId) &&
        progress.unlockedLevelIds.includes(progress.currentLevelId)
        ? progress.currentLevelId
        : null,
    };
  }

  startNewGame() {
    this.#progress = new CampaignProgress();
    this.#replaceCorrupt = this.#status === 'corrupt';
    this.#lastError = null;
    this.#persist();
    return this.snapshot;
  }

  beginLevel(levelId) {
    this.#assertSupportedLevel(levelId);
    const state = this.#progress.snapshot;
    if (!state.unlockedLevelIds.includes(levelId)) {
      throw new RangeError(`A fase ${levelId} ainda não está desbloqueada.`);
    }
    this.#progress.setCurrentLevel('cybercore', levelId);
    this.#persist();
    return this.snapshot;
  }

  completeLevel(levelId, { nextLevelId = null } = {}) {
    this.#assertSupportedLevel(levelId);
    if (nextLevelId !== null) this.#assertSupportedLevel(nextLevelId);

    if (this.#progress.snapshot.currentLevelId !== levelId) {
      throw new RangeError('Somente a fase atual pode ser concluída na sessão.');
    }
    this.#progress.completeLevel(levelId, {
      unlockLevelIds: nextLevelId === null ? [] : [nextLevelId],
    });
    this.#progress.setCheckpoint(null);
    if (nextLevelId !== null) {
      this.#progress.setCurrentLevel('cybercore', nextLevelId);
    }
    this.#persist();
    return this.snapshot;
  }

  setCheckpoint(levelId, checkpointId, position) {
    this.#assertSupportedLevel(levelId);
    if (typeof checkpointId !== 'string' || checkpointId.trim() === '') {
      throw new TypeError('checkpointId precisa ser um ID não vazio.');
    }
    if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.y)) {
      throw new TypeError('position precisa conter coordenadas finitas.');
    }

    const state = this.#progress.snapshot;
    if (state.currentLevelId !== levelId) {
      throw new RangeError('O checkpoint precisa pertencer à fase atual.');
    }
    const current = state.checkpoint;
    if (current && current.checkpointId === checkpointId &&
        current.position?.x === position.x && current.position?.y === position.y) {
      return this.snapshot;
    }

    this.#progress.setCheckpoint({
      worldId: 'cybercore',
      levelId,
      checkpointId,
      position,
    });
    this.#persist();
    return this.snapshot;
  }

  #persist() {
    if (!this.#store) {
      this.#status = 'unavailable';
      return false;
    }

    try {
      const result = this.#store.save(
        this.#progress.toSaveData(this.#settings),
        { replaceCorrupt: this.#replaceCorrupt },
      );
      this.#status = result.pointerCommitted ? result.status : 'recovered';
      this.#replaceCorrupt = false;
      this.#lastError = null;
      return true;
    } catch (error) {
      this.#lastError = {
        name: error?.name ?? 'Error',
        code: error?.code ?? 'save-failed',
        message: error?.message ?? 'Falha desconhecida ao salvar.',
      };
      if (error?.code === 'unsupported-schema-version') {
        this.#status = 'unsupported';
      } else if (error?.code === 'corrupt-save-protected') {
        this.#status = 'corrupt';
      } else {
        this.#status = 'save-failed';
      }
      return false;
    }
  }

  #assertSupportedLevel(levelId) {
    if (!SUPPORTED_LEVELS.has(levelId)) {
      throw new RangeError(`Fase não suportada pela campanha atual: ${levelId}.`);
    }
  }
}
