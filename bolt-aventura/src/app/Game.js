import {
  ACTIONS,
  GAME_STATES,
  TUTORIAL_LEVEL_ID,
  FINAL_BOSS_LEVEL_ID,
  HIT_STOP_BOSS_PHASE_SEC
} from '../core/constants.js';
import { EventBus } from '../core/EventBus.js';
import { GameLoop } from '../core/GameLoop.js';
import { AppLifecycle } from '../core/AppLifecycle.js';
import { ImmersiveAndroid } from '../core/ImmersiveAndroid.js';
import { NexoCompanion } from '../gameplay/companion/NexoCompanion.js';
import { TutorialDirector } from '../gameplay/tutorial/TutorialDirector.js';
import { EcosystemSystem } from '../gameplay/world/EcosystemSystem.js';
import { DestructibleAndChestSystem } from '../gameplay/world/DestructibleAndChestSystem.js';
import { verifyAnimationAssets } from '../animation/AnimationCatalog.js';
import { computeHubState } from '../systems/HubEvolution.js';
import { evaluateExpeditions } from '../systems/ExpeditionSystem.js';
import { getUpgradeDef, getNextUpgradeCost, computeWeaponModifiers, computeNexoModifiers } from '../gameplay/equipment/EquipmentUpgradeSystem.js';
import { WorldMomentsSystem } from '../systems/WorldMomentsSystem.js';
import { SynergySystem } from '../gameplay/combat/SynergySystem.js';
import { ComboSystem } from '../gameplay/combat/ComboSystem.js';
import { NexoBanterSystem } from '../narrative/NexoBanterSystem.js';
import { CinematicDirector } from '../rendering/CinematicDirector.js';
import { TouchCustomizer } from '../ui/TouchCustomizer.js';
import { Camera2D } from '../core/Camera2D.js';
import { AssetLoader } from '../core/AssetLoader.js';
import { SceneManager } from '../core/SceneManager.js';
import { PerformanceMonitor } from '../core/PerformanceMonitor.js';
import { InputManager } from '../input/InputManager.js';
import { TouchControls } from '../input/TouchControls.js';
import { PhysicsWorld } from '../gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../gameplay/player/BoltController.js';
import { CombatSystem } from '../gameplay/combat/CombatSystem.js';
import { EnemyEntity } from '../gameplay/enemies/EnemyBase.js';
import { BossEntity } from '../gameplay/enemies/BossSystem.js';
import { EncounterCoordinator } from '../gameplay/enemies/EncounterCoordinator.js';
import { buildExpandedWorldEnemies } from '../gameplay/enemies/WorldEncounterSpawner.js';
import { HazardSystem } from '../gameplay/world/HazardSystem.js';
import { CheckpointSystem } from '../gameplay/world/CheckpointSystem.js';
import { CollectibleSystem } from '../gameplay/world/CollectibleSystem.js';
import { InteractionSystem } from '../gameplay/world/InteractionSystem.js';
import { getWorldTheme } from '../levels/WorldThemes.js';
import { getLevelById, getLevelOrder } from '../levels/LevelRegistry.js';
import { SaveSystem } from '../save/SaveSystem.js';
import { CampaignProgress } from '../save/CampaignProgress.js';
import { SettingsStore } from '../save/SettingsStore.js';
import { WORLD_INTROS, BOSS_DIALOGUES } from '../narrative/StoryData.js';
import { DialogueManager } from '../narrative/DialogueManager.js';
import { CutsceneManager } from '../narrative/CutsceneManager.js';
import { AudioManager } from '../audio/AudioManager.js';
import { ParticleSystem } from '../rendering/ParticleSystem.js';
import { CanvasRenderer } from '../rendering/CanvasRenderer.js';
import { UIManager } from '../ui/UIManager.js';
import { wireGameplayEvents } from './GameplayEventBridge.js';
import { auditWorldDomainCompleteness } from './WorldDomainRegistry.js';
import { SessionCoordinator } from './SessionCoordinator.js';

