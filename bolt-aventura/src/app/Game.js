import { ACTIONS, GAME_STATES } from '../core/constants.js';
import { GameStateMachine } from '../core/GameStateMachine.js';
import { EventBus } from '../core/EventBus.js';
import { GameLoop } from '../core/GameLoop.js';
import { AppLifecycle } from '../core/AppLifecycle.js';
import { ImmersiveAndroid } from '../core/ImmersiveAndroid.js';
import { NexoCompanion } from '../gameplay/companion/NexoCompanion.js';
import { TutorialDirector } from '../gameplay/tutorial/TutorialDirector.js';
import { EcosystemSystem } from '../gameplay/world/EcosystemSystem.js';
import { WeatherSystem } from '../gameplay/world/WeatherSystem.js';
import { NpcMicroeconomySystem } from '../gameplay/world/NpcMicroeconomySystem.js';
import { DestructibleAndChestSystem } from '../gameplay/world/DestructibleAndChestSystem.js';
import { verifyAnimationAssets } from '../animation/AnimationCatalog.js';
import { computeHubState } from '../systems/HubEvolution.js';
import { evaluateExpeditions } from '../systems/ExpeditionSystem.js';
import { purchaseDarkFantasyItem, useInventoryDarkFantasyItem, hasOwnedDarkFantasyRelic } from '../gameplay/world/DarkFantasyShop.js';
import { DarkFantasySubBossManager } from '../gameplay/enemies/DarkFantasySubBossSystem.js';
import { DarkFantasyWorldSystems } from '../gameplay/world/DarkFantasyWorldSystems.js';
import { DarkFantasyCinematicSystems } from '../gameplay/world/DarkFantasyCinematicSystems.js';
import { SanctuarySpaceController } from '../gameplay/world/SanctuarySpaceController.js';
import { EcosHubController } from '../gameplay/world/EcosHubController.js';
import { RelicScannerSystem } from '../gameplay/world/RelicScannerSystem.js';
import { DarkFantasyColossalEvents } from '../worlds/dark_fantasy/DarkFantasyColossalEvents.js';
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
import { EncounterCoordinator } from '../gameplay/enemies/EncounterCoordinator.js';
import { HazardSystem } from '../gameplay/world/HazardSystem.js';
import { CheckpointSystem } from '../gameplay/world/CheckpointSystem.js';
import { CollectibleSystem } from '../gameplay/world/CollectibleSystem.js';
import { InteractionSystem } from '../gameplay/world/InteractionSystem.js';
import { getWorldTheme } from '../levels/WorldThemes.js';
import { getLevelOrder } from '../levels/LevelRegistry.js';
import { SaveSystem } from '../save/SaveSystem.js';
import { CampaignProgress } from '../save/CampaignProgress.js';
import { SettingsStore } from '../save/SettingsStore.js';
import { DialogueManager } from '../narrative/DialogueManager.js';
import { CutsceneManager } from '../narrative/CutsceneManager.js';
import { CUTSCENES } from '../narrative/StoryData.js';
import { EPILOGUE_CUTSCENE } from '../narrative/StageCutsceneCatalog.js';
import { AudioManager } from '../audio/AudioManager.js';
import { ParticleSystem } from '../rendering/ParticleSystem.js';
import { CanvasRenderer } from '../rendering/CanvasRenderer.js';
import { UIManager } from '../ui/UIManager.js';
import { wireGameplayEvents } from './GameplayEventBridge.js';
import { auditWorldDomainCompleteness } from './WorldDomainRegistry.js';
import { SessionCoordinator } from './SessionCoordinator.js';
import { PauseController } from './PauseController.js';
import { RunState } from './RunState.js';
import { LevelFlow } from './LevelFlow.js';

