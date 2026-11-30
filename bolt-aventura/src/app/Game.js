import {
  ACTIONS,
  GAME_STATES,
  TUTORIAL_LEVEL_ID,
  FINAL_BOSS_LEVEL_ID,
  HIT_STOP_KILL_SEC,
  HIT_STOP_BOSS_PHASE_SEC
} from '../core/constants.js';
import { EventBus } from '../core/EventBus.js';
import { GameLoop } from '../core/GameLoop.js';
import { AppLifecycle } from '../core/AppLifecycle.js';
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
import { HazardSystem } from '../gameplay/world/HazardSystem.js';
import { CheckpointSystem } from '../gameplay/world/CheckpointSystem.js';
import { CollectibleSystem } from '../gameplay/world/CollectibleSystem.js';
import { InteractionSystem } from '../gameplay/world/InteractionSystem.js';
import { getWorldTheme } from '../levels/WorldThemes.js';
import { getLevelById, getLevelOrder } from '../levels/LevelRegistry.js';
import { SaveSystem } from '../save/SaveSystem.js';
import { CampaignProgress, computeLevelRank } from '../save/CampaignProgress.js';
import { SettingsStore } from '../save/SettingsStore.js';
import { CUTSCENES, WORLD_INTROS, BOSS_DIALOGUES } from '../narrative/StoryData.js';
import { DialogueManager } from '../narrative/DialogueManager.js';
import { CutsceneManager } from '../narrative/CutsceneManager.js';
import { AudioManager } from '../audio/AudioManager.js';
import { ParticleSystem } from '../rendering/ParticleSystem.js';
import { CanvasRenderer } from '../rendering/CanvasRenderer.js';
import { UIManager } from '../ui/UIManager.js';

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
    this.physics = new PhysicsWorld();
    this.player = new BoltController();
    this.combat = new CombatSystem();
    this.hazards = new HazardSystem();
    this.checkpoints = new CheckpointSystem();
    this.collectibles = new CollectibleSystem();
    this.interactions = new InteractionSystem();
    this.particles = new ParticleSystem();

    this.enemies = [];
    this.boss = null;
    this.currentLevel = null;
    this.currentTheme = getWorldTheme('W1');
    this.elapsedLevelTime = 0;
    this.simTime = 0;
    this.hitStopTimer = 0;
    this.fadeAlpha = 0;

    this.ui = new UIManager(dom, {
      onUiClick: () => { this.audio.unlock(this.assets); this.audio.playSfx('ui'); },
      onContinue: () => this.continueCampaign(),
      onNewGame: () => this.startNewGame(),
      onStartLevel: (id) => this.loadAndPlayLevel(id),
      onOpenLevelSelect: () => this.ui.renderLevelSelect(this.progress, this.settingsStore.values),
      onOpenCosmetics: () => this.ui.renderCosmetics(this.progress),
      onOpenArchive: () => this.ui.renderArchive(this.progress),
      onSelectCosmetic: (skinId) => this.selectCosmetic(skinId),
      onOpenSettings: (returnTo) => this.ui.renderSettings(this.settingsStore.values, returnTo),
      onSettingsChanged: (patch) => this.applySettingsPatch(patch),
      onOpenCredits: () => this.openCredits(),
      onReturnToMenu: () => this.enterMenu(),
      onTogglePause: () => this.togglePause(),
      onToggleMute: () => this.toggleMute(),
      onToggleFullscreen: () => this.toggleFullscreen(),
      onCycleWeapon: () => this.cycleWeaponQuick(),
      onSelectWeapon: (idx) => this.selectWeaponQuick(idx),
      onResumeFromPause: () => this.resumeGameplay(),
      onReturnToPause: () => this.ui.renderPauseMenu(this.currentLevel),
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
      onClose: () => {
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
      nextBtn: dom.cutsceneNextBtn,
      skipBtn: dom.cutsceneSkipBtn,
      assets: this.assets,
      lowParticleMode: this.settingsStore.values.adaptiveQuality && this.perf.lowParticleMode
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
    this.ui.showLoading('Inicializando BOLT · AVENTURA...');
    this.settingsStore.load();
    this.applySettingsPatch(this.settingsStore.values, false);

    this.input.attach(window);
    this.touchControls.attach();
    this.lifecycle.attach(window, document);

    const unlockOnce = () => {
      this.audio.unlock(this.assets);
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce);
    window.addEventListener('keydown', unlockOnce);
    document.addEventListener('fullscreenchange', () => this.renderer.resize());

    await this.assets.loadCore((ratio, label) => this.ui.setLoadingProgress(ratio, label));
    await this.progress.load();
    if (this.progress.lastLoadMeta.recovered) {
      this.ui.showToast('Save recuperado de backup de segurança.');
    }

    this.ui.updateOrientationGuard(window.innerWidth >= window.innerHeight);
    this.ui.hideLoading();
    this.enterMenu();
    this.loop.start();
  }

  enterMenu() {
    this.state = GAME_STATES.MENU;
    this.input.clearAllState();
    this.touchControls.resetAll();
    this.audio.startMenuMusic(this.assets);
    this.ui.setHudVisible(false);
    this.ui.setTouchVisible(false);
    this.ui.renderMainMenu(this.progress);
  }

  openCredits() {
    this.state = GAME_STATES.CREDITS;
    this.ui.setHudVisible(false);
    this.ui.setTouchVisible(false);
    this.ui.renderCredits(this.progress);
  }

  async startNewGame() {
    await this.progress.resetNewGame();
    this.progress.state.intro_seen = true;
    await this.progress.persist();

    this.state = GAME_STATES.CUTSCENE;
    this.ui.hideScreens();
    await this.cutscene.play(CUTSCENES.opening);
    await this.loadAndPlayLevel(TUTORIAL_LEVEL_ID);
  }

  async continueCampaign() {
    const target = this.progress.state.current_level_id || 'W1-L1';
    await this.loadAndPlayLevel(target);
  }

  async selectCosmetic(skinId) {
    if (this.progress.selectCosmetic(skinId)) {
      await this.progress.persist();
      this.ui.renderCosmetics(this.progress);
    }
  }

  applySettingsPatch(patch, persist = true) {
    const values = persist ? this.settingsStore.update(patch) : this.settingsStore.values;
    this.audio.applySettings(values);
    this.renderer.setMaxDpr(values.maxDpr);
    this.touchControls.applyVisualSettings({ scale: values.touchScale, opacity: values.touchOpacity, leftHanded: values.leftHandedTouch });
    if (this.state === GAME_STATES.PLAYING) {
      this.ui.setTouchVisible(this._shouldShowTouchControls());
    }
  }

  async loadAndPlayLevel(levelId, { ignoreSavedCheckpoint = false } = {}) {
    this.audio.unlock(this.assets);
    this.input.clearAllState();
    this.touchControls.resetAll();
    this.ui.hideScreens();

    await this.scenes.transition(levelId, async (onProgress) => {
      this.state = GAME_STATES.LOADING;
      const level = getLevelById(levelId);
      if (!level) throw new Error(`Fase inexistente: ${levelId}`);

      await this.assets.prepareLevelAssets(level, onProgress, { audioContext: this.audio.ctx });
      this.assets.disposeLevelCache(level.world_id);

      this.currentLevel = level;
      this.currentTheme = getWorldTheme(level.visual_theme);
      this.elapsedLevelTime = 0;
      this.hitStopTimer = 0;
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

      const savedCp = (!ignoreSavedCheckpoint && this.progress.state.current_level_id === level.level_id)
        ? this.progress.state.active_checkpoint_id
        : null;
      this.checkpoints.load(level.checkpoints, level.spawn, savedCp);
      this.collectibles.load(level.items, level.secrets, this.progress.state.collected_secrets);
      this.interactions.load(level.npcs, level.goalPortal);

      this.enemies = level.enemies.map((e) => new EnemyEntity(e));
      this.boss = level.boss ? new BossEntity(level.boss.id, level.boss.x, level.boss.y, level.boss.arena) : null;
      if (this.boss) {
        this.progress.recordBossEncounter(this.boss.id);
      }

      this.combat.reset();
      this.particles.clear();

      this.player.spawnAt(this.checkpoints.respawnPoint.x, this.checkpoints.respawnPoint.y, true, { resetStats: true });
      this.camera.snapTo(this.player);

      this.progress.state.current_level_id = level.level_id;
      await this.progress.persist();

      this.audio.startWorldMusic(level.audio.world, level.audio.isBoss, this.assets);
      this.audio.startWorldAmbience(level.audio.world, this.assets);
      this.ui.setHudVisible(true);
      this.ui.setTouchVisible(this._shouldShowTouchControls());
      this.fadeAlpha = 0.9;
      this.state = GAME_STATES.PLAYING;
      this.loop.resetClock();

      const introFlag = `intro_${level.world_id}`;
      if (level.level_id === FINAL_BOSS_LEVEL_ID) {
        const bIntroFlag = `boss_intro_${this.boss?.id || 'boss_final_architect'}`;
        if (!this.progress.state.narrative_flags[introFlag]) {
          const intro = WORLD_INTROS.FINAL;
          this.progress.setFlag(introFlag, true);
          this.progress.setFlag(bIntroFlag, true);
          await this.progress.persist();
          if (intro) {
            this.state = GAME_STATES.DIALOGUE;
            await this.dialogue.open(intro);
          }
        }
      } else if (level.level_id.endsWith('-L1') && !this.progress.state.narrative_flags[introFlag]) {
        const intro = WORLD_INTROS[level.world_id];
        if (intro) {
          this.progress.setFlag(introFlag, true);
          await this.progress.persist();
          this.state = GAME_STATES.DIALOGUE;
          await this.dialogue.open(intro);
        }
      } else if (this.boss) {
        const bIntroFlag = `boss_intro_${this.boss.id}`;
        const bDlg = BOSS_DIALOGUES[this.boss.id]?.intro;
        if (bDlg && !this.progress.state.narrative_flags[bIntroFlag]) {
          this.progress.setFlag(bIntroFlag, true);
          await this.progress.persist();
          this.state = GAME_STATES.DIALOGUE;
          await this.dialogue.open(bDlg);
        }
      }
    });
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
    } catch (_) {
      this.ui.showToast('Não foi possível alternar tela cheia.', 1600);
    }
  }

  cycleWeaponQuick() {
    if (this.state !== GAME_STATES.PLAYING) return;
    const w = this.combat.cycleWeapon(this.events);
    this.ui.showToast(`Arma: ${w.name}`, 1200);
  }

  selectWeaponQuick(index) {
    if (this.state !== GAME_STATES.PLAYING) return;
    const w = this.combat.selectWeapon(index, this.events);
    this.ui.showToast(`Arma: ${w.name}`, 1200);
  }

  togglePause() {
    if (this.state === GAME_STATES.PLAYING) {
      this.state = GAME_STATES.PAUSED;
      this.input.clearAllState();
      this.touchControls.resetAll();
      this.ui.setTouchVisible(false);
      this.ui.renderPauseMenu(this.currentLevel);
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
    this.particles.clear();
    this.physics.resetTransientGeometry();
    this.hitStopTimer = 0;
    this.fadeAlpha = 0;

    const rp = this.checkpoints.respawnPoint;
    this.player.spawnAt(rp.x, rp.y, true);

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

    this.elapsedLevelTime += dt;
    this.physics.update(dt, this.events);
    this.player.update(dt, this.input, this.physics, this.events);

    if (!this.player.health.dead && this.player.y > this.physics.bounds.height + 40) {
      this.player.applyDamage(999, this.player.x, this.events);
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

    if (this.input.isHeld(ACTIONS.SHOOT)) {
      this.combat.tryPlayerFire(this.player, this.enemies, this.boss, this.physics, this.events);
    }

    this.combat.update(dt, this.player, this.enemies, this.boss, this.physics, this.events);
    this.hazards.update(dt, this.player, this.events);
    this.checkpoints.update(this.player, this.events);
    this.collectibles.update(this.player, this.physics, this.events);
    this.interactions.update(this.player);

    for (const enemy of this.enemies) {
      enemy.update(dt, this.player, this.physics, this.combat, this.events);
    }
    if (this.boss) {
      this.boss.update(dt, this.player, this.physics, this.combat, this.events);
    }

    if (this.interactions.nearbyInteractable && this.input.consumeBuffered(ACTIONS.INTERACT)) {
      const npc = this.interactions.nearbyInteractable;
      npc.interacted = true;
      this.state = GAME_STATES.DIALOGUE;
      this.input.clearAllState();
      this.touchControls.resetAll();
      this.dialogue.open({ speaker: npc.name, status: npc.status, lines: npc.lines });
    }

    if (!this.player.health.dead && this.interactions.isTouchingUnlockedGoal(this.player)) {
      this._handleLevelVictory();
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
      player: this.player,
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
    if (this.state !== GAME_STATES.PLAYING) return;
    this.state = GAME_STATES.VICTORY;
    this.input.clearAllState();
    this.touchControls.resetAll();
    this.ui.setTouchVisible(false);
    this.audio.playSfx('victory');

    const level = this.currentLevel;
    const rank = computeLevelRank({
      elapsedSec: this.elapsedLevelTime,
      parTimeSec: level.par_time_sec || 75,
      damageTaken: this.player.damageTakenInLevel,
      secretFound: this.collectibles.collectedSecretsInSession.size > 0 || (level.secrets?.length === 0)
    });

    const { nextLevelId } = this.progress.completeLevel(level.level_id, {
      worldId: level.world_id,
      grantedFragment: level.granted_fragment || null,
      rank
    });
    await this.progress.persist();

    if (level.level_id === FINAL_BOSS_LEVEL_ID) {
      this.state = GAME_STATES.CUTSCENE;
      await this.cutscene.play(CUTSCENES.finale);
      this.openCredits();
      return;
    }

    this.ui.renderVictory({
      level,
      elapsedSec: this.elapsedLevelTime,
      damageTaken: this.player.damageTakenInLevel,
      crystalsFound: this.collectibles.crystalsCollectedInSession,
      secretsFound: this.collectibles.collectedSecretsInSession.size,
      rank,
      nextLevelId,
      grantedFragment: level.granted_fragment || null
    });
  }

  _wireGameplayEvents() {
    this.events.on('player:jump', ({ x, y, double }) => {
      this.audio.playSfx(double ? 'double_jump' : 'jump');
      this.particles.burst(x, y, { count: double ? 11 : 6, color: double ? '#ffca28' : '#00e5ff', speed: 120 });
    });

    this.events.on('player:dash', ({ x, y }) => {
      this.audio.playSfx('dash');
      this._vibrate(12);
      this.camera.shake(4, 0.1);
      this.particles.burst(x, y, { count: 14, color: '#ffca28', speed: 175, gravity: 40 });
    });

    this.events.on('player:land', ({ x, y }) => {
      this.audio.playSfx('land');
      this.particles.burst(x, y, { count: 5, color: '#cbd5e1', speed: 80, life: 0.18 });
    });

    this.events.on('player:shieldAbsorb', ({ x, y }) => {
      this.audio.playSfx('shield_absorb');
      this.camera.shake(6, 0.16);
      this.particles.burst(x, y, { count: 16, color: '#38bdf8', speed: 200 });
      this.particles.spawnText(x, y - 24, 'ESCUDO!', '#7dd3fc', { scale: 1.1 });
    });

    this.events.on('player:hurt', ({ amount, killed }) => {
      this.audio.playSfx('hurt');
      this._vibrate(killed ? [24, 30, 36] : 22);
      this.camera.shake(9, 0.22);
      this.particles.burst(this.player.x + 14, this.player.y + 20, { count: 14, color: '#ff4d6d', speed: 180 });
      if (amount < 500) {
        this.particles.spawnText(this.player.x + 14, this.player.y - 10, `-${amount}`, '#ff4d6d');
      }
      if (killed && this.state === GAME_STATES.PLAYING) {
        this.state = GAME_STATES.DEFEAT;
        this.input.clearAllState();
        this.touchControls.resetAll();
        this.ui.setTouchVisible(false);
        this.ui.renderDefeat(this.currentLevel);
      }
    });

    this.events.on('platform:bounce', ({ x, y }) => {
      this.audio.playSfx('bounce');
      this.particles.burst(x, y, { count: 12, color: '#fde047', speed: 170, gravity: 120 });
    });

    this.events.on('platform:crumble', ({ x, y }) => {
      this.audio.playSfx('crumble');
      this.particles.burst(x, y, { count: 12, color: '#d97706', speed: 140, gravity: 320 });
    });

    this.events.on('door:unlocked', ({ door }) => {
      this.audio.playSfx('unlock');
      this.camera.shake(5, 0.15);
      this.particles.burst(door.x + door.w * 0.5, door.y + door.h * 0.5, { count: 18, color: '#fbbf24', speed: 200 });
      this.ui.showToast('Comporta de segurança destravada!', 2200);
    });

    this.events.on('combat:fire', ({ weaponId }) => {
      this.audio.playSfx(weaponId);
    });

    this.events.on('combat:impact', ({ x, y, color }) => {
      this.particles.burst(x, y, { count: 5, color, speed: 110, life: 0.18 });
    });

    this.events.on('enemy:shieldBlock', ({ x, y }) => {
      this.audio.playSfx('shield_block');
      this.particles.spawnText(x, y - 20, 'ESCUDO (USE LASER)', '#7dd3fc', { life: 0.55, scale: 0.85 });
    });

    this.events.on('enemy:hurt', ({ x, y, dealt }) => {
      this.audio.playSfx('hit');
      this.particles.burst(x, y, { count: 6, color: '#ffffff', speed: 130, life: 0.2 });
      this.particles.spawnText(x, y - 16, `-${dealt}`, '#fef08a');
    });

    this.events.on('enemy:killed', ({ archetypeId, x, y }) => {
      this.hitStopTimer = Math.max(this.hitStopTimer, HIT_STOP_KILL_SEC);
      this.progress.recordEnemyEncounter(archetypeId);
      this.particles.burst(x, y, { count: 18, color: '#ffca28', speed: 220, life: 0.36 });
    });

    this.events.on('boss:hurt', ({ x, y, dealt, critical }) => {
      this.audio.playSfx(critical ? 'crit' : 'hit');
      this.particles.burst(x, y, { count: critical ? 12 : 8, color: critical ? '#2ee59d' : '#00e5ff', speed: 170 });
      this.particles.spawnText(
        x,
        y - 26,
        critical ? `CRÍTICO -${dealt}` : `-${dealt}`,
        critical ? '#2ee59d' : '#ffffff',
        { scale: critical ? 1.15 : 1.0 }
      );
    });

    this.events.on('boss:phaseChange', ({ phase }) => {
      this.hitStopTimer = Math.max(this.hitStopTimer, HIT_STOP_BOSS_PHASE_SEC);
      this.audio.playSfx('boss_phase');
      this.camera.shake(10, 0.3);
      this.ui.showToast(`Guardião entrou na FASE ${phase}!`, 2200);
    });

    this.events.on('boss:defeated', ({ id, fragmentName }) => {
      this.combat.clearEnemyProjectiles();
      this.hitStopTimer = Math.max(this.hitStopTimer, HIT_STOP_BOSS_PHASE_SEC);
      this.camera.shake(12, 0.4);
      this.audio.playSfx('victory');
      if (this.boss) {
        const bx = this.boss.x + this.boss.w * 0.5;
        const by = this.boss.y + this.boss.h * 0.5;
        this.particles.burst(bx, by, { count: 28, color: '#ffd700', speed: 260, life: 0.55 });
        this.particles.burst(bx, by, { count: 18, color: '#00e5ff', speed: 190, life: 0.45 });
      }
      this.interactions.unlockGoal();
      this.ui.showToast(`${fragmentName} liberado! Atravesse o Portal!`, 3500);

      const vicDlg = BOSS_DIALOGUES[id]?.victory;
      if (vicDlg && this.state === GAME_STATES.PLAYING) {
        this.state = GAME_STATES.DIALOGUE;
        this.input.clearAllState();
        this.touchControls.resetAll();
        this.dialogue.open(vicDlg);
      }
    });

    this.events.on('checkpoint:activated', async ({ id, x, y }) => {
      this.audio.playSfx('checkpoint');
      this.particles.burst(x + 16, y + 10, { count: 14, color: '#2ee59d', speed: 160 });
      this.particles.spawnText(x + 16, y - 12, 'CHECKPOINT', '#2ee59d');
      this.ui.showToast('Checkpoint salvo!', 1600);
      if (this.currentLevel) {
        this.progress.setActiveCheckpoint(this.currentLevel.level_id, id);
        await this.progress.persist();
      }
    });

    this.events.on('collectible:picked', async ({ item, healed, unlockedDoors }) => {
      if (item.kind === 'crystal') {
        this.audio.playSfx('crystal');
        this.progress.addCrystals(item.value || 1);
        this.particles.burst(item.x + 8, item.y + 8, { count: 7, color: '#00e5ff', speed: 110, life: 0.22 });
        this.particles.spawnText(item.x + 8, item.y - 8, `+${item.value || 1}`, '#00e5ff', { scale: 0.88 });
      } else if (item.kind === 'shield') {
        this.audio.playSfx('collect');
        this.particles.burst(item.x + 10, item.y + 10, { count: 12, color: '#38bdf8', speed: 150 });
        this.particles.spawnText(item.x + 10, item.y - 12, 'ESCUDO ATIVO', '#7dd3fc');
        this.ui.showToast('Sobrecarga de Escudo ativada (absorve 1 dano)!', 2000);
      } else if (item.kind === 'key') {
        this.audio.playSfx('key');
        this.particles.burst(item.x + 10, item.y + 10, { count: 14, color: '#fbbf24', speed: 160 });
        this.particles.spawnText(item.x + 10, item.y - 12, 'CHAVE!', '#fde68a');
        if (!unlockedDoors) this.ui.showToast('Chave de Acesso obtida!', 1800);
      } else if (item.kind === 'secret') {
        this.audio.playSfx('collect');
        this.particles.burst(item.x + 10, item.y + 10, { count: 16, color: '#ffd700', speed: 170 });
        this.particles.spawnText(item.x + 10, item.y - 14, 'REGISTRO!', '#ffd700');
        this.progress.addSecret(item.id, { name: item.name, lore: item.lore });
        await this.progress.persist();
        this.ui.showToast(`Registro coletado: ${item.name}`, 2600);
      } else {
        this.audio.playSfx('collect');
        this.particles.burst(item.x + 10, item.y + 10, { count: 10, color: '#2ee59d', speed: 140 });
        this.particles.spawnText(item.x + 10, item.y - 10, `+${healed || item.amount || 35} HP`, '#2ee59d');
      }
    });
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
    if (this.settingsStore.values.forceShowTouch) return true;
    return (typeof navigator !== 'undefined' && (navigator.maxTouchPoints > 0 || 'ontouchstart' in window));
  }
}