export class Game {
  constructor(dom) {
    this.dom = dom;
    this.state = GAME_STATES.BOOT;
    this.events = new EventBus();
    this.perf = new PerformanceMonitor();
    this.assets = new AssetLoader();
    this.settingsStore = new SettingsStore();
    this.saveSystem = new SaveSystem();
    this.progress = new CampaignProgress(this.saveSystem, getLevelOrder);
    this.audio = new AudioManager();

    this.input = new InputManager();
    this.touchControls = new TouchControls({ container: dom.touchLayer, inputManager: this.input });
    this.renderer = new CanvasRenderer(dom.canvas);
    this.camera = new Camera2D();
    this.camera.setViewportAspect(this.renderer.viewportAspect);
    this.immersive = new ImmersiveAndroid();
    this.physics = new PhysicsWorld();
    this.player = new BoltController();
    this.nexo = new NexoCompanion();
    this.tutorialDirector = new TutorialDirector();
    this.touchCustomizer = new TouchCustomizer({
      onSave: (patch) => {
        this.applySettingsPatch(patch, true);
        this.ui.showToast('Controles touch salvos e aplicados!', 1800);
        this.ui.renderSettings(this.settingsStore.values, this._settingsReturnTo || 'menu');
      },
      onCancel: () => {
        this.ui.renderSettings(this.settingsStore.values, this._settingsReturnTo || 'menu');
      }
    });
    this._settingsReturnTo = 'menu';
    this.combat = new CombatSystem();
    this.hazards = new HazardSystem();
    this.checkpoints = new CheckpointSystem();
    this.collectibles = new CollectibleSystem();
    this.interactions = new InteractionSystem();
    this.ecosystem = new EcosystemSystem();
    this.destructibles = new DestructibleAndChestSystem();
    this.ecosystem.onCreatureDiscovered = (kind) => this.progress.recordCreatureDiscovered(kind);
    this.worldMoments = new WorldMomentsSystem();
    this.synergy = new SynergySystem();
    this.combo = new ComboSystem();
    this.encounters = new EncounterCoordinator();
    this.session = new SessionCoordinator(this);
    this.banter = new NexoBanterSystem();
    this.cinematic = new CinematicDirector();
    this.particles = new ParticleSystem();

    this.enemies = [];
    this.boss = null;
    this.currentLevel = null;
    this.currentTheme = getWorldTheme('W1');
    this.elapsedLevelTime = 0;
    this.simTime = 0;
    this.hitStopTimer = 0;
    this.slowMoTimer = 0;
    this.timeScale = 1.0;
    this.fadeAlpha = 0;

    this.ui = new UIManager(dom, {
      onUiClick: (cue = 'ui') => { this.audio.unlock(this.assets); this.audio.playSfx(cue || 'ui'); },
      onContinue: () => this.continueCampaign(),
      onOpenNewGameSlots: () => this.session.openNewGameSlots(),
      onSelectContinueSlot: (slotId) => this.session.selectContinueSlot(slotId),
      onConfirmSkinAndContinue: () => this.session.confirmSkinAndContinue(),
      onOpenWeaponShop: () => this.session.openWeaponShop(),
      onPreviewSkinVoice: (skinId) => { this.audio.unlock(this.assets); this.audio.playBoltVoice(skinId, 'jump', { force: true }); },
      getSkinVoiceInfo: (skinId) => this.audio.voices.getProfile(skinId),
      onNewGame: (slotId) => this.startNewGame(slotId),
      onStartLevel: (id) => this.loadAndPlayLevel(id),
      onOpenLevelSelect: () => this.ui.renderLevelSelect(this.progress, this.settingsStore.values),
      onOpenWorldSelect: () => this.openWorldSelectHub(),
      onRetryBoot: () => this.boot(),
      onSelectNexoAbility: (abId) => this.selectNexoAbility(abId),
      onCycleNexoAbility: () => this.cycleNexoAbilityQuick(),
      onPurchaseUpgrade: (upgId) => this.purchaseUpgrade(upgId),
      onTalkHubNpc: () => this.talkToHubNpc(),
      onPuzzleSolved: (puzzle) => this.handlePuzzleSolved(puzzle),
      onPuzzleClosed: () => this.handlePuzzleClosed(),
      onDeleteSaveSlot: (slotId, mode) => this.session.deleteSaveSlot(slotId, mode),
      onOpenCosmetics: (opts) => this.ui.renderCosmetics(this.progress, null, opts || {}),
      onOpenArchive: () => this.ui.renderArchive(this.progress),
      onSelectCosmetic: (skinId, opts) => this.selectCosmetic(skinId, opts),
      onOpenSettings: (returnTo) => {
        this._settingsReturnTo = returnTo || 'menu';
        this.ui.renderSettings(this.settingsStore.values, this._settingsReturnTo);
      },
      onOpenButtonCustomizer: () => {
        this.touchCustomizer.open(this.dom.screenLayer, this.settingsStore.values);
      },
      onSettingsChanged: (patch) => this.applySettingsPatch(patch),
      onResetSettings: () => this.resetSettingsToDefault(),
      onUnlockAllContent: () => this.unlockAllContent(),
      isAllContentUnlocked: () => this.progress.isAllContentUnlocked(),
      getSettings: () => this.settingsStore.values,
      getAssets: () => this.assets,
      onOpenCredits: () => this.openCredits(),
      onReturnToMenu: () => this.enterMenu(),
      onTogglePause: () => this.togglePause(),
      onToggleMute: () => this.toggleMute(),
      onToggleFullscreen: () => this.toggleFullscreen(),
      onCycleWeapon: () => this.cycleWeaponQuick(),
      onSelectWeapon: (idx) => this.selectWeaponQuick(idx),
      onToggleAutoFire: () => this.toggleAutoFireQuick(),
      onResumeFromPause: () => this.resumeGameplay(),
      onReturnToPause: () => this.ui.renderPauseMenu(this.currentLevel, this._getPauseRunStats()),
      onRespawnCheckpoint: () => this.respawnAtCheckpoint(),
      onRestartLevel: () => this.currentLevel && this.loadAndPlayLevel(this.currentLevel.level_id, { ignoreSavedCheckpoint: true }),
      onExitToMenu: () => this.enterMenu()
    });

    this.dialogue = new DialogueManager({
      layerEl: dom.dialogueLayer,
      speakerEl: dom.dialogueSpeaker,
      tagEl: dom.dialogueTag,
      textEl: dom.dialogueText,
      nextBtn: dom.dialogueNextBtn,
      skipBtn: dom.dialogueSkipBtn,
      onOpen: () => {
        this.audio.setDialogueVoiceMute?.(true);
      },
      onClose: () => {
        this.audio.setDialogueVoiceMute?.(false);
        if (this.state === GAME_STATES.DIALOGUE) {
          this.state = GAME_STATES.PLAYING;
          this.input.clearAllState();
          this.touchControls.resetAll();
        }
      }
    });

    this.cutscene = new CutsceneManager({
      layerEl: dom.cutsceneLayer,
      titleEl: dom.cutsceneTitle,
      counterEl: dom.cutsceneCounter,
      canvasEl: dom.cutsceneCanvas,
      captionEl: dom.cutsceneCaption,
      speakerEl: dom.cutsceneSpeaker,
      portraitEl: dom.cutscenePortrait,
      nextBtn: dom.cutsceneNextBtn,
      skipBtn: dom.cutsceneSkipBtn,
      assets: this.assets,
      audio: this.audio
    });

    this.scenes = new SceneManager({
      onShowLoading: (msg) => this.ui.showLoading(msg),
      onHideLoading: () => this.ui.hideLoading(),
      onLoadingProgress: (ratio, label) => this.ui.setLoadingProgress(ratio, label),
      onError: (err) => {
        console.error(err);
        this.ui.showToast('Erro ao carregar cena. Retornando ao menu.');
        this.enterMenu();
      }
    });

    this.loop = new GameLoop({
      onUpdate: (dt) => this._update(dt),
      onRender: (alpha) => this._render(alpha),
      performanceMonitor: this.perf
    });

    this.lifecycle = new AppLifecycle({
      onSuspend: () => this._handleSuspend(),
      onResume: () => this._handleResume(),
      onResize: () => this.renderer.resize(),
      onOrientationChange: (isLandscape) => {
        this.input.clearAllState();
        this.touchControls.resetAll();
        this.ui.updateOrientationGuard(isLandscape);
      }
    });

    this._wireGameplayEvents();
  }

