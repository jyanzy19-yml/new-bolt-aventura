import { CAMPAIGN_ID, TUTORIAL_LEVEL_ID, FINAL_BOSS_LEVEL_ID } from '../core/constants.js';
import { BALANCE_CONFIG } from '../config/BalanceConfig.js';
import { COSMETICS } from '../gameplay/player/Cosmetics.js';
import { SAVE_KEYS } from './SaveSystem.js';

const RANK_PRIORITY = { B: 1, A: 2, S: 3 };

export function createDefaultCampaignProgress() {
  return {
    campaign_id: CAMPAIGN_ID,
    current_level_id: 'W1-L1',
    active_checkpoint_id: null,
    completed_level_ids: [],
    unlocked_level_ids: [TUTORIAL_LEVEL_ID, 'W1-L1'],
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
    architect_defeated: false
  };
}

export function migrateCampaignProgress(data, fromVersion) {
  if (!data || typeof data !== 'object') return createDefaultCampaignProgress();
  const migrated = { ...createDefaultCampaignProgress(), ...data };
  if (fromVersion < 2) {
    migrated.chrono_crystals = typeof data.chrono_crystals === 'number' ? data.chrono_crystals : 0;
    migrated.level_ranks = data.level_ranks && typeof data.level_ranks === 'object' ? data.level_ranks : {};
    migrated.discovered_enemies = Array.isArray(data.discovered_enemies) ? data.discovered_enemies : [];
    migrated.discovered_bosses = Array.isArray(data.discovered_bosses) ? data.discovered_bosses : [];
    migrated.memory_archive = data.memory_archive && typeof data.memory_archive === 'object' ? data.memory_archive : {};
  }
  return migrated;
}

export function validateCampaignProgress(data, validLevelIdsSet = null) {
  if (!data || typeof data !== 'object') return false;
  if (data.campaign_id !== CAMPAIGN_ID) return false;
  if (typeof data.current_level_id !== 'string' || !data.current_level_id) return false;
  if (!Array.isArray(data.completed_level_ids)) return false;
  if (!Array.isArray(data.unlocked_level_ids)) return false;
  if (!Array.isArray(data.fragments)) return false;
  if (!Array.isArray(data.collected_secrets)) return false;
  if (!Array.isArray(data.unlocked_cosmetics)) return false;
  if (validLevelIdsSet && !validLevelIdsSet.has(data.current_level_id)) return false;
  return true;
}

export function computeLevelRank({ elapsedSec = 60, parTimeSec = 75, damageTaken = 0, secretFound = false }) {
  const r = BALANCE_CONFIG.ranks;
  let score = 0;
  if (elapsedSec <= parTimeSec) score += 2;
  else if (elapsedSec <= parTimeSec * r.parTimeGraceRatio) score += 1;

  if (damageTaken <= r.lowDamageThreshold) score += 2;
  else if (damageTaken <= r.midDamageThreshold) score += 1;

  if (secretFound) score += 1;

  if (score >= r.sScoreMin) return 'S';
  if (score >= r.aScoreMin) return 'A';
  return 'B';
}

export class CampaignProgress {
  constructor(saveSystem, levelOrderProvider) {
    this.saveSystem = saveSystem;
    this.getLevelOrder = levelOrderProvider;
    this.state = createDefaultCampaignProgress();
    this.lastLoadMeta = { source: 'default', recovered: false, warnings: [] };
  }

  async load() {
    const validIds = new Set(this.getLevelOrder());
    const result = await this.saveSystem.load(SAVE_KEYS.CAMPAIGN, {
      validateFn: (d) => validateCampaignProgress(d, validIds),
      migrateFn: migrateCampaignProgress,
      defaultFactory: createDefaultCampaignProgress
    });
    this.state = this._sanitize(result.data, validIds);
    this.lastLoadMeta = { source: result.source, recovered: result.recovered, warnings: result.warnings };
    return this.state;
  }

  async persist() {
    const validIds = new Set(this.getLevelOrder());
    this.state = this._sanitize(this.state, validIds);
    return this.saveSystem.save(
      SAVE_KEYS.CAMPAIGN,
      this.state,
      (d) => validateCampaignProgress(d, validIds)
    );
  }

  async resetNewGame() {
    this.state = createDefaultCampaignProgress();
    await this.persist();
    return this.state;
  }

  hasSavedCampaign() {
    return (
      this.state.intro_seen ||
      this.state.tutorial_completed ||
      this.state.completed_level_ids.length > 0 ||
      this.state.active_checkpoint_id !== null
    );
  }

  isLevelUnlocked(levelId, qaUnlockAll = false) {
    if (qaUnlockAll) return true;
    return this.state.unlocked_level_ids.includes(levelId);
  }

  setActiveCheckpoint(levelId, checkpointId) {
    this.state.current_level_id = levelId;
    this.state.active_checkpoint_id = checkpointId;
  }

