import { GAME_STATES, TUTORIAL_LEVEL_ID, FINAL_BOSS_LEVEL_ID } from '../core/constants.js';
import { getWorldTheme } from '../levels/WorldThemes.js';
import { getLevelById } from '../levels/LevelRegistry.js';
import { getSanctuarySpaceById } from '../levels/SanctuarySpaces.js';
import { ECOS_HUB_LEVEL_ID, createEcosHubLevel } from '../levels/EcosHubLevel.js';
import { EnemyEntity } from '../gameplay/enemies/EnemyBase.js';
import { BossEntity } from '../gameplay/enemies/BossSystem.js';
import { buildExpandedWorldEnemies } from '../gameplay/enemies/WorldEncounterSpawner.js';
import { WORLD_INTROS, BOSS_DIALOGUES } from '../narrative/StoryData.js';
import { getWorldArrivalCutscene, getBossIntroCutscene, getMidStageEventCutscenes } from '../narrative/StageCutsceneCatalog.js';

export class LevelFlow {
  constructor(game) {
    this.game = game;
  }

  async loadAndPlayLevel(levelId, { ignoreSavedCheckpoint = false } = {}) {
    const g = this.game;
    const loadT0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const canMark = typeof performance !== 'undefined' && typeof performance.mark === 'function' && typeof performance.measure === 'function';
    if (canMark) performance.mark('bolt:levelLoad:start');

    g.audio.unlock(g.assets);
    g.input.clearAllState();
    g.touchControls.resetAll();
    g.ui.hideScreens();

    let pendingDialogue = null;
    let pendingCutscene = null;
    const transition = await g.scenes.transition(levelId, async (onProgress) => {
      g.state = GAME_STATES.LOADING;
      const level = (levelId === ECOS_HUB_LEVEL_ID ? createEcosHubLevel() : null) || getLevelById(levelId) || getSanctuarySpaceById(levelId);
      if (!level) throw new Error(`Fase inexistente: ${levelId}`);

      await g.assets.prepareLevelAssets(level, onProgress, {
        audioContext: g.audio.ctx,
        skinId: g.progress.state.selected_cosmetic || 'bolt_original'
      });
      g.assets.disposeStageCache(level.level_id);
      g.assets.disposeLevelCache(level.world_id);

      g.currentLevel = level;
      g.currentTheme = getWorldTheme(level.visual_theme);
      g.elapsedLevelTime = 0;
      g.hitStopTimer = 0;
      g.slowMoTimer = 0;
      g.timeScale = 1.0;
      g.fadeAlpha = 0;

      g.physics.loadGeometry({
        solids: level.solids,
        oneWay: level.oneWay,
        moving: level.moving,
        specialPlatforms: level.specialPlatforms || [],
        energyGates: level.energyGates,
        lockedDoors: level.lockedDoors || [],
        bounds: level.bounds
      });
      g.camera.setBounds(level.bounds.width, level.bounds.height);
      const bossDelayed = Boolean(level.boss?.delayedTrigger);
      if (level.boss?.arena && !bossDelayed) {
        g.camera.setBossArenaLock(level.boss.arena);
      }
      g.hazards.load(level.hazards);
      g.ecosystem.load(level, g.settingsStore.values.graphicsQuality, g.progress.state);
      g.weather?.load?.(level, g.settingsStore.values.graphicsQuality);
      g.microeconomy?.load?.(level);
      g._midStageCutscenes = getMidStageEventCutscenes(level);
      g._midCutsceneBusy = false;
      g.worldMoments.load(level, g.settingsStore.values.graphicsQuality);
      g.synergy.load(level, g.progress.state.mastery_trials_completed || []);
      g.banter.resetForLevel();
      g.cinematic.reset();
      g._syncEquipmentModifiers();

      const savedCp = (!ignoreSavedCheckpoint && g.progress.state.current_level_id === level.level_id)
        ? g.progress.state.active_checkpoint_id
        : null;
      g.checkpoints.load(level.checkpoints, level.spawn, savedCp);
      g.collectibles.load(level.items, level.secrets, g.progress.state.collected_secrets);
      const mergedNpcs = [...(level.npcs || []), ...(g.ecosystem.ambientNpcs || [])];
      g.interactions.load(mergedNpcs, level.goalPortal);
      g.destructibles.load(level, g.progress.state, mergedNpcs);
      g.w4SubBosses?.load?.(level, g.progress.state);
      g.w4WorldSystems?.load?.(level, g.progress.state);
      const isSpecialSpace = Boolean(level.isSanctuary || level.isEcosHub);
      g.ecosHub?.load?.(level, g.progress.state, { qaUnlockAll: Boolean(g.settingsStore?.values?.qaUnlockAllLevels) });
      g.relicScanner?.load?.(level, g.progress.state);
      g.sanctuary?.load?.(level, g.progress.state);
      g.w4Cinematic?.load?.(isSpecialSpace ? null : level, g.progress.state);
      g.w4Colossal?.load?.(isSpecialSpace ? null : level.level_id);

      const baseEnemies = level.enemies.map((e) => new EnemyEntity(e));
      const extraEnemies = buildExpandedWorldEnemies(level, baseEnemies);
      g.enemies = [...baseEnemies, ...extraEnemies];
      g.boss = level.boss ? new BossEntity(level.boss.id, level.boss.x, level.boss.y, level.boss.arena, { delayedTrigger: bossDelayed }) : null;
      if (g.boss && !bossDelayed) {
        g.progress.recordBossEncounter(g.boss.id);
      }

      g.combat.reset();
      g.encounters.reset();
      g.particles.clear();

      g.player.spawnAt(g.checkpoints.respawnPoint.x, g.checkpoints.respawnPoint.y, true, {
        resetStats: true,
        physicsWorld: g.physics
      });
      g.nexo.snapToPlayer(g.player);
      g.nexo.clearSpeech();
      g.tutorialDirector.start(level, g.player, g.nexo, g.physics, g.interactions, g.touchControls);
      g.camera.snapTo(g.player);

      g.progress.state.current_level_id = level.level_id;
      await g.progress.persist();

      g.audio.startWorldMusic(level.audio.world, level.audio.isBoss, g.assets, g.boss?.id || null);
      g.audio.startWorldAmbience(level.audio.world, g.assets);
      g.ui.setHudVisible(true);
      g.ui.setTouchVisible(g._shouldShowTouchControls());
      g.fadeAlpha = g.settingsStore.values.reduceEffects ? 0.25 : 0.9;
      g.state = GAME_STATES.PLAYING;
      g.loop.resetClock();

      if (g.boss && !bossDelayed) {
        g.cinematic.showBossEntrance(g.boss.def, g.camera);
      } else if (level.level_id !== TUTORIAL_LEVEL_ID) {
        g.cinematic.showRegionCard(g.currentTheme, g.ecosystem.envStatus?.label || '');
        g.banter.onEnterWorld(level.world_id, g.nexo, g.progress.state.fragments.length);
      }

      const introFlag = `intro_${level.world_id}`;
      if (level.level_id === FINAL_BOSS_LEVEL_ID) {
        const bIntroFlag = `boss_intro_${g.boss?.id || 'boss_final_architect'}`;
        if (!g.progress.state.narrative_flags[introFlag]) {
          const intro = WORLD_INTROS.FINAL;
          g.progress.setFlag(introFlag, true);
          g.progress.setFlag(bIntroFlag, true);
          await g.progress.persist();
          pendingCutscene = getBossIntroCutscene('boss_final_architect', 'FINAL');
          if (intro) pendingDialogue = intro;
        }
      } else if (level.level_id.endsWith('-L1') && !g.progress.state.narrative_flags[introFlag]) {
        const intro = WORLD_INTROS[level.world_id];
        if (intro) {
          g.progress.setFlag(introFlag, true);
          await g.progress.persist();
          pendingCutscene = getWorldArrivalCutscene(level.world_id);
          pendingDialogue = intro;
        }
      } else if (g.boss && !bossDelayed) {
        const bIntroFlag = `boss_intro_${g.boss.id}`;
        const bDlg = BOSS_DIALOGUES[g.boss.id]?.intro;
        if (bDlg && !g.progress.state.narrative_flags[bIntroFlag]) {
          g.progress.setFlag(bIntroFlag, true);
          await g.progress.persist();
          pendingCutscene = getBossIntroCutscene(g.boss.id, level.world_id);
          pendingDialogue = bDlg;
        }
      }
    });

    const elapsedMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - loadT0;
    g.perf?.recordLoadTime?.(elapsedMs);
    if (canMark) {
      performance.mark('bolt:levelLoad:end');
      performance.measure('bolt:levelLoad', 'bolt:levelLoad:start', 'bolt:levelLoad:end');
    }

    if (transition?.ok && pendingCutscene && g.currentLevel?.level_id === levelId && g.cutscene?.layerEl) {
      g.state = GAME_STATES.CUTSCENE;
      g.input.clearAllState();
      g.touchControls.resetAll();
      g.ui.setTouchVisible(false);
      g.audio.setDialogueVoiceMute?.(true);
      await g.cutscene.play(pendingCutscene);
      g.audio.setDialogueVoiceMute?.(false);
      g.state = GAME_STATES.PLAYING;
      g.ui.setTouchVisible(g._shouldShowTouchControls());
      g.loop.resetClock();
    }
    if (transition?.ok && pendingDialogue && g.currentLevel?.level_id === levelId) {
      g.state = GAME_STATES.DIALOGUE;
      await g.dialogue.open(pendingDialogue);
    }
  }
}