  async boot() {
    if (this._bootInFlight) return this._bootInFlight;
    this._bootInFlight = this._runBootSequence();
    try {
      await this._bootInFlight;
    } finally {
      this._bootInFlight = null;
    }
  }

  async _runBootSequence() {
    try {
      this.ui.showLoading('Preparando sistemas essenciais...');
      this.settingsStore.load();
      this.applySettingsPatch(this.settingsStore.values, false);

      if (!this._bootListenersAttached) {
        this.input.attach();
        this.touchControls.attach();
        this.lifecycle.attach(window, document);
        this.immersive.attach(window, document);

        const unlockOnce = () => {
          this.audio.unlock(this.assets);
          window.removeEventListener('pointerdown', unlockOnce);
        };
        window.addEventListener('pointerdown', unlockOnce);
        document.addEventListener('fullscreenchange', () => this.renderer.resize());
        this._bootListenersAttached = true;
      }

      const coreReport = await this.assets.loadCore((ratio, label) => this.ui.setLoadingProgress(ratio * 0.85, label));
      const animAudit = verifyAnimationAssets(this.assets);
      if (!animAudit.ok) console.warn('[BOLT Assets] Recursos ausentes:', animAudit.missing);
      const worldAudit = auditWorldDomainCompleteness();
      if (!worldAudit.ok) console.warn('[BOLT Worlds] Inconsistências de domínio:', worldAudit.issues);

      this.ui.setLoadingProgress(0.92, 'Validando progresso salvo...');
      await this.progress.load();
      await this.assets.loadSkinSpritesheet(this.progress.state.selected_cosmetic || 'bolt_original', { evictOthers: true });
      this._syncEquipmentModifiers();

      if (this.progress.lastLoadMeta.recovered) {
        this.ui.showToast('Save recuperado de backup de segurança.');
      }

      this.ui.setLoadingProgress(1.0, coreReport.errors?.length ? 'Pronto com avisos de recurso.' : 'Sistemas prontos!');
      this.ui.updateOrientationGuard(window.innerWidth >= window.innerHeight);
      this.ui.hideLoading();
      this.enterMenu();
      this.loop.start();
    } catch (err) {
      console.error('[BOLT Boot Error]', err);
      this.ui.showLoadingError('Falha ao inicializar recursos. Toque em Tentar Novamente.');
    }
  }

  _syncEquipmentModifiers() {
    this.combat.setWeaponModifiers(computeWeaponModifiers(this.progress.state));
    this.nexo.applyModifiers(computeNexoModifiers(this.progress.state));
    this.nexo.setActiveAbility(this.progress.state.selected_nexo_ability || 'emp_pulse');
  }

  async selectNexoAbility(abilityId) {
    if (this.progress.selectNexoAbility(abilityId)) {
      this._syncEquipmentModifiers();
      await this.progress.persist();
    }
  }

  async cycleNexoAbilityQuick() {
    if (this.state !== GAME_STATES.PLAYING) return;
    const next = this.progress.cycleNexoAbility();
    this._syncEquipmentModifiers();
    await this.progress.persist();
    const label = next === 'phase_shield' ? 'Escudo de Fase' : (next === 'chrono_overcharge' ? 'Sobrecarga Crono' : 'Pulso EMP Temporal');
    this.ui.showToast(`NEXO: ${label}`, 1300);
  }

  async purchaseUpgrade(upgradeId) {
    const def = getUpgradeDef(upgradeId);
    const cost = getNextUpgradeCost(this.progress.state, upgradeId);
    if (cost && this.progress.purchaseUpgrade(upgradeId, cost, def?.maxLevel || 4)) {
      this._syncEquipmentModifiers();
      await this.progress.persist();
      this.audio.playSfx('shop_buy');
      this.ui.showToast('Melhoria instalada e salva!', 1600);
    }
  }

