import { CAMPAIGN_WORLDS } from '../levels/LevelRegistry.js';
import { FINAL_BOSS_LEVEL_ID } from '../core/constants.js';
import { computeHubState } from '../systems/HubEvolution.js';
import { computeWorldEnvironmentalStatus } from '../systems/EnvironmentalState.js';
import { getWorldUiProfile } from './MenuVisuals.js';

export const WORLD_SELECT_DEFS = Object.freeze([
  {
    id: 'W1',
    index: 0,
    number: '01',
    cardTitle: '01. CYBERCORE',
    displayName: 'CYBERCORE',
    fragmentLabel: 'ORIGEM',
    accent: '#00e5ff',
    glow: 'rgba(0, 229, 255, 0.55)',
    nexoHint: 'Cybercore! Onde tudo despertou.',
    nexoExpr: 'turn_left'
  },
  {
    id: 'W2',
    index: 1,
    number: '02',
    cardTitle: '02. EGITO FUTURISTA',
    displayName: 'EGITO FUTURISTA',
    fragmentLabel: 'MEMÓRIA',
    accent: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.55)',
    nexoHint: 'Pirâmides solares cheias de segredos!',
    nexoExpr: 'tilt_left'
  },
  {
    id: 'W3',
    index: 2,
    number: '03',
    cardTitle: '03. SPEAKEASY',
    displayName: 'SPEAKEASY',
    fragmentLabel: 'VERDADE',
    accent: '#ef4444',
    glow: 'rgba(239, 68, 68, 0.55)',
    nexoHint: 'Jazz, pistas ocultas e mistério noir.',
    nexoExpr: 'tilt_left'
  },
  {
    id: 'W4',
    index: 3,
    number: '04',
    cardTitle: '04. DARK FANTASY',
    displayName: 'DARK FANTASY',
    fragmentLabel: 'MEDO',
    accent: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.55)',
    nexoHint: 'Fique perto! Minha luz guia nas sombras.',
    nexoExpr: 'alert_smile'
  },
  {
    id: 'W5',
    index: 4,
    number: '05',
    cardTitle: '05. MEDIEVAL',
    displayName: 'MEDIEVAL',
    fragmentLabel: 'LUZ',
    accent: '#22c55e',
    glow: 'rgba(34, 197, 94, 0.55)',
    nexoHint: 'Castelos dourados e molas solares!',
    nexoExpr: 'happy'
  },
  {
    id: 'W6',
    index: 5,
    number: '06',
    cardTitle: '06. VAPORWAVE LAS VEGAS',
    displayName: 'VAPORWAVE LAS VEGAS',
    fragmentLabel: 'ILUSÃO',
    accent: '#ec4899',
    glow: 'rgba(236, 72, 153, 0.55)',
    nexoHint: 'Cuidado com as miragens de neon!',
    nexoExpr: 'tilt_right'
  },
  {
    id: 'W7',
    index: 6,
    number: '07',
    cardTitle: '07. NATAL + NOVA YORK',
    displayName: 'NATAL + NOVA YORK',
    fragmentLabel: 'EQUILÍBRIO',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.55)',
    nexoHint: 'A aurora boreal nos aproxima do final!',
    nexoExpr: 'turn_right'
  }
]);

const NEXO_FRAME_NAMES = Object.freeze([
  'idle', 'happy', 'blink', 'calm',
  'cheer', 'surprised', 'tilt_left', 'tilt_right',
  'turn_left', 'turn_right', 'thruster_pulse', 'dash_trail',
  'fly_left', 'fly_right', 'energy_field', 'alert_smile'
]);