export class Game {
  constructor(dom) {
    this.dom = dom;
    this.stateMachine = new GameStateMachine(GAME_STATES.BOOT);
    this._nexoSecretsScratch = [];
    this._appliedRenderScale = 1.0;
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
    this.weather = new WeatherSystem();
    this.microeconomy = new NpcMicroeconomySystem();
    this._midStageCutscenes = [];
    this._midCutsceneBusy = false;
    this.destructibles = new DestructibleAndChestSystem();
    this.w4SubBosses = new DarkFantasySubBossManager();
    this.w4WorldSystems = new DarkFantasyWorldSystems();
    this.w4Cinematic = new DarkFantasyCinematicSystems();
    this.sanctuary = new SanctuarySpaceController();
    this.ecosHub = new EcosHubController();
    this.relicScanner = new RelicScannerSystem();
    this.w4Colossal = new DarkFantasyColossalEvents();
    this.ecosystem.onCreatureDiscovered = (kind) => this.progress.recordCreatureDiscovered(kind);
    this.worldMoments = new WorldMomentsSystem();
    this.synergy = new SynergySystem();
    this.combo = new ComboSystem();
    this.encounters = new EncounterCoordinator();
    this.session = new SessionCoordinator(this);
    this.pauseController = new PauseController(this);
    this.runState = new RunState(this);
    this.levelFlow = new LevelFlow(this);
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
      onUiClick: (cue = 'ui') => {
        this.audio.unlock(this.assets);
        if (!this.audio.playUiCue(cue || 'ui')) this.audio.playSfx('ui');
      },
      onContinue: () => this.continueCampaign(),
      onOpenNewGameSlots: () => this.session.openNewGameSlots(),
      onSelectContinueSlot: (slotId) => this.session.selectContinueSlot(slotId),
      onConfirmSkinAndContinue: () => this.session.confirmSkinAndContinue(),
      onOpenWeaponShop: () => this.session.openWeaponShop(),
      onPreviewSkinVoice: (skinId) => { this.audio.unlock(this.assets); this.audio.playBoltVoice(skinId, 'jump', { force: true }); },
      getSkinVoiceInfo: (skinId) => this.audio.voices.getProfile(skinId),
      onNewGame: (slotId) => this.startNewGame(slotId),
      onStartLevel: (id) => this.loadAndPlayLevel(id),
      onProceedAfterVictory: (worldId) => this.session.openWorldStagesAfterVictory(worldId),
      onBuyDarkFantasyItem: (itemId) => this.buyDarkFantasyShopItem(itemId),
      onUseDarkFantasyItem: (itemId) => this.useDarkFantasyShopItem(itemId),
      onCloseDarkFantasyShop: () => this.closeDarkFantasyShop(),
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
      onExportSaveSlot: (slotId) => {
        const jsonStr = JSON.stringify({ slotId, exportedAt: new Date().toISOString(), progress: this.progress.state }, null, 2);
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(jsonStr).catch((err) => console.warn('[Game] Clipboard falhou:', err?.message || err));
        }
        this.ui.showToast(`Backup JSON do SLOT 0${slotId} preparado com segurança!`, 2200);
      },
      onOpenCosmetics: (opts) => this.ui.renderCosmetics(this.progress, null, opts || {}),
      onOpenArchive: (tab = null) => this.ui.renderArchive(this.progress, tab),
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
      onPlayJukeboxTrack: (trk) => {
        this.audio.unlock(this.assets);
        if (trk.worldId === 'MENU') this.audio.startMenuMusic(this.assets);
        else this.audio.startWorldMusic(trk.worldId, Boolean(trk.isBoss), this.assets);
      },
      onStopJukeboxTrack: () => { this.audio.startMenuMusic(this.assets); },
      onReplayCutscene: async (key) => {
        const cs = key === 'epilogue' ? EPILOGUE_CUTSCENE : (CUTSCENES[key] || CUTSCENES.opening);
        if (!cs || !this.cutscene?.layerEl) return;
        this.state = GAME_STATES.CUTSCENE;
        this.audio.setDialogueVoiceMute?.(true);
        await this.cutscene.play(cs);
        this.audio.setDialogueVoiceMute?.(false);
        this.state = GAME_STATES.MENU;
        this.ui.renderExtras(this.progress, this.settingsStore.values, 'cinema', 'menu');
      },
      onReturnToMenu: () => this.enterMenu(),
      onTogglePause: () => this.togglePause(),
      onToggleMute: () => this.toggleMute(),
      onToggleFullscreen: () => this.toggleFullscreen(),
      onCycleWeapon: () => this.cycleWeaponQuick(),
      onSelectWeapon: (idx) => this.selectWeaponQuick(idx),
      onToggleAutoFire: () => this.toggleAutoFireQuick(),
      onResumeFromPause: () => this.resumeGameplay(),
      onReturnToPause: () => this.ui.renderPauseMenu(this.currentLevel, this._getPauseRunStats()),
      onOpenPauseArsenal: () => this.ui.renderArsenalHangar(this.progress, 'weapons', 'pistol', 'pause'),
      onOpenPauseTutorial: () => this.ui.renderTutorialGuide(this.progress, 'move', 'pause'),
      onOpenChronology: () => this.ui.renderDimensionalTerminal(this.progress, 'chronology', 'menu'),
      onPersistProgress: () => this.progress.persist?.(),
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
      onShowLoading: (msg) => this.ui.showLoading(msg, { worldId: this.currentLevel?.world_id || (this.progress?.state?.current_level_id || 'W1').split('-')[0], stageTitle: this.currentLevel?.title || null }),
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

