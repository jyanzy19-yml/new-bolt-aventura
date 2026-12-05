// Controlador dedicado da camada de HUD em tempo real, overlay de carregamento personalizado por universo,
// notificações (toasts) e guarda de orientação paisagem — desacoplado dos menus de tela cheia.
import { LOADING_TIPS_BY_WORLD } from '../systems/ExtrasCatalog.js';

export class HudController {
  constructor(dom, actions) {
    this.dom = dom;
    this.actions = actions;
    this._toastTimer = null;
    this._orientationDismissed = false;
    this._loadingTips = [
      'SETE UNIVERSOS. SETE FRAGMENTOS. UMA ÚLTIMA ESPERANÇA.',
      'Toque em NEXO no HUD para alternar entre Pulso EMP Temporal, Escudo de Fase e Sobrecarga Crono.',
      'Procure Terminais de Puzzle nas fases L2 e L4 de cada universo para restaurar o ambiente e ganhar Componentes.',
      'Cada fragmento recuperado evolui o Hub Central e desbloqueia novas interações.'
    ];

    this.dom.pauseBtn?.addEventListener('click', () => this.actions.onTogglePause?.());
    this.dom.muteBtn?.addEventListener('click', () => this.actions.onToggleMute?.());
    this.dom.fullscreenBtn?.addEventListener('click', () => this.actions.onToggleFullscreen?.());
    this.dom.weaponPill?.addEventListener('click', () => this.actions.onCycleWeapon?.());
    this.dom.autofirePill?.addEventListener('click', () => this.actions.onToggleAutoFire?.());
    this.dom.nexoPill?.addEventListener('click', () => this.actions.onCycleNexoAbility?.());
    this.dom.loadingRetryBtn?.addEventListener('click', () => this.actions.onRetryBoot?.());
    [this.dom.weaponSlot0, this.dom.weaponSlot1, this.dom.weaponSlot2].forEach((btn, idx) => {
      btn?.addEventListener('click', () => this.actions.onSelectWeapon?.(idx));
    });
    this.dom.dismissOrientationBtn?.addEventListener('click', () => {
      this._orientationDismissed = true;
      this.dom.orientationGuard?.classList.add('hidden');
    });
  }

  setHudVisible(visible) {
    this.dom.hudLayer?.classList.toggle('hidden', !visible);
    if (!visible) this.dom.lowHpVignette?.classList.add('hidden');
  }

  setTouchVisible(visible) {
    this.dom.touchLayer?.classList.toggle('hidden', !visible);
  }

  showLoading(message = 'Inicializando sistemas...', { worldId = null, stageTitle = null } = {}) {
    if (this.dom.loadingStatus) {
      this.dom.loadingStatus.textContent = stageTitle ? `${stageTitle} — ${message}` : message;
    }
    if (this.dom.loadingFill) this.dom.loadingFill.style.width = '0%';
    const pctEl = this.dom.loadingPercent || (typeof document !== 'undefined' ? document.getElementById('loading-percent') : null);
    if (pctEl) pctEl.textContent = '0%';
    this.dom.loadingRetryBtn?.classList.add('hidden');
    const wSpec = worldId ? LOADING_TIPS_BY_WORLD[worldId] : null;
    if (this.dom.loadingLayer?.style) {
      this.dom.loadingLayer.style.backgroundImage = wSpec
        ? `linear-gradient(180deg, rgba(6,10,26,0.72), rgba(5,8,20,0.92)), url('${wSpec.bg}')`
        : '';
      this.dom.loadingLayer.style.backgroundSize = 'cover';
      this.dom.loadingLayer.style.backgroundPosition = 'center';
    }
    if (this.dom.loadingTip) {
      const pool = wSpec?.tips?.length ? wSpec.tips : this._loadingTips;
      const tip = pool[Math.floor(Math.random() * pool.length)];
      this.dom.loadingTip.textContent = wSpec ? `${wSpec.name}: ${tip}` : tip;
    }
    this.dom.loadingLayer?.classList.remove('hidden');
  }

  showLoadingError(message = 'Falha ao carregar recursos essenciais.') {
    if (this.dom.loadingStatus) this.dom.loadingStatus.textContent = message;
    this.dom.loadingRetryBtn?.classList.remove('hidden');
    this.dom.loadingLayer?.classList.remove('hidden');
  }