function renderWorldEmblemSvg(worldId) {
  if (worldId === 'W1') {
    return `<svg viewBox="0 0 36 36" class="ws-card-emblem" aria-hidden="true">
      <circle cx="18" cy="18" r="7.5" fill="none" stroke="currentColor" stroke-width="3.2"/>
      <circle cx="18" cy="18" r="2.8" fill="currentColor"/>
      <path d="M18 3v5M18 28v5M3 18h5M28 18h5M7.4 7.4l3.5 3.5M25.1 25.1l3.5 3.5M28.6 7.4l-3.5 3.5M10.9 25.1l-3.5 3.5" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`;
  }
  if (worldId === 'W2') {
    return `<svg viewBox="0 0 36 36" class="ws-card-emblem" aria-hidden="true">
      <path d="M4 16 Q18 6 32 16 Q18 24 4 16 Z" fill="none" stroke="currentColor" stroke-width="2.6"/>
      <circle cx="18" cy="16" r="4.2" fill="currentColor"/>
      <path d="M16 22 v6 c0 3 -4 4 -6 2 M21 21 l6 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  }
  if (worldId === 'W3') {
    return `<svg viewBox="0 0 36 36" class="ws-card-emblem" aria-hidden="true">
      <polygon points="7,8 29,8 18,20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
      <line x1="18" y1="20" x2="18" y2="30" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="12" y1="30" x2="24" y2="30" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="21" y1="11" x2="26" y2="5" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }
  if (worldId === 'W4') {
    return `<svg viewBox="0 0 36 36" class="ws-card-emblem" aria-hidden="true">
      <path d="M10 14 c-3 -4 -2 -9 2 -10 c-1 4 1 6 3 7 h6 c2 -1 4 -3 3 -7 c4 1 5 6 2 10 c2 4 1 11 -3 14 h-10 c-4 -3 -5 -10 -3 -14 Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.3"/>
      <circle cx="14.5" cy="19" r="2.2" fill="currentColor"/>
      <circle cx="21.5" cy="19" r="2.2" fill="currentColor"/>
      <path d="M15 26 v4 M18 26 v4 M21 26 v4" stroke="currentColor" stroke-width="2"/>
    </svg>`;
  }
  if (worldId === 'W5') {
    return `<svg viewBox="0 0 36 36" class="ws-card-emblem" aria-hidden="true">
      <path d="M5 27 L8 11 L14 18 L18 8 L22 18 L28 11 L31 27 Z" fill="#fde047" fill-opacity="0.28" stroke="#fde047" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="6" y="27" width="24" height="3.5" rx="1.5" fill="#fde047"/>
    </svg>`;
  }
  if (worldId === 'W6') {
    return `<svg viewBox="0 0 36 36" class="ws-card-emblem" aria-hidden="true">
      <polygon points="10,9 26,9 32,16 18,31 4,16" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M4 16 H32 M10 9 L14 16 L18 31 L22 16 L26 9" fill="none" stroke="currentColor" stroke-width="1.6"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 36 36" class="ws-card-emblem" aria-hidden="true">
    <path d="M18 4 V32 M4 18 H32 M8 8 L28 28 M28 8 L8 28" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M15 7 L18 10 L21 7 M15 29 L18 26 L21 29 M7 15 L10 18 L7 21 M29 15 L26 18 L29 21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}

export class WorldSelectScreen {
  constructor(callbacks = {}) {
    this.callbacks = callbacks;
    this.mounted = false;
    this.selectedIndex = 0;
    this._progress = null;
    this._settings = null;
    this._container = null;
    this._entering = false;
    this._enterTimer = null;

    this._rafId = null;
    this._lastMs = 0;
    this._animTime = 0;
    this._blinkTimer = 3.1;
    this._nexoExpr = 'happy';
    this._nexoReactTimer = 1.4;
    this._nexoFallbackImg = null;
    this._nexoCanvas = null;
    this._nexoCtx = null;
    this._fxCanvas = null;
    this._fxCtx = null;
    this._particles = [];

    this._boundFrame = this._tick.bind(this);
    this._boundKeydown = this._onKeydown.bind(this);
    this._boundVisibility = this._onVisibilityChange.bind(this);
  }

  get selectedWorld() {
    return WORLD_SELECT_DEFS[this.selectedIndex] || WORLD_SELECT_DEFS[0];
  }

  mount(containerEl, progress, settings = {}, initialWorldId = null) {
    this.unmount();
    if (!containerEl) return;

    this._container = containerEl;
    this._progress = progress;
    this._settings = settings || {};
    this._entering = false;
    this.mounted = true;

    const initIdx = WORLD_SELECT_DEFS.findIndex((w) => w.id === initialWorldId);
    this.selectedIndex = initIdx >= 0 ? initIdx : 0;
    this._nexoExpr = 'happy';
    this._nexoReactTimer = 1.5;

    const qaAll = Boolean(this._settings.qaUnlockAllLevels);
    const finalUnlocked = progress.isLevelUnlocked(FINAL_BOSS_LEVEL_ID, qaAll);
    const hub = computeHubState(progress.state);
    const active = this.selectedWorld;

    const cardsHtml = WORLD_SELECT_DEFS.map((w, idx) => {
      const worldObj = CAMPAIGN_WORLDS.find((cw) => cw.id === w.id);
      const unlocked = progress.isWorldUnlocked(w.id, qaAll);
      const doneCount = worldObj
        ? worldObj.levels.filter((l) => progress.state.completed_level_ids.includes(l.level_id)).length
        : 0;
      const isSelected = idx === this.selectedIndex;
      const prof = getWorldUiProfile(w.id);
      const hasFrag = prof?.fragmentId && progress.state.fragments.includes(prof.fragmentId);

      return `
        <button
          type="button"
          class="ws-world-card ${isSelected ? 'is-selected' : ''} ${unlocked ? 'is-unlocked' : 'is-locked'}"
          data-open-world="${w.id}"
          data-world-idx="${idx}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
          aria-label="${w.cardTitle} — Fragmento ${w.fragmentLabel}${unlocked ? '' : ' (Bloqueado)'}"
          style="--card-idx:${idx};--card-accent:${w.accent};--card-glow:${w.glow}"
        >
          <span class="ws-select-pointer" aria-hidden="true"></span>
          <div class="ws-card-inner">
            <div class="ws-card-art" aria-hidden="true"></div>
            <div class="ws-card-top-overlay">
              <div class="ws-card-title">${w.cardTitle}</div>
              ${renderWorldEmblemSvg(w.id)}
            </div>
            ${unlocked ? '' : '<span class="ws-card-lock-badge" aria-hidden="true">🔒</span>'}
            <div class="ws-card-bottom-bar">
              <span>${doneCount}/6</span>
              <span style="color:${hasFrag ? '#ffca28' : '#94a3b8'}">${hasFrag ? '◆' : '◇'}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');

    containerEl.classList.remove('main-menu-mode');
    containerEl.classList.add('world-select-mode');
    containerEl.classList.remove('hidden');
    containerEl.innerHTML = `
      <div id="ws-root" class="ws-root" style="--ws-active-color:${active.accent};--ws-active-glow:${active.glow};--ws-active-idx:${active.index};--ws-glow-x:${this._glowXPercent(active.index)};--ws-parallax-x:${this._parallaxPx(active.index)}">
        <div class="ws-bg-layer" aria-hidden="true"></div>
        <div class="ws-bg-vignette" aria-hidden="true"></div>
        <canvas id="ws-fx-canvas" class="ws-fx-canvas" aria-hidden="true"></canvas>

        <div class="ws-shell">
          <header class="ws-header-row">
            <div class="ws-slot-pill">
              <span>SLOT 0${progress.activeSlotId || 1}</span>
              <span>·</span>
              <span>◆ ${progress.state.fragments.length}/7</span>
              <span>·</span>
              <span>◈ ${progress.state.chrono_crystals || 0}</span>
            </div>

            <div class="ws-header-frame-wrap">
              <div class="ws-header-wings left" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
              <div class="ws-header-plate">
                <div class="ws-brand-top">BOLT · AVENTURA</div>
                <h1 class="ws-main-title">SELEÇÃO DE MUNDOS</h1>
                <div class="ws-subtitle">SETE UNIVERSOS. <strong>SETE FRAGMENTOS.</strong> UMA ÚLTIMA ESPERANÇA.</div>
              </div>
              <div class="ws-header-wings right" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
            </div>

            <div class="ws-hub-dock" aria-label="Atalhos do Hub Central">
              <button id="hub-open-expeditions" class="ws-hub-chip" type="button" title="Expedições">🧭 <span class="ws-chip-txt">${hub.missionsDone}/14</span></button>
              <button id="hub-open-equipment" class="ws-hub-chip" type="button" title="Equipamentos e NEXO">⚙ <span class="ws-chip-txt">NEXO</span></button>
              <button id="hub-open-encyclopedia" class="ws-hub-chip" type="button" title="Enciclopédia e Coleções">📘</button>
              <button id="hub-open-skins" class="ws-hub-chip" type="button" title="Skins de BOLT">🛡</button>
              <button id="hub-talk-nexo" class="ws-hub-chip" type="button" title="Falar com NEXO">💬</button>
              ${finalUnlocked ? `<button id="ws-open-architect" class="ws-hub-chip is-architect" data-level-id="${FINAL_BOSS_LEVEL_ID}" type="button" title="Núcleo da Eternidade">⚡ <span class="ws-chip-txt">FINAL</span></button>` : ''}
            </div>
          </header>

          <div class="ws-nexo-stage">
            <div id="ws-nexo-speech" class="ws-nexo-speech">${active.nexoHint}</div>
            <canvas id="ws-nexo-canvas" class="ws-nexo-canvas" width="320" height="150" aria-label="NEXO animado"></canvas>
            <div class="ws-nexo-tag">NEXO</div>
          </div>

          <section class="ws-cards-stage" aria-label="Sete Universos">
            <div class="ws-cards-row" role="listbox" aria-label="Escolha um mundo">
              ${cardsHtml}
            </div>
            <div class="ws-deck-glow" aria-hidden="true"></div>
          </section>

          <footer class="ws-footer-panel">
            <div class="ws-footer-left">
              <div id="ws-preview-thumb" class="ws-preview-thumb" aria-hidden="true"></div>
              <div class="ws-info-divider" aria-hidden="true"></div>
              <div class="ws-info-text">
                <div id="ws-info-num" class="ws-info-num">MUNDO ${active.number} / 07</div>
                <div id="ws-info-name" class="ws-info-name">${active.displayName}</div>
                <div id="ws-info-fragment" class="ws-info-fragment">FRAGMENTO: <strong>${active.fragmentLabel}</strong></div>
                <div id="ws-info-meta" class="ws-info-meta"></div>
              </div>
            </div>

            <div class="ws-footer-actions">
              <button id="ws-btn-enter" class="ws-btn-enter" type="button">« ENTRAR »</button>
              <button id="ws-btn-back" class="ws-btn-back" type="button">← VOLTAR</button>
            </div>
          </footer>
        </div>
      </div>
    `;

    this._wireDomEvents();
    this._refreshFooter();
    this._initCanvases();
    this._startAnimationLoop();
  }

  unmount() {
    this.mounted = false;
    this._entering = false;
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this._boundKeydown);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._boundVisibility);
    }
    this._container?.classList?.remove('world-select-mode');
    this._nexoCanvas = null;
    this._nexoCtx = null;
    this._fxCanvas = null;
    this._fxCtx = null;
  }

  selectWorldByIndex(index, { silent = false } = {}) {
    const safeIdx = ((index % WORLD_SELECT_DEFS.length) + WORLD_SELECT_DEFS.length) % WORLD_SELECT_DEFS.length;
    const changed = safeIdx !== this.selectedIndex;
    this.selectedIndex = safeIdx;
    const w = this.selectedWorld;
    const qaAll = Boolean(this._settings?.qaUnlockAllLevels);
    const unlocked = this._progress ? this._progress.isWorldUnlocked(w.id, qaAll) : true;

    const root = this._container?.querySelector?.('#ws-root');
    if (root?.style) {
      root.style.setProperty('--ws-active-color', w.accent);
      root.style.setProperty('--ws-active-glow', w.glow);
      root.style.setProperty('--ws-active-idx', String(w.index));
      root.style.setProperty('--ws-glow-x', this._glowXPercent(w.index));
      root.style.setProperty('--ws-parallax-x', this._parallaxPx(w.index));
    }

    this._container?.querySelectorAll?.('.ws-world-card')?.forEach((card) => {
      const idx = Number(card.getAttribute('data-world-idx'));
      const sel = idx === safeIdx;
      card.classList.toggle('is-selected', sel);
      card.setAttribute('aria-pressed', sel ? 'true' : 'false');
      if (sel && typeof card.scrollIntoView === 'function') {
        try {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        } catch (_) {}
      }
    });

    this._nexoExpr = unlocked ? w.nexoExpr : 'surprised';
    this._nexoReactTimer = 1.35;
    const speechEl = this._container?.querySelector?.('#ws-nexo-speech');
    if (speechEl) {
      speechEl.textContent = unlocked
        ? w.nexoHint
        : `Conclua o Mundo 0${Math.max(1, safeIdx)} para abrir ${w.displayName}!`;
    }

    this._refreshFooter(changed);
    if (!silent) {
      this.callbacks.onUiSound?.('ui_slot');
    }
    return w;
  }

  confirmEnterSelected() {
    if (!this.mounted || this._entering) return false;
    const w = this.selectedWorld;
    const qaAll = Boolean(this._settings?.qaUnlockAllLevels);
    const unlocked = this._progress ? this._progress.isWorldUnlocked(w.id, qaAll) : true;
    const enterBtn = this._container?.querySelector?.('#ws-btn-enter');

    if (!unlocked) {
      this.callbacks.onUiSound?.('shop_denied');
      this._nexoExpr = 'surprised';
      this._nexoReactTimer = 1.2;
      if (enterBtn) {
        enterBtn.classList.remove('is-shake');
        void enterBtn.offsetWidth;
        enterBtn.classList.add('is-shake');
      }
      this.callbacks.onShowToast?.(`Mundo ${w.number} (${w.displayName}) ainda está bloqueado.`, 2000);
      return false;
    }

    this._entering = true;
    this._nexoExpr = 'energy_field';
    this._nexoReactTimer = 1.2;
    this.callbacks.onUiSound?.('ui_confirm');
    enterBtn?.classList?.add('is-confirming');
    this._container?.querySelector?.('#ws-root')?.classList?.add('is-exiting');

    const worldId = w.id;
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      this.unmount();
      this.callbacks.onEnterWorld?.(worldId);
    }, 180);
    return true;
  }

  triggerBack() {
    if (!this.mounted || this._entering) return;
    this.callbacks.onUiSound?.('ui_cancel');
    this.unmount();
    this.callbacks.onBackToMenu?.();
  }

  _refreshFooter(pulseThumb = false) {
    if (!this._container?.querySelector) return;
    const w = this.selectedWorld;
    const qaAll = Boolean(this._settings?.qaUnlockAllLevels);
    const unlocked = this._progress ? this._progress.isWorldUnlocked(w.id, qaAll) : true;
    const worldObj = CAMPAIGN_WORLDS.find((cw) => cw.id === w.id);
    const doneCount = (worldObj && this._progress)
      ? worldObj.levels.filter((l) => this._progress.state.completed_level_ids.includes(l.level_id)).length
      : 0;
    const envStatus = this._progress ? computeWorldEnvironmentalStatus(w.id, this._progress.state) : null;

    const numEl = this._container.querySelector('#ws-info-num');
    const nameEl = this._container.querySelector('#ws-info-name');
    const fragEl = this._container.querySelector('#ws-info-fragment');
    const metaEl = this._container.querySelector('#ws-info-meta');
    const thumbEl = this._container.querySelector('#ws-preview-thumb');
    const enterBtn = this._container.querySelector('#ws-btn-enter');

    if (numEl) numEl.textContent = `MUNDO ${w.number} / 07`;
    if (nameEl) nameEl.textContent = w.displayName;
    if (fragEl) fragEl.innerHTML = `FRAGMENTO: <strong>${w.fragmentLabel}</strong>`;
    if (metaEl) {
      metaEl.textContent = unlocked
        ? `Fases concluídas: ${doneCount}/6${envStatus ? ` · ${envStatus.label}` : ''}`
        : `🔒 Bloqueado · Derrote o Guardião do Mundo 0${Math.max(1, w.index)} para desbloquear`;
    }
    if (thumbEl && pulseThumb) {
      thumbEl.classList.remove('is-pulse');
      void thumbEl.offsetWidth;
      thumbEl.classList.add('is-pulse');
    }
    if (enterBtn) {
      enterBtn.classList.toggle('is-locked-btn', !unlocked);
      enterBtn.textContent = unlocked ? '« ENTRAR »' : '🔒 BLOQUEADO';
    }
  }

  _wireDomEvents() {
    this._container?.querySelectorAll?.('.ws-world-card')?.forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-world-idx'));
        if (idx === this.selectedIndex) {
          this.confirmEnterSelected();
        } else {
          this.selectWorldByIndex(idx);
        }
      });
    });

    this._container?.querySelector?.('#ws-btn-enter')?.addEventListener('click', () => {
      this.confirmEnterSelected();
    });
    this._container?.querySelector?.('#ws-btn-back')?.addEventListener('click', () => {
      this.triggerBack();
    });

    const bindHub = (sel, fn) => {
      this._container?.querySelector?.(sel)?.addEventListener('click', () => {
        this.callbacks.onUiSound?.('ui');
        this.unmount();
        fn?.();
      });
    };
    bindHub('#hub-open-expeditions', () => this.callbacks.onOpenExpeditions?.());
    bindHub('#hub-open-equipment', () => this.callbacks.onOpenEquipment?.());
    bindHub('#hub-open-encyclopedia', () => this.callbacks.onOpenEncyclopedia?.());
    bindHub('#hub-open-skins', () => this.callbacks.onOpenSkins?.());
    this._container?.querySelector?.('#hub-talk-nexo')?.addEventListener('click', () => {
      this.callbacks.onUiSound?.('ui');
      this._nexoExpr = 'cheer';
      this._nexoReactTimer = 1.6;
      this.callbacks.onTalkHubNpc?.();
    });
    this._container?.querySelector?.('#ws-open-architect')?.addEventListener('click', () => {
      this.callbacks.onUiSound?.('ui_confirm');
      this.unmount();
      this.callbacks.onStartLevel?.(FINAL_BOSS_LEVEL_ID);
    });

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this._boundKeydown);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._boundVisibility);
    }
  }

  _onKeydown(e) {
    if (!this.mounted || this._entering) return;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      this.selectWorldByIndex(this.selectedIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      this.selectWorldByIndex(this.selectedIndex - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.confirmEnterSelected();
    } else if (e.key === 'Escape' || e.key === 'Backspace') {
      e.preventDefault();
      this.triggerBack();
    }
  }

  _onVisibilityChange() {
    if (typeof document === 'undefined') return;
    if (document.hidden && this._rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    } else if (!document.hidden && this.mounted && this._rafId === null) {
      this._lastMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
      this._startAnimationLoop();
    }
  }

  _initCanvases() {
    this._nexoCanvas = this._container?.querySelector?.('#ws-nexo-canvas') || null;
    this._nexoCtx = this._nexoCanvas?.getContext?.('2d') || null;

    this._fxCanvas = this._container?.querySelector?.('#ws-fx-canvas') || null;
    if (this._fxCanvas) {
      this._fxCanvas.width = 640;
      this._fxCanvas.height = 360;
      this._fxCtx = this._fxCanvas.getContext?.('2d') || null;
    }

    const lowQuality = this._settings?.graphicsQuality === 'low';
    const count = lowQuality ? 10 : 22;
    this._particles = Array.from({ length: count }, (_, i) => ({
      x: ((i * 89 + 31) % 640),
      y: ((i * 67 + 19) % 360),
      vy: 9 + (i % 5) * 4.2,
      r: 1.2 + (i % 3) * 0.7,
      phase: i * 0.75
    }));

    const loadedSheet = this.callbacks.getAssets?.()?.get?.('nexo_sheet');
    if (!loadedSheet && !this._nexoFallbackImg && typeof Image !== 'undefined') {
      const img = new Image();
      img.src = './assets/sprites/nexo-sheet.png';
      this._nexoFallbackImg = img;
    }
  }

  _startAnimationLoop() {
    if (typeof requestAnimationFrame !== 'function') {
      this._renderNexo(0);
      this._renderParticles(0);
      return;
    }
    this._lastMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    this._rafId = requestAnimationFrame(this._boundFrame);
  }

  _tick(now) {
    if (!this.mounted) {
      this._rafId = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - this._lastMs) / 1000));
    this._lastMs = now;
    this._animTime += dt;

    if (this._nexoReactTimer > 0) {
      this._nexoReactTimer = Math.max(0, this._nexoReactTimer - dt);
    } else {
      this._blinkTimer -= dt;
      if (this._blinkTimer <= 0) {
        this._nexoExpr = 'blink';
        if (this._blinkTimer <= -0.15) {
          this._blinkTimer = 3.0 + (Math.sin(this._animTime * 1.3) + 1) * 1.2;
          this._nexoExpr = Math.sin(this._animTime * 0.45) > 0.25 ? 'happy' : 'idle';
        }
      }
    }

    this._renderParticles(dt);
    this._renderNexo(dt);
    this._rafId = requestAnimationFrame(this._boundFrame);
  }

  _renderParticles(dt) {
    const ctx = this._fxCtx;
    const canvas = this._fxCanvas;
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const color = this.selectedWorld.accent;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    for (let i = 0; i < this._particles.length; i++) {
      const p = this._particles[i];
      p.y -= p.vy * dt;
      p.x += Math.sin(this._animTime * 1.4 + p.phase) * 5 * dt;
      if (p.y < -6) {
        p.y = h + 4;
        p.x = (p.x + 137) % w;
      }
      ctx.globalAlpha = 0.28 + Math.abs(Math.sin(this._animTime * 2 + p.phase)) * 0.42;
      ctx.fillStyle = i % 3 === 0 ? color : '#7dd3fc';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _renderNexo() {
    const ctx = this._nexoCtx;
    const canvas = this._nexoCanvas;
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const t = this._animTime;
    const cx = w * 0.5;
    const ringY = h * 0.74;

    ctx.clearRect(0, 0, w, h);
    ctx.save();

    const coneGrad = ctx.createLinearGradient(cx, ringY + 8, cx, ringY - 82);
    coneGrad.addColorStop(0, 'rgba(0, 229, 255, 0.36)');
    coneGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.14)');
    coneGrad.addColorStop(1, 'rgba(0, 229, 255, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 58, ringY);
    ctx.lineTo(cx - 34, ringY - 76);
    ctx.lineTo(cx + 34, ringY - 76);
    ctx.lineTo(cx + 58, ringY);
    ctx.closePath();
    ctx.fill();

    const ringPulse = 1 + Math.sin(t * 2.8) * 0.035;
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.82)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(cx, ringY, 108 * ringPulse, 21 * ringPulse, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(186, 230, 253, 0.75)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([18, 12]);
    ctx.lineDashOffset = -t * 36;
    ctx.beginPath();
    ctx.ellipse(cx, ringY, 82, 14, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const hoverY = Math.sin(t * 2.9) * 6.5;
    const driftX = Math.cos(t * 1.7) * 3.2;
    const depthScale = 1.0 + Math.sin(t * 1.9) * 0.035;
    const tiltRad = Math.sin(t * 1.45) * 0.065;
    const nexoX = cx + driftX;
    const nexoY = h * 0.44 + hoverY;

    const thrustH = 16 + Math.sin(t * 18) * 5;
    const thrustGrad = ctx.createRadialGradient(nexoX, nexoY + 34, 2, nexoX, nexoY + 38, thrustH + 10);
    thrustGrad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    thrustGrad.addColorStop(0.4, 'rgba(0, 229, 255, 0.72)');
    thrustGrad.addColorStop(1, 'rgba(0, 229, 255, 0)');
    ctx.fillStyle = thrustGrad;
    ctx.beginPath();
    ctx.ellipse(nexoX, nexoY + 38, 13, thrustH, 0, 0, Math.PI * 2);
    ctx.fill();

    const assets = this.callbacks.getAssets?.();
    const sheet = assets?.get?.('nexo_sheet') || (this._nexoFallbackImg?.complete && this._nexoFallbackImg.naturalWidth > 0 ? this._nexoFallbackImg : null);
    const atlas = assets?.get?.('nexo_atlas') || { frameWidth: 128, frameHeight: 128, cols: 4, frames: NEXO_FRAME_NAMES };

    ctx.translate(nexoX, nexoY);
    ctx.rotate(tiltRad);
    ctx.scale(depthScale, depthScale);

    if (sheet) {
      const frames = atlas.frames || NEXO_FRAME_NAMES;
      const fIdx = Math.max(0, frames.indexOf(this._nexoExpr));
      const cols = atlas.cols || 4;
      const fw = atlas.frameWidth || 128;
      const fh = atlas.frameHeight || 128;
      const col = fIdx % cols;
      const row = Math.floor(fIdx / cols);
      const drawSize = 98;
      ctx.drawImage(sheet, col * fw, row * fh, fw, fh, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
    } else {
      ctx.fillStyle = '#f1f5f9';
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#061024';
      ctx.fillRect(-18, -11, 36, 20);
      ctx.fillStyle = '#00e5ff';
      ctx.fillRect(-11, -5, 7, 9);
      ctx.fillRect(4, -5, 7, 9);
    }

    ctx.restore();
  }

  _glowXPercent(idx) {
    return `${(7.14 + idx * 14.28).toFixed(2)}%`;
  }

  _parallaxPx(idx) {
    const offset = (3 - idx) * 5.5;
    return `${offset.toFixed(1)}px`;
  }
}