  talkToHubNpc() {
    const hub = computeHubState(this.progress.state);
    this.dialogue.open({
      speaker: 'NEXO · HUB CENTRAL',
      status: 'CANON',
      lines: [
        hub.nexoComment,
        `Setores ativos no Hub: ${hub.restoredStructures.join(', ')}.`,
        `Presença atual: ${hub.npcPresence.join(' · ')}.`
      ]
    });
  }

  async handlePuzzleSolved(puzzle) {
    this.ui.hideScreens();
    const isNew = this.progress.recordPuzzleSolved(puzzle.id, puzzle.worldId, puzzle.reward);
    const newlyDone = evaluateExpeditions(this.progress);
    await this.progress.persist();
    this.audio.playSfx('victory');
    this.nexo.react('cheer', 1.5);
    this.nexo.say(isNew ? (puzzle.nexoReaction || `Excelente! ${puzzle.reward.lore}`) : 'Puzzle validado com sucesso!', { durationSec: 3.4, stepLabel: 'NEXO', expression: 'cheer' });
    this.ui.showToast(isNew ? `Puzzle resolvido! +${puzzle.reward.crystals} Cristais · +${puzzle.reward.components} Componente` : 'Puzzle concluído!', 2600);
    if (newlyDone.length) {
      this.ui.showToast(`Expedição concluída: ${newlyDone[0].title}!`, 2600);
    }
    this.handlePuzzleClosed();
  }

  handlePuzzleClosed() {
    this.ui.hideScreens();
    if (this.currentLevel && this.state === GAME_STATES.PAUSED) {
      this.resumeGameplay();
    }
  }

  enterMenu() { return this.session.enterMenu(); }
  openWorldSelectHub() { return this.session.openWorldSelectHub(); }
  openCredits() { return this.session.openCredits(); }
  startNewGame(slotId = null) { return this.session.startNewGame(slotId); }
  continueCampaign() { return this.session.continueCampaign(); }

  async selectCosmetic(skinId, opts = {}) {
    if (this.progress.selectCosmetic(skinId)) {
      await this.progress.persist();
      await this.assets.loadSkinSpritesheet(skinId, { evictOthers: true });
      this.audio.playBoltVoice?.(skinId, 'jump', { force: true });
      this.ui.renderCosmetics(this.progress, skinId, opts);
    }
  }

  async unlockAllContent() {
    const res = this.progress.unlockAllContent();
    await this.progress.persist();
    this.audio.playSfx('victory');
    this.ui.showToast('Todos os 7 mundos, 42 fases, Batalha Final e 9 skins foram liberados!', 2800);
    return res;
  }

  resetSettingsToDefault() {
    const values = this.settingsStore.reset();
    this.applySettingsPatch(values, false);
    this.ui.showToast('Configurações restauradas para o padrão.', 1600);
  }

  _getPauseRunStats() {
    return {
      elapsedSec: this.elapsedLevelTime,
      crystals: this.collectibles.crystalsCollectedInSession,
      hasCheckpoint: Boolean(this.progress.state.active_checkpoint_id)
    };
  }

  applySettingsPatch(patch, persist = true) {
    const values = persist ? this.settingsStore.update(patch) : this.settingsStore.values;
    this.audio.applySettings(values);
    this.renderer.setMaxDpr(values.maxDpr);
    this.touchControls.applyVisualSettings({
      scale: values.touchScale,
      opacity: values.touchOpacity,
      leftHanded: values.leftHandedTouch,
      customLayout: values.touchCustomLayout
    });
    if (this.state === GAME_STATES.PLAYING) {
      this.ui.setTouchVisible(this._shouldShowTouchControls());
    }
  }

