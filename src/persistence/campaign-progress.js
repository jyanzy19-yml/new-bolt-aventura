function isRecord(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function isStableId(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function uniqueIds(value, fieldName) {
  if (!Array.isArray(value) || !value.every(isStableId)) {
    throw new TypeError(`${fieldName} deve ser uma lista de IDs não vazios.`);
  }
  if (new Set(value).size !== value.length) {
    throw new TypeError(`${fieldName} não pode conter IDs duplicados.`);
  }
  return [...value];
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeCheckpoint(checkpoint) {
  if (checkpoint === null) return null;
  if (!isRecord(checkpoint) ||
      !isStableId(checkpoint.worldId) ||
      !isStableId(checkpoint.levelId) ||
      !isStableId(checkpoint.checkpointId)) {
    throw new TypeError('checkpoint precisa conter worldId, levelId e checkpointId estáveis.');
  }

  let position = null;
  if (checkpoint.position !== undefined && checkpoint.position !== null) {
    if (!isRecord(checkpoint.position) ||
        !Number.isFinite(checkpoint.position.x) ||
        !Number.isFinite(checkpoint.position.y)) {
      throw new TypeError('checkpoint.position precisa conter coordenadas finitas.');
    }
    position = { x: checkpoint.position.x, y: checkpoint.position.y };
  }

  return {
    worldId: checkpoint.worldId,
    levelId: checkpoint.levelId,
    checkpointId: checkpoint.checkpointId,
    position,
  };
}

function normalizeCampaignState(state) {
  if (!isRecord(state)) throw new TypeError('campaign precisa ser um objeto.');

  const currentWorldId = state.currentWorldId;
  const currentLevelId = state.currentLevelId;
  if (!isStableId(currentWorldId) || !isStableId(currentLevelId)) {
    throw new TypeError('currentWorldId e currentLevelId precisam ser IDs não vazios.');
  }

  const unlockedLevelIds = uniqueIds(state.unlockedLevelIds, 'unlockedLevelIds');
  const completedLevelIds = uniqueIds(state.completedLevelIds, 'completedLevelIds');
  const fragmentIds = uniqueIds(state.fragmentIds, 'fragmentIds');
  const flags = uniqueIds(state.flags, 'flags');

  if (!unlockedLevelIds.includes(currentLevelId)) {
    throw new TypeError('A fase atual precisa estar desbloqueada.');
  }
  if (completedLevelIds.some((id) => !unlockedLevelIds.includes(id))) {
    throw new TypeError('Toda fase concluída precisa constar entre as fases desbloqueadas.');
  }

  const checkpoint = normalizeCheckpoint(state.checkpoint);
  if (checkpoint &&
      (checkpoint.worldId !== currentWorldId || checkpoint.levelId !== currentLevelId)) {
    throw new TypeError('O checkpoint precisa pertencer ao mundo e à fase atuais.');
  }

  return {
    currentWorldId,
    currentLevelId,
    unlockedLevelIds,
    completedLevelIds,
    fragmentIds,
    checkpoint,
    flags,
  };
}

export class CampaignProgress {
  #state;

  constructor(campaign = null) {
    this.#state = normalizeCampaignState(campaign ?? {
      currentWorldId: 'cybercore',
      currentLevelId: 'w1-l1',
      unlockedLevelIds: ['w1-l1'],
      completedLevelIds: [],
      fragmentIds: [],
      checkpoint: null,
      flags: [],
    });
  }

  get snapshot() {
    return clone(this.#state);
  }

  unlockLevel(levelId) {
    this.#assertId(levelId, 'levelId');
    if (!this.#state.unlockedLevelIds.includes(levelId)) {
      this.#state.unlockedLevelIds.push(levelId);
    }
    return this.snapshot;
  }

  setCurrentLevel(worldId, levelId) {
    this.#assertId(worldId, 'worldId');
    this.#assertId(levelId, 'levelId');
    if (!this.#state.unlockedLevelIds.includes(levelId)) {
      throw new RangeError(`A fase ${levelId} ainda não está desbloqueada.`);
    }

    this.#state.currentWorldId = worldId;
    this.#state.currentLevelId = levelId;
    if (this.#state.checkpoint &&
        (this.#state.checkpoint.worldId !== worldId ||
         this.#state.checkpoint.levelId !== levelId)) {
      this.#state.checkpoint = null;
    }
    return this.snapshot;
  }

  completeLevel(levelId, { unlockLevelIds = [] } = {}) {
    this.#assertId(levelId, 'levelId');
    if (!this.#state.unlockedLevelIds.includes(levelId)) {
      throw new RangeError(`A fase ${levelId} ainda não está desbloqueada.`);
    }

    if (!this.#state.completedLevelIds.includes(levelId)) {
      this.#state.completedLevelIds.push(levelId);
    }
    for (const nextLevelId of uniqueIds(unlockLevelIds, 'unlockLevelIds')) {
      this.unlockLevel(nextLevelId);
    }
    return this.snapshot;
  }

  collectFragment(fragmentId) {
    this.#assertId(fragmentId, 'fragmentId');
    if (!this.#state.fragmentIds.includes(fragmentId)) {
      this.#state.fragmentIds.push(fragmentId);
    }
    return this.snapshot;
  }

  setCheckpoint(checkpoint) {
    const normalized = normalizeCheckpoint(checkpoint);
    if (!normalized) {
      this.#state.checkpoint = null;
      return this.snapshot;
    }
    if (normalized.worldId !== this.#state.currentWorldId ||
        normalized.levelId !== this.#state.currentLevelId) {
      throw new RangeError('O checkpoint precisa pertencer à fase atual.');
    }
    this.#state.checkpoint = normalized;
    return this.snapshot;
  }

  setFlag(flagId, enabled = true) {
    this.#assertId(flagId, 'flagId');
    if (typeof enabled !== 'boolean') {
      throw new TypeError('enabled precisa ser booleano.');
    }
    const index = this.#state.flags.indexOf(flagId);
    if (enabled && index < 0) this.#state.flags.push(flagId);
    if (!enabled && index >= 0) this.#state.flags.splice(index, 1);
    return this.snapshot;
  }

  toSaveData(settings = {}) {
    if (!isRecord(settings)) throw new TypeError('settings precisa ser um objeto.');
    return {
      campaign: this.snapshot,
      settings: clone(settings),
    };
  }

  static fromSaveData(data) {
    if (!isRecord(data) || !isRecord(data.campaign) || !isRecord(data.settings)) {
      throw new TypeError('Dados de save precisam conter campaign e settings.');
    }
    return new CampaignProgress(data.campaign);
  }

  #assertId(value, name) {
    if (!isStableId(value)) throw new TypeError(`${name} precisa ser um ID não vazio.`);
  }
}
