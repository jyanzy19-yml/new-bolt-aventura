import { COSMETICS, getCosmeticById } from '../gameplay/player/Cosmetics.js';
import { CAMPAIGN_WORLDS, ALL_LEVELS } from '../levels/LevelRegistry.js';
import {
  WORLD_UI_PROFILES,
  getWorldUiProfile,
  renderWorldLandmarkSvg,
} from './MenuVisuals.js';
import { buildExpeditionsHtml, buildEquipmentHtml, buildEncyclopediaHtml } from './HubScreens.js';
import { WorldSelectScreen } from './WorldSelectScreen.js';
import { PuzzleModal } from './PuzzleModal.js';
import { buildSaveSlotsHtml, buildWeaponShopHtml } from './SlotAndShopScreens.js';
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
    this._lastActionAt = 0;
    this._selectedWorldId = 'W1';
    this._inspectedSkinId = null;
    this._skinPreviewMoveId = 'run';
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
  showLoading(message) { this.hud.showLoading(message); }
  showLoadingError(message) { this.hud.showLoadingError(message); }
  setLoadingProgress(ratio, label) { this.hud.setLoadingProgress(ratio, label); }
  hideLoading() { this.hud.hideLoading(); }
  showToast(message, durationMs) { this.hud.showToast(message, durationMs); }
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
  renderMainMenu(progress, { hasAnySave = null } = {}) {
    this._activeScreenType = 'main_menu';
    const hasSave = hasAnySave !== null ? Boolean(hasAnySave) : progress.hasSavedCampaign();
    const completed = (progress.state.completed_level_ids || []).filter((id) => /^W[1-7]-L[1-6]$/.test(id)).length;
    const totalCampaignLevels = 42;
    const totalLevels = ALL_LEVELS.length;
    const campaignPct = Math.min(100, Math.round(((progress.state.completed_level_ids || []).length / Math.max(1, totalLevels)) * 100));

    this._selectedMenuIndex = hasSave ? 0 : 1;

    this._mountScreen(`
      <div class="main-menu-stage main-menu-png-stage">
        <header class="menu-logo-header">
          <img
            src="./assets/ui/menu/menu_logo.png"
            alt="BOLT AVENTURA — Sete Universos. Sete Fragmentos. Uma Última Esperança."
            class="menu-hero-logo-img"
            draggable="false"
          />
        </header>

        <div class="menu-columns-grid">
          <nav class="menu-side-col menu-side-left" aria-label="Atalhos da Campanha">
            <button id="menu-achievements" class="menu-png-btn menu-png-left menu-btn-conquistas" type="button" aria-label="Conquistas ${completed} de ${totalCampaignLevels}">
              <span class="sr-only">CONQUISTAS</span>
              <span class="menu-btn-counter hud-mono">${completed}/${totalCampaignLevels}</span>
            </button>

            <button id="menu-archive" class="menu-png-btn menu-png-left menu-btn-historia" type="button" aria-label="História e Registros">
              <span class="sr-only">HISTÓRIA · REGISTROS</span>
            </button>

            <button id="menu-progress" class="menu-png-btn menu-png-left menu-btn-progresso" type="button" aria-label="Progresso ${campaignPct}%">
              <span class="sr-only">PROGRESSO</span>
              <span class="menu-btn-counter hud-mono">${campaignPct}%</span>
            </button>

            <button id="menu-settings" class="menu-png-btn menu-png-left menu-btn-configuracoes" type="button" aria-label="Configurações de Áudio, Gráfico e Controles">
              <span class="sr-only">CONFIGURAÇÕES</span>
            </button>
          </nav>

          <nav class="menu-side-col menu-side-right" aria-label="Menu Principal">
            <button id="menu-continue" class="menu-png-btn menu-png-right menu-btn-continue ${hasSave ? 'is-selected' : 'is-disabled-look'}" type="button" ${hasSave ? '' : 'disabled'} aria-label="Continuar a aventura">
              <span class="sr-only">CONTINUE</span>
            </button>

            <button id="menu-new-game" class="menu-png-btn menu-png-right menu-btn-novo-jogo ${!hasSave ? 'is-selected' : ''}" type="button" aria-label="Novo Jogo">
              <span class="sr-only">NOVO JOGO</span>
            </button>

            <button id="menu-cosmetics" class="menu-png-btn menu-png-right menu-btn-skins" type="button" aria-label="Skins">
              <span class="sr-only">SKINS</span>
            </button>

            <button id="menu-shop" class="menu-png-btn menu-png-right menu-btn-loja" type="button" aria-label="Loja">
              <span class="sr-only">LOJA</span>
            </button>
          </nav>
        </div>
      </div>
    `, { fullBleedMain: true });

    this._bind('menu-continue', () => this.actions.onContinue());
    this._bind('menu-new-game', () => this.actions.onOpenNewGameSlots());
    this._bind('menu-cosmetics', () => this.actions.onOpenCosmetics());
    this._bind('menu-shop', () => this.actions.onOpenWeaponShop());
    this._bind('menu-achievements', () => this.actions.onOpenArchive());
    this._bind('menu-archive', () => this.actions.onOpenArchive());
    this._bind('menu-progress', () => this.actions.onOpenArchive());
    this._bind('menu-settings', () => this.actions.onOpenSettings('menu'));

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
    this._mountScreen(buildSaveSlotsHtml(summaries, mode));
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

  renderWeaponShop(progress) {
    this._activeScreenType = 'weapon_shop';
    this._mountScreen(buildWeaponShopHtml(progress));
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

  renderExpeditions(progress, settings) {
    this._activeScreenType = 'expeditions';
    this._mountScreen(buildExpeditionsHtml(progress));
    this._bind('btn-back-hub', () => this.renderLevelSelect(progress, settings));
  }

  renderEquipment(progress, settings) {
    this._activeScreenType = 'equipment';
    this._mountScreen(buildEquipmentHtml(progress));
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

  renderWorldStages(worldId, progress, settings) {
    this._activeScreenType = 'stage_select';
    this._selectedWorldId = worldId;
    const qaAll = Boolean(settings.qaUnlockAllLevels);
    const activeWorld = CAMPAIGN_WORLDS.find((w) => w.id === worldId) || CAMPAIGN_WORLDS[0];
    const prof = getWorldUiProfile(activeWorld.id);
    const hasFrag = prof.fragmentId && progress.state.fragments.includes(prof.fragmentId);
    const doneCount = activeWorld.levels.filter((l) => progress.state.completed_level_ids.includes(l.level_id)).length;

    const stageCards = activeWorld.levels.map((lvl, idx) => {
      const unlocked = progress.isLevelUnlocked(lvl.level_id, qaAll);
      const done = progress.state.completed_level_ids.includes(lvl.level_id);
      const rank = progress.state.level_ranks?.[lvl.level_id];
      const isBoss = idx === 5;
      const stateClass = done ? 'completed' : (unlocked ? 'unlocked' : 'locked');
      const stateLabel = done ? `CONCLUÍDA${rank ? ` · ${rank}` : ''}` : (unlocked ? 'DISPONÍVEL' : 'BLOQUEADA');
      const crystTotal = (lvl.items || []).filter((i) => i.kind === 'crystal').length;
      const secTotal = (lvl.secrets || []).length;
      const secFound = (lvl.secrets || []).filter((s) => progress.state.collected_secrets.includes(s.id)).length;

      return `
        <button
          class="stage-select-card ${done ? 'is-completed' : ''} ${isBoss ? 'is-boss' : ''}"
          data-level-id="${lvl.level_id}"
          type="button"
          style="--w-primary:${prof.primary}"
          ${unlocked ? '' : 'disabled'}
        >
          <div class="stage-preview-thumb" style="background-image:linear-gradient(180deg, rgba(6,12,26,0.18), rgba(6,12,26,0.72)), url('./assets/backgrounds/bg_${activeWorld.id.toLowerCase()}.png')">
            <span class="hud-mono" style="font-weight:800;color:${isBoss ? '#ffca28' : prof.primary}">
              ${isBoss ? '👑 GUARDIÃO · ' : `FASE ${idx + 1}/6 · `}${lvl.level_id}
            </span>
            <span class="stage-state-pill ${stateClass}">${stateLabel}</span>
          </div>
          <div style="font-weight:800;font-size:0.92rem">${lvl.title}</div>
          <div style="font-size:0.74rem;color:#cbd5e1;line-height:1.32">${lvl.primary_objective}</div>
          <div class="hud-mono" style="display:flex;justify-content:space-between;font-size:0.68rem;color:#94a3b8">
            <span>◈ ${crystTotal} cristais</span>
            <span>★ ${secFound}/${secTotal} segredos</span>
            <span>Meta ${lvl.par_time_sec || 75}s</span>
          </div>
        </button>
      `;
    }).join('');

    this._mountScreen(`
      <div class="screen-card wide-panel holo-frame" style="border-color:${prof.primary}">
        <div class="brand-hero">
          <div>
            <div class="hud-mono" style="color:${prof.primary};font-size:0.72rem;font-weight:800">
              UNIVERSO ${prof.number} · ${prof.themeWord.toUpperCase()} · ${doneCount}/6 FASES CONCLUÍDAS
            </div>
            <h2 style="margin:2px 0 0">${activeWorld.name}</h2>
          </div>
          <button id="btn-back-worlds" class="btn btn-primary btn-sm" type="button">◀ Seleção de Mundos</button>
        </div>

        <div class="universe-showcase-banner" style="--w-primary:${prof.primary};--w-glow:${prof.glow};--w-grad:${prof.gradient}">
          <div style="min-width:0;flex:1">
            <p style="margin:0 0 8px;font-size:0.82rem;color:#f1f5f9">${prof.tagline}</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <span class="hud-pill" style="border-color:${prof.primary};color:${hasFrag ? '#ffca28' : '#cbd5e1'}">
                ${hasFrag ? `◆ ${prof.fragmentName} (Obtido)` : `◇ ${prof.fragmentName} (Pendente)`}
              </span>
              <span class="hud-pill">👑 ${prof.guardian}</span>
            </div>
          </div>
          <div class="universe-landmark-box">
            ${renderWorldLandmarkSvg(activeWorld.id)}
          </div>
        </div>

        <div class="stages-6-grid">${stageCards}</div>
      </div>
    `);

    this._bind('btn-back-worlds', () => this.actions.onOpenLevelSelect());
    this.dom.screenLayer?.querySelectorAll('[data-level-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const id = btn.getAttribute('data-level-id');
        if (id) this._guardedCall(() => this.actions.onStartLevel(id));
      });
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
        showPerfHud: Boolean(document.getElementById('set-perf')?.checked),
        ...(qaEl ? { qaUnlockAllLevels: qaEl.checked } : {})
      };
      this.actions.onSettingsChanged(patch);
    };

    ['set-master', 'set-music', 'set-sfx', 'set-voice', 'set-touch-scale', 'set-touch-opacity'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', emitChange);
    });
    ['set-master', 'set-music', 'set-sfx', 'set-voice', 'set-muted', 'set-touch-scale', 'set-touch-opacity', 'set-left-handed-select', 'set-haptics', 'set-adaptive', 'set-graphics-quality', 'set-perf', 'set-qa-unlock']
      .forEach((id) => document.getElementById(id)?.addEventListener('change', emitChange));

    this._bind('btn-test-haptics', () => {
      const btn = document.getElementById('btn-test-haptics');
      if (btn) {
        btn.classList.add('is-pulsing');
        setTimeout(() => btn.classList.remove('is-pulsing'), 260);
      }
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try { navigator.vibrate(100); } catch (_) {}
      }
      this.showToast('Vibração tátil testada (100 ms).', 1300);
    });

    this._bind('btn-open-customizer', () => this.actions.onOpenButtonCustomizer?.());

    this._bind('btn-unlock-all-content', () => {
      this.renderConfirmModal({
        title: unlockedAll ? 'Restaurar Conteúdo Completo?' : 'Liberar Todo o Conteúdo?',
        message: 'Desbloqueia e salva imediatamente no slot atual: os 7 mundos, todas as 42 fases, a Batalha Final contra o Arquiteto e todas as 9 skins (incluindo a Unidade Infinita).',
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
    this._mountScreen(buildPauseHtml(level, runStats));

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
    this._bind('pause-settings', () => this.actions.onOpenSettings('pause'));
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

    const poseButtons = SKIN_PREVIEW_MOVEMENTS.map((m) => `
      <button class="pose-chip ${activeMove.id === m.id ? 'active' : ''}" data-preview-move="${m.id}" type="button">${m.label}</button>
    `).join('');

    const cards = COSMETICS.map((skin) => {
      const unlocked = progress.state.unlocked_cosmetics.includes(skin.id);
      const selected = equippedId === skin.id;
      const inspecting = activeSkin.id === skin.id;
      const isNew = recentSet.has(skin.id);
      return `
        <div class="skin-card ${selected ? 'selected' : ''}" data-inspect-skin="${skin.id}" style="cursor:pointer;${inspecting ? 'background:rgba(24,44,82,0.96)' : ''}">
          ${isNew ? '<div class="hud-mono" style="color:#ffca28;font-size:0.64rem;font-weight:900">★ NOVA!</div>' : ''}
          <div class="skin-sprite-preview" style="background-image:url('./assets/sprites/skins/${skin.id}.png');background-position:0px 0px;${unlocked ? '' : 'filter:grayscale(0.85) brightness(0.6)'}" aria-hidden="true"></div>
          <div style="font-weight:800;font-size:0.82rem;margin-bottom:3px">${skin.name}</div>
          <div style="font-size:0.7rem;color:#9eb3d4;margin-bottom:8px">${skin.unlockHint}</div>
          <button class="btn btn-sm ${selected ? 'btn-primary' : ''}" data-skin-id="${skin.id}" type="button" ${unlocked ? '' : 'disabled'}>
            ${selected ? '✓ Equipada' : (unlocked ? 'Equipar' : '🔒 Bloqueada')}
          </button>
        </div>
      `;
    }).join('');

    this._mountScreen(`
      <div class="screen-card wide-panel holo-frame">
        <div class="brand-hero">
          <div>
            <div class="hud-mono" style="color:#ffca28;font-size:0.72rem;font-weight:800">
              ${continueFlow ? `SLOT 0${progress.activeSlotId || 1} · ESCOLHA SUA SKIN ANTES DE CONTINUAR` : `SLOT 0${progress.activeSlotId || 1} · GALERIA COSMÉTICA`}
            </div>
            <h2 style="margin:2px 0 0">Seleção de Skins de BOLT (${progress.state.unlocked_cosmetics.length}/9)</h2>
            <p class="brand-subtitle">9 spritesheets individuais · 10 movimentos animados · Equipada: <strong style="color:#00e5ff">${getCosmeticById(equippedId).name}</strong></p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${continueFlow
              ? '<button id="btn-confirm-skin-continue" class="btn btn-primary btn-sm" type="button">▶ Confirmar Skin e Entrar</button>'
              : ''}
            <button id="btn-back-menu" class="btn btn-ghost btn-sm" type="button">${continueFlow ? '◀ Slots' : (returnTo === 'hub' ? '◀ Hub Central' : '◀ Menu')}</button>
          </div>
        </div>

        <div class="skins-armory-layout">
          <div class="skin-preview-stage" style="border-color:${activeSkin.trim}">
            <div class="hud-mono" style="font-size:0.7rem;color:${activeSkin.trim};font-weight:800">
              ${activeEquipped ? '★ SKIN EQUIPADA' : (recentSet.has(activeSkin.id) ? '★ DESBLOQUEADA RECENTEMENTE' : (activeUnlocked ? '✓ DISPONÍVEL' : '🔒 BLOQUEADA'))}
            </div>
            <canvas
              id="skin-preview-canvas"
              class="skin-sprite-large"
              width="96"
              height="128"
              style="${activeUnlocked ? '' : 'filter:grayscale(0.85) brightness(0.62)'}"
              aria-label="Prévia animada de ${activeSkin.name}"
            ></canvas>
            <h3 style="margin:2px 0">${activeSkin.name}</h3>
            <p style="margin:0 0 4px;font-size:0.74rem;color:#9eb3d4">${activeSkin.unlockHint}</p>
            <div class="hud-mono" style="font-size:0.68rem;color:#bae6fd;margin-bottom:6px">
              Voz: ${voiceInfo.name} · Animação: ${activeMove.label} (${activeMove.cols.length}q)
            </div>
            <div class="pose-switcher-row">${poseButtons}</div>
            <div style="display:flex;gap:6px;margin-top:6px">
              <button id="btn-preview-voice" class="btn btn-ghost btn-sm" style="flex:1" type="button">🔊 Ouvir Voz</button>
              <button id="btn-equip-inspected" class="btn btn-primary btn-sm" style="flex:1.4" type="button" ${activeUnlocked && !activeEquipped ? '' : 'disabled'}>
                ${activeEquipped ? 'Equipada' : (activeUnlocked ? 'Equipar' : 'Bloqueada')}
              </button>
            </div>
          </div>

          <div class="skin-grid" style="margin:0">${cards}</div>
        </div>
      </div>
    `);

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
    if (tab && ['chronicles', 'collections', 'worlds', 'bestiary', 'records'].includes(tab)) {
      this._encyclopediaTab = tab;
    }
    this._encyclopediaReturnTo = returnTo || 'menu';
    this._mountScreen(buildEncyclopediaHtml(progress, this._encyclopediaTab));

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
    this._mountScreen(buildVictoryHtml(payload));
    this._bind('vic-worlds', () => this.actions.onOpenWorldSelect?.());
    this._bind('vic-menu', () => this.actions.onExitToMenu());
    this._bind('vic-replay', () => this.actions.onRestartLevel());
    this._bind('vic-next', () => this.actions.onStartLevel(payload.nextLevelId));
    this._bind('vic-credits', () => this.actions.onOpenCredits());
  }

  renderDefeat(level, hasCheckpoint = true) {
    this._activeScreenType = 'defeat';
    this._mountScreen(buildDefeatHtml(level, hasCheckpoint));
    this._bind('def-menu', () => this.actions.onExitToMenu());
    this._bind('def-restart', () => this.actions.onRestartLevel());
    this._bind('def-checkpoint', () => this.actions.onRespawnCheckpoint());
  }

  renderCredits(progress) {
    this._activeScreenType = 'credits';
    this._mountScreen(buildCreditsHtml(progress));
    this._bind('cred-back', () => this.actions.onReturnToMenu());
  }

  renderConfirmModal({ title, message, confirmId, confirmLabel = 'Confirmar', cancelId = 'btn-modal-cancel', danger = true, onCancel, onConfirm }) {
    this._activeScreenType = 'modal';
    this._mountScreen(buildConfirmModalHtml({ title, message, confirmId, confirmLabel, cancelId, danger }));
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
  // Internal Mounting, Anti-Double-Tap Guard & Keyboard Navigation
  // ---------------------------------------------------------------------------
  _mountScreen(html, { fullBleedMain = false } = {}) {
    if (!this.dom.screenLayer) return;
    this._stopSkinPreviewLoop();
    this.worldSelectScreen?.unmount();
    this.dom.screenLayer.classList.remove('world-select-mode');
    this.dom.screenLayer.classList.toggle('main-menu-mode', fullBleedMain);
    this.dom.screenLayer.innerHTML = html;
    this.dom.screenLayer.classList.remove('hidden');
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