  get state() {
    return this.stateMachine.current;
  }

  set state(nextState) {
    this.stateMachine.transition(nextState);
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
          if (this.state === GAME_STATES.MENU && !this.audio._musicSource) this.audio.startMenuMusic(this.assets);
          window.removeEventListener('pointerdown', unlockOnce);
          window.removeEventListener('keydown', unlockOnce);
          window.removeEventListener('touchstart', unlockOnce);
        };
        window.addEventListener('pointerdown', unlockOnce);
        window.addEventListener('keydown', unlockOnce);
        window.addEventListener('touchstart', unlockOnce);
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
      this.audio.unlock(this.assets);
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
    if (this.player) this.player.dashCooldownScale = hasOwnedDarkFantasyRelic(this.progress.state, 'df_raven_amulet') ? 0.82 : 1.0;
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

  openDarkFantasyShop(statusMessage = '') {
    if (!this.currentLevel) return;
    this.state = GAME_STATES.PAUSED; this.combat.setAutoFire(false, this.events); this.input.clearAllState(); this.touchControls.resetAll(); this.ui.setTouchVisible(false);
    this.ui.renderDarkFantasyShop(this.progress, { statusMessage });
  }
  async buyDarkFantasyShopItem(itemId) {
    const res = purchaseDarkFantasyItem({ progress: this.progress, player: this.player, nexo: this.nexo, combat: this.combat, itemId });
    if (res.ok) { await this.progress.persist(); this.audio.playSfx('shop_buy'); this.ui.showToast(res.message, 2000); this.ui.renderDarkFantasyShop(this.progress, { statusMessage: res.message }); }
    else { this.audio.playSfx('shop_denied'); this.ui.renderDarkFantasyShop(this.progress, { statusMessage: res.reason }); }
  }
  async useDarkFantasyShopItem(itemId) {
    const res = useInventoryDarkFantasyItem({ progress: this.progress, player: this.player, nexo: this.nexo, combat: this.combat, itemId });
    if (res.ok) { await this.progress.persist(); this.audio.playSfx('collect'); this.ui.showToast(res.message, 2000); this.ui.renderDarkFantasyShop(this.progress, { statusMessage: res.message }); }
    else { this.audio.playSfx('ui_cancel'); this.ui.renderDarkFantasyShop(this.progress, { statusMessage: res.reason }); }
  }
  closeDarkFantasyShop() { this.ui.hideScreens(); if (this.currentLevel && this.state === GAME_STATES.PAUSED) this.resumeGameplay(); }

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
    return this.runState.unlockAllContent();
  }

  resetSettingsToDefault() {
    const values = this.settingsStore.reset();
    this.applySettingsPatch(values, false);
    this.ui.showToast('Configurações restauradas para o padrão.', 1600);
  }

  _getPauseRunStats() {
    return this.pauseController.getPauseRunStats();
  }

  applySettingsPatch(patch, persist = true) {
    const values = persist ? this.settingsStore.update(patch) : this.settingsStore.values;
    this.audio.applySettings(values);
    this.renderer.setMaxDpr(values.maxDpr);
    this.loop?.setTargetFps?.(values.batterySaver30fps ? 30 : 60);
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.style.setProperty('--bolt-ui-scale', String(values.uiScale || 1.0));
      document.documentElement.style.setProperty('--bolt-ui-opacity', String(values.uiOpacity || 0.92));
      document.documentElement.classList.toggle('is-high-contrast', Boolean(values.highContrastTelegraphs));
    }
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

  async loadAndPlayLevel(levelId, opts = {}) {
    return this.levelFlow.loadAndPlayLevel(levelId, opts);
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
          screen.orientation?.lock?.('landscape').catch((err) => console.warn('[Game] Falha assíncrona:', err?.message || err));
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
    return this.pauseController.togglePause();
  }

  resumeGameplay() {
    return this.pauseController.resumeGameplay();
  }

  respawnAtCheckpoint() {
    return this.runState.respawnAtCheckpoint();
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

    this.stateMachine.reconcile({ dialogueActive: Boolean(this.dialogue?.active), hasLevel: Boolean(this.currentLevel) });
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
    this.w4SubBosses.update(simDt, this.player, this.combat, this.events);
    this.w4WorldSystems.update(simDt, this.player, { audio: this.audio, particles: this.particles, ui: this.ui, progress: this.progress, events: this.events });
    this.w4Colossal.update(simDt, {
      audio: this.audio,
      onFirstSighting: (sp) => this.ui.showToast?.(`✦ ${sp.label}`, 3000)
    });
    this.ecosHub.update(simDt, this.player, { combat: this.combat, ui: this.ui });
    this.relicScanner.update(simDt, this.player, {
      progress: this.progress, nexo: this.nexo, banter: this.banter,
      audio: this.audio, particles: this.particles, cinematic: this.cinematic, ui: this.ui
    });
    this.sanctuary.update(simDt, this.player);
    this.w4Cinematic.update(simDt, this.player, {
      combat: this.combat, enemies: this.enemies, colossalEvents: this.w4Colossal,
      isRaining: this.weather.isRaining(), audio: this.audio, particles: this.particles,
      ui: this.ui, progress: this.progress, events: this.events
    });
    for (const p of this.combat.projectiles) {
      if (p.active && p.owner === 'player' && this.w4SubBosses.hitWithProjectile(p, this.events)) {
        if (!p.piercing) p.active = false;
      }
    }
    for (const bm of this.combat.beams) {
      if (bm.life >= bm.maxLife - dt * 1.5) this.w4SubBosses.hitWithBeam(bm.x1, bm.y1, bm.x2, bm.y2, 34, this.events);
    }
    this.interactions.update(this.player);

    this.encounters.update(dt);
    for (const enemy of this.enemies) {
      enemy.updateSquadInteractions?.(this.enemies, dt);
      enemy.update(dt, this.player, this.physics, this.combat, this.events, this.encounters);
    }
    if (this.boss) {
      if (this.boss.dormant && this.boss.arena && this.player.x >= this.boss.arena.minX + 16) {
        this.boss.awaken();
        this.camera.setBossArenaLock(this.boss.arena);
        this.progress.recordBossEncounter(this.boss.id);
        this.cinematic?.showBossEntrance?.(this.boss.def, this.camera);
        this.audio?.startWorldMusic?.(this.currentLevel?.audio?.world || 'W4', true, this.assets, this.boss.id);
      }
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
    this._nexoSecretsScratch.length = 0;
    for (let i = 0; i < this.collectibles.items.length; i++) {
      const it = this.collectibles.items[i];
      if (it.kind === 'secret') this._nexoSecretsScratch.push(it);
    }
    this.nexo.update(dt, this.player, {
      secrets: this._nexoSecretsScratch,
      npcs: this.interactions.npcs
    });

    if ((this.relicScanner.active || this.ecosHub.active || this.sanctuary.active || this.w4WorldSystems.active || this.w4Cinematic.active) && !this.interactions.nearbyInteractable && this.input.consumeBuffered(ACTIONS.INTERACT)) {
      const handledRelic = this.relicScanner.active && this.relicScanner.tryScanOrCollect(this.player, {
        progress: this.progress, nexo: this.nexo, banter: this.banter,
        audio: this.audio, particles: this.particles, cinematic: this.cinematic, ui: this.ui
      });
      if (handledRelic) {
        this.progress.persist?.().catch((err) => console.warn('[Game] Falha assíncrona:', err?.message || err));
      }
      const handledEcos = this.ecosHub.active && this.ecosHub.tryInteract(this.player, {
        progress: this.progress, audio: this.audio, particles: this.particles, ui: this.ui, dialogue: this.dialogue,
        onEnterPortal: (targetId) => this.loadAndPlayLevel(targetId),
        onOpenMarket: () => { this.state = GAME_STATES.MENU; this.ui.setHudVisible(false); this.ui.renderEcosView(this.progress, this.settingsStore.values, 'market', 'market'); },
        onOpenMuseum: () => { this.state = GAME_STATES.MENU; this.ui.setHudVisible(false); this.ui.renderArchive(this.progress, 'museum', null, 'hub', this.settingsStore.values); },
        onOpenGarden: () => { this.state = GAME_STATES.MENU; this.ui.setHudVisible(false); this.ui.renderArchive(this.progress, 'garden', null, 'hub', this.settingsStore.values); }
      });
      const handledSanct = !handledEcos && this.sanctuary.active && this.sanctuary.tryInteract(this.player, {
        audio: this.audio, particles: this.particles, ui: this.ui, dialogue: this.dialogue
      });
      const handled = handledSanct || this.w4Cinematic.tryInteract(this.player, {
        progress: this.progress, audio: this.audio, particles: this.particles, ui: this.ui,
        dialogue: this.dialogue, cosmeticId: this.progress.state.selected_cosmetic || 'bolt_original', events: this.events
      });
      if (!handled && this.w4WorldSystems.active) {
        this.w4WorldSystems.tryInteract(this.player, { progress: this.progress, combat: this.combat, audio: this.audio, particles: this.particles, ui: this.ui, events: this.events });
      }
    }
    if (this.interactions.nearbyInteractable && this.input.consumeBuffered(ACTIONS.INTERACT)) {
      const npc = this.interactions.nearbyInteractable;
      this.player.animator?.triggerInteract?.();
      this.input.clearAllState();
      this.touchControls.resetAll();
      if (npc.isShopMerchant) { this.audio.playSfx('ui_confirm'); this.openDarkFantasyShop(); } else if (npc.isHiddenStory && npc.story) {
        npc.interacted = true;
        const st = npc.story;
        const isNew = this.progress.recordHiddenStory(st.id, st.crystals);
        this.progress.persist().catch((err) => console.warn('[Game] Falha assíncrona:', err?.message || err));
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
    this.weather.update(dt, this.camera, { reduceEffects: this.settingsStore.values.reduceEffects });
    this.microeconomy.update(dt, this.player, { isRaining: this.weather.isRaining(), ui: this.ui, progress: this.progress, events: this.events });
    if (!this._midCutsceneBusy && this._midStageCutscenes?.length && this.state === GAME_STATES.PLAYING && this.cutscene?.layerEl) {
      for (const trig of this._midStageCutscenes) {
        if (this.player.x >= trig.triggerX && !this.progress.state.narrative_flags[trig.flagId]) {
          this._triggerMidStageCutscene(trig);
          break;
        }
      }
    }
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
    let activeThreats = 0;
    let aliveEnemies = 0;
    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (e.dead) continue;
      aliveEnemies++;
      if (Math.hypot(e.x - this.player.x, e.y - this.player.y) < 420) activeThreats++;
    }
    const combatMood = (this.boss && !this.boss.dead) ? 1.0 : Math.min(0.88, activeThreats * 0.35);
    let nearSecret = null;
    for (let i = 0; i < this.collectibles.items.length; i++) {
      const it = this.collectibles.items[i];
      if (it.kind === 'secret' && !it.collected && Math.hypot(it.x - this.player.x, it.y - this.player.y) < 260) {
        nearSecret = it;
        break;
      }
    }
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
      entities: 1 + aliveEnemies + (this.boss && !this.boss.dead ? 1 : 0),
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
      contextualPrompt: this.relicScanner?.getContextualPrompt?.() || this.ecosHub?.getContextualPrompt?.() || this.sanctuary?.getContextualPrompt?.() || this.w4Cinematic?.getContextualPrompt?.(this.player) || null,
      perfText: this.perf.formatBadge(),
      showPerf: this.settingsStore.values.showPerfHud,
      weather: this.weather?.getHudWeatherState?.() || null,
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
      weather: this.weather,
      microeconomy: this.microeconomy,
      destructibles: this.destructibles,
      w4WorldSystems: this.w4WorldSystems,
      w4Cinematic: this.w4Cinematic,
      sanctuary: this.sanctuary,
      ecosHub: this.ecosHub,
      progressState: this.progress.state,
      relicScanner: this.relicScanner,
      w4Colossal: this.w4Colossal,
      w4SubBosses: this.w4SubBosses,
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
      lowParticleMode: Boolean(this.settingsStore.values.reduceEffects) || (this.settingsStore.values.adaptiveQuality && this.perf.lowParticleMode),
      reduceEffects: Boolean(this.settingsStore.values.reduceEffects),
      highContrastTelegraphs: Boolean(this.settingsStore.values.highContrastTelegraphs),
      levelId: this.currentLevel?.level_id || null
    });
    const desiredScale = this.settingsStore.values.adaptiveQuality ? (this.perf.adaptiveRenderScale || 1.0) : 1.0;
    if (desiredScale !== this._appliedRenderScale) {
      this._appliedRenderScale = desiredScale;
      this.renderer.setRenderScale?.(desiredScale);
    }
  }

  async _handleLevelVictory() {
    return this.session.handleLevelVictory();
  }

  get frameErrors() {
    return this.loop?.frameErrorCount || 0;
  }

  get lastFrameError() {
    return this.loop?.lastFrameError || this.loop?.frameErrors?.at?.(-1)?.message || null;
  }

  _wireGameplayEvents() {
    wireGameplayEvents(this);
  }

  _handleBossDefeated(payload) {
    return this.runState.handleBossDefeated(payload);
  }

  _handleSuspend() {
    return this.pauseController.handleSuspend();
  }

  _handleResume() {
    return this.pauseController.handleResume();
  }

  _vibrate(pattern) {
    if (!this.settingsStore.values.hapticsEnabled) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(pattern); } catch (_) { console.warn('[Game] Falha tratada:', _?.message || _); }
    }
  }

  async _triggerMidStageCutscene(trig) {
    if (!trig || this._midCutsceneBusy || this.state !== GAME_STATES.PLAYING) return;
    this._midCutsceneBusy = true;
    this.progress.setFlag(trig.flagId, true);
    this.progress.persist?.().catch((err) => { console.warn('[MidCutscene] persist:', err); });
    this.state = GAME_STATES.CUTSCENE;
    this.combat.setAutoFire(false, this.events);
    this.input.clearAllState();
    this.touchControls.resetAll();
    this.ui.setTouchVisible(false);
    this.audio.setDialogueVoiceMute?.(true);
    try {
      await this.cutscene.play(trig.cutscene);
    } finally {
      this.audio.setDialogueVoiceMute?.(false);
      this._midCutsceneBusy = false;
      if (this.state === GAME_STATES.CUTSCENE) {
        this.state = GAME_STATES.PLAYING;
        this.ui.setTouchVisible(this._shouldShowTouchControls());
        this.loop.resetClock();
      }
    }
  }

  _shouldShowTouchControls() {
    return true;
  }
}
