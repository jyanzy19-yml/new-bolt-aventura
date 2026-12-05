import { COSMETICS, getCosmeticById } from '../gameplay/player/Cosmetics.js';
import { CAMPAIGN_WORLDS, ALL_LEVELS } from '../levels/LevelRegistry.js';
import {
  WORLD_UI_PROFILES,
  getWorldUiProfile,
} from './MenuVisuals.js';
import { buildExpeditionsHtml, buildEquipmentHtml, buildEncyclopediaHtml } from './HubScreens.js';
import { buildEcosHubOverviewHtml, buildEcosQuestsAndNpcsHtml, buildEcosRelicsAndMarketHtml, buildExtrasHtml } from './EcosExpansionViews.js';
import { renderUiIcon, renderFragmentGemsBar, renderNexoPortrait, renderWorldEmblem } from './MenuVisuals.js';
import { MENU_TRANSITIONS, applyMenuTransition } from './MenuTransitions.js';
import { buildArsenalHangarHtml, buildBossArenaHtml, buildTrophiesAndStatsHtml, buildArtGalleryHtml, buildTrainingRoomHtml } from './UltimateMenuViews.js';
import { MenuNavigator } from './MenuNavigator.js';
import { NotificationCenter } from './NotificationCenter.js';
import { buildStageMapHtml } from './StageMapView.js';
import { buildTutorialGuideHtml, TUTORIAL_TOPICS_9 } from './TutorialOverlayView.js';
import { buildPhotoModeHtml, PHOTO_FILTERS, captureMainCanvasSnapshot } from './PhotoModeOverlay.js';
import { buildUniverseClearedHtml, buildDimensionalTerminalHtml } from './DimensionalArchiveViews.js';
import { getMenuThemeById, getNexoMenuGreeting, computeMenuBadges, JUKEBOX_TRACKS, FRAGMENT_ORDER_7 } from '../systems/ExtrasCatalog.js';
import { DIMENSIONAL_MARKET_ITEMS } from '../systems/RelicAndMarketCatalog.js';
import { SIDE_QUESTS_14 } from '../systems/SideQuestCatalog.js';
import { WorldSelectScreen } from './WorldSelectScreen.js';
import { PuzzleModal } from './PuzzleModal.js';
import { buildSaveSlotsHtml, buildWeaponShopHtml } from './SlotAndShopScreens.js';
import { buildDarkFantasyShopHtml } from './DarkFantasyShopModal.js';
import { isQaModeAvailable, buildSettingsHtml, buildPauseHtml, buildVictoryHtml, buildDefeatHtml, buildCreditsHtml, buildConfirmModalHtml } from './SettingsAndUtilityViews.js';
import { HudController } from './HudController.js';

const SKIN_PREVIEW_MOVEMENTS = Object.freeze([
  { id: 'idle',        label: 'Repouso',       row: 0,  cols: [0, 1, 2, 3, 4, 5],       fps: 6 },
  { id: 'run',         label: 'Correr',        row: 1,  cols: [1, 2, 3, 4, 5, 6], fps: 14 },
  { id: 'run_shoot',   label: 'Correr Atir.',  row: 2,  cols: [1, 2, 3, 4, 5, 6], fps: 14 },
  { id: 'jump',        label: 'Pulo',          row: 3,  cols: [0, 1, 2, 3, 4],          fps: 11 },
  { id: 'double_jump', label: 'Pulo Duplo',    row: 4,  cols: [0, 1, 2, 3, 4, 5],       fps: 13 },
  { id: 'fall',        label: 'Queda',         row: 5,  cols: [0, 1, 2, 3],             fps: 9 },
  { id: 'land',        label: 'Aterrissar',    row: 6,  cols: [0, 1, 2, 3],             fps: 10 },
  { id: 'air_control', label: 'Contr. Aéreo',  row: 7,  cols: [0, 1, 2, 3],             fps: 8 },
  { id: 'dash',        label: 'Dash',          row: 8,  cols: [0, 1, 2, 3, 4],          fps: 15 },
  { id: 'wall_jump',   label: 'Wall Jump',     row: 9,  cols: [0, 1, 2, 3, 4, 5],       fps: 10 },
  { id: 'victory',     label: 'Vitória',       row: 10, cols: [4, 5],                   fps: 5 }
]);

export class UIManager {
  constructor(dom, actions) {
    this.dom = dom;
    this.actions = actions;
    this.hud = new HudController(dom, actions);
    this.navigator = new MenuNavigator({ onCue: (cue) => this.actions.onUiClick?.(cue) });
    this.notifications = new NotificationCenter({ onCue: (cue) => this.actions.onUiClick?.(cue) });
    this._photoFilterId = 'none';
    this._photoShowFrame = true;
    this._lastActionAt = 0;
    this._selectedWorldId = 'W1';
    this._inspectedSkinId = null;
    this._skinPreviewMoveId = 'run';
    this._skinPedestalTheme = 'holo';
    this._skinShowNexo = true;
    this._jukeboxPlayingId = null;
    this._ecosWorldFilter = 'ALL';
    this._menuRaf = null;
    this._hangarRaf = null;
    this._demoIdleTimer = null;
    this._demoActive = false;
    this._inspectedFragWorldId = null;
    this._skinPreviewRaf = null;
    this._skinPreviewImgCache = new Map();
    this._encyclopediaTab = 'chronicles';
    this._encyclopediaReturnTo = 'menu';
    this._selectedMenuIndex = 0;
    this._activeScreenType = 'none';

    this.puzzleModal = new PuzzleModal({
      onUiClick: (cue) => this.actions.onUiClick?.(cue || 'ui'),
      onSolved: (puzzle) => this.actions.onPuzzleSolved?.(puzzle),
      onClose: () => this.actions.onPuzzleClosed?.()
    });

    this.worldSelectScreen = new WorldSelectScreen({
      getAssets: () => this.actions.getAssets?.(),
      onUiSound: (cue) => this.actions.onUiClick?.(cue || 'ui'),
      onShowToast: (msg, ms) => this.showToast(msg, ms),
      onBackToMenu: () => this.actions.onReturnToMenu?.(),
      onStartLevel: (id) => this._guardedCall(() => this.actions.onStartLevel?.(id)),
      onTalkHubNpc: () => this.actions.onTalkHubNpc?.()
    });
  }

  setHudVisible(visible) { this.hud.setHudVisible(visible); }
  setTouchVisible(visible) { this.hud.setTouchVisible(visible); }
  showLoading(message, opts) { this.hud.showLoading(message, opts); }
  showLoadingError(message) { this.hud.showLoadingError(message); }
  setLoadingProgress(ratio, label) { this.hud.setLoadingProgress(ratio, label); }
  hideLoading() { this.hud.hideLoading(); }
  showToast(message, durationMs) { this.hud.showToast(message, durationMs); }
  notifyUnlock(payload) { return this.notifications.enqueue(payload); }
  updateOrientationGuard(isLandscape) { this.hud.updateOrientationGuard(isLandscape); }
  updateHud(payload) { this.hud.updateHud(payload); }

  hideScreens() {
    this._activeScreenType = 'none';
    this._stopSkinPreviewLoop();
    this.worldSelectScreen?.unmount();
    this.dom.screenLayer?.classList.remove('main-menu-mode', 'world-select-mode');
    this.dom.screenLayer?.classList.add('hidden');
    if (this.dom.screenLayer) this.dom.screenLayer.innerHTML = '';
  }