  async loadAndPlayLevel(levelId, { ignoreSavedCheckpoint = false } = {}) {
    this.audio.unlock(this.assets);
    this.input.clearAllState();
    this.touchControls.resetAll();
    this.ui.hideScreens();

    // O diálogo de introdução NÃO pode ser aguardado dentro da transição: o overlay de carregamento (z-index 40)
    // só é escondido no finally e ficaria por cima do diálogo (z-index 25), bloqueando o toque em "Pular".
    let pendingDialogue = null;
    const transition = await this.scenes.transition(levelId, async (onProgress) => {
      this.state = GAME_STATES.LOADING;
      const level = getLevelById(levelId);
      if (!level) throw new Error(`Fase inexistente: ${levelId}`);

      await this.assets.prepareLevelAssets(level, onProgress, { audioContext: this.audio.ctx, skinId: this.progress.state.selected_cosmetic || 'bolt_original' });
      this.assets.disposeLevelCache(level.world_id);

      this.currentLevel = level;
      this.currentTheme = getWorldTheme(level.visual_theme);
      this.elapsedLevelTime = 0;
      this.hitStopTimer = 0;
    this.slowMoTimer = 0;
    this.timeScale = 1.0;
    this.fadeAlpha = 0;

      this.physics.loadGeometry({
        solids: level.solids,
        oneWay: level.oneWay,
        moving: level.moving,
        specialPlatforms: level.specialPlatforms || [],
        energyGates: level.energyGates,
        lockedDoors: level.lockedDoors || [],
        bounds: level.bounds
      });
      this.camera.setBounds(level.bounds.width, level.bounds.height);
      if (level.boss?.arena) {
        this.camera.setBossArenaLock(level.boss.arena);
      }
      this.hazards.load(level.hazards);
      this.ecosystem.load(level, this.settingsStore.values.graphicsQuality, this.progress.state);
      this.worldMoments.load(level, this.settingsStore.values.graphicsQuality);
      this.synergy.load(level, this.progress.state.mastery_trials_completed || []);
      this.banter.resetForLevel();
      this.cinematic.reset();
      this._syncEquipmentModifiers();

      const savedCp = (!ignoreSavedCheckpoint && this.progress.state.current_level_id === level.level_id)
        ? this.progress.state.active_checkpoint_id
        : null;
      this.checkpoints.load(level.checkpoints, level.spawn, savedCp);
      this.collectibles.load(level.items, level.secrets, this.progress.state.collected_secrets);
      const mergedNpcs = [...(level.npcs || []), ...(this.ecosystem.ambientNpcs || [])];
      this.interactions.load(mergedNpcs, level.goalPortal);
      this.destructibles.load(level, this.progress.state, mergedNpcs);

      const baseEnemies = level.enemies.map((e) => new EnemyEntity(e));
      const extraEnemies = buildExpandedWorldEnemies(level, baseEnemies);
      this.enemies = [...baseEnemies, ...extraEnemies];
      this.boss = level.boss ? new BossEntity(level.boss.id, level.boss.x, level.boss.y, level.boss.arena) : null;
      if (this.boss) {
        this.progress.recordBossEncounter(this.boss.id);
      }

      this.combat.reset();
      this.encounters.reset();
      this.particles.clear();

      this.player.spawnAt(this.checkpoints.respawnPoint.x, this.checkpoints.respawnPoint.y, true, { resetStats: true, physicsWorld: this.physics });
      this.nexo.snapToPlayer(this.player);
      this.nexo.clearSpeech();
      this.tutorialDirector.start(level, this.player, this.nexo, this.physics, this.interactions, this.touchControls);
      this.camera.snapTo(this.player);

      this.progress.state.current_level_id = level.level_id;
      await this.progress.persist();

      this.audio.startWorldMusic(level.audio.world, level.audio.isBoss, this.assets, this.boss?.id || null);
      this.audio.startWorldAmbience(level.audio.world, this.assets);
      this.ui.setHudVisible(true);
      this.ui.setTouchVisible(this._shouldShowTouchControls());
      this.fadeAlpha = 0.9;
      this.state = GAME_STATES.PLAYING;
      this.loop.resetClock();
      if (this.boss) {
        this.cinematic.showBossEntrance(this.boss.def, this.camera);
      } else if (level.level_id !== TUTORIAL_LEVEL_ID) {
        this.cinematic.showRegionCard(this.currentTheme, this.ecosystem.envStatus?.label || '');
        this.banter.onEnterWorld(level.world_id, this.nexo, this.progress.state.fragments.length);
      }

      const introFlag = `intro_${level.world_id}`;
      if (level.level_id === FINAL_BOSS_LEVEL_ID) {
        const bIntroFlag = `boss_intro_${this.boss?.id || 'boss_final_architect'}`;
        if (!this.progress.state.narrative_flags[introFlag]) {
          const intro = WORLD_INTROS.FINAL;
          this.progress.setFlag(introFlag, true);
          this.progress.setFlag(bIntroFlag, true);
          await this.progress.persist();
          if (intro) {
            pendingDialogue = intro;
          }
        }
      } else if (level.level_id.endsWith('-L1') && !this.progress.state.narrative_flags[introFlag]) {
        const intro = WORLD_INTROS[level.world_id];
        if (intro) {
          this.progress.setFlag(introFlag, true);
          await this.progress.persist();
          pendingDialogue = intro;
        }
      } else if (this.boss) {
        const bIntroFlag = `boss_intro_${this.boss.id}`;
        const bDlg = BOSS_DIALOGUES[this.boss.id]?.intro;
        if (bDlg && !this.progress.state.narrative_flags[bIntroFlag]) {
          this.progress.setFlag(bIntroFlag, true);
          await this.progress.persist();
          pendingDialogue = bDlg;
        }
      }
    });

    if (transition?.ok && pendingDialogue && this.currentLevel?.level_id === levelId) {
      this.state = GAME_STATES.DIALOGUE;
      await this.dialogue.open(pendingDialogue);
    }
  }

  toggleMute() {
    this.audio.unlock();
    const nextMuted = !this.settingsStore.values.muted;
    this.applySettingsPatch({ muted: nextMuted });
    this.ui.showToast(nextMuted ? 'Áudio silenciado' : 'Áudio ativado', 1200);
  }