  addSecret(secretId, meta = null) {
    if (!this.state.collected_secrets.includes(secretId)) {
      this.state.collected_secrets.push(secretId);
    }
    if (meta) {
      this.state.memory_archive[secretId] = {
        name: meta.name || secretId,
        lore: meta.lore || ''
      };
    }
  }

  addCrystals(count = 1) {
    if (count > 0) {
      this.state.chrono_crystals = (this.state.chrono_crystals || 0) + count;
    }
  }

  recordEnemyEncounter(archetypeId) {
    if (archetypeId && !this.state.discovered_enemies.includes(archetypeId)) {
      this.state.discovered_enemies.push(archetypeId);
    }
  }

  recordBossEncounter(bossId) {
    if (bossId && !this.state.discovered_bosses.includes(bossId)) {
      this.state.discovered_bosses.push(bossId);
    }
  }

  setFlag(flagKey, value = true) {
    this.state.narrative_flags[flagKey] = value;
  }

  selectCosmetic(cosmeticId) {
    if (this.state.unlocked_cosmetics.includes(cosmeticId)) {
      this.state.selected_cosmetic = cosmeticId;
      return true;
    }
    return false;
  }

  completeLevel(levelId, { worldId = null, grantedFragment = null, rank = 'A' } = {}) {
    if (!this.state.completed_level_ids.includes(levelId)) {
      this.state.completed_level_ids.push(levelId);
    }
    const prevRank = this.state.level_ranks[levelId];
    if (!prevRank || (RANK_PRIORITY[rank] || 0) > (RANK_PRIORITY[prevRank] || 0)) {
      this.state.level_ranks[levelId] = rank;
    }
    if (levelId === TUTORIAL_LEVEL_ID) {
      this.state.tutorial_completed = true;
    }
    if (grantedFragment && !this.state.fragments.includes(grantedFragment)) {
      this.state.fragments.push(grantedFragment);
    }

    if (worldId && levelId.endsWith('-L6')) {
      const skin = COSMETICS.find((c) => c.worldId === worldId);
      if (skin && !this.state.unlocked_cosmetics.includes(skin.id)) {
        this.state.unlocked_cosmetics.push(skin.id);
      }
    }

    if (this.state.fragments.length >= 7 && !this.state.unlocked_level_ids.includes(FINAL_BOSS_LEVEL_ID)) {
      this.state.unlocked_level_ids.push(FINAL_BOSS_LEVEL_ID);
    }

    if (levelId === FINAL_BOSS_LEVEL_ID) {
      this.state.architect_defeated = true;
      if (!this.state.unlocked_cosmetics.includes('skin_legendary_eternity')) {
        this.state.unlocked_cosmetics.push('skin_legendary_eternity');
      }
    }

    const order = this.getLevelOrder();
    const idx = order.indexOf(levelId);
    const nextLevelId = idx >= 0 && idx + 1 < order.length ? order[idx + 1] : levelId;
    if (!this.state.unlocked_level_ids.includes(nextLevelId)) {
      this.state.unlocked_level_ids.push(nextLevelId);
    }
    this.state.current_level_id = nextLevelId;
    this.state.active_checkpoint_id = null;

    return { nextLevelId, rank, unlockedCosmetics: [...this.state.unlocked_cosmetics] };
  }

  _sanitize(raw, validIds) {
    const clean = { ...createDefaultCampaignProgress(), ...raw };
    clean.completed_level_ids = [...new Set(clean.completed_level_ids)].filter((id) => validIds.has(id));
    clean.unlocked_level_ids = [...new Set([TUTORIAL_LEVEL_ID, 'W1-L1', ...clean.unlocked_level_ids])].filter((id) => validIds.has(id));
    clean.fragments = [...new Set(clean.fragments)];
    clean.collected_secrets = [...new Set(clean.collected_secrets)];
    clean.discovered_enemies = [...new Set(clean.discovered_enemies || [])];
    clean.discovered_bosses = [...new Set(clean.discovered_bosses || [])];
    clean.chrono_crystals = Math.max(0, Number(clean.chrono_crystals) || 0);
    clean.level_ranks = clean.level_ranks && typeof clean.level_ranks === 'object' ? clean.level_ranks : {};
    clean.memory_archive = clean.memory_archive && typeof clean.memory_archive === 'object' ? clean.memory_archive : {};
    clean.unlocked_cosmetics = [...new Set(['bolt_original', ...clean.unlocked_cosmetics])];
    if (!clean.unlocked_cosmetics.includes(clean.selected_cosmetic)) {
      clean.selected_cosmetic = 'bolt_original';
    }
    if (!validIds.has(clean.current_level_id)) {
      clean.current_level_id = 'W1-L1';
    }
    return clean;
  }
}
