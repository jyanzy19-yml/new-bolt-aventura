import { COSMETICS, getCosmeticById } from '../gameplay/player/Cosmetics.js';
import { CAMPAIGN_WORLDS, ALL_LEVELS } from '../levels/LevelRegistry.js';
import {
  WORLD_UI_PROFILES,
  getWorldUiProfile,
} from './MenuVisuals.js';
import { buildExpeditionsHtml, buildEquipmentHtml, buildEncyclopediaHtml } from './HubScreens.js';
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
    const totalCampaignLevels = CAMPAIGN_WORLDS.reduce((acc, w) => acc + w.levels.length, 0);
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
    this._bind('menu-achievements', () => this.actions.onOpenArchive('collections'));
    this._bind('menu-archive', () => this.actions.onOpenArchive('chronicles'));
    this._bind('menu-progress', () => this.actions.onOpenArchive('worlds'));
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

  renderExpeditions(progress, settings) {
    this._activeScreenType = 'expeditions';
    this._mountScreen(buildExpeditionsHtml(progress), { fullBleedMain: true });
    this._bind('btn-back-hub', () => this.renderLevelSelect(progress, settings));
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

  renderWorldStages(worldId, progress, settings) {
    this._activeScreenType = 'stage_select';
    this._selectedWorldId = worldId;
    const qaAll = Boolean(settings.qaUnlockAllLevels);
    const activeWorld = CAMPAIGN_WORLDS.find((w) => w.id === worldId) || CAMPAIGN_WORLDS[0];
    const prof = getWorldUiProfile(activeWorld.id);
    const hasFrag = prof.fragmentId && progress.state.fragments.includes(prof.fragmentId);
    const totalStages = activeWorld.levels.length || 6;
    const doneCount = activeWorld.levels.filter((l) => progress.state.completed_level_ids.includes(l.level_id)).length;
    const widLower = activeWorld.id.toLowerCase();
    const guardianShort = (prof.guardian || '').split('—')[0].trim().toUpperCase();

    // Framing horizontal & sutil variação de iluminação para compor miniaturas ricas nos 6 demais mundos
    const stagePanX = ['0%', '22%', '44%', '66%', '84%', '50%'];
    const stageTint = [
      'linear-gradient(180deg, rgba(6,12,28,0.12), rgba(6,12,28,0.52))',
      'linear-gradient(180deg, rgba(16,12,38,0.14), rgba(6,12,28,0.56))',
      'linear-gradient(180deg, rgba(8,18,36,0.16), rgba(6,10,24,0.58))',
      'linear-gradient(180deg, rgba(20,10,36,0.14), rgba(6,12,28,0.55))',
      'linear-gradient(180deg, rgba(6,24,42,0.12), rgba(6,12,28,0.52))',
      'linear-gradient(180deg, rgba(32,12,18,0.22), rgba(10,6,14,0.62))'
    ];

    const stageCards = activeWorld.levels.map((lvl, idx) => {
      const unlocked = progress.isLevelUnlocked(lvl.level_id, qaAll);
      const done = progress.state.completed_level_ids.includes(lvl.level_id);
      const rank = progress.state.level_ranks?.[lvl.level_id] || '';
      const isBoss = Boolean(lvl.boss) || idx === totalStages - 1;
      const stateClass = done ? 'is-completed' : (unlocked ? 'is-available' : 'is-locked');
      const pillClass = done ? 'is-completed' : (unlocked ? 'is-available' : 'is-locked');
      const stateLabel = done
        ? `CONCLUÍDA${rank ? ` · <strong class="bolt-rank-letter">${rank}</strong>` : ''}`
        : (unlocked ? 'DISPONÍVEL' : 'BLOQUEADA');
      const crystTotal = (lvl.items || []).filter((i) => i.kind === 'crystal').length;
      const secTotal = (lvl.secrets || []).length;
      const secFound = (lvl.secrets || []).filter((s) => progress.state.collected_secrets.includes(s.id)).length;
      const cleanTitle = (lvl.title || lvl.level_id).replace(/^W\d-L\d\s*[·\-–]\s*/i, '');
      const parSec = lvl.par_time_sec || 75;

      const thumbStyle = activeWorld.id === 'W4'
        ? `background-image: linear-gradient(180deg, rgba(6,10,22,0.06), rgba(6,10,22,0.34)), url('./assets/ui/stages/w4_l${idx + 1}.png'); background-position: center center; background-size: cover;`
        : `background-image: ${stageTint[idx]}, url('./assets/backgrounds/mid_${widLower}.png'), url('./assets/backgrounds/bg_${widLower}.png'); background-position: center center, ${stagePanX[idx]} bottom, ${stagePanX[idx]} center; background-size: cover, 165% auto, 140% cover;`;

      return `
        <button
          class="stage-select-card bolt-stage-card ${stateClass} ${isBoss ? 'is-boss' : ''}"
          data-level-id="${lvl.level_id}"
          type="button"
          style="--w-primary:${prof.primary}"
          ${unlocked ? '' : 'disabled'}
        >
          <div class="bolt-stage-card-top">
            <span class="bolt-stage-code hud-mono">
              ${isBoss
                ? `<span class="bolt-crown-ico" aria-hidden="true">👑</span> GUARDIÃO · ${lvl.level_id}`
                : `FASE ${idx + 1}/${totalStages} · ${lvl.level_id}`}
            </span>
            <span class="bolt-stage-pill ${pillClass}">${stateLabel}</span>
          </div>

          <div class="bolt-stage-thumb" style="${thumbStyle}">
            ${!unlocked ? `
              <span class="bolt-stage-lock-overlay" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                  <path d="M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm6-9h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2Zm-3 0H9V6a3 3 0 0 1 6 0v2Z"/>
                </svg>
              </span>
            ` : ''}
          </div>

          <div class="bolt-stage-title">${cleanTitle}</div>

          <div class="bolt-stage-footer hud-mono">
            ${isBoss
              ? `<span class="bolt-boss-meta">Batalha de Chefe · Meta ${parSec}s</span>`
              : `<span><b class="bolt-ico-cryst">◈</b> ${crystTotal}</span>
                 <span><b class="bolt-ico-star">★</b> ${secFound}/${secTotal}</span>
                 <span class="bolt-stage-sep">|</span>
                 <span>⏱ Meta ${parSec}s</span>`}
          </div>
        </button>
      `;
    }).join('');

    this._mountScreen(`
      <div class="bolt-holo-screen-backdrop bolt-stages-backdrop" style="--w-primary:${prof.primary};--w-glow:${prof.glow}">
        <div class="bolt-chrome-top" aria-hidden="true">
          <div class="bolt-chrome-brand">
            <img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" />
            <div class="bolt-chrome-motto-pill">SETE UNIVERSOS. SETE FRAGMENTOS. UMA ÚLTIMA ESPERANÇA.</div>
          </div>
          <div class="bolt-chrome-right-tag">MAIS MUNDOS<br/>AGUARDAM</div>
        </div>

        <section class="bolt-menu-frame bolt-stages-frame" role="region" aria-label="Seleção de Fases — ${activeWorld.name}">
          <header class="bolt-stages-header">
            <div class="bolt-stages-world-id">
              <div class="bolt-stages-eyebrow hud-mono">
                UNIVERSO ${prof.number} · <span style="color:${prof.primary}">${prof.themeWord.toUpperCase()}</span> · ${doneCount}/${totalStages} FASES CONCLUÍDAS
              </div>
              <h2 class="bolt-stages-world-title">${activeWorld.name.toUpperCase()}</h2>
            </div>

            <div class="bolt-stages-pills">
              <div class="bolt-meta-pill bolt-meta-frag ${hasFrag ? 'is-owned' : ''}" style="--pill-col:${prof.primary}">
                <span class="bolt-frag-gem" aria-hidden="true">◆</span>
                <span>${prof.fragmentName.toUpperCase()}<br/><small>(${hasFrag ? 'OBTIDO' : 'PENDENTE'})</small></span>
              </div>
              <div class="bolt-meta-pill bolt-meta-guardian">
                <span class="bolt-crown-ico" aria-hidden="true">👑</span>
                <span>${guardianShort}</span>
              </div>
            </div>

            <button id="btn-back-worlds" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-back-worlds-btn" type="button">
              <span>◀ SELEÇÃO DE MUNDOS</span>
            </button>
          </header>

          <div class="bolt-stages-grid ${totalStages > 6 ? 'is-nine-stages' : ''}">${stageCards}</div>
        </section>

        <div class="bolt-chrome-bottom" aria-hidden="true">
          <span class="bolt-chrome-wing">EXPLORAR · LUTAR · EVOLUIR · SEMPRE</span>
          <span class="bolt-chrome-center">— A AVENTURA CONTINUA —</span>
          <span class="bolt-chrome-wing">PEQUENOS PASSOS · GRANDES HORIZONTES</span>
        </div>
      </div>
    `, { fullBleedMain: true });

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
        reduceEffects: Boolean((this.actions.getSettings?.() || settings).reduceEffects), // painel de acessibilidade removido da UI: preserva o valor salvo
        highContrastTelegraphs: Boolean((this.actions.getSettings?.() || settings).highContrastTelegraphs),
        batterySaver30fps: Boolean(document.getElementById('set-battery-saver')?.checked),
        showPerfHud: Boolean(document.getElementById('set-perf')?.checked),
        ...(qaEl ? { qaUnlockAllLevels: qaEl.checked } : {})
      };
      this.actions.onSettingsChanged(patch);
    };

    ['set-master', 'set-music', 'set-sfx', 'set-voice', 'set-touch-scale', 'set-touch-opacity'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', emitChange);
    });
    ['set-master', 'set-music', 'set-sfx', 'set-voice', 'set-muted', 'set-touch-scale', 'set-touch-opacity', 'set-left-handed-select', 'set-haptics', 'set-adaptive', 'set-reduce-effects', 'set-high-contrast', 'set-battery-saver', 'set-graphics-quality', 'set-perf', 'set-qa-unlock']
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
              <div class="bolt-pedestal-viewport">
                <span class="bolt-stage-status-pill hud-mono">${stageBadgeText}</span>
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
    this._mountScreen(buildEncyclopediaHtml(progress, this._encyclopediaTab), { fullBleedMain: true });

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
