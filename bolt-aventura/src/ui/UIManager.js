import { COSMETICS } from '../gameplay/player/Cosmetics.js';
import { CAMPAIGN_WORLDS } from '../levels/LevelRegistry.js';
import { FRAGMENT_CATALOG } from '../gameplay/world/ItemCatalog.js';
import { ENEMY_ARCHETYPES } from '../gameplay/enemies/EnemyArchetypes.js';
import { BOSS_DEFS } from '../gameplay/enemies/BossSystem.js';
import { TUTORIAL_LEVEL_ID, FINAL_BOSS_LEVEL_ID } from '../core/constants.js';

export class UIManager {
  constructor(dom, actions) {
    this.dom = dom;
    this.actions = actions;
    this._toastTimer = null;

    this.dom.pauseBtn?.addEventListener('click', () => this.actions.onTogglePause());
    this.dom.muteBtn?.addEventListener('click', () => this.actions.onToggleMute?.());
    this.dom.fullscreenBtn?.addEventListener('click', () => this.actions.onToggleFullscreen?.());
    this.dom.weaponPill?.addEventListener('click', () => this.actions.onCycleWeapon?.());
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
  }

  setTouchVisible(visible) {
    this.dom.touchLayer?.classList.toggle('hidden', !visible);
  }

  showLoading(message = 'Carregando...') {
    if (this.dom.loadingStatus) this.dom.loadingStatus.textContent = message;
    if (this.dom.loadingFill) this.dom.loadingFill.style.width = '12%';
    this.dom.loadingLayer?.classList.remove('hidden');
  }

  setLoadingProgress(ratio, label) {
    if (this.dom.loadingFill && typeof ratio === 'number') {
      const pct = Math.max(5, Math.min(100, Math.round(ratio * 100)));
      this.dom.loadingFill.style.width = `${pct}%`;
    }
    if (this.dom.loadingStatus && label) {
      this.dom.loadingStatus.textContent = label;
    }
  }

  hideLoading() {
    this.dom.loadingLayer?.classList.add('hidden');
  }