  setLoadingProgress(ratio, label) {
    if (typeof ratio === 'number' && Number.isFinite(ratio)) {
      const pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));
      if (this.dom.loadingFill) this.dom.loadingFill.style.width = `${pct}%`;
      const pctEl = this.dom.loadingPercent || (typeof document !== 'undefined' ? document.getElementById('loading-percent') : null);
      if (pctEl) pctEl.textContent = `${pct}%`;
    }
    if (this.dom.loadingStatus && label) {
      this.dom.loadingStatus.textContent = label;
    }
  }

  hideLoading() {
    this.dom.loadingLayer?.classList.add('hidden');
  }

  showToast(message, durationMs = 2400) {
    if (!this.dom.hudToast) return;
    this.dom.hudToast.textContent = message;
    this.dom.hudToast.classList.remove('hidden');
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.dom.hudToast?.classList.add('hidden');
    }, durationMs);
  }

  updateOrientationGuard(isLandscape) {
    if (this._orientationDismissed) return;
    this.dom.orientationGuard?.classList.toggle('hidden', isLandscape);
  }

  updateHud({ player, weapon, weaponIndex = 0, autoFire = false, nexoAbility = 'emp_pulse', nexoReadyRatio = 1, level, boss, progress, collectibles, nearbyNpc, contextualPrompt = null, weather = null, perfText, showPerf, muted = false }) {
    if (this.dom.hpFill) {
      this.dom.hpFill.style.width = `${Math.round(player.health.ratio * 100)}%`;
    }
    if (this.dom.boltPortrait && player?.health) {
      const hpRatio = player.health.ratio ?? 1;
      const isHurt = (player.health.hitFlashTimer || 0) > 0 || (player.health.invulnTimer || 0) > 0.45;
      const isCrit = !player.health.dead && hpRatio <= 0.25;
      const isAlert = Boolean(boss && !boss.dead) || Boolean(autoFire) || Boolean(player.isDashing);
      const pState = isHurt ? 'damage' : (isCrit ? 'critical' : (isAlert ? 'alert' : 'normal'));
      const pRow = pState === 'damage' ? 2 : (pState === 'critical' ? 3 : (pState === 'alert' ? 1 : 0));
      const pFps = pState === 'damage' ? 10 : (pState === 'alert' ? 7 : (pState === 'critical' ? 6 : 4));
      const nowSec = (typeof performance !== 'undefined' ? performance.now() : Date.now()) * 0.001;
      const pCol = Math.floor(nowSec * pFps) % 4;
      this.dom.boltPortrait.setAttribute?.('data-portrait-state', pState);
      if (this.dom.boltPortrait.style) {
        this.dom.boltPortrait.style.setProperty('--portrait-col', String(pCol));
        this.dom.boltPortrait.style.setProperty('--portrait-row', String(pRow));
      }
      if (this.dom.boltPortrait.classList) {
        this.dom.boltPortrait.classList.toggle('state-normal', pState === 'normal');
        this.dom.boltPortrait.classList.toggle('state-alert', pState === 'alert');
        this.dom.boltPortrait.classList.toggle('state-damage', pState === 'damage');
        this.dom.boltPortrait.classList.toggle('state-critical', pState === 'critical');
      }
    }
    if (this.dom.hpText) {
      this.dom.hpText.textContent = `${Math.ceil(player.health.hp)}/${player.health.maxHp}`;
    }
    if (this.dom.shieldPill) {
      this.dom.shieldPill.classList.toggle('hidden', !player.hasOverchargeShield);
    }
    if (this.dom.dashFill) {
      this.dom.dashFill.style.width = `${Math.round(player.dashReadyRatio * 100)}%`;
    }
    if (this.dom.weaponName) {
      this.dom.weaponName.textContent = weapon.name;
      this.dom.weaponName.style.color = weapon.color;
    }
    if (this.dom.autofirePill) {
      this.dom.autofirePill.classList.toggle('is-active', Boolean(autoFire));
    }
    if (this.dom.autofireLabel) {
      this.dom.autofireLabel.textContent = autoFire ? 'TIRO: AUTO ●' : 'TIRO: MANUAL';
    }
    if (this.dom.nexoLabel) {
      const abName = nexoAbility === 'phase_shield' ? 'FASE' : (nexoAbility === 'chrono_overcharge' ? 'CRONO' : 'EMP');
      this.dom.nexoLabel.textContent = nexoReadyRatio >= 0.99 ? `NEXO: ${abName}` : `NEXO: ${abName} ${Math.round(nexoReadyRatio * 100)}%`;
    }
    if (this.dom.nexoPill) {
      this.dom.nexoPill.classList.toggle('is-ready', nexoReadyRatio >= 0.99);
    }
    if (this.dom.touchShootBtn) {
      this.dom.touchShootBtn.classList.toggle('is-autofire-active', Boolean(autoFire));
      this.dom.touchShootBtn.setAttribute('aria-pressed', autoFire ? 'true' : 'false');
      const modeTag = this.dom.touchShootBtn.querySelector?.('.shoot-mode-tag');
      if (modeTag) modeTag.textContent = autoFire ? 'AUTO ON' : 'TOQUE';
    }
    [this.dom.weaponSlot0, this.dom.weaponSlot1, this.dom.weaponSlot2].forEach((btn, idx) => {
      if (!btn) return;
      btn.classList.toggle('active', idx === weaponIndex);
      btn.style.borderColor = idx === weaponIndex ? weapon.color : 'transparent';
    });
    if (this.dom.fragmentsCount) {
      this.dom.fragmentsCount.textContent = `${progress.state.fragments.length}/7`;
    }
    if (this.dom.crystalsCount) {
      this.dom.crystalsCount.textContent = String(progress.state.chrono_crystals || 0);
    }
    if (this.dom.secretsCount) {
      this.dom.secretsCount.textContent = String(progress.state.collected_secrets.length);
    }
    if (this.dom.keyPill) {
      const hasKey = Boolean(collectibles && collectibles.keysHeld.size > 0);
      this.dom.keyPill.classList.toggle('hidden', !hasKey);
    }
    if (this.dom.weatherPill) {
      const hasW = Boolean(weather && weather.label);
      this.dom.weatherPill.classList.toggle('hidden', !hasW);
      if (hasW) {
        if (this.dom.weatherLabel) this.dom.weatherLabel.textContent = weather.label;
        if (this.dom.weatherIcon?.style) {
          this.dom.weatherIcon.style.backgroundPosition = `${Math.round((weather.iconCol || 0) * 33.333)}% 100%`;
        }
      }
    }
    if (this.dom.levelTitle && level) {
      this.dom.levelTitle.textContent = level.title;
    }
    if (this.dom.objective && level) {
      this.dom.objective.textContent = boss && !boss.dead
        ? level.primary_objective
        : (boss && boss.dead ? 'Guardião derrotado! Atravesse o Portal Temporal.' : level.primary_objective);
    }
    if (this.dom.levelProgressWrap && this.dom.levelProgressFill && level) {
      const isBossStage = Boolean(boss);
      this.dom.levelProgressWrap.classList.toggle('hidden', isBossStage);
      if (!isBossStage && level.goalPortal) {
        const span = Math.max(1, level.goalPortal.x - (level.spawn?.x || 0));
        const pct = Math.max(0, Math.min(100, Math.round(((player.x - (level.spawn?.x || 0)) / span) * 100)));
        this.dom.levelProgressFill.style.width = `${pct}%`;
      }
    }
    if (this.dom.bossBar) {
      const showBoss = Boolean(boss && !boss.dead);
      this.dom.bossBar.classList.toggle('hidden', !showBoss);
      if (showBoss) {
        if (this.dom.bossName) this.dom.bossName.textContent = `${boss.def.name} · FASE ${boss.phase}/3`;
        if (this.dom.bossFill) this.dom.bossFill.style.width = `${Math.round(boss.health.ratio * 100)}%`;
      }
    }
    if (this.dom.interactHint) {
      const showHint = Boolean(nearbyNpc || contextualPrompt);
      this.dom.interactHint.classList.toggle('hidden', !showHint);
      if (nearbyNpc) {
        this.dom.interactHint.textContent = `Toque em INT para falar com ${nearbyNpc.name}`;
      } else if (contextualPrompt) {
        this.dom.interactHint.textContent = `${contextualPrompt.icon || '✦'} ${contextualPrompt.label}`;
      }
    }
    if (this.dom.muteBtn) {
      this.dom.muteBtn.textContent = muted ? '🔇' : '🔊';
    }
    if (this.dom.touchDashBtn) {
      const dashPct = Math.round(player.dashReadyRatio * 100);
      this.dom.touchDashBtn.style.setProperty('--btn-ready-pct', `${dashPct}%`);
      this.dom.touchDashBtn.classList.toggle('is-recharging', dashPct < 99);
    }
    if (this.dom.touchNexoBtn) {
      const nexoPct = Math.round(nexoReadyRatio * 100);
      this.dom.touchNexoBtn.style.setProperty('--btn-ready-pct', `${nexoPct}%`);
      this.dom.touchNexoBtn.classList.toggle('is-recharging', nexoPct < 99);
    }
    if (this.dom.lowHpVignette) {
      const isLowHp = !player.health.dead && player.health.ratio <= 0.25;
      this.dom.lowHpVignette.classList.toggle('hidden', !isLowHp);
    }
    if (this.dom.perfBadge) {
      this.dom.perfBadge.classList.toggle('hidden', !showPerf);
      if (showPerf) this.dom.perfBadge.textContent = perfText;
    }
  }
}