  // ---------------------------------------------------------------------------
  // 1. MENU PRINCIPAL (Referência Visual 16:9: BOLT · AVENTURA + 8 Botões)
  // ---------------------------------------------------------------------------
  renderMainMenu(progress, { hasAnySave = null, settings = null } = {}) {
    this._activeScreenType = 'main_menu';
    const stValues = settings || this.actions.getSettings?.() || {};
    const theme = getMenuThemeById(stValues.menuTheme || 'diorama_refugio');
    const hasSave = hasAnySave !== null ? Boolean(hasAnySave) : progress.hasSavedCampaign();
    const completed = (progress.state.completed_level_ids || []).filter((id) => /^W[1-7]-L(?:[1-9]|1[0-2])$/.test(id)).length;
    const totalCampaignLevels = CAMPAIGN_WORLDS.reduce((acc, w) => acc + w.levels.length, 0);
    const totalLevels = ALL_LEVELS.length;
    const campaignPct = Math.min(100, Math.round(((progress.state.completed_level_ids || []).length / Math.max(1, totalLevels)) * 100));
    const fragsCount = (progress.state.fragments || []).length;
    const badges = computeMenuBadges(progress.state, SIDE_QUESTS_14);
    const greeting = getNexoMenuGreeting(progress.state);
    const lastWorldId = (progress.state.current_level_id || 'W1-L1').split('-')[0] || 'W1';
    const lastWorldMeta = FRAGMENT_ORDER_7.find((f) => f.worldId === lastWorldId) || FRAGMENT_ORDER_7[0];
    const resumeSummary = hasSave ? `SLOT 0${progress.activeSlotId || 1} · ${progress.state.current_level_id || 'W1-L1'} · ${fragsCount}/7` : '';
    const fragStageCls = fragsCount >= 7 ? 'is-frags-full' : (fragsCount >= 4 ? 'is-frags-mid' : 'is-frags-start');
    this._selectedMenuIndex = hasSave ? 0 : 1;

    const dioramaLayersHtml = theme.isDiorama ? `
      <div class="refugio-diorama-layers" aria-hidden="true">
        <div class="refugio-layer refugio-layer-sky"></div>
        <div class="refugio-layer refugio-layer-horizon"></div>
        <div class="refugio-layer refugio-layer-foreground"></div>
      </div>
    ` : '';

    this._mountScreen(`
      <div id="refugio-menu-stage" class="main-menu-stage main-menu-png-stage menu-rc92-overhaul menu-rc93-alive menu-rc94-refugio ${fragStageCls} ${stValues.reduceEffects ? 'is-reduced-fx' : ''}" style="--world-glow:${lastWorldMeta.color};${theme.isDiorama ? '' : `background-image:url('${theme.src}')`}">
        ${dioramaLayersHtml}
        <canvas id="menu-diorama-actors" class="refugio-actors-canvas" width="960" height="540" aria-hidden="true"></canvas>

        <div class="menu-top-left-status hud-mono">
          ${renderWorldEmblem(lastWorldMeta.col, 24)}
          <span>REFÚGIO · ÚLTIMO: ${lastWorldMeta.worldName.toUpperCase()}</span>
        </div>

        <div class="menu-top-right-controls">
          <button id="menu-quick-mute" class="bolt-mini-pill" type="button" title="Alternar Áudio" aria-label="Alternar Áudio">${renderUiIcon(stValues.muted ? 'mute' : 'sound', 16)}</button>
          <button id="menu-quick-credits" class="bolt-mini-pill" type="button" title="Créditos Oficiais">${renderUiIcon('star', 14)} Créditos</button>
        </div>

        <header class="menu-logo-header">
          <div class="menu-logo-shine-wrap">
            <img src="./assets/ui/menu/menu_logo.png" alt="BOLT AVENTURA — Sete Universos. Sete Fragmentos. Uma Última Esperança." class="menu-hero-logo-img" draggable="false" />
          </div>
          ${renderFragmentGemsBar(progress.state.fragments || [], { interactive: true })}
          <div id="menu-frag-popover" class="menu-frag-popover hidden" role="status"></div>
        </header>

        <div class="menu-nexo-companion menu-rc94-nexo" aria-live="polite">
          ${renderNexoPortrait(greeting.mood, 38)}
          <div id="menu-nexo-text" class="menu-nexo-bubble">${greeting.text}</div>
        </div>

        <div id="menu-demo-banner" class="menu-demo-banner hidden hud-mono">
          ${renderUiIcon('cinema', 14)} MODO DEMONSTRAÇÃO · TOQUE OU PRESSIONE QUALQUER TECLA PARA RETOMAR
        </div>

        <div class="menu-columns-grid">
          <nav class="menu-side-col menu-side-left" aria-label="Atalhos da Campanha">
            <button id="menu-achievements" class="menu-png-btn menu-png-left menu-btn-conquistas" type="button" aria-label="Sala de Troféus e Conquistas ${completed} de ${totalCampaignLevels}">
              <span class="sr-only">CONQUISTAS</span>
              <span class="menu-btn-counter hud-mono">${completed}/${totalCampaignLevels}</span>
            </button>
            <button id="menu-archive" class="menu-png-btn menu-png-left menu-btn-historia" type="button" aria-label="Museu, Memórias e Bestiário"><span class="sr-only">HISTÓRIA · REGISTROS</span></button>
            <button id="menu-progress" class="menu-png-btn menu-png-left menu-btn-progresso" type="button" aria-label="Progresso ${campaignPct}% e Missões">
              <span class="sr-only">PROGRESSO</span>
              <span class="menu-btn-counter hud-mono">${campaignPct}%</span>
              ${badges.claimableQuests > 0 ? `<span class="menu-smart-badge hud-mono">${badges.claimableQuests}</span>` : ''}
            </button>
            <button id="menu-settings" class="menu-png-btn menu-png-left menu-btn-configuracoes" type="button" aria-label="Configurações de Áudio, Gráfico e Controles"><span class="sr-only">CONFIGURAÇÕES</span></button>
          </nav>

          <nav class="menu-side-col menu-side-right" aria-label="Menu Principal">
            <button id="menu-continue" class="menu-png-btn menu-png-right menu-btn-continue ${hasSave ? 'is-selected' : 'is-disabled-look'}" type="button" ${hasSave ? '' : 'disabled'} aria-label="Continuar a aventura">
              <span class="sr-only">CONTINUE</span>
              ${hasSave ? `<span class="menu-continue-resume-pill hud-mono">${resumeSummary}</span>` : ''}
            </button>
            <button id="menu-new-game" class="menu-png-btn menu-png-right menu-btn-novo-jogo ${!hasSave ? 'is-selected' : ''}" type="button" aria-label="Novo Jogo"><span class="sr-only">NOVO JOGO</span></button>
            <button id="menu-cosmetics" class="menu-png-btn menu-png-right menu-btn-skins" type="button" aria-label="Personalização e Skins">
              <span class="sr-only">SKINS</span>
              ${badges.newSkins > 0 ? '<span class="menu-smart-badge is-gold hud-mono">NOVO</span>' : ''}
            </button>
            <button id="menu-shop" class="menu-png-btn menu-png-right menu-btn-loja" type="button" aria-label="Arsenal e Loja">
              <span class="sr-only">LOJA</span>
              ${badges.canAffordShop ? '<span class="menu-smart-badge is-emerald hud-mono">◈</span>' : ''}
            </button>
          </nav>
        </div>

        <nav class="menu-quick-dock" aria-label="Acesso Rápido do Refúgio">
          <button id="dock-stages" class="bolt-dock-btn" type="button">${renderUiIcon('starmap', 15)} Fases</button>
          <button id="dock-arsenal" class="bolt-dock-btn" type="button">${renderUiIcon('weapon', 15)} Arsenal</button>
          <button id="dock-museum" class="bolt-dock-btn" type="button">${renderUiIcon('museum', 15)} Museu</button>
          <button id="dock-bosses" class="bolt-dock-btn" type="button">${renderUiIcon('skull', 15)} Chefes</button>
          <button id="dock-extras" class="bolt-dock-btn" type="button">${renderUiIcon('jukebox', 15)} Jukebox</button>
          <button id="dock-terminal" class="bolt-dock-btn" type="button">${renderUiIcon('compass', 15)} Terminal</button>
          <button id="dock-gallery" class="bolt-dock-btn" type="button">${renderUiIcon('palette', 15)} Galeria</button>
          <button id="dock-tutorial" class="bolt-dock-btn" type="button">${renderUiIcon('gamepad', 15)} Guia</button>
        </nav>
      </div>
    `, { fullBleedMain: true, transition: MENU_TRANSITIONS.DIMENSIONAL_DISSOLVE, accentColor: lastWorldMeta.color });

    this._bind('menu-continue', () => this.actions.onContinue());
    this._bind('menu-new-game', () => this.actions.onOpenNewGameSlots());
    this._bind('menu-cosmetics', () => this.actions.onOpenCosmetics());
    this._bind('menu-shop', () => this.renderArsenalHangar(progress, 'weapons', 'pistol', 'menu'));
    this._bind('menu-achievements', () => this.renderTrophiesAndStats(progress, 'trophies', 'menu'));
    this._bind('menu-archive', () => this.actions.onOpenArchive('chronicles'));
    this._bind('menu-progress', () => this.renderTrophiesAndStats(progress, 'journal', 'menu'));
    this._bind('menu-settings', () => this.actions.onOpenSettings('menu'));
    this._bind('menu-quick-mute', () => { this.actions.onToggleMute?.(); this.renderMainMenu(progress, { hasAnySave: hasSave }); });
    this._bind('menu-quick-credits', () => this.actions.onOpenCredits?.());
    this._bind('dock-stages', () => this.actions.onOpenWorldSelect?.());
    this._bind('dock-arsenal', () => this.renderArsenalHangar(progress, 'weapons', 'pistol', 'menu'));
    this._bind('dock-museum', () => this.actions.onOpenArchive('museum'));
    this._bind('dock-bosses', () => this.renderBossArena(progress, 'all', 'menu'));
    this._bind('dock-extras', () => this.renderExtras(progress, stValues, 'jukebox', 'menu'));
    this._bind('dock-terminal', () => this.renderDimensionalTerminal(progress, 'terminal', 'menu'));
    this._bind('dock-gallery', () => this.renderArtGallery(progress, null, 'menu'));
    this._bind('dock-tutorial', () => this.renderTutorialGuide(progress, 'move', 'menu'));
    this.navigator.reset('main_menu', () => this.renderMainMenu(progress, { hasAnySave: hasSave }));

    this.dom.screenLayer?.querySelectorAll('[data-inspect-frag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.actions.onUiClick?.();
        const wid = btn.getAttribute('data-inspect-frag');
        const info = FRAGMENT_ORDER_7.find((f) => f.worldId === wid);
        const pop = document.getElementById('menu-frag-popover');
        if (!info || !pop) return;
        const owned = (progress.state.fragments || []).includes(info.id);
        pop.innerHTML = `<strong style="color:${info.color}">${info.worldId} · ${info.worldName}</strong> — Fragmento da ${info.name}: <em>${owned ? 'Sincronizado ✓' : 'Aguardando Recuperação'}</em>`;
        pop.classList.remove('hidden');
      });
    });

    this._startMenuDioramaLoop(progress, stValues);

    // Feedback tátil instantâneo em dispositivos Android touch
    this.dom.screenLayer?.querySelectorAll('.menu-png-btn').forEach((btn) => {
      btn.addEventListener('pointerdown', () => { if (!btn.disabled) btn.classList.add('is-pressed'); });
      const release = () => btn.classList.remove('is-pressed');
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('pointerleave', release);
    });
  }

  // ---------------------------------------------------------------------------
  // 1B. SELEÇÃO DE SLOTS DE CAMPANHA (SLOT 01 / SLOT 02 / SLOT 03) & LOJA
  // ---------------------------------------------------------------------------
  renderSaveSlots(summaries, mode = 'new_game') {
    this._activeScreenType = 'save_slots';
    this._mountScreen(buildSaveSlotsHtml(summaries, mode), { fullBleedMain: true });
    this._bind('btn-slots-back', () => this.actions.onReturnToMenu());
    this.dom.screenLayer?.querySelectorAll('[data-pick-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const slotId = Number(btn.getAttribute('data-pick-slot')) || 1;
        const occupied = btn.getAttribute('data-slot-occupied') === '1';
        this.actions.onUiClick?.('ui_slot');
        if (mode === 'continue') {
          this.actions.onSelectContinueSlot?.(slotId);
          return;
        }
        const summary = summaries.find((s) => s.slotId === slotId);
        if (occupied) {
          this.renderConfirmModal({
            title: `Substituir Campanha do SLOT 0${slotId}?`,
            message: `O SLOT 0${slotId} possui uma campanha em ${summary?.currentLevelId || 'andamento'} (${summary?.fragmentsCount || 0}/7 fragmentos, ◈ ${summary?.crystals || 0} cristais). Criar uma nova campanha substituirá permanentemente este slot.`,
            confirmId: 'btn-confirm-new',
            cancelId: 'btn-cancel-new',
            confirmLabel: `Substituir SLOT 0${slotId}`,
            danger: true,
            onCancel: () => this.renderSaveSlots(summaries, 'new_game'),
            onConfirm: () => this.actions.onNewGame(slotId)
          });
        } else {
          this.renderConfirmModal({
            title: `Iniciar Campanha no SLOT 0${slotId}?`,
            message: `Uma nova campanha independente será iniciada no SLOT 0${slotId}, começando pela abertura cinematográfica e pelo tutorial em Cybercore.`,
            confirmId: 'btn-confirm-new',
            cancelId: 'btn-cancel-new',
            confirmLabel: `Criar no SLOT 0${slotId}`,
            danger: false,
            onCancel: () => this.renderSaveSlots(summaries, 'new_game'),
            onConfirm: () => this.actions.onNewGame(slotId)
          });
        }
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-export-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = Number(btn.getAttribute('data-export-slot'));
        if (sid) this.actions.onExportSaveSlot?.(sid);
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-delete-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slotId = Number(btn.getAttribute('data-delete-slot')) || 1;
        const summary = summaries.find((s) => s.slotId === slotId);
        this.actions.onUiClick?.('ui_cancel');
        this.renderConfirmModal({
          title: `Apagar Campanha do SLOT 0${slotId}?`,
          message: `Os dados salvos do SLOT 0${slotId} (${summary?.currentLevelId || 'campanha'}, ${summary?.fragmentsCount || 0}/7 fragmentos, ◈ ${summary?.crystals || 0} cristais) serão removidos permanentemente. Os demais slots permanecerão intactos.`,
          confirmId: 'btn-confirm-delete-slot',
          cancelId: 'btn-cancel-delete-slot',
          confirmLabel: `Apagar SLOT 0${slotId}`,
          danger: true,
          onCancel: () => this.renderSaveSlots(summaries, mode),
          onConfirm: () => this.actions.onDeleteSaveSlot?.(slotId, mode)
        });
      });
    });
  }

  renderDarkFantasyShop(progress, opts = {}) {
    this._activeScreenType = 'df_shop'; this._mountScreen(buildDarkFantasyShopHtml(progress, opts), { fullBleedMain: true });
    this._bind('btn-df-shop-close', () => this.actions.onCloseDarkFantasyShop?.());
    this.dom.screenLayer?.querySelectorAll('[data-df-buy]').forEach((btn) => { btn.addEventListener('click', () => { if (!btn.disabled) this.actions.onBuyDarkFantasyItem?.(btn.getAttribute('data-df-buy')); }); });
    this.dom.screenLayer?.querySelectorAll('[data-df-use]').forEach((btn) => { btn.addEventListener('click', () => { if (!btn.disabled) this.actions.onUseDarkFantasyItem?.(btn.getAttribute('data-df-use')); }); });
  }

  renderWeaponShop(progress) {
    this._activeScreenType = 'weapon_shop';
    this._mountScreen(buildWeaponShopHtml(progress), { fullBleedMain: true });
    this._bind('btn-shop-back', () => this.actions.onReturnToMenu());
    this.dom.screenLayer?.querySelectorAll('[data-shop-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const upgId = btn.getAttribute('data-shop-buy');
        if (!upgId) return;
        this.actions.onUiClick?.();
        this.renderConfirmModal({
          title: 'Confirmar Melhoria de Arma?',
          message: 'Os Cristais serão descontados apenas do slot de campanha atual e o aprimoramento será salvo imediatamente.',
          confirmId: 'btn-confirm-shop-buy',
          cancelId: 'btn-cancel-shop-buy',
          confirmLabel: 'Confirmar Compra',
          danger: false,
          onCancel: () => this.renderWeaponShop(progress),
          onConfirm: async () => {
            await this.actions.onPurchaseUpgrade?.(upgId);
            this.renderWeaponShop(progress);
          }
        });
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 2 & 3. SELEÇÃO DE MUNDOS (7 Universos com Identidade Própria) E FASES (6/Mundo)
  // ---------------------------------------------------------------------------
  renderLevelSelect(progress, settings, selectedWorldId = null) {
    this._activeScreenType = 'world_select';
    if (selectedWorldId && WORLD_UI_PROFILES[selectedWorldId]) {
      this._selectedWorldId = selectedWorldId;
    }

    this.worldSelectScreen.callbacks.onEnterWorld = (wid) => {
      this._selectedWorldId = wid;
      this.renderWorldStages(wid, progress, settings);
    };
    this.worldSelectScreen.callbacks.onOpenExpeditions = () => this.renderExpeditions(progress, settings);
    this.worldSelectScreen.callbacks.onOpenEquipment = () => this.renderEquipment(progress, settings);
    this.worldSelectScreen.callbacks.onOpenEncyclopedia = () => this.renderArchive(progress, 'chronicles', null, 'hub', settings);
    this.worldSelectScreen.callbacks.onOpenSkins = () => this.actions.onOpenCosmetics({ returnTo: 'hub' });

    this.worldSelectScreen.mount(this.dom.screenLayer, progress, settings, this._selectedWorldId || 'W1');
  }

  renderEcosView(progress, settings, view = 'hub', subTab = 'quests', worldFilter = null) {
    this._activeScreenType = `ecos_${view}`;
    if (worldFilter) this._ecosWorldFilter = worldFilter;
    let html = '';
    if (view === 'quests' || view === 'npcs') {
      html = buildEcosQuestsAndNpcsHtml(progress, view === 'npcs' ? 'npcs' : subTab, this._ecosWorldFilter);
    } else if (view === 'relics' || view === 'market') {
      html = buildEcosRelicsAndMarketHtml(progress, view === 'market' ? 'market' : subTab, this._ecosWorldFilter);
    } else {
      html = buildEcosHubOverviewHtml(progress);
    }
    this._mountScreen(html, { fullBleedMain: true });
    this._bind('btn-back-ecos-hub', () => this.renderLevelSelect(progress, settings));
    this.dom.screenLayer?.querySelectorAll('[data-start-ecos-level]').forEach((btn) => {
      btn.addEventListener('click', () => { const lid = btn.getAttribute('data-start-ecos-level'); if (lid) this._guardedCall(() => this.actions.onStartLevel?.(lid)); });
    });
    this.dom.screenLayer?.querySelectorAll('[data-ecos-sub]').forEach((btn) => {
      btn.addEventListener('click', () => { const nextSub = btn.getAttribute('data-ecos-sub'); this.renderEcosView(progress, settings, view, nextSub, this._ecosWorldFilter); });
    });
    this.dom.screenLayer?.querySelectorAll('[data-ecos-world]').forEach((btn) => {
      btn.addEventListener('click', () => { const wf = btn.getAttribute('data-ecos-world') || 'ALL'; this.renderEcosView(progress, settings, view, subTab, wf); });
    });
    this.dom.screenLayer?.querySelectorAll('[data-claim-ecos-quest]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const qId = btn.getAttribute('data-claim-ecos-quest');
        const q = SIDE_QUESTS_14.find((x) => x.id === qId);
        if (q && q.isCompleted(progress.state) && progress.completeSideQuest?.(q.id, q.reward)) {
          await progress.persist?.();
          this.showToast(`★ Missão Concluída: ${q.title} (+${q.reward.crystals} ◈)!`, 2600);
          this.renderEcosView(progress, settings, 'quests', 'quests');
        }
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-buy-ecos-mkt]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const itemId = btn.getAttribute('data-buy-ecos-mkt');
        const item = DIMENSIONAL_MARKET_ITEMS.find((x) => x.id === itemId);
        if (item && progress.purchaseMarketItem?.(item)) {
          await progress.persist?.();
          this.showToast(`Adquirido: ${item.name}!`, 2200);
          this.renderEcosView(progress, settings, 'market', 'market');
        }
      });
    });
  }

  renderExtras(progress, settings, activeSub = 'jukebox', returnTo = 'hub') {
    this._activeScreenType = 'extras';
    this._mountScreen(buildExtrasHtml(progress, activeSub, this._jukeboxPlayingId), { fullBleedMain: true });
    this._bind('btn-back-extras', () => {
      if (this._jukeboxPlayingId) { this._jukeboxPlayingId = null; this.actions.onStopJukeboxTrack?.(); }
      if (returnTo === 'hub' && settings) this.renderLevelSelect(progress, settings);
      else this.actions.onReturnToMenu?.();
    });
    this.dom.screenLayer?.querySelectorAll('[data-extras-sub]').forEach((btn) => {
      btn.addEventListener('click', () => { this.actions.onUiClick?.(); this.renderExtras(progress, settings, btn.getAttribute('data-extras-sub') || 'jukebox', returnTo); });
    });
    this.dom.screenLayer?.querySelectorAll('[data-play-jukebox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-play-jukebox');
        const trk = JUKEBOX_TRACKS.find((t) => t.id === tid);
        if (!trk) return;
        if (this._jukeboxPlayingId === tid) { this._jukeboxPlayingId = null; this.actions.onStopJukeboxTrack?.(); }
        else { this._jukeboxPlayingId = tid; this.actions.onPlayJukeboxTrack?.(trk); }
        this.renderExtras(progress, settings, 'jukebox', returnTo);
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-replay-cutscene]').forEach((btn) => {
      btn.addEventListener('click', () => { const key = btn.getAttribute('data-replay-cutscene'); if (key) this._guardedCall(() => this.actions.onReplayCutscene?.(key)); });
    });
  }

  renderExpeditions(progress, settings) {
    this._activeScreenType = 'expeditions';
    this._mountScreen(buildExpeditionsHtml(progress), { fullBleedMain: true });
    this._bind('btn-back-hub', () => this.renderLevelSelect(progress, settings));
    this._bind('hub-open-ecos-hub', () => this.renderEcosView(progress, settings, 'hub'));
    this._bind('hub-open-quests', () => this.renderEcosView(progress, settings, 'quests'));
    this._bind('hub-open-relics', () => this.renderEcosView(progress, settings, 'relics'));
    this._bind('hub-open-hangar', () => this.renderArsenalHangar(progress, 'weapons', 'pistol', 'hub', settings));
    this._bind('hub-open-boss-arena', () => this.renderBossArena(progress, 'all', 'hub', settings));
    this._bind('hub-open-trophies', () => this.renderTrophiesAndStats(progress, 'trophies', 'hub', settings));
    this._bind('hub-open-extras', () => this.renderExtras(progress, settings, 'jukebox', 'hub'));
    this._bind('hub-open-gallery', () => this.renderArtGallery(progress, null, 'hub', settings));
    this._bind('hub-open-training', () => this.renderTrainingRoom(progress, 'hub', settings));
  }

  renderEquipment(progress, settings) {
    this._activeScreenType = 'equipment';
    this._mountScreen(buildEquipmentHtml(progress), { fullBleedMain: true });
    this._bind('btn-back-hub', () => this.renderLevelSelect(progress, settings));
    this.dom.screenLayer?.querySelectorAll('[data-select-nexo-ab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const abId = btn.getAttribute('data-select-nexo-ab');
        if (abId) {
          this.actions.onUiClick?.();
          this.actions.onSelectNexoAbility?.(abId);
          this.renderEquipment(progress, settings);
        }
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-buy-upgrade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const upgId = btn.getAttribute('data-buy-upgrade');
        if (upgId) {
          this.actions.onUiClick?.();
          this.actions.onPurchaseUpgrade?.(upgId);
          this.renderEquipment(progress, settings);
        }
      });
    });
  }

  openWorldPuzzle(worldId, alreadySolved = false) {
    this._activeScreenType = 'puzzle';
    this.puzzleModal.open(this.dom.screenLayer, worldId, alreadySolved);
  }

  renderWorldStages(worldId, progress, settings, selectedLevelId = null) {
    this._activeScreenType = 'stage_select';
    const activeWorld = CAMPAIGN_WORLDS.find((w) => w.id === worldId) || CAMPAIGN_WORLDS[0];
    this._selectedWorldId = activeWorld.id;
    const profMap = getWorldUiProfile(activeWorld.id);
    this._mountScreen(buildStageMapHtml(activeWorld, progress, selectedLevelId), {
      fullBleedMain: true,
      transition: MENU_TRANSITIONS.PORTAL_WARP,
      accentColor: profMap.primary
    });
    this._bind('btn-back-worlds', () => this.actions.onOpenLevelSelect());
    this.dom.screenLayer?.querySelectorAll('[data-map-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const lid = btn.getAttribute('data-map-select');
        if (!lid) return;
        this.actions.onUiClick?.('tab');
        if (lid === selectedLevelId) {
          this._guardedCall(() => this.actions.onStartLevel(lid));
        } else {
          this.renderWorldStages(activeWorld.id, progress, settings, lid);
        }
      });
    });
    this._bind('btn-launch-selected-stage', () => {
      const btn = document.getElementById('btn-launch-selected-stage');
      const lid = btn?.getAttribute('data-launch-level');
      if (lid && !btn.disabled) {
        this.actions.onUiClick?.('portal');
        this.actions.onStartLevel(lid);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 4. CONFIGURAÇÕES (Volume Geral, Música, SFX, Escala, Opacidade, Lado, Vibração, Qualidade)
  // ---------------------------------------------------------------------------
  renderSettings(settings, returnTo = 'menu', { qaAvailable = null, allContentUnlocked = null } = {}) {
    this._activeScreenType = 'settings';
    const showQa = isQaModeAvailable(qaAvailable);
    const unlockedAll = allContentUnlocked !== null
      ? Boolean(allContentUnlocked)
      : Boolean(this.actions.isAllContentUnlocked?.());
    this._mountScreen(buildSettingsHtml(settings, { qaAvailable: showQa, allContentUnlocked: unlockedAll }), { fullBleedMain: true });

    const setFill = (el) => {
      if (!el) return;
      const min = parseFloat(el.min || '0');
      const max = parseFloat(el.max || '1');
      const val = parseFloat(el.value || '0');
      const pct = Math.max(0, Math.min(100, Math.round(((val - min) / Math.max(0.0001, max - min)) * 100)));
      el.style.setProperty('--fill-pct', `${pct}%`);
    };

    const emitChange = () => {
      const mEl = document.getElementById('set-master');
      const muEl = document.getElementById('set-music');
      const sEl = document.getElementById('set-sfx');
      const vEl = document.getElementById('set-voice');
      const tsEl = document.getElementById('set-touch-scale');
      const toEl = document.getElementById('set-touch-opacity');
      [mEl, muEl, sEl, vEl, tsEl, toEl].forEach(setFill);

      const master = parseFloat(mEl?.value ?? 0.75);
      const music = parseFloat(muEl?.value ?? 0.55);
      const sfx = parseFloat(sEl?.value ?? 0.85);
      const voice = parseFloat(vEl?.value ?? 0.80);
      const tScale = parseFloat(tsEl?.value ?? 1.0);
      const tOp = parseFloat(toEl?.value ?? 0.64);
      const qVal = document.getElementById('set-graphics-quality')?.value || 'ultra';
      const dprMap = { low: 1.0, medium: 1.25, high: 1.5, ultra: 2.0 };

      const lblM = document.getElementById('lbl-master');
      if (lblM) lblM.textContent = `${Math.round(master * 100)}%`;
      const lblMu = document.getElementById('lbl-music');
      if (lblMu) lblMu.textContent = `${Math.round(music * 100)}%`;
      const lblS = document.getElementById('lbl-sfx');
      if (lblS) lblS.textContent = `${Math.round(sfx * 100)}%`;
      const lblV = document.getElementById('lbl-voice');
      if (lblV) lblV.textContent = `${Math.round(voice * 100)}%`;
      const lblTs = document.getElementById('lbl-touch-scale');
      if (lblTs) lblTs.textContent = `${tScale.toFixed(2)}x`;
      const lblTo = document.getElementById('lbl-touch-opacity');
      if (lblTo) lblTo.textContent = `${Math.round(tOp * 100)}%`;

      const qaEl = document.getElementById('set-qa-unlock');
      const patch = {
        masterVolume: master,
        musicVolume: music,
        sfxVolume: sfx,
        voiceVolume: voice,
        muted: Boolean(document.getElementById('set-muted')?.checked),
        touchScale: tScale,
        touchOpacity: tOp,
        leftHandedTouch: document.getElementById('set-left-handed-select')?.value === 'left',
        graphicsQuality: qVal,
        maxDpr: dprMap[qVal] ?? 2.0,
        hapticsEnabled: Boolean(document.getElementById('set-haptics')?.checked),
        adaptiveQuality: Boolean(document.getElementById('set-adaptive')?.checked),
        reduceEffects: Boolean(document.getElementById('set-reduce-effects')?.checked),
        highContrastTelegraphs: Boolean(document.getElementById('set-high-contrast')?.checked),
        subtitlesEnabled: document.getElementById('set-subtitles') ? Boolean(document.getElementById('set-subtitles').checked) : true,
        uiScale: parseFloat(document.getElementById('set-ui-scale')?.value ?? settings.uiScale ?? 1.0),
        uiOpacity: parseFloat(document.getElementById('set-ui-opacity')?.value ?? settings.uiOpacity ?? 0.92),
        uiSfxVolume: parseFloat(document.getElementById('set-ui-sfx')?.value ?? settings.uiSfxVolume ?? 0.85),
        batterySaver30fps: Boolean(document.getElementById('set-battery-saver')?.checked),
        showPerfHud: Boolean(document.getElementById('set-perf')?.checked),
        menuTheme: document.getElementById('set-menu-theme')?.value || settings.menuTheme || 'diorama_refugio',
        ...(qaEl ? { qaUnlockAllLevels: qaEl.checked } : {})
      };
      this.actions.onSettingsChanged(patch);
    };

    ['set-master', 'set-music', 'set-sfx', 'set-voice', 'set-ui-sfx', 'set-touch-scale', 'set-touch-opacity', 'set-ui-scale', 'set-ui-opacity'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', emitChange);
    });
    ['set-master', 'set-music', 'set-sfx', 'set-voice', 'set-muted', 'set-touch-scale', 'set-touch-opacity', 'set-left-handed-select', 'set-haptics', 'set-adaptive', 'set-reduce-effects', 'set-high-contrast', 'set-battery-saver', 'set-graphics-quality', 'set-menu-theme', 'set-ui-sfx', 'set-ui-scale', 'set-ui-opacity', 'set-subtitles', 'set-perf', 'set-qa-unlock']
      .forEach((id) => document.getElementById(id)?.addEventListener('change', emitChange));

    this._bind('btn-test-haptics', () => {
      const btn = document.getElementById('btn-test-haptics');
      if (btn) {
        btn.classList.add('is-pulsing');
        setTimeout(() => btn.classList.remove('is-pulsing'), 260);
      }
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try { navigator.vibrate(100); } catch (_) { console.warn('[UIManager] Falha tratada:', _?.message || _); }
      }
      this.showToast('Vibração tátil testada (100 ms).', 1300);
    });

    this._bind('btn-open-customizer', () => this.actions.onOpenButtonCustomizer?.());

    this._bind('btn-unlock-all-content', () => {
      this.renderConfirmModal({
        title: unlockedAll ? 'Restaurar Conteúdo Completo?' : 'Liberar Todo o Conteúdo?',
        message: `Desbloqueia e salva imediatamente no slot atual: os ${CAMPAIGN_WORLDS.length} mundos, todas as ${CAMPAIGN_WORLDS.reduce((acc, w) => acc + w.levels.length, 0)} fases, a Batalha Final contra o Arquiteto e todas as ${COSMETICS.length} skins (incluindo a Unidade Infinita).`,
        confirmId: 'btn-confirm-unlock-all',
        confirmLabel: unlockedAll ? 'Restaurar Agora' : 'Liberar Mundos, Fases e Skins',
        danger: false,
        onCancel: () => this.renderSettings(this.actions.getSettings?.() || settings, returnTo, { qaAvailable: showQa }),
        onConfirm: async () => {
          await this.actions.onUnlockAllContent?.();
          this.renderSettings(this.actions.getSettings?.() || settings, returnTo, { qaAvailable: showQa, allContentUnlocked: true });
        }
      });
    });

    this._bind('btn-settings-reset', () => {
      this.renderConfirmModal({
        title: 'Restaurar Configurações Padrão?',
        message: 'Áudio, vozes, controles touch, lado destro/canhoto e qualidade gráfica voltarão ao padrão de fábrica.',
        confirmId: 'btn-confirm-reset-settings',
        confirmLabel: 'Restaurar Padrões',
        onCancel: () => this.renderSettings(this.actions.getSettings?.() || settings, returnTo, { qaAvailable: showQa }),
        onConfirm: () => {
          this.actions.onResetSettings?.();
          this.renderSettings(this.actions.getSettings?.() || settings, returnTo, { qaAvailable: showQa });
        }
      });
    });

    this._bind('btn-settings-back', () => {
      emitChange();
      const root = document.getElementById('settings-screen-root');
      const goBack = () => {
        if (returnTo === 'pause') this.actions.onReturnToPause();
        else this.actions.onReturnToMenu();
      };
      if (root) {
        root.classList.add('is-closing');
        setTimeout(goBack, 160);
      } else {
        goBack();
      }
    });
  }

  renderPauseMenu(level, runStats = {}) {
    this._activeScreenType = 'pause';
    this._mountScreen(buildPauseHtml(level, runStats), { fullBleedMain: true });

    this._bind('pause-resume', () => this.actions.onResumeFromPause());
    this._bind('pause-checkpoint', () => {
      this.renderConfirmModal({
        title: 'Voltar ao Último Checkpoint?',
        message: 'BOLT retornará ao último checkpoint ativado nesta fase com energia restaurada.',
        confirmId: 'btn-confirm-checkpoint',
        confirmLabel: 'Confirmar Checkpoint',
        danger: false,
        onCancel: () => this.renderPauseMenu(level, runStats),
        onConfirm: () => this.actions.onRespawnCheckpoint()
      });
    });
    this._bind('pause-restart', () => {
      this.renderConfirmModal({
        title: 'Reiniciar Fase desde o Início?',
        message: 'O tempo da tentativa atual e os checkpoints desta fase serão reiniciados.',
        confirmId: 'btn-confirm-restart',
        confirmLabel: 'Reiniciar Fase',
        onCancel: () => this.renderPauseMenu(level, runStats),
        onConfirm: () => this.actions.onRestartLevel()
      });
    });
    this._bind('pause-arsenal', () => this.actions.onOpenPauseArsenal?.());
    this._bind('pause-photo', () => this.renderPhotoMode(level, runStats));
    this._bind('pause-tutorial', () => this.actions.onOpenPauseTutorial?.());
    this._bind('pause-worlds', () => this.actions.onOpenWorldSelect?.());
    this._bind('pause-settings', () => this.actions.onOpenSettings('pause'));
    this._bind('pause-quick-mute', () => { this.actions.onToggleMute?.(); this.renderPauseMenu(level, { ...runStats, muted: !runStats.muted }); });
    this._bind('pause-exit', () => this.renderConfirmExit());
  }

  // ---------------------------------------------------------------------------
  // 6. GALERIA DE SKINS (9 Skins, Visualização do Personagem, Estados e Equipada)
  // ---------------------------------------------------------------------------
  _stopSkinPreviewLoop() {
    if (this._skinPreviewRaf !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this._skinPreviewRaf);
      this._skinPreviewRaf = null;
    }
  }

  _startSkinPreviewLoop(skinId, moveDef) {
    this._stopSkinPreviewLoop();
    const canvas = document.getElementById('skin-preview-canvas');
    const ctx = canvas?.getContext?.('2d');
    if (!canvas || !ctx) return;
    ctx.imageSmoothingEnabled = false;

    const getPreviewImage = () => {
      const fromLoader = this.actions.getAssets?.()?.getSkinSpritesheet?.(skinId);
      if (fromLoader) return fromLoader;
      if (this._skinPreviewImgCache.has(skinId)) return this._skinPreviewImgCache.get(skinId);
      if (typeof Image !== 'undefined') {
        const img = new Image();
        img.src = `./assets/sprites/skins/${skinId}.png`;
        this._skinPreviewImgCache.set(skinId, img);
        return img;
      }
      return null;
    };

    const img = getPreviewImage();
    const fw = 96;
    const fh = 128;
    const cols = moveDef.cols || [0];
    const fps = moveDef.fps || 10;
    const row = moveDef.row || 0;
    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();

    const drawFrame = (now) => {
      if (!document.getElementById('skin-preview-canvas')) {
        this._skinPreviewRaf = null;
        return;
      }
      const elapsed = Math.max(0, (now - t0) / 1000);
      const col = cols[Math.floor(elapsed * fps) % cols.length] ?? 0;
      ctx.clearRect(0, 0, fw, fh);
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, col * fw, row * fh, fw, fh, 0, 0, fw, fh);
      }
      if (typeof requestAnimationFrame === 'function') {
        this._skinPreviewRaf = requestAnimationFrame(drawFrame);
      }
    };

    if (typeof requestAnimationFrame === 'function') {
      this._skinPreviewRaf = requestAnimationFrame(drawFrame);
    } else {
      drawFrame(t0);
    }
  }

  renderCosmetics(progress, inspectedSkinId = null, { continueFlow = false, returnTo = 'menu' } = {}) {
    this._activeScreenType = 'cosmetics';
    const equippedId = progress.state.selected_cosmetic || 'bolt_original';
    const recentSet = new Set(progress.state.recently_unlocked_cosmetics || []);
    if (inspectedSkinId) this._inspectedSkinId = inspectedSkinId;
    if (!this._inspectedSkinId || !COSMETICS.some((s) => s.id === this._inspectedSkinId)) {
      this._inspectedSkinId = equippedId;
    }

    const activeSkin = getCosmeticById(this._inspectedSkinId);
    const activeUnlocked = progress.state.unlocked_cosmetics.includes(activeSkin.id);
    const activeEquipped = equippedId === activeSkin.id;
    const voiceInfo = this.actions.getSkinVoiceInfo?.(activeSkin.id) || { name: 'Voz Exclusiva', label: '“Hup!”' };
    const activeMove = SKIN_PREVIEW_MOVEMENTS.find((m) => m.id === this._skinPreviewMoveId) || SKIN_PREVIEW_MOVEMENTS[1];
    const slotNum = progress.activeSlotId || 1;

    const primaryPoseIds = ['idle', 'run', 'jump', 'dash', 'victory'];
    const poseIcons = {
      idle: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm-5 9a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v5h-2v-4h-6v4H7v-5Z"/></svg>',
      run: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3A7.3 7.3 0 0 0 19 13v-2a5.2 5.2 0 0 1-4.3-2.4l-1-1.6a2.1 2.1 0 0 0-1.7-1c-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7Z"/></svg>',
      jump: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 3 5 10h4v11h6V10h4l-7-7Z"/></svg>',
      dash: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M4 17l6-5-6-5v10Zm7 0 6-5-6-5v10Zm7-10h2v10h-2V7Z"/></svg>',
      victory: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 5h-2V3H7v2H5a2 2 0 0 0-2 2v1a5 5 0 0 0 4.3 4.9A5 5 0 0 0 11 15.9V19H8v2h8v-2h-3v-3.1a5 5 0 0 0 3.7-3A5 5 0 0 0 21 8V7a2 2 0 0 0-2-2Z"/></svg>'
    };

    const primaryPoseButtons = primaryPoseIds.map((pid) => {
      const m = SKIN_PREVIEW_MOVEMENTS.find((item) => item.id === pid);
      if (!m) return '';
      return `
        <button class="bolt-pose-btn ${activeMove.id === m.id ? 'active' : ''}" data-preview-move="${m.id}" type="button" title="${m.label}">
          <span class="bolt-pose-ico" aria-hidden="true">${poseIcons[pid] || '•'}</span>
          <span>${m.label}</span>
        </button>
      `;
    }).join('');

    const cards = COSMETICS.map((skin) => {
      const unlocked = progress.state.unlocked_cosmetics.includes(skin.id);
      const selected = equippedId === skin.id;
      const inspecting = activeSkin.id === skin.id;
      const isNew = recentSet.has(skin.id);
      const isLegendary = skin.id === 'skin_legendary_eternity';
      const displayName = isLegendary ? 'Unidade Infinita' : skin.name;
      const btnLabel = selected
        ? '✓ EQUIPADA'
        : (unlocked ? 'EQUIPAR' : (isLegendary ? '🔒 SECRETA' : '🔒 BLOQUEADA'));

      return `
        <div
          class="skin-card bolt-skin-card ${selected ? 'selected' : ''} ${inspecting ? 'is-inspecting' : ''} ${unlocked ? 'is-unlocked' : 'is-locked'} ${isLegendary ? 'is-legendary' : ''}"
          data-inspect-skin="${skin.id}"
        >
          ${isNew ? '<span class="bolt-skin-new-tag hud-mono">★ NOVA</span>' : ''}
          <div class="bolt-skin-card-name">${displayName}</div>
          <div class="bolt-skin-card-visual">
            <div
              class="bolt-skin-card-sprite ${unlocked ? '' : (isLegendary ? 'is-secret-silhouette' : 'is-locked-dim')}"
              style="background-image:url('./assets/sprites/skins/${skin.id}.png')"
              aria-hidden="true"
            ></div>
          </div>
          <button
            class="bolt-skin-card-btn ${selected ? 'is-equipped' : (unlocked ? 'is-ready' : (isLegendary ? 'is-secret' : 'is-locked'))}"
            data-skin-id="${skin.id}"
            type="button"
            ${unlocked ? '' : 'disabled'}
          >${btnLabel}</button>
        </div>
      `;
    }).join('');

    const stageBadgeText = activeEquipped
      ? '★ SKIN EQUIPADA'
      : (recentSet.has(activeSkin.id) ? '★ DESBLOQUEADA' : (activeUnlocked ? '✓ DISPONÍVEL' : '🔒 BLOQUEADA'));

    this._mountScreen(`
      <div class="bolt-holo-screen-backdrop bolt-skins-backdrop">
        <div class="bolt-chrome-top" aria-hidden="true">
          <div class="bolt-chrome-brand">
            <img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" />
            <div class="bolt-chrome-motto-pill">SETE UNIVERSOS. SETE FRAGMENTOS. UMA ÚLTIMA ESPERANÇA.</div>
          </div>
          <div class="bolt-chrome-right-tag">MAIS MUNDOS<br/>AGUARDAM</div>
        </div>

        <section class="bolt-menu-frame bolt-skins-frame" role="region" aria-label="Seleção de Skins de BOLT">
          <header class="bolt-skins-header">
            <div class="bolt-skins-head-left">
              <div class="bolt-skins-eyebrow hud-mono">
                ${continueFlow ? `SLOT 0${slotNum} · ESCOLHA SUA SKIN ANTES DE CONTINUAR` : `SLOT 0${slotNum} · GALERIA COSMÉTICA`}
              </div>
              <h2 class="bolt-skins-title">SELEÇÃO DE SKINS DE BOLT (${progress.state.unlocked_cosmetics.length}/${COSMETICS.length})</h2>
              <div class="bolt-skins-equipped-sub">Equipada: <strong>${getCosmeticById(equippedId).name}</strong></div>
            </div>

            <div class="bolt-skins-head-actions">
              ${continueFlow
                ? '<button id="btn-confirm-skin-continue" class="bolt-chamfer-btn bolt-chamfer-gold" type="button">▶ CONFIRMAR E ENTRAR</button>'
                : ''}
              <button id="btn-back-menu" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-chamfer-back" type="button">
                <span>◀ ${continueFlow ? 'SLOTS' : (returnTo === 'hub' ? 'HUB' : 'VOLTAR')}</span>
              </button>
            </div>
          </header>

          <div class="bolt-skins-layout">
            <aside class="skin-preview-stage bolt-skin-stage-card" style="--skin-trim:${activeSkin.trim}">
              <div class="bolt-pedestal-viewport is-bg-${this._skinPedestalTheme}">
                <span class="bolt-stage-status-pill hud-mono">${stageBadgeText}</span>
                ${this._skinShowNexo ? '<div class="bolt-pedestal-nexo-mini" aria-hidden="true"></div>' : ''}
                <canvas
                  id="skin-preview-canvas"
                  class="skin-sprite-large bolt-pedestal-canvas"
                  width="96"
                  height="128"
                  style="${activeUnlocked ? '' : 'filter:grayscale(0.85) brightness(0.62)'}"
                  aria-label="Prévia animada de ${activeSkin.name}"
                ></canvas>
              </div>

              <div class="bolt-stage-info">
                <h3 class="bolt-stage-skin-name">${activeSkin.id === 'skin_legendary_eternity' ? 'Unidade Infinita' : activeSkin.name}</h3>
                <p class="bolt-stage-skin-hint">${activeSkin.unlockHint} · Voz: ${voiceInfo.name}</p>
              </div>

              <div class="bolt-pose-row">${primaryPoseButtons}</div>
              <div class="bolt-pedestal-tools-row">
                <button class="bolt-mini-pill ${this._skinPedestalTheme === 'holo' ? 'active' : ''}" data-ped-bg="holo" type="button">Holo</button>
                <button class="bolt-mini-pill ${this._skinPedestalTheme === 'day' ? 'active' : ''}" data-ped-bg="day" type="button">${renderUiIcon('sun', 12)} Dia</button>
                <button class="bolt-mini-pill ${this._skinPedestalTheme === 'night' ? 'active' : ''}" data-ped-bg="night" type="button">${renderUiIcon('moon', 12)} Noite</button>
                <button id="btn-toggle-skin-nexo" class="bolt-mini-pill ${this._skinShowNexo ? 'active' : ''}" type="button">NEXO</button>
              </div>

              <div class="bolt-stage-cta-row">
                <button id="btn-preview-voice" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-stage-voice-btn" type="button">🔊 OUVIR VOZ</button>
                <button id="btn-equip-inspected" class="bolt-chamfer-btn ${activeEquipped ? 'bolt-chamfer-emerald' : 'bolt-chamfer-cyan'} bolt-stage-equip-btn" type="button" ${activeUnlocked && !activeEquipped ? '' : 'disabled'}>
                  ${activeEquipped ? '✓ EQUIPADA' : (activeUnlocked ? 'EQUIPAR' : '🔒 BLOQUEADA')}
                </button>
              </div>
            </aside>

            <div class="bolt-skins-grid-3x3">${cards}</div>
          </div>
        </section>

        <div class="bolt-chrome-bottom" aria-hidden="true">
          <span class="bolt-chrome-wing">EXPLORAR · LUTAR · EVOLUIR · SEMPRE</span>
          <span class="bolt-chrome-center">— A AVENTURA CONTINUA —</span>
          <span class="bolt-chrome-wing">PEQUENOS PASSOS · GRANDES HORIZONTES</span>
        </div>
      </div>
    `, { fullBleedMain: true });

    this._startSkinPreviewLoop(activeSkin.id, activeMove);

    this._bind('btn-back-menu', () => {
      if (continueFlow) this.actions.onContinue?.();
      else if (returnTo === 'hub') this.actions.onOpenWorldSelect?.();
      else this.actions.onReturnToMenu();
    });
    this._bind('btn-confirm-skin-continue', () => this.actions.onConfirmSkinAndContinue?.());
    this._bind('btn-preview-voice', () => this.actions.onPreviewSkinVoice?.(activeSkin.id));
    this._bind('btn-equip-inspected', () => {
      if (activeUnlocked && !activeEquipped) {
        this.actions.onSelectCosmetic(activeSkin.id, { continueFlow, returnTo });
      }
    });
    this.dom.screenLayer?.querySelectorAll('[data-preview-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._skinPreviewMoveId = btn.getAttribute('data-preview-move') || 'run';
        this.actions.onUiClick?.();
        this.renderCosmetics(progress, activeSkin.id, { continueFlow, returnTo });
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-inspect-skin]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-skin-id]')) return;
        const sid = card.getAttribute('data-inspect-skin');
        if (sid) {
          this.actions.onUiClick?.('ui_skin');
          this.renderCosmetics(progress, sid, { continueFlow, returnTo });
        }
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-ped-bg]').forEach((btn) => {
      btn.addEventListener('click', () => { this._skinPedestalTheme = btn.getAttribute('data-ped-bg') || 'holo'; this.renderCosmetics(progress, activeSkin.id, { continueFlow, returnTo }); });
    });
    this._bind('btn-toggle-skin-nexo', () => { this._skinShowNexo = !this._skinShowNexo; this.renderCosmetics(progress, activeSkin.id, { continueFlow, returnTo }); });
    this.dom.screenLayer?.querySelectorAll('[data-skin-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.getAttribute('data-skin-id');
        if (sid) {
          this._inspectedSkinId = sid;
          this.actions.onSelectCosmetic(sid, { continueFlow, returnTo });
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 7. ARQUIVO E BESTIÁRIO (Fragmentos, Registros Narrativos, Inimigos e Chefes)
  // ---------------------------------------------------------------------------
  renderArchive(progress, tab = null, _worldFilter = null, returnTo = 'menu', settings = null) {
    this._activeScreenType = 'archive';
    if (tab && ['chronicles', 'collections', 'worlds', 'museum', 'garden', 'bestiary', 'records'].includes(tab)) {
      this._encyclopediaTab = tab;
    }
    this._encyclopediaReturnTo = returnTo || 'menu';
    this._mountScreen(buildEncyclopediaHtml(progress, this._encyclopediaTab), { fullBleedMain: true });

    this._bind('btn-enter-museum-2d', () => this.actions.onStartLevel?.('SANCTUARY-MUSEUM'));
    this._bind('btn-enter-garden-2d', () => this.actions.onStartLevel?.('SANCTUARY-GARDEN'));
    this._bind('btn-enc-open-extras', () => this.renderExtras(progress, settings || this.actions.getSettings?.(), 'jukebox', this._encyclopediaReturnTo));
    this.dom.screenLayer?.querySelectorAll('[data-jump-stage]').forEach((btn) => {
      btn.addEventListener('click', () => { const lid = btn.getAttribute('data-jump-stage'); if (lid) this._guardedCall(() => this.actions.onStartLevel?.(lid)); });
    });
    this._bind('btn-back-enc', () => {
      if (this._encyclopediaReturnTo === 'hub' && settings) {
        this.renderLevelSelect(progress, settings);
      } else {
        this.actions.onReturnToMenu();
      }
    });
    this.dom.screenLayer?.querySelectorAll('[data-enc-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.actions.onUiClick?.();
        const nextTab = btn.getAttribute('data-enc-tab');
        this.renderArchive(progress, nextTab, null, this._encyclopediaReturnTo, settings);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 8–10. VITÓRIA, DERROTA, CRÉDITOS & MODAIS (delegados a SettingsAndUtilityViews)
  // ---------------------------------------------------------------------------
  renderVictory(payload) {
    this._activeScreenType = 'victory';
    this._mountScreen(buildVictoryHtml(payload), { fullBleedMain: true });
    this._bind('vic-worlds', () => this.actions.onOpenWorldSelect?.());
    this._bind('vic-menu', () => this.actions.onExitToMenu());
    this._bind('vic-replay', () => this.actions.onRestartLevel());
    this._bind('vic-next', () => this.actions.onProceedAfterVictory ? this.actions.onProceedAfterVictory(payload.level?.world_id) : this.actions.onOpenWorldSelect?.());
    this._bind('vic-credits', () => this.actions.onOpenCredits());
  }

  renderDefeat(level, hasCheckpoint = true) {
    this._activeScreenType = 'defeat';
    this._mountScreen(buildDefeatHtml(level, hasCheckpoint), { fullBleedMain: true });
    this._bind('def-menu', () => this.actions.onExitToMenu());
    this._bind('def-restart', () => this.actions.onRestartLevel());
    this._bind('def-checkpoint', () => this.actions.onRespawnCheckpoint());
  }

  renderCredits(progress) {
    this._activeScreenType = 'credits';
    this._mountScreen(buildCreditsHtml(progress), { fullBleedMain: true });
    this._bind('cred-back', () => this.actions.onReturnToMenu());
  }

  renderConfirmModal({ title, message, confirmId, confirmLabel = 'Confirmar', cancelId = 'btn-modal-cancel', danger = true, onCancel, onConfirm }) {
    this._activeScreenType = 'modal';
    this._mountScreen(buildConfirmModalHtml({ title, message, confirmId, confirmLabel, cancelId, danger }), { fullBleedMain: true });
    this._bind(cancelId, () => onCancel?.());
    this._bind(confirmId, () => onConfirm?.());
  }

  renderConfirmNewGame() {
    this.renderConfirmModal({
      title: 'Iniciar Novo Jogo?',
      message: 'Seu progresso salvo atual (fases concluídas, checkpoints, fragmentos, cristais e skins desbloqueadas) será reiniciado do início da jornada.',
      confirmId: 'btn-confirm-new',
      cancelId: 'btn-cancel-new',
      confirmLabel: 'Confirmar Novo Jogo',
      danger: true,
      onCancel: () => this.actions.onReturnToMenu(),
      onConfirm: () => this.actions.onNewGame()
    });
  }

  renderConfirmExit() {
    this.renderConfirmModal({
      title: 'Voltar ao Menu Principal?',
      message: 'O progresso não concluído desde o último checkpoint será descartado, mantendo seu save protegido.',
      confirmId: 'exit-confirm',
      cancelId: 'exit-cancel',
      confirmLabel: 'Confirmar Saída',
      danger: true,
      onCancel: () => this.actions.onReturnToPause(),
      onConfirm: () => this.actions.onExitToMenu()
    });
  }

  // ---------------------------------------------------------------------------
  // RC94 — NOVOS MENUS PROFUNDOS (Hangar/Arsenal, Boss Arena, Troféus, Galeria, Treino)
  // ---------------------------------------------------------------------------
  renderArsenalHangar(progress, activeTab = 'weapons', selectedId = 'pistol', returnTo = 'menu', settings = null) {
    this._activeScreenType = 'arsenal_hangar';
    this._mountScreen(buildArsenalHangarHtml(progress, activeTab, selectedId), { fullBleedMain: true, transition: MENU_TRANSITIONS.HOLO_SCAN });
    this._bind('btn-back-hangar', () => (returnTo === 'pause' ? this.actions.onReturnToPause?.() : (returnTo === 'hub' && settings ? this.renderLevelSelect(progress, settings) : this.actions.onReturnToMenu?.())));
    this.dom.screenLayer?.querySelectorAll('[data-hangar-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-hangar-tab') || 'weapons';
        const defPick = nextTab === 'nexo' ? (progress.state.selected_nexo_ability || 'emp_pulse') : 'pistol';
        this.renderArsenalHangar(progress, nextTab, defPick, returnTo, settings);
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-hangar-pick]').forEach((card) => {
      card.addEventListener('click', () => {
        const pid = card.getAttribute('data-hangar-pick');
        if (pid) this.renderArsenalHangar(progress, activeTab, pid, returnTo, settings);
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-hangar-equip-nexo]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const abId = btn.getAttribute('data-hangar-equip-nexo');
        if (abId) {
          await this.actions.onSelectNexoAbility?.(abId);
          this.renderArsenalHangar(progress, 'nexo', abId, returnTo, settings);
        }
      });
    });
    this.dom.screenLayer?.querySelectorAll('[data-hangar-upgrade]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const uid = btn.getAttribute('data-hangar-upgrade');
        if (uid) {
          await this.actions.onPurchaseUpgrade?.(uid);
          this.renderArsenalHangar(progress, 'upgrades', selectedId, returnTo, settings);
        }
      });
    });
    if (activeTab !== 'upgrades') this._startHangarDemoLoop(selectedId);
  }

  renderBossArena(progress, filterTier = 'all', returnTo = 'menu', settings = null) {
    this._activeScreenType = 'boss_arena';
    this._mountScreen(buildBossArenaHtml(progress, filterTier), { fullBleedMain: true, transition: MENU_TRANSITIONS.ENERGY_PULSE, accentColor: '#f43f5e' });
    this._bind('btn-back-boss-arena', () => (returnTo === 'hub' && settings ? this.renderLevelSelect(progress, settings) : this.actions.onReturnToMenu?.()));
    this.dom.screenLayer?.querySelectorAll('[data-boss-filter]').forEach((btn) => {
      btn.addEventListener('click', () => this.renderBossArena(progress, btn.getAttribute('data-boss-filter') || 'all', returnTo, settings));
    });
    this.dom.screenLayer?.querySelectorAll('[data-boss-rematch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lid = btn.getAttribute('data-boss-rematch');
        if (lid) this._guardedCall(() => this.actions.onStartLevel?.(lid));
      });
    });
  }

  renderTrophiesAndStats(progress, activeTab = 'trophies', returnTo = 'menu', settings = null) {
    this._activeScreenType = 'trophies_stats';
    this._mountScreen(buildTrophiesAndStatsHtml(progress, activeTab), { fullBleedMain: true, transition: MENU_TRANSITIONS.FRAGMENT_BURST, accentColor: '#fde047' });
    this._bind('btn-back-trophies', () => (returnTo === 'hub' && settings ? this.renderLevelSelect(progress, settings) : this.actions.onReturnToMenu?.()));
    this.dom.screenLayer?.querySelectorAll('[data-trophy-tab]').forEach((btn) => {
      btn.addEventListener('click', () => this.renderTrophiesAndStats(progress, btn.getAttribute('data-trophy-tab') || 'trophies', returnTo, settings));
    });
    this.dom.screenLayer?.querySelectorAll('[data-trophy-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lid = btn.getAttribute('data-trophy-jump');
        if (lid) this._guardedCall(() => this.actions.onStartLevel?.(lid));
      });
    });
  }

  renderArtGallery(progress, zoomedId = null, returnTo = 'menu', settings = null) {
    this._activeScreenType = 'art_gallery';
    this._mountScreen(buildArtGalleryHtml(progress, zoomedId), { fullBleedMain: true, transition: MENU_TRANSITIONS.CINEMA_FADE });
    this._bind('btn-back-gallery', () => (returnTo === 'hub' && settings ? this.renderLevelSelect(progress, settings) : this.actions.onReturnToMenu?.()));
    this._bind('btn-close-art-zoom', () => this.renderArtGallery(progress, null, returnTo, settings));
    this.dom.screenLayer?.querySelectorAll('[data-gallery-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => this.renderArtGallery(progress, btn.getAttribute('data-gallery-zoom'), returnTo, settings));
    });
  }

  renderUniverseCleared(payload = {}) {
    this._activeScreenType = 'universe_cleared';
    this._mountScreen(buildUniverseClearedHtml(payload), {
      fullBleedMain: true,
      transition: MENU_TRANSITIONS.FRAGMENT_BURST,
      accentColor: '#fde047'
    });
    this.notifyUnlock({ icon: 'fragment', title: 'Fragmento Sincronizado!', body: `${payload.grantedFragment || 'Novo Fragmento'} registrado no Museu.`, color: '#fde047' });
    this._bind('uc-worlds', () => this.actions.onOpenWorldSelect?.());
    this._bind('uc-chronology', () => this.actions.onOpenChronology?.());
  }

  renderTutorialGuide(progress, activeTopicId = 'move', returnTo = 'menu', settings = null) {
    this._activeScreenType = 'tutorial_guide';
    if (progress?.state?.narrative_flags) {
      progress.state.narrative_flags[`tut_seen_${activeTopicId}`] = true;
    }
    this._mountScreen(buildTutorialGuideHtml(progress, activeTopicId), {
      fullBleedMain: true,
      transition: MENU_TRANSITIONS.HOLO_SCAN,
      accentColor: '#00e5ff'
    });
    this._bind('btn-back-tutorial', () => {
      if (returnTo === 'pause') this.actions.onReturnToPause?.();
      else if (returnTo === 'hub' && settings) this.renderLevelSelect(progress, settings);
      else this.actions.onReturnToMenu?.();
    });
    this.dom.screenLayer?.querySelectorAll('[data-tut-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-tut-topic');
        if (tid) { this.actions.onUiClick?.('tab'); this.renderTutorialGuide(progress, tid, returnTo, settings); }
      });
    });
    this._bind('btn-tut-mark-done', () => {
      const idx = TUTORIAL_TOPICS_9.findIndex((t) => t.id === activeTopicId);
      const next = TUTORIAL_TOPICS_9[(idx + 1) % TUTORIAL_TOPICS_9.length];
      this.actions.onPersistProgress?.();
      this.renderTutorialGuide(progress, next.id, returnTo, settings);
    });
    this._bind('btn-tut-play-arena', () => {
      const lid = document.getElementById('btn-tut-play-arena')?.getAttribute('data-tut-launch');
      if (lid) this.actions.onStartLevel?.(lid);
    });
  }

  renderDimensionalTerminal(progress, activeTab = 'terminal', returnTo = 'menu', settings = null) {
    this._activeScreenType = 'dimensional_terminal';
    this._mountScreen(buildDimensionalTerminalHtml(progress, activeTab), {
      fullBleedMain: true,
      transition: MENU_TRANSITIONS.HOLO_SCAN,
      accentColor: '#38bdf8'
    });
    this._bind('btn-back-terminal', () => {
      if (returnTo === 'hub' && settings) this.renderLevelSelect(progress, settings);
      else this.actions.onReturnToMenu?.();
    });
    this.dom.screenLayer?.querySelectorAll('[data-term-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nt = btn.getAttribute('data-term-tab') || 'terminal';
        this.actions.onUiClick?.('tab');
        this.renderDimensionalTerminal(progress, nt, returnTo, settings);
      });
    });
  }

  renderPhotoMode(level, runStats = {}) {
    this._activeScreenType = 'photo_mode';
    const filterObj = PHOTO_FILTERS.find((f) => f.id === this._photoFilterId) || PHOTO_FILTERS[0];
    const mainCanvas = this.dom.canvas || (typeof document !== 'undefined' ? document.getElementById('game-canvas') : null);
    if (mainCanvas) mainCanvas.style.filter = filterObj.css;
    this._mountScreen(buildPhotoModeHtml({
      activeFilter: this._photoFilterId,
      showFrame: this._photoShowFrame,
      levelTitle: level?.title || ''
    }), { fullBleedMain: true, transition: MENU_TRANSITIONS.CINEMA_FADE });
    this._bind('btn-photo-close', () => {
      if (mainCanvas) mainCanvas.style.filter = '';
      this.renderPauseMenu(level, runStats);
    });
    this._bind('btn-photo-toggle-frame', () => {
      this._photoShowFrame = !this._photoShowFrame;
      this.renderPhotoMode(level, runStats);
    });
    this.dom.screenLayer?.querySelectorAll('[data-photo-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._photoFilterId = btn.getAttribute('data-photo-filter') || 'none';
        this.actions.onUiClick?.('tab');
        this.renderPhotoMode(level, runStats);
      });
    });
    this._bind('btn-photo-capture', () => {
      this.actions.onUiClick?.('shutter');
      const res = captureMainCanvasSnapshot(mainCanvas, filterObj.css, `bolt-aventura-${level?.level_id || 'foto'}.png`);
      this.showToast(res.ok ? 'Captura PNG salva com sucesso!' : 'Modo Fotografia capturado no frame atual.', 2000);
    });
  }

  renderTrainingRoom(progress, returnTo = 'menu', settings = null) {
    this._activeScreenType = 'training_room';
    this._mountScreen(buildTrainingRoomHtml(progress), { fullBleedMain: true, transition: MENU_TRANSITIONS.PORTAL_WARP, accentColor: '#2ee59d' });
    this._bind('btn-back-training', () => (returnTo === 'hub' && settings ? this.renderLevelSelect(progress, settings) : this.actions.onReturnToMenu?.()));
    this.dom.screenLayer?.querySelectorAll('[data-training-launch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lid = btn.getAttribute('data-training-launch');
        if (lid) this._guardedCall(() => this.actions.onStartLevel?.(lid));
      });
    });
  }

  _stopMenuLoops() {
    if (this._menuRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this._menuRaf);
    this._menuRaf = null;
    if (this._hangarRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this._hangarRaf);
    this._hangarRaf = null;
    if (this._demoIdleTimer) clearTimeout(this._demoIdleTimer);
    this._demoIdleTimer = null;
    this._demoActive = false;
  }

  _startMenuDioramaLoop(progress, settings = {}) {
    if (typeof document === 'undefined' || typeof requestAnimationFrame !== 'function') return;
    const canvas = document.getElementById('menu-diorama-actors');
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const skinId = progress?.state?.selected_cosmetic || 'bolt_original';
    const boltImg = typeof Image !== 'undefined' ? new Image() : null;
    const nexoImg = typeof Image !== 'undefined' ? new Image() : null;
    if (boltImg) boltImg.src = `./assets/sprites/skins/${skinId}.png`;
    if (nexoImg) nexoImg.src = './assets/sprites/nexo-sheet.png';

    const motes = Array.from({ length: settings.reduceEffects ? 8 : 22 }, (_, i) => ({
      x: (i * 47) % 960, y: 80 + ((i * 73) % 380),
      vx: 8 + (i % 4) * 4, vy: -4 - (i % 3) * 3, r: 1.5 + (i % 3)
    }));

    const resetDemo = () => {
      if (this._demoActive) {
        this._demoActive = false;
        document.getElementById('refugio-menu-stage')?.classList.remove('is-demo-mode');
        document.getElementById('menu-demo-banner')?.classList.add('hidden');
      }
      if (this._demoIdleTimer) clearTimeout(this._demoIdleTimer);
      this._demoIdleTimer = setTimeout(() => {
        if (this._activeScreenType !== 'main_menu') return;
        this._demoActive = true;
        document.getElementById('refugio-menu-stage')?.classList.add('is-demo-mode');
        document.getElementById('menu-demo-banner')?.classList.remove('hidden');
      }, 18000);
    };
    resetDemo();
    const stageEl = document.getElementById('refugio-menu-stage');
    stageEl?.addEventListener('pointerdown', resetDemo, { passive: true });
    stageEl?.addEventListener('pointermove', resetDemo, { passive: true });

    const t0 = performance.now();
    const tick = (now) => {
      if (this._activeScreenType !== 'main_menu') return;
      const elapsed = (now - t0) * 0.001;
      ctx.clearRect(0, 0, 960, 540);
      ctx.imageSmoothingEnabled = false;
      for (const m of motes) {
        const mx = (m.x + elapsed * m.vx) % 960;
        const my = ((m.y + elapsed * m.vy) % 440 + 440) % 440;
        ctx.fillStyle = (m.r > 2.5) ? 'rgba(0, 229, 255, 0.45)' : 'rgba(253, 224, 71, 0.35)';
        ctx.fillRect(Math.round(mx), Math.round(my), Math.ceil(m.r), Math.ceil(m.r));
      }
      if (boltImg && boltImg.complete && boltImg.naturalWidth >= 96) {
        const cycle = Math.floor(elapsed / 4.5) % 3;
        const row = cycle === 2 ? 10 : 0;
        const col = Math.floor(elapsed * 6) % 4;
        const breathe = Math.sin(elapsed * 2.6) * 1.5;
        ctx.drawImage(boltImg, col * 96, row * 128, 96, 128, 412, Math.round(332 + breathe), 104, 138);
      }
      if (nexoImg && nexoImg.complete && nexoImg.naturalWidth >= 128) {
        const nCol = Math.floor(elapsed * 5) % 4;
        const nx = Math.round(518 + Math.cos(elapsed * 1.6) * 10);
        const ny = Math.round(326 + Math.sin(elapsed * 2.8) * 7);
        ctx.drawImage(nexoImg, nCol * 128, 0, 128, 128, nx, ny, 56, 56);
      }
      this._menuRaf = requestAnimationFrame(tick);
    };
    this._menuRaf = requestAnimationFrame(tick);
  }

  _startHangarDemoLoop(itemId = 'pistol') {
    if (typeof document === 'undefined' || typeof requestAnimationFrame !== 'function') return;
    const canvas = document.getElementById('hangar-demo-canvas');
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let burstTimer = 0.9;
    document.getElementById('btn-hangar-fire-demo')?.addEventListener('click', () => {
      this.actions.onUiClick?.();
      burstTimer = 1.0;
    });

    const t0 = performance.now();
    const draw = (now) => {
      if (this._activeScreenType !== 'arsenal_hangar') return;
      const t = (now - t0) * 0.001;
      burstTimer = Math.max(0, burstTimer - 0.016);
      ctx.fillStyle = '#060d20'; ctx.fillRect(0, 0, 380, 170);
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.14)'; ctx.lineWidth = 1;
      for (let gx = 0; gx < 380; gx += 28) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 170); ctx.stroke(); }
      for (let gy = 0; gy < 170; gy += 28) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(380, gy); ctx.stroke(); }
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(28, 72, 26, 26);
      ctx.fillStyle = '#f43f5e'; ctx.fillRect(326, 62, 24, 46);
      const prog = (t * 1.4) % 1;
      if (itemId === 'pistol') {
        for (let k = 0; k < 3; k++) {
          const px = 64 + (((prog + k * 0.33) % 1) * 255);
          ctx.fillStyle = '#00e5ff'; ctx.fillRect(px, 81, 18, 6);
          ctx.fillStyle = '#e0f2fe'; ctx.fillRect(px + 6, 83, 10, 2);
        }
      } else if (itemId === 'triple') {
        for (const dy of [-26, 0, 26]) {
          const px = 64 + prog * 255;
          ctx.fillStyle = dy === 0 ? '#fde047' : (dy < 0 ? '#00e5ff' : '#ff4ecd');
          ctx.fillRect(px, 82 + dy * prog, 18, 5);
        }
      } else if (itemId === 'laser') {
        const pulse = 0.55 + 0.45 * Math.sin(t * 12) + burstTimer * 0.4;
        ctx.fillStyle = `rgba(192, 132, 252, ${Math.min(1, pulse)})`; ctx.fillRect(58, 76, 268, 16);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(58, 81, 268, 6);
      } else if (itemId === 'emp_pulse') {
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(110, 85, 16 + prog * 95, 0, Math.PI * 2); ctx.stroke();
      } else if (itemId === 'phase_shield') {
        ctx.strokeStyle = '#2ee59d'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(105, 85, 36 + Math.sin(t * 5) * 3, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(46, 229, 157, 0.16)'; ctx.fill();
      } else {
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(110, 85, 22 + Math.sin(t * 8) * 8, 0, Math.PI * 2); ctx.stroke();
      }
      this._hangarRaf = requestAnimationFrame(draw);
    };
    this._hangarRaf = requestAnimationFrame(draw);
  }

  // ---------------------------------------------------------------------------
  // Internal Mounting, Cinematic Transitions, Anti-Double-Tap Guard & Cleanup
  // ---------------------------------------------------------------------------
  _mountScreen(html, { fullBleedMain = false, transition = MENU_TRANSITIONS.PANEL_SLIDE, accentColor = '#00e5ff' } = {}) {
    if (!this.dom.screenLayer) return;
    this._stopSkinPreviewLoop();
    this._stopMenuLoops();
    this.worldSelectScreen?.unmount();
    this.dom.screenLayer.classList.remove('world-select-mode');
    this.dom.screenLayer.classList.toggle('main-menu-mode', fullBleedMain);
    this.dom.screenLayer.innerHTML = html;
    this.dom.screenLayer.classList.remove('hidden');
    const reduceFx = Boolean(this.actions.getSettings?.()?.reduceEffects);
    applyMenuTransition(this.dom.screenLayer, transition, { reduceEffects: reduceFx, accentColor });
  }

  _guardedCall(fn) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this._lastActionAt < 200) return;
    this._lastActionAt = now;
    fn();
  }

  _bind(id, fn) {
    document.getElementById(id)?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      if (btn?.disabled) return;
      this._guardedCall(() => {
        this.actions.onUiClick?.();
        fn();
      });
    });
  }
}