  hideScreens() {
    this.dom.screenLayer?.classList.add('hidden');
    if (this.dom.screenLayer) this.dom.screenLayer.innerHTML = '';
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

  updateHud({ player, weapon, weaponIndex = 0, level, boss, progress, collectibles, nearbyNpc, perfText, showPerf, muted = false }) {
    if (this.dom.hpFill) {
      this.dom.hpFill.style.width = `${Math.round(player.health.ratio * 100)}%`;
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
      this.dom.interactHint.classList.toggle('hidden', !nearbyNpc);
      if (nearbyNpc) {
        this.dom.interactHint.textContent = `Interagir com ${nearbyNpc.name} [E / INT]`;
      }
    }
    if (this.dom.muteBtn) {
      this.dom.muteBtn.textContent = muted ? '🔇' : '🔊';
    }
    if (this.dom.perfBadge) {
      this.dom.perfBadge.classList.toggle('hidden', !showPerf);
      if (showPerf) this.dom.perfBadge.textContent = perfText;
    }
  }

  renderMainMenu(progress) {
    const hasSave = progress.hasSavedCampaign();
    const completed = progress.state.completed_level_ids.length;
    const frags = progress.state.fragments.length;
    const crystals = progress.state.chrono_crystals || 0;
    this._mountScreen(`
      <div class="screen-card">
        <div class="brand-hero">
          <div>
            <h1 class="brand-title">BOLT · AVENTURA</h1>
            <p class="brand-subtitle">Campanha 2D HTML5 Canvas · 7 Mundos · 42 Fases · Confronto Final: O Arquiteto</p>
          </div>
          <div class="hud-mono" style="text-align:right;color:#9eb3d4">
            <div>Fragmentos: <strong style="color:#ffca28">${frags}/7</strong> · Cristais: <strong style="color:#00e5ff">${crystals}</strong></div>
            <div>Fases concluídas: <strong style="color:#2ee59d">${completed}</strong> · Registros: <strong style="color:#ffd700">${progress.state.collected_secrets.length}</strong></div>
          </div>
        </div>
        <div class="menu-grid">
          <button id="menu-continue" class="btn btn-primary" type="button" ${hasSave ? '' : 'disabled'}>Continuar (${progress.state.current_level_id})</button>
          <button id="menu-new-game" class="btn" type="button">Novo Jogo</button>
          <button id="menu-tutorial" class="btn" type="button">Tutorial NEXO</button>
          <button id="menu-levels" class="btn" type="button">Seleção de Mundos / Fases</button>
          <button id="menu-cosmetics" class="btn" type="button">Cosméticos (${progress.state.unlocked_cosmetics.length}/9)</button>
          <button id="menu-archive" class="btn" type="button">Arquivo & Bestiário</button>
          <button id="menu-settings" class="btn" type="button">Configurações</button>
          <button id="menu-credits" class="btn btn-ghost" type="button">Créditos</button>
        </div>
        <div class="screen-footer">
          <span class="hud-mono" style="color:#9eb3d4">Teclado: A/D Mover · Espaço Pulo · Shift Dash · J Tiro · Q Arma · E Interagir · P Pausa</span>
          <span class="hud-mono" style="color:#00e5ff">Android Paisagem Multitouch Ativo</span>
        </div>
      </div>
    `);

    this._bind('menu-continue', () => this.actions.onContinue());
    this._bind('menu-new-game', () => this.renderConfirmNewGame());
    this._bind('menu-tutorial', () => this.actions.onStartLevel(TUTORIAL_LEVEL_ID));
    this._bind('menu-levels', () => this.actions.onOpenLevelSelect());
    this._bind('menu-cosmetics', () => this.actions.onOpenCosmetics());
    this._bind('menu-archive', () => this.actions.onOpenArchive());
    this._bind('menu-settings', () => this.actions.onOpenSettings('menu'));
    this._bind('menu-credits', () => this.actions.onOpenCredits());
  }

  renderArchive(progress) {
    const fragHtml = FRAGMENT_CATALOG.map((f) => {
      const owned = progress.state.fragments.includes(f.id);
      return `
        <div class="world-card" style="opacity:${owned ? 1 : 0.52}">
          <h3 style="color:${owned ? '#ffca28' : '#9eb3d4'}">${owned ? '◆ ' : '◇ '}${f.name}</h3>
          <p>${f.worldId} · ${f.worldName}</p>
          <div style="font-size:0.78rem;line-height:1.4;color:#d6e4f7">${owned ? f.lore : 'Ainda não recuperado. Derrote o Guardião correspondente.'}</div>
        </div>
      `;
    }).join('');

    const memoryEntries = Object.entries(progress.state.memory_archive || {});
    const memoryHtml = memoryEntries.length
      ? memoryEntries.map(([id, m]) => `
          <div class="setting-item">
            <strong style="color:#ffd700">★ ${m.name || id}</strong>
            <span style="color:#cfe0f7;font-size:0.8rem">${m.lore}</span>
          </div>
        `).join('')
      : '<p style="color:#9eb3d4;font-size:0.84rem">Nenhum Registro de Memória coletado ainda. Explore plataformas elevadas nas fases!</p>';

    const totalEnemies = Object.keys(ENEMY_ARCHETYPES).length;
    const seenEnemies = progress.state.discovered_enemies.length;
    const totalBosses = Object.keys(BOSS_DEFS).length;
    const seenBosses = progress.state.discovered_bosses.length;

    const enemyTags = progress.state.discovered_enemies.map((id) => {
      const def = ENEMY_ARCHETYPES[id];
      return def ? `<span class="hud-pill" style="border-color:${def.accent}">${def.world} · ${def.name}</span>` : '';
    }).join('');

    const bossTags = progress.state.discovered_bosses.map((id) => {
      const def = BOSS_DEFS[id];
      return def ? `<span class="hud-pill" style="border-color:${def.color};color:#fff8dc">👑 ${def.name}</span>` : '';
    }).join('');

    this._mountScreen(`
      <div class="screen-card">
        <div class="brand-hero">
          <div>
            <h2 style="margin:0">Arquivo de NEXO & Bestiário</h2>
            <p class="brand-subtitle">Fragmentos (${progress.state.fragments.length}/7) · Registros (${progress.state.collected_secrets.length}) · Inimigos (${seenEnemies}/${totalEnemies}) · Guardiões (${seenBosses}/${totalBosses})</p>
          </div>
          <button id="btn-back-menu" class="btn btn-ghost btn-sm" type="button">◀ Voltar</button>
        </div>

        <h3 style="margin:8px 0 6px;color:#00e5ff">Fragmentos do Núcleo da Eternidade</h3>
        <div class="world-grid">${fragHtml}</div>

        <h3 style="margin:16px 0 6px;color:#ffd700">Registros de Memória Coletados</h3>
        <div class="settings-grid">${memoryHtml}</div>

        <h3 style="margin:16px 0 6px;color:#ff8fa3">Bestiário Registrado (${seenEnemies}/${totalEnemies} Arquétipos)</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${enemyTags || '<span style="color:#9eb3d4;font-size:0.82rem">Enfrente inimigos na campanha para catalogar seus arquétipos.</span>'}</div>

        <h3 style="margin:16px 0 6px;color:#ffca28">Guardiões & Arquiteto Catalogados (${seenBosses}/${totalBosses})</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${bossTags || '<span style="color:#9eb3d4;font-size:0.82rem">Alcance as fases finais de cada mundo para registrar os Guardiões.</span>'}</div>
      </div>
    `);

    this._bind('btn-back-menu', () => this.actions.onReturnToMenu());
  }

  renderConfirmNewGame() {
    this._mountScreen(`
      <div class="screen-card" style="max-width:480px">
        <h2>Iniciar Novo Jogo?</h2>
        <p style="color:#9eb3d4">Seu progresso salvo atual (fases, checkpoints, fragmentos, cristais e cosméticos) será reiniciado do início da jornada.</p>
        <div class="screen-footer">
          <button id="btn-cancel-new" class="btn btn-ghost" type="button">Cancelar</button>
          <button id="btn-confirm-new" class="btn btn-danger" type="button">Confirmar Novo Jogo</button>
        </div>
      </div>
    `);
    this._bind('btn-cancel-new', () => this.actions.onReturnToMenu());
    this._bind('btn-confirm-new', () => this.actions.onNewGame());
  }

  renderLevelSelect(progress, settings) {
    const qaAll = Boolean(settings.qaUnlockAllLevels);
    const finalUnlocked = progress.isLevelUnlocked(FINAL_BOSS_LEVEL_ID, qaAll);

    const worldCards = CAMPAIGN_WORLDS.map((w, idx) => {
      const buttons = w.levels.map((lvl, lIdx) => {
        const unlocked = progress.isLevelUnlocked(lvl.level_id, qaAll);
        const done = progress.state.completed_level_ids.includes(lvl.level_id);
        const rank = progress.state.level_ranks?.[lvl.level_id];
        const isBoss = lIdx === 5;
        return `<button class="level-chip ${done ? 'completed' : ''} ${isBoss ? 'boss' : ''}" data-level-id="${lvl.level_id}" ${unlocked ? '' : 'disabled'}>
          ${isBoss ? '👑 ' : ''}${lvl.level_id}${rank ? ` [${rank}]` : (done ? ' ✓' : '')}
        </button>`;
      }).join('');
      return `
        <div class="world-card">
          <h3>M${idx + 1} · ${w.name}</h3>
          <p>Tema: ${w.themeWord}</p>
          <div class="level-btn-row">${buttons}</div>
        </div>
      `;
    }).join('');

    this._mountScreen(`
      <div class="screen-card">
        <div class="brand-hero">
          <div>
            <h2 style="margin:0">Seleção de Mundos e 42 Fases</h2>
            <p class="brand-subtitle">Conclua cada fase para desbloquear a próxima ou ative o modo QA em Configurações.</p>
          </div>
          <button id="btn-back-menu" class="btn btn-ghost btn-sm" type="button">◀ Voltar</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <button class="btn btn-sm" data-level-id="${TUTORIAL_LEVEL_ID}">Tutorial NEXO</button>
          <button class="btn btn-primary btn-sm" data-level-id="${FINAL_BOSS_LEVEL_ID}" ${finalUnlocked ? '' : 'disabled'}>
            ⚡ Confronto Final: O Arquiteto ${finalUnlocked ? '' : '(Requer 7 Fragmentos)'}
          </button>
        </div>
        <div class="world-grid">${worldCards}</div>
      </div>
    `);

    this._bind('btn-back-menu', () => this.actions.onReturnToMenu());
    this.dom.screenLayer?.querySelectorAll('[data-level-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-level-id');
        if (id) this.actions.onStartLevel(id);
      });
    });
  }

  renderCosmetics(progress) {
    const cards = COSMETICS.map((skin, skinIdx) => {
      const unlocked = progress.state.unlocked_cosmetics.includes(skin.id);
      const selected = progress.state.selected_cosmetic === skin.id;
      return `
        <div class="skin-card ${selected ? 'selected' : ''}">
          <div class="skin-sprite-preview" style="background-position: 0px -${skinIdx * 64}px" aria-hidden="true"></div>
          <div style="font-weight:700;font-size:0.84rem;margin-bottom:4px">${skin.name}</div>
          <div style="font-size:0.72rem;color:#9eb3d4;margin-bottom:8px">${skin.unlockHint}</div>
          <button class="btn btn-sm ${selected ? 'btn-primary' : ''}" data-skin-id="${skin.id}" ${unlocked ? '' : 'disabled'}>
            ${selected ? 'Equipada' : (unlocked ? 'Equipar' : 'Bloqueada')}
          </button>
        </div>
      `;
    }).join('');

    this._mountScreen(`
      <div class="screen-card">
        <div class="brand-hero">
          <div>
            <h2 style="margin:0">Aparências Cosméticas de BOLT (9)</h2>
            <p class="brand-subtitle">Cosméticos possuem acessórios visuais próprios — hitbox, física, Dash e armas permanecem 100% idênticos.</p>
          </div>
          <button id="btn-back-menu" class="btn btn-ghost btn-sm" type="button">◀ Voltar</button>
        </div>
        <div class="skin-grid">${cards}</div>
      </div>
    `);

    this._bind('btn-back-menu', () => this.actions.onReturnToMenu());
    this.dom.screenLayer?.querySelectorAll('[data-skin-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.actions.onSelectCosmetic(btn.getAttribute('data-skin-id'));
      });
    });
  }

  renderSettings(settings, returnTo = 'menu') {
    this._mountScreen(`
      <div class="screen-card">
        <div class="brand-hero">
          <div>
            <h2 style="margin:0">Configurações</h2>
            <p class="brand-subtitle">Áudio, Controles Touch, Desempenho Mobile e QA</p>
          </div>
          <button id="btn-settings-back" class="btn btn-ghost btn-sm" type="button">◀ Voltar</button>
        </div>
        <div class="settings-grid">
          <label class="setting-item">
            <span>Volume Geral (${Math.round(settings.masterVolume * 100)}%)</span>
            <input id="set-master" type="range" min="0" max="1" step="0.05" value="${settings.masterVolume}" />
          </label>
          <label class="setting-item">
            <span>Música (${Math.round(settings.musicVolume * 100)}%)</span>
            <input id="set-music" type="range" min="0" max="1" step="0.05" value="${settings.musicVolume}" />
          </label>
          <label class="setting-item">
            <span>Efeitos Sonoros (${Math.round(settings.sfxVolume * 100)}%)</span>
            <input id="set-sfx" type="range" min="0" max="1" step="0.05" value="${settings.sfxVolume}" />
          </label>
          <label class="setting-item">
            <span><input id="set-muted" type="checkbox" ${settings.muted ? 'checked' : ''} /> Silenciar todo o áudio</span>
          </label>
          <label class="setting-item">
            <span>Escala dos Botões Touch (${settings.touchScale.toFixed(2)}x)</span>
            <input id="set-touch-scale" type="range" min="0.8" max="1.3" step="0.05" value="${settings.touchScale}" />
          </label>
          <label class="setting-item">
            <span>Opacidade dos Controles (${Math.round(settings.touchOpacity * 100)}%)</span>
            <input id="set-touch-opacity" type="range" min="0.3" max="0.95" step="0.05" value="${settings.touchOpacity}" />
          </label>
          <label class="setting-item">
            <span><input id="set-force-touch" type="checkbox" ${settings.forceShowTouch ? 'checked' : ''} /> Exibir controles touch no desktop</span>
          </label>
          <label class="setting-item">
            <span><input id="set-left-handed" type="checkbox" ${settings.leftHandedTouch ? 'checked' : ''} /> Modo canhoto (inverter controles touch)</span>
          </label>
          <label class="setting-item">
            <span>Limite de DPR (Performance Android)</span>
            <select id="set-dpr">
              <option value="1" ${settings.maxDpr === 1 ? 'selected' : ''}>1.0x (Economia / Helio G99)</option>
              <option value="1.5" ${settings.maxDpr === 1.5 ? 'selected' : ''}>1.5x (Equilibrado)</option>
              <option value="2" ${settings.maxDpr === 2 ? 'selected' : ''}>2.0x (Alta nitidez)</option>
            </select>
          </label>
          <label class="setting-item">
            <span><input id="set-haptics" type="checkbox" ${settings.hapticsEnabled !== false ? 'checked' : ''} /> Vibração tátil mobile (Dash/Impacto)</span>
          </label>
          <label class="setting-item">
            <span><input id="set-adaptive" type="checkbox" ${settings.adaptiveQuality !== false ? 'checked' : ''} /> Qualidade adaptativa (modo Eco em p95 > 26ms)</span>
          </label>
          <label class="setting-item">
            <span><input id="set-perf" type="checkbox" ${settings.showPerfHud ? 'checked' : ''} /> Exibir Telemetria FPS / Frame Time</span>
          </label>
          <label class="setting-item">
            <span><input id="set-qa-unlock" type="checkbox" ${settings.qaUnlockAllLevels ? 'checked' : ''} /> Modo QA: Desbloquear todas as 42 fases + Final</span>
          </label>
        </div>
      </div>
    `);

    const emitChange = () => {
      const patch = {
        masterVolume: parseFloat(document.getElementById('set-master').value),
        musicVolume: parseFloat(document.getElementById('set-music').value),
        sfxVolume: parseFloat(document.getElementById('set-sfx').value),
        muted: document.getElementById('set-muted').checked,
        touchScale: parseFloat(document.getElementById('set-touch-scale').value),
        touchOpacity: parseFloat(document.getElementById('set-touch-opacity').value),
        forceShowTouch: document.getElementById('set-force-touch').checked,
        leftHandedTouch: document.getElementById('set-left-handed').checked,
        maxDpr: parseFloat(document.getElementById('set-dpr').value),
        hapticsEnabled: document.getElementById('set-haptics').checked,
        adaptiveQuality: document.getElementById('set-adaptive').checked,
        showPerfHud: document.getElementById('set-perf').checked,
        qaUnlockAllLevels: document.getElementById('set-qa-unlock').checked
      };
      this.actions.onSettingsChanged(patch);
    };

    ['set-master', 'set-music', 'set-sfx', 'set-muted', 'set-touch-scale', 'set-touch-opacity', 'set-force-touch', 'set-left-handed', 'set-haptics', 'set-adaptive', 'set-dpr', 'set-perf', 'set-qa-unlock']
      .forEach((id) => document.getElementById(id)?.addEventListener('change', emitChange));

    this._bind('btn-settings-back', () => {
      if (returnTo === 'pause') this.actions.onReturnToPause();
      else this.actions.onReturnToMenu();
    });
  }

  renderPauseMenu(level) {
    this._mountScreen(`
      <div class="screen-card" style="max-width:460px">
        <h2 style="margin-top:0">Jogo Pausado</h2>
        <p style="color:#9eb3d4">${level?.title || ''}</p>
        <div class="menu-grid" style="grid-template-columns:1fr">
          <button id="pause-resume" class="btn btn-primary" type="button">Continuar</button>
          <button id="pause-checkpoint" class="btn" type="button">Voltar ao Último Checkpoint</button>
          <button id="pause-restart" class="btn" type="button">Reiniciar Fase</button>
          <button id="pause-settings" class="btn" type="button">Configurações</button>
          <button id="pause-exit" class="btn btn-danger" type="button">Sair para o Menu Principal</button>
        </div>
      </div>
    `);

    this._bind('pause-resume', () => this.actions.onResumeFromPause());
    this._bind('pause-checkpoint', () => this.actions.onRespawnCheckpoint());
    this._bind('pause-restart', () => this.actions.onRestartLevel());
    this._bind('pause-settings', () => this.actions.onOpenSettings('pause'));
    this._bind('pause-exit', () => this.renderConfirmExit());
  }

  renderConfirmExit() {
    this._mountScreen(`
      <div class="screen-card" style="max-width:440px">
        <h2>Voltar ao Menu Principal?</h2>
        <p style="color:#9eb3d4">Seu progresso salvo até o último checkpoint/fase concluída permanece protegido.</p>
        <div class="screen-footer">
          <button id="exit-cancel" class="btn btn-ghost" type="button">Voltar à Pausa</button>
          <button id="exit-confirm" class="btn btn-danger" type="button">Confirmar Saída</button>
        </div>
      </div>
    `);
    this._bind('exit-cancel', () => this.actions.onReturnToPause());
    this._bind('exit-confirm', () => this.actions.onExitToMenu());
  }

  renderVictory({ level, elapsedSec, damageTaken, crystalsFound, secretsFound, rank, nextLevelId, grantedFragment }) {
    const rankColor = rank === 'S' ? '#ffd700' : (rank === 'A' ? '#2ee59d' : '#00e5ff');
    this._mountScreen(`
      <div class="screen-card" style="max-width:540px;text-align:center">
        <h2 style="color:#2ee59d;margin-top:0">FASE CONCLUÍDA!</h2>
        <p style="font-weight:700;margin-bottom:8px">${level.title}</p>
        <div style="font-size:2.2rem;font-weight:900;color:${rankColor};margin:4px 0">RANK ${rank}</div>
        ${grantedFragment ? `<p style="color:#ffca28;font-weight:700">◆ Fragmento Recuperado: ${grantedFragment}</p>` : ''}
        <p class="hud-mono" style="color:#9eb3d4">
          Tempo: ${elapsedSec.toFixed(1)}s (Meta: ${level.par_time_sec || 75}s) · Dano: ${damageTaken} · Cristais: ${crystalsFound} · Registros: ${secretsFound}
        </p>
        <div class="screen-footer" style="justify-content:center">
          <button id="vic-menu" class="btn btn-ghost" type="button">Menu Principal</button>
          <button id="vic-replay" class="btn" type="button">Jogar Novamente</button>
          ${nextLevelId && nextLevelId !== level.level_id
            ? `<button id="vic-next" class="btn btn-primary" type="button">Próxima Fase (${nextLevelId}) ▶</button>`
            : `<button id="vic-credits" class="btn btn-primary" type="button">Ver Encerramento e Créditos</button>`}
        </div>
      </div>
    `);
    this._bind('vic-menu', () => this.actions.onExitToMenu());
    this._bind('vic-replay', () => this.actions.onRestartLevel());
    this._bind('vic-next', () => this.actions.onStartLevel(nextLevelId));
    this._bind('vic-credits', () => this.actions.onOpenCredits());
  }

  renderDefeat(level) {
    this._mountScreen(`
      <div class="screen-card" style="max-width:460px;text-align:center">
        <h2 style="color:#ff4d6d;margin-top:0">SISTEMAS DE BOLT DESATIVADOS</h2>
        <p style="color:#9eb3d4">${level?.title || ''}</p>
        <div class="screen-footer" style="justify-content:center">
          <button id="def-menu" class="btn btn-ghost" type="button">Menu Principal</button>
          <button id="def-restart" class="btn" type="button">Reiniciar Fase</button>
          <button id="def-checkpoint" class="btn btn-primary" type="button">Tentar do Checkpoint</button>
        </div>
      </div>
    `);
    this._bind('def-menu', () => this.actions.onExitToMenu());
    this._bind('def-restart', () => this.actions.onRestartLevel());
    this._bind('def-checkpoint', () => this.actions.onRespawnCheckpoint());
  }

  renderCredits(progress) {
    this._mountScreen(`
      <div class="screen-card" style="max-width:600px;text-align:center">
        <h2 class="brand-title" style="font-size:1.7rem">BOLT · AVENTURA</h2>
        <p style="color:#ffca28;font-weight:700">${progress.state.architect_defeated ? 'CAMPANHA CONCLUÍDA — EQUILÍBRIO RESTAURADO' : 'CRÉDITOS DO PROJETO'}</p>
        <div style="text-align:left;background:rgba(0,0,0,0.3);padding:14px;border-radius:10px;line-height:1.6;font-size:0.88rem;color:#cfe0f7">
          <div><strong>Direção Criativa & Canon:</strong> Universo BOLT · AVENTURA (7 Mundos, 42 Fases, NEXO, Núcleo da Eternidade, O Arquiteto)</div>
          <div><strong>Tecnologia:</strong> HTML5 · CSS3 · JavaScript ES Modules · Canvas 2D · Web Audio API · IndexedDB/LocalStorage (Schema v2)</div>
          <div><strong>Recursos Visuais & Sonoros:</strong> Arte vetorial procedural articulada em Canvas 2D e síntese dual-layer Web Audio API (classificados como provisórios no inventário de assets para futura substituição por spritesheets/áudio masterizado).</div>
          <div><strong>Progresso Atual:</strong> ${progress.state.completed_level_ids.length} fases concluídas · ${progress.state.fragments.length}/7 fragmentos · ${progress.state.chrono_crystals || 0} cristais · ${progress.state.collected_secrets.length} registros.</div>
        </div>
        <div class="screen-footer" style="justify-content:center">
          <button id="cred-back" class="btn btn-primary" type="button">Voltar ao Menu Principal</button>
        </div>
      </div>
    `);
    this._bind('cred-back', () => this.actions.onReturnToMenu());
  }

  _mountScreen(html) {
    if (!this.dom.screenLayer) return;
    this.dom.screenLayer.innerHTML = html;
    this.dom.screenLayer.classList.remove('hidden');
  }

  _bind(id, fn) {
    document.getElementById(id)?.addEventListener('click', () => {
      this.actions.onUiClick?.();
      fn();
    });
  }
}