  async toggleFullscreen() {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
          // Best-effort landscape lock where supported by mobile browser/WebView
          screen.orientation?.lock?.('landscape').catch(() => {});
        } else {
          this.ui.showToast('Tela cheia não suportada neste navegador.', 1800);
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
      this.renderer.resize();
      this.camera?.setViewportAspect?.(this.renderer.viewportAspect);
    } catch (_) {
      this.ui.showToast('Não foi possível alternar tela cheia.', 1600);
    }
  }

  toggleAutoFireQuick() {
    if (this.state !== GAME_STATES.PLAYING) return;
    const enabled = this.combat.toggleAutoFire(this.events);
    this.audio.playSfx('ui');
    this._vibrate(10);
    this.ui.showToast(enabled ? 'Disparo Contínuo: ATIVADO' : 'Disparo Contínuo: DESATIVADO', 1200);
  }

  cycleWeaponQuick() {
    if (this.state !== GAME_STATES.PLAYING) return;
    const w = this.combat.cycleWeapon(this.events);
    this.audio.playSfx('weapon_swap');
    this.ui.showToast(`Arma: ${w.name}`, 1200);
  }

  selectWeaponQuick(index) {
    if (this.state !== GAME_STATES.PLAYING) return;
    const w = this.combat.selectWeapon(index, this.events);
    this.audio.playSfx('weapon_swap');
    this.ui.showToast(`Arma: ${w.name}`, 1200);
  }

  togglePause() {
    if (this.state === GAME_STATES.PLAYING) {
      this.state = GAME_STATES.PAUSED;
      this.combat.setAutoFire(false, this.events);
      this.input.clearAllState();
      this.touchControls.resetAll();
      this.ui.setTouchVisible(false);
      this.ui.renderPauseMenu(this.currentLevel, this._getPauseRunStats());
    } else if (this.state === GAME_STATES.PAUSED) {
      this.resumeGameplay();
    }
  }

  resumeGameplay() {
    if (!this.currentLevel) return;
    this.ui.hideScreens();
    this.input.clearAllState();
    this.touchControls.resetAll();
    this.state = GAME_STATES.PLAYING;
    this.ui.setTouchVisible(this._shouldShowTouchControls());
    this.loop.resetClock();
  }

  respawnAtCheckpoint() {
    if (!this.currentLevel) return;
    this.ui.hideScreens();
    this.combat.reset();
    this.encounters.reset();
    this.particles.clear();
    this.physics.resetTransientGeometry();
    this.hitStopTimer = 0;
    this.slowMoTimer = 0;
    this.timeScale = 1.0;
    this.fadeAlpha = 0;

    const rp = this.checkpoints.respawnPoint;
    this.player.spawnAt(rp.x, rp.y, true, { physicsWorld: this.physics });
    this.nexo.snapToPlayer(this.player);
    this.nexo.clearSpeech();
    this.banter.resetForLevel();
    this.cinematic.reset();
    this.synergy.postDashTimer = 0;
    this.synergy.empMarked.clear();
    this.combo.reset();

    // Prevent spawn-trapping by returning any enemy standing too close to checkpoint back to its home point
    this.hazards.resetTimers();
    for (const enemy of this.enemies) {
      if (!enemy.dead && Math.hypot(enemy.x - rp.x, enemy.y - rp.y) < 150) {
        enemy.resetToHome();
      }
    }
    this.fadeAlpha = 0.7;

    if (this.boss && !this.boss.dead && this.currentLevel.boss) {
      this.boss = new BossEntity(this.currentLevel.boss.id, this.currentLevel.boss.x, this.currentLevel.boss.y, this.currentLevel.boss.arena);
      if (this.interactions.goalPortal) {
        this.interactions.goalPortal.unlocked = false;
      }
    }
    this.camera.snapTo(this.player);
    this.input.clearAllState();
    this.touchControls.resetAll();
    this.state = GAME_STATES.PLAYING;
    this.ui.setTouchVisible(this._shouldShowTouchControls());
  }

  _update(dt) {
    this.simTime += dt;
    if (this.fadeAlpha > 0) this.fadeAlpha = Math.max(0, this.fadeAlpha - dt * 2.6);
    this.input.update(dt);

    if (this.input.consumeBuffered(ACTIONS.PAUSE)) {
      if (this.state === GAME_STATES.PLAYING || this.state === GAME_STATES.PAUSED) {
        this.togglePause();
        this.input.endFrame();
        return;
      }
    }

    if (this.state !== GAME_STATES.PLAYING || !this.currentLevel) {
      this.input.endFrame();
      return;
    }

    // Controlled Hit-Stop freeze frames for tactile impact (keeps particles & shake alive)
    if (this.hitStopTimer > 0) {
      this.hitStopTimer = Math.max(0, this.hitStopTimer - dt);
      this.particles.update(dt * 0.4);
      this.input.endFrame();
      return;
    }

    if (this.slowMoTimer > 0) {
      this.slowMoTimer = Math.max(0, this.slowMoTimer - dt);
      const t = 1 - this.slowMoTimer / 0.75;
      this.timeScale = 0.30 + t * 0.70;
    } else {
      this.timeScale = 1.0;
    }
    const simDt = dt * this.timeScale;

    this.elapsedLevelTime += dt;
    this.progress.addPlaytime(dt);
    this.physics.update(simDt, this.events);
    this.player.update(simDt, this.input, this.physics, this.events);

    if (!this.player.health.dead && this.player.y > this.physics.bounds.height + 40) {
      this.player.applyDamage(999, this.player.x, this.events);
    }

    if (this.input.consumeBuffered(ACTIONS.NEXO)) {
      const triggered = this.nexo.triggerActiveAbility(this.player, this.enemies, this.physics, this.events);
      if (triggered) {
        this.audio.playSfx('boss_phase');
        const ab = this.nexo.activeAbilityId;
        const msg = ab === 'phase_shield' ? 'NEXO: Escudo de Fase ativado!' : (ab === 'chrono_overcharge' ? 'NEXO: Sobrecarga Crono ativa!' : 'NEXO: Pulso EMP Temporal!');
        this.ui.showToast(msg, 1200);
      }
    }
    if (this.input.consumeBuffered(ACTIONS.WEAPON)) {
      this.cycleWeaponQuick();
    } else if (this.input.consumeBuffered(ACTIONS.WEAPON_1)) {
      this.selectWeaponQuick(0);
    } else if (this.input.consumeBuffered(ACTIONS.WEAPON_2)) {
      this.selectWeaponQuick(1);
    } else if (this.input.consumeBuffered(ACTIONS.WEAPON_3)) {
      this.selectWeaponQuick(2);
    }

    if (this.input.wasPressed(ACTIONS.SHOOT)) {
      this.toggleAutoFireQuick();
    }
    if (this.combat.autoFireEnabled) {
      this.combat.tryPlayerFire(this.player, this.enemies, this.boss, this.physics, this.events, this.synergy, this.destructibles);
    }

    this.combat.setOverchargeActive(this.nexo.isOverchargeActive);
    this.combat.update(dt, this.player, this.enemies, this.boss, this.physics, this.events);
    this.hazards.update(dt, this.player, this.events);
    this.checkpoints.update(this.player, this.events);
    this.collectibles.update(this.player, this.physics, this.events);
    this.destructibles.update(simDt, this.player, this.combat, this.events);
    this.interactions.update(this.player);

    this.encounters.update(dt);
    for (const enemy of this.enemies) {
      enemy.update(dt, this.player, this.physics, this.combat, this.events, this.encounters);
    }
    if (this.boss) {
      this.boss.update(dt, this.player, this.physics, this.combat, this.events);
    }
    this.tutorialDirector.update(dt, {
      player: this.player,
      enemies: this.enemies,
      physics: this.physics,
      interactions: this.interactions,
      nexo: this.nexo,
      touchControls: this.touchControls,
      events: this.events
    });
    this.nexo.update(dt, this.player, {
      secrets: this.collectibles.items.filter((i) => i.kind === 'secret'),
      npcs: this.interactions.npcs
    });

    if (this.interactions.nearbyInteractable && this.input.consumeBuffered(ACTIONS.INTERACT)) {
      const npc = this.interactions.nearbyInteractable;
      this.player.animator?.triggerInteract?.();
      this.input.clearAllState();
      this.touchControls.resetAll();
      if (npc.isHiddenStory && npc.story) {
        npc.interacted = true;
        const st = npc.story;
        const isNew = this.progress.recordHiddenStory(st.id, st.crystals);
        this.progress.persist().catch(() => {});
        this.audio.playSfx('collect');
        this.cinematic.showDiscoveryBanner(st.title, st.objectLabel, st.color);
        this.banter.onHiddenStoryFound(st, this.nexo);
        this.audio.setAdaptiveContext?.({ narrative: 0.75 });
        this.state = GAME_STATES.DIALOGUE;
        this.dialogue.open({
          speaker: st.objectLabel.toUpperCase(),
          status: 'CANON',
          lines: [st.vignette, ...(isNew ? [`+${st.crystals} Cristais Crono registrados na Enciclopédia!`] : [])]
        });
      } else if (npc.isPuzzleTerminal) {
        this.state = GAME_STATES.PAUSED;
        this.combat.setAutoFire(false, this.events);
        this.ui.setTouchVisible(false);
        const solved = (this.progress.state.solved_puzzles || []).includes(npc.puzzleId);
        this.ui.openWorldPuzzle(npc.worldId, solved);
      } else {
        npc.interacted = true;
        this.progress.recordNpcMet(npc.name);
        const extraLines = [];
        if (npc.blessing && !npc.blessingGranted) {
          npc.blessingGranted = true;
          const b = npc.blessing;
          if (b.kind === 'heal') {
            this.player.health.heal(b.amount || 35);
          } else if (b.kind === 'shield') {
            this.player.grantOverchargeShield();
          } else if (b.kind === 'crystals') {
            const amt = b.amount || 10;
            this.progress.addCrystals(amt);
            this.collectibles?.recordBonusCrystals?.(amt);
          }
          this.audio.playSfx('collect');
          this.particles.burst(npc.x + npc.w * 0.5, npc.y + 12, { count: 16, color: '#2ee59d', speed: 150 });
          this.particles.spawnText(npc.x + npc.w * 0.5, npc.y - 14, b.label || 'BÊNÇÃO!', '#2ee59d');
          extraLines.push(`★ ${b.label || 'Bênção recebida!'}`);
        }
        this.audio.setAdaptiveContext?.({ narrative: 0.75 });
        this.state = GAME_STATES.DIALOGUE;
        this.dialogue.open({ speaker: npc.name, status: npc.status, lines: [...(npc.lines || []), ...extraLines] });
      }
    }

    if (!this.player.health.dead && this.interactions.isTouchingUnlockedGoal(this.player)) {
      this._handleLevelVictory();
    }

    this.ecosystem.update(dt, this.player, this.camera);
    this.worldMoments.update(dt, { player: this.player, events: this.events });
    this.synergy.update(dt, this.player, this.events);
    this.combo.update(dt);
    this.banter.update(dt, {
      player: this.player,
      nexo: this.nexo,
      worldId: this.currentLevel?.world_id,
      fragmentsCount: this.progress.state.fragments.length
    });
    this.cinematic.update(dt);
    const activeThreats = this.enemies.filter((e) => !e.dead && Math.hypot(e.x - this.player.x, e.y - this.player.y) < 420).length;
    const combatMood = (this.boss && !this.boss.dead) ? 1.0 : Math.min(0.88, activeThreats * 0.35);
    const nearSecret = this.collectibles.items.find((i) => i.kind === 'secret' && !i.collected && Math.hypot(i.x - this.player.x, i.y - this.player.y) < 260);
    const isSubterranean = this.player.y > 565;
    const tensionMood = (this.player.health.ratio < 0.35 || isSubterranean) ? 0.65 : 0;
    this.audio.setAdaptiveContext?.({
      combat: combatMood,
      tension: tensionMood,
      secret: nearSecret ? 0.85 : 0,
      narrative: 0,
      bossPhase: this.boss?.phase || 1
    });
    if (nearSecret) {
      this.audio.playEnvironmentalCue?.('secret_shimmer', { distance: Math.hypot(nearSecret.x - this.player.x, nearSecret.y - this.player.y) });
    } else if (this.interactions.goalPortal && Math.hypot(this.interactions.goalPortal.x - this.player.x, this.interactions.goalPortal.y - this.player.y) < 260) {
      this.audio.playEnvironmentalCue?.('portal_hum', { distance: Math.hypot(this.interactions.goalPortal.x - this.player.x, this.interactions.goalPortal.y - this.player.y) });
    } else if (isSubterranean) {
      this.audio.playEnvironmentalCue?.('subterranean_drip', { distance: 120 });
    }
    this.particles.update(dt);
    this.camera.update(this.player, dt);

    this.perf.setSceneCounts({
      entities: 1 + this.enemies.filter((e) => !e.dead).length + (this.boss && !this.boss.dead ? 1 : 0),
      particles: this.particles.activeCount,
      projectiles: this.combat.projectiles.length,
      drawCalls: this.renderer.drawCalls
    });

    this.ui.updateHud({
      player: this.player,
      weapon: this.combat.currentWeapon,
      weaponIndex: this.combat.weaponIndex,
      autoFire: this.combat.autoFireEnabled,
      nexoAbility: this.nexo.activeAbilityId,
      nexoReadyRatio: this.nexo.getActiveCooldownRatio(),
      level: this.currentLevel,
      boss: this.boss,
      progress: this.progress,
      collectibles: this.collectibles,
      nearbyNpc: this.interactions.nearbyInteractable,
      perfText: this.perf.formatBadge(),
      showPerf: this.settingsStore.values.showPerfHud,
      muted: this.settingsStore.values.muted
    });

    this.input.endFrame();
  }

  _render(alpha = 1) {
    this.renderer.renderWorld({
      theme: this.currentTheme,
      camera: this.camera,
      physics: this.physics,
      hazards: this.hazards,
      checkpoints: this.checkpoints,
      collectibles: this.collectibles,
      interactions: this.interactions,
      props: this.currentLevel?.props || [],
      ecosystem: this.ecosystem,
      destructibles: this.destructibles,
      worldMoments: this.worldMoments,
      synergy: this.synergy,
      cinematic: this.cinematic,
      player: this.player,
      nexo: this.nexo,
      enemies: this.currentLevel ? this.enemies : [],
      boss: this.currentLevel ? this.boss : null,
      combat: this.combat,
      particles: this.particles,
      cosmeticId: this.progress.state.selected_cosmetic,
      time: this.simTime,
      alpha,
      fadeAlpha: this.fadeAlpha,
      assets: this.assets,
      lowParticleMode: this.settingsStore.values.adaptiveQuality && this.perf.lowParticleMode
    });
  }

  async _handleLevelVictory() {
    return this.session.handleLevelVictory();
  }

  _wireGameplayEvents() {
    wireGameplayEvents(this);
  }

  _handleBossDefeated({ id, fragmentName }) {
    this.combat.clearEnemyProjectiles();
    this.hitStopTimer = Math.max(this.hitStopTimer, HIT_STOP_BOSS_PHASE_SEC);
    this.slowMoTimer = 0.75;
    this.timeScale = 0.30;
    this.camera.shake(12, 0.4);
    this.audio.playSfx('victory');
    const guardianRewards = {
      boss_w1_guardian: 40,
      boss_w2_guardian: 45,
      boss_w3_guardian: 50,
      boss_w4_guardian: 55,
      boss_w5_guardian: 60,
      boss_w6_guardian: 65,
      boss_w7_guardian: 70,
      boss_final_architect: 100
    };
    const crystalBonus = guardianRewards[id] || 40;
    this.progress.addCrystals(crystalBonus);
    this.collectibles.recordBonusCrystals(crystalBonus);
    if (this.boss) {
      const bx = this.boss.x + this.boss.w * 0.5;
      const by = this.boss.y + this.boss.h * 0.5;
      this.particles.burst(bx, by, { count: 28, color: '#ffd700', speed: 260, life: 0.55 });
      this.particles.burst(bx, by, { count: 18, color: '#00e5ff', speed: 190, life: 0.45 });
      this.particles.spawnText(bx, by - 36, `+${crystalBonus} ◈`, '#ffca28', { scale: 1.25 });
    }
    this.interactions.unlockGoal();
    this.cinematic.showFragmentFlourish(fragmentName, '#ffca28');
    this.ui.showToast(`${fragmentName} liberado! Atravesse o Portal!`, 3500);

    const vicDlg = BOSS_DIALOGUES[id]?.victory;
    if (vicDlg && this.state === GAME_STATES.PLAYING) {
      this.state = GAME_STATES.DIALOGUE;
      this.input.clearAllState();
      this.touchControls.resetAll();
      this.dialogue.open(vicDlg);
    }
  }

  _handleSuspend() {
    this.input.clearAllState();
    this.touchControls.resetAll();
    this.audio.suspend();
    if (this.state === GAME_STATES.PLAYING) {
      this.togglePause();
    }
    this.loop.setPaused(true);
  }

  _handleResume() {
    this.input.clearAllState();
    this.touchControls.resetAll();
    this.audio.resume();
    this.loop.setPaused(false);
    this.loop.resetClock();
  }

  _vibrate(pattern) {
    if (!this.settingsStore.values.hapticsEnabled) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  _shouldShowTouchControls() {
    return true;
  }
}
