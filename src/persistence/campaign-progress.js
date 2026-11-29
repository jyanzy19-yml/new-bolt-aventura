import { SAVE_KEYS } from './save-system.js';

export const CAMPAIGN_ID = 'main';
export const CAMPAIGN_PROGRESS_SCHEMA_VERSION = 1;

export function createDefaultCampaignProgress() {
  return {
    campaign_id: CAMPAIGN_ID,
    schema_version: CAMPAIGN_PROGRESS_SCHEMA_VERSION,
    current_level_id: 'W1-L1',
    active_checkpoint_id: null,
    completed_level_ids: [],
    unlocked_level_ids: ['W1-L1'],
    fragments: [],
    collected_secrets: [],
    memory_archive: {},
    chrono_crystals: 0,
    level_ranks: {},
    discovered_enemies: [],
    discovered_bosses: [],
    unlocked_cosmetics: ['bolt_original'],
    selected_cosmetic: 'bolt_original',
    narrative_flags: {},
    tutorial_completed: false,
    intro_seen: false,
    architect_defeated: false,
  };
}

export function migrateCampaignProgress(data, fromVersion = 1) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return createDefaultCampaignProgress();
  const migrated = { ...createDefaultCampaignProgress(), ...data, schema_version: CAMPAIGN_PROGRESS_SCHEMA_VERSION };
  if (fromVersion < 2) {
    migrated.chrono_crystals = Number.isFinite(data.chrono_crystals) ? data.chrono_crystals : 0;
    migrated.level_ranks = isRecord(data.level_ranks) ? data.level_ranks : {};
    migrated.discovered_enemies = Array.isArray(data.discovered_enemies) ? data.discovered_enemies : [];
    migrated.discovered_bosses = Array.isArray(data.discovered_bosses) ? data.discovered_bosses : [];
    migrated.memory_archive = isRecord(data.memory_archive) ? data.memory_archive : {};
  }
  return migrated;
}

export function validateCampaignProgress(data) {
  if (!isRecord(data) || data.campaign_id !== CAMPAIGN_ID) return false;
  if (data.schema_version !== undefined && data.schema_version !== CAMPAIGN_PROGRESS_SCHEMA_VERSION) return false;
  if (typeof data.current_level_id !== 'string' || !data.current_level_id) return false;
  if (data.active_checkpoint_id !== null && typeof data.active_checkpoint_id !== 'string') return false;
  if (!Array.isArray(data.completed_level_ids) || data.completed_level_ids.some((value) => typeof value !== 'string')) return false;
  for (const field of ['unlocked_level_ids', 'fragments', 'collected_secrets', 'unlocked_cosmetics', 'discovered_enemies', 'discovered_bosses']) {
    if (data[field] !== undefined && (!Array.isArray(data[field]) || data[field].some((value) => typeof value !== 'string'))) return false;
  }
  return true;
}

