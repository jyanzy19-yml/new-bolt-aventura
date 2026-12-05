import {
  CAMPAIGN_ID, TUTORIAL_LEVEL_ID, FINAL_BOSS_LEVEL_ID, SAVE_SLOT_IDS, WORLD_IDS,
  TOTAL_CAMPAIGN_LEVELS, TOTAL_CAMPAIGN_CHESTS, getWorldBossLevelId, isWorldBossLevelId
} from '../core/constants.js';
import { BALANCE_CONFIG } from '../config/BalanceConfig.js';
import { COSMETICS } from '../gameplay/player/Cosmetics.js';
import { ENEMY_ARCHETYPES } from '../gameplay/enemies/EnemyArchetypes.js';
import { getSlotSaveKey } from './SaveSystem.js';

export { getWorldBossLevelId, isWorldBossLevelId };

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
    completed_missions: [],
    solved_puzzles: [],
    world_states: {},
    upgrades: {},
    upgrade_components: 0,
    selected_nexo_ability: 'emp_pulse',
    unlocked_collections: [],
    met_npcs: [],
    discovered_creatures: [],
    discovered_stories: [],
    unlocked_relics: [],
    active_quest_ids: [],
    completed_quest_ids: [],
    hub_decorations: [],
    mastery_trials_completed: [],
    opened_chests: [],
    df_inventory: {},
    df_owned_relics: [],
    w4_defeated_subbosses: [],
    w4_completed_events: [],
    energized_relays: [],
    slot_id: 1,
    playtime_sec: 0,
    last_saved_at: null,
    recently_unlocked_cosmetics: [],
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
  if (fromVersion < 4) {
    const completed = new Set(Array.isArray(migrated.completed_level_ids) ? migrated.completed_level_ids : []);
    const unlocked = new Set(Array.isArray(migrated.unlocked_level_ids) ? migrated.unlocked_level_ids : [TUTORIAL_LEVEL_ID, 'W1-L1']);
    const hasMedo = Array.isArray(migrated.fragments) && migrated.fragments.includes('FRAG_MEDO');
    if (hasMedo) {
      for (let i = 1; i <= 12; i++) unlocked.add(`W4-L${i}`);
      completed.add(getWorldBossLevelId('W4'));
      unlocked.add('W5-L1');
    }
    migrated.completed_level_ids = [...completed];
    migrated.unlocked_level_ids = [...unlocked];
    migrated.opened_chests = Array.isArray(migrated.opened_chests) ? [...new Set(migrated.opened_chests)] : [];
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
    this.activeSlotId = 1;
    this.state = createDefaultCampaignProgress();
    this.lastLoadMeta = { source: 'default', recovered: false, warnings: [] };
  }

  async setActiveSlot(slotId) {
    const safe = Number(slotId) === 2 ? 2 : (Number(slotId) === 3 ? 3 : 1);
    this.activeSlotId = safe;
    if (this.saveSystem?.setActiveSlotId) {
      await this.saveSystem.setActiveSlotId(safe);
    }
    return safe;
  }

  async load(slotId = null) {
    const resolvedSlot = slotId !== null
      ? (Number(slotId) === 2 ? 2 : (Number(slotId) === 3 ? 3 : 1))
      : (this.saveSystem?.getActiveSlotId ? await this.saveSystem.getActiveSlotId() : this.activeSlotId);
    this.activeSlotId = resolvedSlot;
    const key = getSlotSaveKey(this.activeSlotId);
    const validIds = new Set(this.getLevelOrder());
    const result = await this.saveSystem.load(key, {
      validateFn: (d) => validateCampaignProgress(d, validIds),
      migrateFn: migrateCampaignProgress,
      defaultFactory: () => ({ ...createDefaultCampaignProgress(), slot_id: this.activeSlotId })
    });
    this.state = this._sanitize({ ...result.data, slot_id: this.activeSlotId }, validIds);
    this.lastLoadMeta = { source: result.source, recovered: result.recovered, warnings: result.warnings, slotId: this.activeSlotId };
    return this.state;
  }

  async loadSlot(slotId) {
    await this.setActiveSlot(slotId);
    return this.load(this.activeSlotId);
  }

  async persist() {
    const validIds = new Set(this.getLevelOrder());
    this.state.slot_id = this.activeSlotId;
    this.state.last_saved_at = new Date().toISOString();
    this.state = this._sanitize(this.state, validIds);
    if (this.saveSystem?.setActiveSlotId) {
      await this.saveSystem.setActiveSlotId(this.activeSlotId);
    }
    return this.saveSystem.save(
      getSlotSaveKey(this.activeSlotId),
      this.state,
      (d) => validateCampaignProgress(d, validIds)
    );
  }

  async resetNewGame(slotId = null) {
    if (slotId !== null) {
      await this.setActiveSlot(slotId);
    }
    this.state = { ...createDefaultCampaignProgress(), slot_id: this.activeSlotId };
    await this.persist();
    return this.state;
  }

  async getAllSlotSummaries() {
    const validIds = new Set(this.getLevelOrder());
    const totalLevels = Math.max(1, validIds.size);
    const summaries = [];
    for (const sid of SAVE_SLOT_IDS) {
      const key = getSlotSaveKey(sid);
      const res = await this.saveSystem.load(key, {
        validateFn: (d) => validateCampaignProgress(d, validIds),
        migrateFn: migrateCampaignProgress,
        defaultFactory: () => ({ ...createDefaultCampaignProgress(), slot_id: sid })
      });
      const st = this._sanitize({ ...res.data, slot_id: sid }, validIds);
      const occupied = (
        res.source !== 'default' && (
          st.intro_seen ||
          st.tutorial_completed ||
          st.completed_level_ids.length > 0 ||
          st.active_checkpoint_id !== null
        )
      );
      const worldsCompleted = WORLD_IDS.filter((wid) => st.completed_level_ids.includes(getWorldBossLevelId(wid)) || (wid === 'W4' && (st.completed_level_ids.includes('W4-L6') || st.completed_level_ids.includes('W4-L9')) && (st.fragments || []).includes('FRAG_MEDO'))).length;
      const status = !occupied ? 'empty' : (st.architect_defeated ? 'completed' : 'in_progress');
      const curWorld = (st.current_level_id || 'W1-L1').startsWith('W')
        ? st.current_level_id.split('-')[0]
        : (st.current_level_id === FINAL_BOSS_LEVEL_ID ? 'FINAL' : 'W1');
      summaries.push({
        slotId: sid,
        label: `SLOT 0${sid}`,
        status,
        occupied,
        recovered: Boolean(res.recovered),
        skinId: st.selected_cosmetic || 'bolt_original',
        currentWorldId: curWorld,
        currentLevelId: st.current_level_id,
        worldsCompleted,
        fragmentsCount: st.fragments.length,
        crystals: st.chrono_crystals || 0,
        playtimeSec: Math.round(st.playtime_sec || 0),
        lastSavedAt: st.last_saved_at || null,
        completionPct: occupied ? Math.min(100, Math.round((st.completed_level_ids.length / totalLevels) * 100)) : 0
      });
    }
    return summaries;
  }

  addPlaytime(dtSec) {
    if (dtSec > 0 && Number.isFinite(dtSec)) {
      this.state.playtime_sec = (this.state.playtime_sec || 0) + dtSec;
    }
  }

  async deleteSlot(slotId) {
    const target = Number(slotId) === 2 ? 2 : (Number(slotId) === 3 ? 3 : 1);
    const key = getSlotSaveKey(target);
    await this.saveSystem.clear(key);
    if (this.activeSlotId === target) {
      this.state = { ...createDefaultCampaignProgress(), slot_id: target };
    }
    return target;
  }

  clearRecentlyUnlockedCosmetics() {
    this.state.recently_unlocked_cosmetics = [];
  }

  hasSavedCampaign() {
    return (
      this.state.intro_seen ||
      this.state.tutorial_completed ||
      this.state.completed_level_ids.length > 0 ||
      this.state.active_checkpoint_id !== null
    );
  }

  isWorldUnlocked(worldId, qaUnlockAll = false) {
    if (qaUnlockAll) return true;
    if (!worldId) return false;
    if (worldId === 'W1') return true;
    const order = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'];
    const frags = ['FRAG_ORIGEM', 'FRAG_MEMORIA', 'FRAG_VERDADE', 'FRAG_MEDO', 'FRAG_LUZ', 'FRAG_ILUSAO', 'FRAG_EQUILIBRIO'];
    const idx = order.indexOf(worldId);
    if (idx <= 0) return idx === 0;
    const prevWorld = order[idx - 1];
    const hasPrevFrag = this.state.fragments.includes(frags[idx - 1]);
    const hasPrevBossClear = this.state.completed_level_ids.includes(getWorldBossLevelId(prevWorld)) || (prevWorld === 'W4' && (this.state.completed_level_ids.includes('W4-L6') || this.state.completed_level_ids.includes('W4-L9')) && (this.state.fragments || []).includes('FRAG_MEDO'));
    const anyUnlockedInWorld = this.state.unlocked_level_ids.some((id) => id.startsWith(`${worldId}-`));
    return Boolean(hasPrevFrag || hasPrevBossClear || anyUnlockedInWorld);
  }

  recordTutorialStep(stepId) {
    if (!stepId) return;
    if (!Array.isArray(this.state.narrative_flags.tutorial_steps_done)) {
      this.state.narrative_flags.tutorial_steps_done = [];
    }
    if (!this.state.narrative_flags.tutorial_steps_done.includes(stepId)) {
      this.state.narrative_flags.tutorial_steps_done.push(stepId);
    }
  }

  markTutorialCompleted() {
    this.state.tutorial_completed = true;
    this.state.intro_seen = true;
    if (!this.state.completed_level_ids.includes(TUTORIAL_LEVEL_ID)) {
      this.state.completed_level_ids.push(TUTORIAL_LEVEL_ID);
    }
    if (!this.state.unlocked_level_ids.includes('W1-L1')) {
      this.state.unlocked_level_ids.push('W1-L1');
    }
    if (this.state.current_level_id === TUTORIAL_LEVEL_ID) {
      this.state.current_level_id = 'W1-L1';
    }
  }

  isAllContentUnlocked() {
    const allLevels = this.getLevelOrder();
    const hasAllLevels = allLevels.every((id) => this.state.unlocked_level_ids.includes(id));
    const hasAllSkins = COSMETICS.every((c) => this.state.unlocked_cosmetics.includes(c.id));
    return hasAllLevels && hasAllSkins;
  }

  unlockAllContent() {
    const allLevels = this.getLevelOrder();
    this.state.unlocked_level_ids = [...new Set([...this.state.unlocked_level_ids, ...allLevels])];
    const newlyUnlockedSkins = [];
    for (const skin of COSMETICS) {
      if (!this.state.unlocked_cosmetics.includes(skin.id)) {
        this.state.unlocked_cosmetics.push(skin.id);
        newlyUnlockedSkins.push(skin.id);
        if (!this.state.recently_unlocked_cosmetics.includes(skin.id)) {
          this.state.recently_unlocked_cosmetics.push(skin.id);
        }
      }
    }
    this.state.intro_seen = true;
    this.state.tutorial_completed = true;
    return {
      unlockedLevels: this.state.unlocked_level_ids.length,
      unlockedCosmetics: this.state.unlocked_cosmetics.length,
      newlyUnlockedSkins
    };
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

  /** Alias usado por Hub Ecos, eventos de W4 e microeconomia dos NPCs (antes chamavam um método inexistente). */
  addChronoCrystals(count = 1) {
    return this.addCrystals(count);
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

  selectNexoAbility(abilityId) {
    const valid = ['emp_pulse', 'phase_shield', 'chrono_overcharge'];
    if (!valid.includes(abilityId)) return false;
    this.state.selected_nexo_ability = abilityId;
    return true;
  }

  cycleNexoAbility() {
    const order = ['emp_pulse', 'phase_shield', 'chrono_overcharge'];
    const idx = Math.max(0, order.indexOf(this.state.selected_nexo_ability));
    const next = order[(idx + 1) % order.length];
    this.state.selected_nexo_ability = next;
    return next;
  }

  recordNpcMet(npcName) {
    if (npcName && !this.state.met_npcs.includes(npcName)) {
      this.state.met_npcs.push(npcName);
    }
  }

  recordCreatureDiscovered(kind) {
    if (kind && !this.state.discovered_creatures.includes(kind)) {
      this.state.discovered_creatures.push(kind);
    }
  }

  recordHiddenStory(storyId, crystals = 0) {
    if (!storyId) return false;
    const isNew = !this.state.discovered_stories.includes(storyId);
    if (isNew) {
      this.state.discovered_stories.push(storyId);
      if (crystals > 0) this.addCrystals(crystals);
    }
    return isNew;
  }

  recordMasteryTrial(levelId, crystals = 0) {
    if (!levelId) return false;
    const isNew = !this.state.mastery_trials_completed.includes(levelId);
    if (isNew) {
      this.state.mastery_trials_completed.push(levelId);
      if (crystals > 0) this.addCrystals(crystals);
    }
    return isNew;
  }

  recordChestOpened(chestId, crystals = 0) {
    if (!chestId) return false;
    const isNew = !this.state.opened_chests.includes(chestId);
    if (isNew) {
      this.state.opened_chests.push(chestId);
      if (crystals > 0) this.addCrystals(crystals);
    }
    return isNew;
  }

  recordRelayEnergized(relayId, crystals = 0) {
    if (!relayId) return false;
    const isNew = !this.state.energized_relays.includes(relayId);
    if (isNew) {
      this.state.energized_relays.push(relayId);
      if (crystals > 0) this.addCrystals(crystals);
    }
    return isNew;
  }

  recordRelicDiscovered(relicId, crystals = 15) {
    if (!relicId) return false;
    if (!Array.isArray(this.state.unlocked_relics)) this.state.unlocked_relics = [];
    if (this.state.unlocked_relics.includes(relicId)) return false;
    this.state.unlocked_relics.push(relicId);
    if (crystals > 0) this.addChronoCrystals(crystals);
    return true;
  }

  completeSideQuest(questId, reward = null) {
    if (!questId) return false;
    if (!Array.isArray(this.state.completed_quest_ids)) this.state.completed_quest_ids = [];
    if (this.state.completed_quest_ids.includes(questId)) return false;
    this.state.completed_quest_ids.push(questId);
    if (reward) {
      if (reward.crystals) this.addChronoCrystals(reward.crystals);
      if (reward.components) this.state.upgrade_components = (this.state.upgrade_components || 0) + reward.components;
      if (reward.relicId) this.recordRelicDiscovered(reward.relicId, 0);
    }
    return true;
  }

  purchaseMarketItem(item) {
    if (!item || typeof item.cost !== 'number') return false;
    if ((this.state.chrono_crystals || 0) < item.cost) return false;
    if (item.kind === 'cosmetic' && item.cosmeticId) {
      if (!Array.isArray(this.state.unlocked_cosmetics)) this.state.unlocked_cosmetics = ['bolt_original'];
      if (this.state.unlocked_cosmetics.includes(item.cosmeticId)) return false;
      this.state.chrono_crystals -= item.cost;
      this.state.unlocked_cosmetics.push(item.cosmeticId);
      return true;
    }
    if (item.kind === 'decor' && item.decorId) {
      if (!Array.isArray(this.state.hub_decorations)) this.state.hub_decorations = [];
      if (this.state.hub_decorations.includes(item.decorId)) return false;
      this.state.chrono_crystals -= item.cost;
      this.state.hub_decorations.push(item.decorId);
      return true;
    }
    return false;
  }

  computeCompletionBreakdown() {
    const st = this.state;
    const mainLevelsCleared = st.completed_level_ids.filter((id) => /^W[1-7]-L(?:[1-9]|1[0-2])$/.test(id)).length;
    const sRanks = Object.values(st.level_ranks || {}).filter((r) => r === 'S').length;
    const fragments = st.fragments.length;
    const chests = (st.opened_chests || []).length;
    const stories = (st.discovered_stories || []).length;
    const puzzles = (st.solved_puzzles || []).length;
    const missions = (st.completed_missions || []).length;
    const bestiary = (st.discovered_enemies || []).length;
    const totalMainLevels = TOTAL_CAMPAIGN_LEVELS;
    const totalChests = TOTAL_CAMPAIGN_CHESTS;
    const totalBestiary = Object.keys(ENEMY_ARCHETYPES).length;
    const totalFragments = WORLD_IDS.length;
    const overallPct = Math.min(100, Math.round((
      (Math.min(totalMainLevels, mainLevelsCleared) / totalMainLevels) * 45 +
      (Math.min(totalFragments, fragments) / totalFragments) * 20 +
      (Math.min(totalChests, chests) / totalChests) * 10 +
      (Math.min(14, stories) / 14) * 10 +
      (Math.min(totalFragments, puzzles) / totalFragments) * 7.5 +
      (Math.min(14, missions) / 14) * 7.5
    )));
    return {
      mainLevelsCleared,
      totalMainLevels,
      sRanks,
      fragments,
      chests,
      totalChests,
      stories,
      totalStories: 14,
      puzzles,
      totalPuzzles: totalFragments,
      missions,
      totalMissions: 14,
      bestiary,
      totalBestiary,
      overallPct,
      eternitySkinUnlocked: st.unlocked_cosmetics.includes('skin_legendary_eternity')
    };
  }

  recordPuzzleSolved(puzzleId, worldId, reward = null) {
    if (!puzzleId) return false;
    const isNew = !this.state.solved_puzzles.includes(puzzleId);
    if (isNew) {
      this.state.solved_puzzles.push(puzzleId);
      if (worldId && this.state.world_states[worldId] !== 'restored') {
        this.state.world_states[worldId] = 'stabilizing';
      }
      if (reward?.crystals) this.addCrystals(reward.crystals);
      if (reward?.components) {
        this.state.upgrade_components = (this.state.upgrade_components || 0) + reward.components;
      }
      if (reward?.lore) {
        this.state.memory_archive[puzzleId] = {
          name: `Puzzle Resolvido (${worldId || ''})`,
          lore: reward.lore
        };
      }
    }
    return isNew;
  }

  completeMission(missionId, reward = null) {
    if (!missionId || this.state.completed_missions.includes(missionId)) return false;
    this.state.completed_missions.push(missionId);
    if (reward?.crystals) this.addCrystals(reward.crystals);
    if (reward?.components) {
      this.state.upgrade_components = (this.state.upgrade_components || 0) + reward.components;
    }
    if (reward?.collectionId && !this.state.unlocked_collections.includes(reward.collectionId)) {
      this.state.unlocked_collections.push(reward.collectionId);
    }
    return true;
  }

  purchaseUpgrade(upgradeId, cost, maxLevel = 4) {
    if (!upgradeId || !cost) return false;
    const curLvl = Number(this.state.upgrades[upgradeId]) || 0;
    if (curLvl >= maxLevel) return false;
    const crystals = Number(this.state.chrono_crystals) || 0;
    const comps = Number(this.state.upgrade_components) || 0;
    if (crystals < (cost.crystals || 0) || comps < (cost.components || 0)) return false;
    this.state.chrono_crystals = crystals - (cost.crystals || 0);
    this.state.upgrade_components = comps - (cost.components || 0);
    this.state.upgrades[upgradeId] = curLvl + 1;
    return true;
  }

  grantWorldFragment(fragmentId) {
    if (!fragmentId) return { granted: false, alreadyOwned: false };
    if (!Array.isArray(this.state.fragments)) this.state.fragments = [];
    if (this.state.fragments.includes(fragmentId)) return { granted: false, alreadyOwned: true };
    this.state.fragments.push(fragmentId);
    return { granted: true, alreadyOwned: false };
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
    if (worldId && (grantedFragment || isWorldBossLevelId(levelId))) {
      this.state.world_states[worldId] = 'restored';
    }

    if (worldId && isWorldBossLevelId(levelId)) {
      const skin = COSMETICS.find((c) => c.worldId === worldId);
      if (skin && !this.state.unlocked_cosmetics.includes(skin.id)) {
        this.state.unlocked_cosmetics.push(skin.id);
        if (!this.state.recently_unlocked_cosmetics.includes(skin.id)) {
          this.state.recently_unlocked_cosmetics.push(skin.id);
        }
      }
    }

    if (this.state.fragments.length >= 7 && !this.state.unlocked_level_ids.includes(FINAL_BOSS_LEVEL_ID)) {
      this.state.unlocked_level_ids.push(FINAL_BOSS_LEVEL_ID);
    }

    if (levelId === FINAL_BOSS_LEVEL_ID) {
      this.state.architect_defeated = true;
      if (!this.state.unlocked_cosmetics.includes('skin_legendary_eternity')) {
        this.state.unlocked_cosmetics.push('skin_legendary_eternity');
        if (!this.state.recently_unlocked_cosmetics.includes('skin_legendary_eternity')) {
          this.state.recently_unlocked_cosmetics.push('skin_legendary_eternity');
        }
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
    clean.completed_missions = [...new Set(clean.completed_missions || [])];
    clean.solved_puzzles = [...new Set(clean.solved_puzzles || [])];
    clean.unlocked_collections = [...new Set(clean.unlocked_collections || [])];
    clean.met_npcs = [...new Set(clean.met_npcs || [])];
    clean.discovered_creatures = [...new Set(clean.discovered_creatures || [])];
    clean.discovered_stories = [...new Set(clean.discovered_stories || [])];
    clean.mastery_trials_completed = [...new Set(clean.mastery_trials_completed || [])];
    clean.opened_chests = [...new Set(clean.opened_chests || [])];
    clean.df_inventory = (clean.df_inventory && typeof clean.df_inventory === 'object') ? { ...clean.df_inventory } : {};
    clean.df_owned_relics = [...new Set(clean.df_owned_relics || [])];
    clean.w4_defeated_subbosses = [...new Set(clean.w4_defeated_subbosses || [])];
    clean.w4_completed_events = [...new Set(clean.w4_completed_events || [])];
    clean.energized_relays = [...new Set(clean.energized_relays || [])];
    clean.unlocked_relics = [...new Set(clean.unlocked_relics || [])];
    clean.active_quest_ids = [...new Set(clean.active_quest_ids || [])];
    clean.completed_quest_ids = [...new Set(clean.completed_quest_ids || [])];
    clean.hub_decorations = [...new Set(clean.hub_decorations || [])];
    clean.recently_unlocked_cosmetics = [...new Set(clean.recently_unlocked_cosmetics || [])];
    clean.playtime_sec = Math.max(0, Number(clean.playtime_sec) || 0);
    clean.slot_id = Number(clean.slot_id) === 2 ? 2 : (Number(clean.slot_id) === 3 ? 3 : 1);
    clean.world_states = clean.world_states && typeof clean.world_states === 'object' ? clean.world_states : {};
    clean.upgrades = clean.upgrades && typeof clean.upgrades === 'object' ? clean.upgrades : {};
    clean.upgrade_components = Math.max(0, Number(clean.upgrade_components) || 0);
    if (!['emp_pulse', 'phase_shield', 'chrono_overcharge'].includes(clean.selected_nexo_ability)) {
      clean.selected_nexo_ability = 'emp_pulse';
    }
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