function isRecord(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function validateRootState(data) {
  return isRecord(data) && validateCampaignProgress(data.campaign_progress);
}
function migrateRootState(data, fromVersion) {
  if (!isRecord(data)) return { campaign_progress: createDefaultCampaignProgress() };
  if (isRecord(data.campaign_progress)) {
    return { ...data, campaign_progress: migrateCampaignProgress(data.campaign_progress, fromVersion) };
  }
  // Compatibility with an older root payload that stored campaign fields directly.
  if (data.campaign_id === CAMPAIGN_ID) {
    return { campaign_progress: migrateCampaignProgress(data, fromVersion) };
  }
  return { ...data, campaign_progress: createDefaultCampaignProgress() };
}

export class CampaignProgress {
  constructor(saveSystem, levelOrderProvider = () => ['W1-L1']) {
    this.saveSystem = saveSystem;
    this.getLevelOrder = levelOrderProvider;
    this.state = createDefaultCampaignProgress();
    this.rootState = { campaign_progress: this.state };
    this.lastLoadMeta = { source: 'default', recovered: false, warnings: [] };
    this.lastSaveBackend = 'unknown';
  }

  async load() {
    const rootResult = await this.saveSystem.load(SAVE_KEYS.ROOT, {
      validateFn: validateRootState,
      migrateFn: migrateRootState,
      defaultFactory: () => ({ campaign_progress: createDefaultCampaignProgress() }),
    });
    if (rootResult.source !== 'default') {
      this.rootState = rootResult.data;
      this.state = this.sanitize(rootResult.data.campaign_progress);
      const warnings = [...rootResult.warnings];
      if (this.reconcileProgression()) {
        try { await this.persist(); } catch (error) { warnings.push(`progression_reconcile_save_failed:${error.message}`); }
      }
      this.lastLoadMeta = { source: rootResult.source, recovered: rootResult.recovered, warnings };
      return this.state;
    }

    // Import the RC27 legacy key without deleting it; root storage becomes the new canonical record.
    const legacy = await this.saveSystem.load(SAVE_KEYS.LEGACY_CAMPAIGN, {
      validateFn: validateCampaignProgress,
      migrateFn: migrateCampaignProgress,
      defaultFactory: createDefaultCampaignProgress,
    });
    if (legacy.source !== 'default') {
      this.state = this.sanitize(legacy.data);
      this.rootState = { campaign_progress: this.state };
      this.reconcileProgression();
      const warnings = [...rootResult.warnings, ...legacy.warnings];
      try { await this.persist(); } catch (error) { warnings.push(`legacy_import_save_failed:${error.message}`); }
      this.lastLoadMeta = { source: `legacy-${legacy.source}`, recovered: legacy.recovered, warnings };
      return this.state;
    }

    this.state = createDefaultCampaignProgress();
    this.rootState = { campaign_progress: this.state };
    this.lastLoadMeta = { source: 'default', recovered: rootResult.recovered, warnings: rootResult.warnings };
    return this.state;
  }

  async persist() {
    this.state = this.sanitize(this.state);
    this.rootState = { ...this.rootState, campaign_progress: this.state };
    const envelope = await this.saveSystem.save(SAVE_KEYS.ROOT, this.rootState, validateRootState);
    this.lastSaveBackend = this.saveSystem.lastBackend;
    return envelope;
  }

  async resetNewGame() {
    this.state = createDefaultCampaignProgress();
    await this.persist();
    return this.state;
  }

  reconcileProgression() {
    const order = this.getLevelOrder();
    if (!Array.isArray(order) || order.length === 0) return false;
    let changed = false;

    for (const completedLevelId of this.state.completed_level_ids) {
      const index = order.indexOf(completedLevelId);
      const nextLevelId = index >= 0 ? order[index + 1] : null;
      if (nextLevelId && !this.state.unlocked_level_ids.includes(nextLevelId)) {
        this.state.unlocked_level_ids.push(nextLevelId);
        changed = true;
      }
    }

    const currentIndex = order.indexOf(this.state.current_level_id);
    const currentIsComplete = this.state.completed_level_ids.includes(this.state.current_level_id);
    const nextLevelId = currentIndex >= 0 ? order[currentIndex + 1] : null;
    if (currentIsComplete && this.state.active_checkpoint_id === null && nextLevelId) {
      if (!this.state.unlocked_level_ids.includes(nextLevelId)) {
        this.state.unlocked_level_ids.push(nextLevelId);
      }
      this.state.current_level_id = nextLevelId;
      changed = true;
    }
    return changed;
  }

  hasSavedCampaign() {
    return this.state.intro_seen || this.state.tutorial_completed
      || this.state.completed_level_ids.length > 0 || this.state.active_checkpoint_id !== null
      || this.state.fragments.length > 0 || this.state.collected_secrets.length > 0
      || this.state.chrono_crystals > 0 || Object.values(this.state.narrative_flags).some(Boolean);
  }

  setActiveCheckpoint(levelId, checkpointId) {
    this.state.current_level_id = levelId;
    this.state.active_checkpoint_id = checkpointId || null;
  }

  setFlag(flagKey, value = true) {
    this.state.narrative_flags[flagKey] = value;
  }

  setTutorialCompleted(value = true) { this.state.tutorial_completed = Boolean(value); }

  completeLevel(levelId) {
    const order = this.getLevelOrder();
    const index = order.indexOf(levelId);
    if (index < 0) return { completed: false, nextLevelId: null, reason: 'unknown_level' };

    if (!this.state.completed_level_ids.includes(levelId)) this.state.completed_level_ids.push(levelId);
    const nextLevelId = order[index + 1] ?? null;
    if (nextLevelId && !this.state.unlocked_level_ids.includes(nextLevelId)) {
      this.state.unlocked_level_ids.push(nextLevelId);
    }
    this.state.current_level_id = nextLevelId ?? levelId;
    this.state.active_checkpoint_id = null;
    return { completed: true, nextLevelId };
  }

  sanitize(raw) {
    const clean = { ...createDefaultCampaignProgress(), ...(isRecord(raw) ? raw : {}) };
    clean.schema_version = CAMPAIGN_PROGRESS_SCHEMA_VERSION;
    for (const field of ['completed_level_ids', 'unlocked_level_ids', 'fragments', 'collected_secrets',
      'discovered_enemies', 'discovered_bosses', 'unlocked_cosmetics']) {
      clean[field] = [...new Set(Array.isArray(clean[field]) ? clean[field].filter((value) => typeof value === 'string') : [])];
    }
    clean.unlocked_level_ids = [...new Set(['W1-L1', ...clean.unlocked_level_ids])];
    clean.active_checkpoint_id = typeof clean.active_checkpoint_id === 'string' && clean.active_checkpoint_id
      ? clean.active_checkpoint_id : null;
    clean.current_level_id = typeof clean.current_level_id === 'string' && clean.current_level_id
      ? clean.current_level_id : 'W1-L1';
    clean.memory_archive = isRecord(clean.memory_archive) ? clean.memory_archive : {};
    clean.level_ranks = isRecord(clean.level_ranks) ? clean.level_ranks : {};
    clean.narrative_flags = isRecord(clean.narrative_flags) ? clean.narrative_flags : {};
    clean.chrono_crystals = Math.max(0, Number(clean.chrono_crystals) || 0);
    clean.unlocked_cosmetics = [...new Set(['bolt_original', ...clean.unlocked_cosmetics])];
    if (!clean.unlocked_cosmetics.includes(clean.selected_cosmetic)) clean.selected_cosmetic = 'bolt_original';
    clean.tutorial_completed = Boolean(clean.tutorial_completed);
    clean.intro_seen = Boolean(clean.intro_seen);
    clean.architect_defeated = Boolean(clean.architect_defeated);
    return clean;
  }
}
