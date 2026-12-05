import { getWorldUiProfile, renderCrystalSvg, renderUiIcon, renderNexoPortrait, renderRankMedal } from './MenuVisuals.js';
import { MENU_THEMES, getDefeatTipForLevel } from '../systems/ExtrasCatalog.js';
import { CAMPAIGN_WORLDS, ALL_LEVELS } from '../levels/LevelRegistry.js';
import { COSMETICS } from '../gameplay/player/Cosmetics.js';

/**
 * Modo QA oculto por padrão em builds de jogadores.
 * Ativável apenas via `?qa=1` na URL ou `window.__BOLT_QA__ = true` no console de depuração.
 */
export function isQaModeAvailable(override = null) {
  if (typeof override === 'boolean') return override;
  try {
    if (typeof window !== 'undefined') {
      if (window.__BOLT_QA__ === true) return true;
      const search = window.location?.search || '';
      if (search.includes('qa=1')) return true;
    }
  } catch (_) { console.warn('[SettingsAndUtilityViews] Falha tratada:', _?.message || _); }
  return false;
}

function _clampPct(val, min, max) {
  const span = Math.max(0.0001, max - min);
  return Math.max(0, Math.min(100, Math.round(((val - min) / span) * 100)));
}

export function buildSettingsHtml(settings, { qaAvailable = false, allContentUnlocked = false } = {}) {
  const master = typeof settings.masterVolume === 'number' ? settings.masterVolume : 0.75;
  const music = typeof settings.musicVolume === 'number' ? settings.musicVolume : 0.55;
  const sfx = typeof settings.sfxVolume === 'number' ? settings.sfxVolume : 0.85;
  const voice = typeof settings.voiceVolume === 'number' ? settings.voiceVolume : 0.80;
  const touchScale = typeof settings.touchScale === 'number' ? settings.touchScale : 1.0;
  const touchOpacity = typeof settings.touchOpacity === 'number' ? settings.touchOpacity : 0.64;

  const rawQ = settings.graphicsQuality || 'ultra';
  const qualityMode = rawQ === 'eco' ? 'low' : (rawQ === 'normal' ? 'medium' : (['low', 'medium', 'high', 'ultra'].includes(rawQ) ? rawQ : 'ultra'));

  const masterPct = _clampPct(master, 0, 1);
  const musicPct = _clampPct(music, 0, 1);
  const sfxPct = _clampPct(sfx, 0, 1);
  const voicePct = _clampPct(voice, 0, 1);
  const scalePct = _clampPct(touchScale, 0.75, 1.50);
  const opPct = _clampPct(touchOpacity, 0.20, 1.00);

  return `
    <div id="settings-screen-root" class="bolt-settings-backdrop">
      <div class="bolt-settings-chrome-top" aria-hidden="true">
        <div class="bolt-settings-brand-mini">
          <img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-settings-mini-logo" draggable="false" />
          <div class="bolt-settings-brand-motto">SETE UNIVERSOS.<br/>SETE FRAGMENTOS.<br/>UMA ÚLTIMA ESPERANÇA.</div>
        </div>
        <div class="bolt-settings-top-right-tag">MAIS<br/>MUNDOS<br/>AGUARDAM</div>
      </div>

      <section class="bolt-settings-frame" role="dialog" aria-label="Configurações do jogo">
        <header class="bolt-settings-header">
          <div class="bolt-settings-title-group">
            <span class="bolt-settings-gear-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor">
                <path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.1 7.1 0 0 0-1.63-.94l-.36-2.54a.5.5 0 0 0-.49-.42h-3.84a.5.5 0 0 0-.49.42l-.36 2.54c-.58.23-1.12.54-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.5.4 1.05.72 1.63.94l.36 2.54a.5.5 0 0 0 .49.42h3.84a.5.5 0 0 0 .49-.42l.36-2.54c.58-.23 1.12-.54 1.63-.94l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2Z"/>
              </svg>
            </span>
            <div>
              <h2 class="bolt-settings-title">CONFIGURAÇÕES</h2>
              <p class="bolt-settings-subtitle">Áudio, vozes, controles touch e desempenho</p>
            </div>
          </div>

          <div class="bolt-settings-header-actions">
            <button id="btn-open-customizer" class="bolt-chamfer-btn bolt-chamfer-cyan" type="button">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M6 9h2v2h2v2H8v2H6v-2H4v-2h2V9Zm11.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm-2.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM17 6H7a6 6 0 0 0-5.9 7.1l.8 4.1A2.5 2.5 0 0 0 4.35 19c.9 0 1.7-.48 2.15-1.26L7.6 16h8.8l1.1 1.74c.45.78 1.25 1.26 2.15 1.26a2.5 2.5 0 0 0 2.45-1.8l.8-4.1A6 6 0 0 0 17 6Z"/>
              </svg>
              <span>CUSTOMIZAR<br/>BOTÕES</span>
            </button>

            <button id="btn-settings-reset" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.75 10h-2.1A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35Z"/>
              </svg>
              <span>RESTAURAR<br/>PADRÕES</span>
            </button>

            <button id="btn-settings-back" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-chamfer-back" type="button">
              <span>◀ VOLTAR</span>
            </button>
          </div>
        </header>

        <div class="bolt-settings-columns">
          <!-- COLUNA ESQUERDA: ÁUDIO + CONTROLES TOUCH -->
          <div class="bolt-settings-col">
            <div class="bolt-holo-panel">
              <div class="bolt-panel-head">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02ZM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77Z"/>
                </svg>
                <h3>ÁUDIO</h3>
              </div>

              <div class="bolt-slider-row">
                <label class="bolt-row-label" for="set-master">Volume Geral</label>
                <input id="set-master" class="bolt-neon-slider" type="range" min="0" max="1" step="0.01" value="${master}" style="--fill-pct:${masterPct}%" />
                <span id="lbl-master" class="bolt-row-val hud-mono">${Math.round(master * 100)}%</span>
              </div>

              <div class="bolt-slider-row">
                <label class="bolt-row-label" for="set-music">Música</label>
                <input id="set-music" class="bolt-neon-slider" type="range" min="0" max="1" step="0.01" value="${music}" style="--fill-pct:${musicPct}%" />
                <span id="lbl-music" class="bolt-row-val hud-mono">${Math.round(music * 100)}%</span>
              </div>

              <div class="bolt-slider-row">
                <label class="bolt-row-label" for="set-sfx">Efeitos Sonoros</label>
                <input id="set-sfx" class="bolt-neon-slider" type="range" min="0" max="1" step="0.01" value="${sfx}" style="--fill-pct:${sfxPct}%" />
                <span id="lbl-sfx" class="bolt-row-val hud-mono">${Math.round(sfx * 100)}%</span>
              </div>

              <div class="bolt-slider-row">
                <label class="bolt-row-label" for="set-voice">Vozes de BOLT</label>
                <input id="set-voice" class="bolt-neon-slider" type="range" min="0" max="1" step="0.01" value="${voice}" style="--fill-pct:${voicePct}%" />
                <span id="lbl-voice" class="bolt-row-val hud-mono">${Math.round(voice * 100)}%</span>
              </div>

              <div class="bolt-slider-row">
                <label class="bolt-row-label" for="set-ui-sfx">Áudio de Interface</label>
                <input id="set-ui-sfx" class="bolt-neon-slider" type="range" min="0" max="1" step="0.01" value="${typeof settings.uiSfxVolume === 'number' ? settings.uiSfxVolume : 0.85}" style="--fill-pct:${_clampPct(typeof settings.uiSfxVolume === 'number' ? settings.uiSfxVolume : 0.85, 0, 1)}%" />
                <span id="lbl-ui-sfx" class="bolt-row-val hud-mono">${Math.round((typeof settings.uiSfxVolume === 'number' ? settings.uiSfxVolume : 0.85) * 100)}%</span>
              </div>

              <div class="bolt-toggle-row bolt-row-divider">
                <label class="bolt-row-label" for="set-muted">Silenciar todo o áudio</label>
                <label class="bolt-switch">
                  <input id="set-muted" type="checkbox" ${settings.muted ? 'checked' : ''} />
                  <span class="bolt-switch-track"></span>
                </label>
              </div>
            </div>

            <div class="bolt-holo-panel">
              <div class="bolt-panel-head">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74c1.21-.81 2-2.18 2-3.74C16 5.01 13.99 3 11.5 3S7 5.01 7 7.5c0 1.56.79 2.93 2 3.74Zm9.84 4.63-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6a1.5 1.5 0 0 0-3 0v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38Z"/>
                </svg>
                <h3>CONTROLES TOUCH</h3>
              </div>

              <div class="bolt-slider-row">
                <label class="bolt-row-label" for="set-touch-scale">Escala dos Controles</label>
                <input id="set-touch-scale" class="bolt-neon-slider" type="range" min="0.75" max="1.50" step="0.05" value="${touchScale}" style="--fill-pct:${scalePct}%" />
                <span id="lbl-touch-scale" class="bolt-row-val hud-mono">${touchScale.toFixed(2)}x</span>
              </div>

              <div class="bolt-slider-row">
                <label class="bolt-row-label" for="set-touch-opacity">Opacidade dos Controles</label>
                <input id="set-touch-opacity" class="bolt-neon-slider" type="range" min="0.20" max="1.00" step="0.02" value="${touchOpacity}" style="--fill-pct:${opPct}%" />
                <span id="lbl-touch-opacity" class="bolt-row-val hud-mono">${Math.round(touchOpacity * 100)}%</span>
              </div>

              <div class="bolt-select-row">
                <label class="bolt-row-label" for="set-left-handed-select">Lado dos Controles</label>
                <div class="bolt-select-wrap">
                  <select id="set-left-handed-select" class="bolt-neon-select">
                    <option value="right" ${!settings.leftHandedTouch ? 'selected' : ''}>Padrão Destro (Esquerda)</option>
                    <option value="left" ${settings.leftHandedTouch ? 'selected' : ''}>Padrão Canhoto (Direita)</option>
                  </select>
                </div>
              </div>

              <div class="bolt-toggle-row bolt-haptics-row">
                <label class="bolt-row-label" for="set-haptics">Vibração Tátil</label>
                <div class="bolt-haptics-controls">
                  <label class="bolt-switch">
                    <input id="set-haptics" type="checkbox" ${settings.hapticsEnabled !== false ? 'checked' : ''} />
                    <span class="bolt-switch-track"></span>
                  </label>
                  <button id="btn-test-haptics" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-btn-test" type="button">TESTAR</button>
                </div>
              </div>
            </div>
          </div>

          <!-- COLUNA DIREITA: GRÁFICO E DESEMPENHO + LIBERAR TODO O CONTEÚDO -->
          <div class="bolt-settings-col">
            <div class="bolt-holo-panel">
              <div class="bolt-panel-head">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5v2h8v-2h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm0 14H3V5h18v12Z"/>
                </svg>
                <h3>GRÁFICO E DESEMPENHO</h3>
              </div>

              <div class="bolt-select-row">
                <label class="bolt-row-label" for="set-graphics-quality">Qualidade Gráfica</label>
                <div class="bolt-select-wrap">
                  <select id="set-graphics-quality" class="bolt-neon-select">
                    <option value="low" ${qualityMode === 'low' ? 'selected' : ''}>ECO (Economia)</option>
                    <option value="medium" ${qualityMode === 'medium' ? 'selected' : ''}>NORMAL</option>
                    <option value="high" ${qualityMode === 'high' ? 'selected' : ''}>ALTO</option>
                    <option value="ultra" ${qualityMode === 'ultra' ? 'selected' : ''}>ULTRA · 2.0x DPR</option>
                  </select>
                </div>
              </div>

              <div class="bolt-toggle-row">
                <label class="bolt-row-label" for="set-adaptive">Qualidade adaptativa automática</label>
                <label class="bolt-switch">
                  <input id="set-adaptive" type="checkbox" ${settings.adaptiveQuality !== false ? 'checked' : ''} />
                  <span class="bolt-switch-track"></span>
                </label>
              </div>

              <div class="bolt-toggle-row">
                <label class="bolt-row-label" for="set-perf">Exibir Telemetria FPS / Frame Time</label>
                <label class="bolt-switch">
                  <input id="set-perf" type="checkbox" ${settings.showPerfHud ? 'checked' : ''} />
                  <span class="bolt-switch-track"></span>
                </label>
              </div>

              <div class="bolt-select-row">
                <label class="bolt-row-label" for="set-menu-theme">Tema Cosmético do Menu</label>
                <div class="bolt-select-wrap">
                  <select id="set-menu-theme" class="bolt-neon-select">
                    ${MENU_THEMES.map((mt) => `<option value="${mt.id}" ${(settings.menuTheme || 'default_ruins') === mt.id ? 'selected' : ''}>${mt.name}</option>`).join('')}
                  </select>
                </div>
              </div>

              <div class="bolt-toggle-row">
                <label class="bolt-row-label" for="set-battery-saver">Economia de bateria (30 FPS)</label>
                <label class="bolt-switch">
                  <input id="set-battery-saver" type="checkbox" ${settings.batterySaver30fps ? 'checked' : ''} />
                  <span class="bolt-switch-track"></span>
                </label>
              </div>

              <div class="bolt-slider-row">
                <label class="bolt-row-label" for="set-ui-scale">Escala da Interface</label>
                <input id="set-ui-scale" class="bolt-neon-slider" type="range" min="0.85" max="1.15" step="0.05" value="${settings.uiScale || 1.0}" style="--fill-pct:${_clampPct(settings.uiScale || 1.0, 0.85, 1.15)}%" />
                <span id="lbl-ui-scale" class="bolt-row-val hud-mono">${Math.round((settings.uiScale || 1.0) * 100)}%</span>
              </div>

              <div class="bolt-slider-row">
                <label class="bolt-row-label" for="set-ui-opacity">Transparência de Painéis</label>
                <input id="set-ui-opacity" class="bolt-neon-slider" type="range" min="0.65" max="1.0" step="0.05" value="${settings.uiOpacity || 0.92}" style="--fill-pct:${_clampPct(settings.uiOpacity || 0.92, 0.65, 1.0)}%" />
                <span id="lbl-ui-opacity" class="bolt-row-val hud-mono">${Math.round((settings.uiOpacity || 0.92) * 100)}%</span>
              </div>

              <div class="bolt-toggle-row">
                <label class="bolt-row-label" for="set-reduce-effects">Reduzir partículas e transições</label>
                <label class="bolt-switch">
                  <input id="set-reduce-effects" type="checkbox" ${settings.reduceEffects ? 'checked' : ''} />
                  <span class="bolt-switch-track"></span>
                </label>
              </div>

              <div class="bolt-toggle-row">
                <label class="bolt-row-label" for="set-high-contrast">Alto contraste em ataques & legendas</label>
                <label class="bolt-switch">
                  <input id="set-high-contrast" type="checkbox" ${settings.highContrastTelegraphs ? 'checked' : ''} />
                  <span class="bolt-switch-track"></span>
                </label>
              </div>

              <div class="bolt-toggle-row">
                <label class="bolt-row-label" for="set-subtitles">Legendas de diálogos e dicas NEXO</label>
                <label class="bolt-switch">
                  <input id="set-subtitles" type="checkbox" ${settings.subtitlesEnabled !== false ? 'checked' : ''} />
                  <span class="bolt-switch-track"></span>
                </label>
              </div>

              ${qaAvailable ? `
                <div class="bolt-toggle-row bolt-qa-row">
                  <label class="bolt-row-label" for="set-qa-unlock" style="color:#fde047">Modo QA (?qa=1): Desbloquear todos os ${ALL_LEVELS.length} níveis</label>
                  <label class="bolt-switch">
                    <input id="set-qa-unlock" type="checkbox" ${settings.qaUnlockAllLevels ? 'checked' : ''} />
                    <span class="bolt-switch-track"></span>
                  </label>
                </div>
              ` : ''}
            </div>

              <div class="bolt-gold-unlock-panel">
                <div class="bolt-gold-panel-head">
                  <span class="bolt-gold-lock-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                      <path d="M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm6-9h-1V6a5 5 0 0 0-9.9-1h2.06A3 3 0 0 1 15 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2Z"/>
                    </svg>
                  </span>
                  <div>
                    <h3 class="bolt-gold-title">LIBERAR TODO O CONTEÚDO</h3>
                    <p class="bolt-gold-sub">${CAMPAIGN_WORLDS.length} mundos · ${CAMPAIGN_WORLDS.reduce((acc, w) => acc + w.levels.length, 0)} fases de campanha (+ Tutorial e Final = ${ALL_LEVELS.length} níveis) · ${COSMETICS.length} skins</p>
                  </div>
                </div>

                <div class="bolt-gold-art-stage">
                  <img src="./assets/ui/settings-unlock-banner.png" alt="Os ${CAMPAIGN_WORLDS.length} Universos de BOLT AVENTURA" class="bolt-gold-banner-img" draggable="false" />
                  <button
                    id="btn-unlock-all-content"
                    class="bolt-gold-cta-btn ${allContentUnlocked ? 'is-unlocked' : ''}"
                    type="button"
                  >${allContentUnlocked ? '✓ TUDO LIBERADO · RESTAURAR' : 'LIBERAR MUNDOS, FASES E SKINS'}</button>
                </div>
              </div>
          </div>
        </div>
      </section>

      <div class="bolt-settings-chrome-bottom" aria-hidden="true">
        <span>EXPLORAR · LUTAR · EVOLUIR · SEMPRE</span>
        <span class="bolt-settings-footer-center">— A AVENTURA CONTINUA —</span>
        <span>PEQUENOS PASSOS · GRANDES HORIZONTES</span>
      </div>
    </div>
  `;
}

export function buildPauseHtml(level, runStats = {}) {
  const elapsed = typeof runStats.elapsedSec === 'number' ? `${runStats.elapsedSec.toFixed(1)}s` : '—';
  const parTime = level?.par_time_sec || runStats.parTimeSec || 75;
  const crystals = typeof runStats.crystals === 'number' ? runStats.crystals : 0;
  const secretsText = typeof runStats.totalSecrets === 'number' && runStats.totalSecrets > 0 ? `${runStats.secretsFound || 0}/${runStats.totalSecrets}` : `${runStats.secretsFound || 0}`;
  const relicBadge = runStats.stageRelicFound ? 'Catalogada' : 'Na Fase';
  return `
    <div class="bolt-holo-overlay-backdrop bolt-pause-glass-backdrop">
      <section class="bolt-menu-frame bolt-overlay-frame bolt-pause-frame" role="dialog" aria-modal="true" aria-label="Jogo Pausado">
        <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:4px">
          ${renderNexoPortrait('tactical', 42)}
          <div style="text-align:left">
            <div class="bolt-overlay-eyebrow hud-mono" style="margin:0">SISTEMA EM PAUSA · CONTROLE TÁTICO</div>
            <h2 class="bolt-overlay-title" style="margin:0">${renderUiIcon('pause', 20)} JOGO PAUSADO</h2>
          </div>
        </div>
        <p class="bolt-overlay-sub">${level?.title || ''}</p>
        <div class="bolt-overlay-stats-strip hud-mono">
          <span class="bolt-stat-chip">${renderUiIcon('clock', 14)} ${elapsed} / Meta ${parTime}s</span>
          <span class="bolt-stat-chip is-cyan">${renderUiIcon('crystal', 14)} ${crystals}</span>
          <span class="bolt-stat-chip is-gold">${renderUiIcon('star', 14)} Segredos ${secretsText}</span>
          <span class="bolt-stat-chip is-emerald">${renderUiIcon('relic', 14)} Relíquia: ${relicBadge}</span>
        </div>
        <div class="bolt-overlay-stack">
          <button id="pause-resume" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-overlay-btn" type="button">${renderUiIcon('play', 16)} Retomar Gameplay</button>
          <button id="pause-checkpoint" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-overlay-btn" type="button">${renderUiIcon('portal', 16)} Voltar ao Checkpoint</button>
          <button id="pause-restart" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-overlay-btn" type="button">${renderUiIcon('restart', 16)} Reiniciar Fase</button>
          <div style="display:flex;gap:8px;width:100%">
            <button id="pause-arsenal" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-overlay-btn" style="flex:1" type="button">${renderUiIcon('weapon', 16)} Arsenal</button>
            <button id="pause-photo" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-overlay-btn" style="flex:1" type="button">${renderUiIcon('cinema', 16)} Modo Foto</button>
            <button id="pause-tutorial" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-overlay-btn" style="flex:0 0 auto;padding:0 12px" type="button" title="Guia & Controles">${renderUiIcon('gamepad', 16)}</button>
          </div>
          <div style="display:flex;gap:8px;width:100%">
            <button id="pause-settings" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-overlay-btn" style="flex:1" type="button">${renderUiIcon('gear', 16)} Configurações</button>
            <button id="pause-quick-mute" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-overlay-btn" style="flex:0 0 auto;padding:0 14px" type="button" aria-label="Alternar Áudio">${renderUiIcon(runStats.muted ? 'mute' : 'sound', 16)}</button>
          </div>
          <button id="pause-worlds" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-overlay-btn" type="button">${renderUiIcon('starmap', 16)} Seleção de Universos e Fases</button>
          <button id="pause-exit" class="bolt-chamfer-btn bolt-chamfer-danger bolt-overlay-btn" type="button">${renderUiIcon('back', 16)} Sair para o Menu Principal</button>
        </div>
      </section>
    </div>
  `;
}

export function buildVictoryHtml({ level, elapsedSec, damageTaken, crystalsFound, secretsFound, totalSecretsInLevel = null, rank, nextLevelId, grantedFragment }) {
  const prof = getWorldUiProfile(level.world_id);
  const rankColor = rank === 'S' ? '#ffd700' : (rank === 'A' ? '#2ee59d' : '#00e5ff');
  const totalSecrets = typeof totalSecretsInLevel === 'number' ? totalSecretsInLevel : (level.secrets?.length || 0);
  return `
    <div class="bolt-holo-overlay-backdrop">
      <section class="bolt-menu-frame bolt-overlay-frame bolt-victory-frame" role="dialog" aria-modal="true" aria-label="Fase Concluída" style="--ov-accent:${prof.primary}">
        <div class="bolt-victory-crest-wrap" aria-hidden="true">
          <img class="bolt-victory-crest-img" src="./assets/ui/menus/victory_crest.png" alt="" />
        </div>
        <div class="bolt-overlay-eyebrow hud-mono" style="color:${prof.primary}">
          ${prof.name.toUpperCase()} · SETOR ESTABILIZADO
        </div>
        <h2 class="bolt-overlay-title" style="color:#34f5c5">VITÓRIA! FASE CONCLUÍDA</h2>
        <p class="bolt-overlay-sub">${level.title}</p>

        <div class="bolt-victory-rank" style="display:flex;align-items:center;justify-content:center;gap:10px;color:${rankColor};text-shadow:0 0 22px ${rankColor}66">
          ${renderRankMedal(rank, 52)}
          <span>CLASSIFICAÇÃO ${rank}</span>
        </div>

        ${grantedFragment ? `
          <div class="bolt-fragment-banner">
            ${renderCrystalSvg('#ffca28', 20)} <span>Fragmento Recuperado: ${grantedFragment}</span>
          </div>
        ` : ''}

        <div class="bolt-victory-metrics-grid">
          <div class="bolt-metric-box">
            <span class="bolt-metric-label hud-mono">TEMPO DE MISSÃO</span>
            <strong class="bolt-metric-val hud-mono">${elapsedSec.toFixed(1)}s <small>(Meta: ${level.par_time_sec || 75}s)</small></strong>
          </div>
          <div class="bolt-metric-box">
            <span class="bolt-metric-label hud-mono">CRISTAIS GANHOS</span>
            <strong class="bolt-metric-val hud-mono" style="color:#38e8ff">◈ ${crystalsFound}</strong>
          </div>
          <div class="bolt-metric-box">
            <span class="bolt-metric-label hud-mono">SEGREDOS / REGISTROS</span>
            <strong class="bolt-metric-val hud-mono" style="color:#ffd700">★ ${secretsFound}${totalSecrets > 0 ? `/${totalSecrets}` : ''}</strong>
          </div>
          <div class="bolt-metric-box">
            <span class="bolt-metric-label hud-mono">DANO SOFRIDO</span>
            <strong class="bolt-metric-val hud-mono" style="color:${damageTaken === 0 ? '#2ee59d' : '#f8fafc'}">${damageTaken} HP</strong>
          </div>
        </div>

        <div class="bolt-overlay-actions">
          <button id="vic-worlds" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">Hub Central</button>
          <button id="vic-menu" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">Menu Principal</button>
          <button id="vic-replay" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('restart', 15)} ${rank === 'S' ? 'Jogar Novamente' : 'Rejogar pelo Rank S'}</button>
          ${nextLevelId && nextLevelId !== level.level_id
            ? '<button id="vic-next" class="bolt-chamfer-btn bolt-chamfer-emerald" type="button">Prosseguir ▶</button>'
            : `<button id="vic-credits" class="bolt-chamfer-btn bolt-chamfer-gold" type="button">Ver Encerramento e Créditos</button>`}
        </div>
      </section>
    </div>
  `;
}

export function buildDefeatHtml(level, hasCheckpoint = true) {
  const nexoTip = getDefeatTipForLevel(level);
  return `
    <div class="bolt-holo-overlay-backdrop">
      <section class="bolt-menu-frame bolt-overlay-frame bolt-defeat-frame" role="dialog" aria-modal="true" aria-label="Sistemas de BOLT Desativados">
        <div class="bolt-defeat-crest-wrap" aria-hidden="true">
          <img class="bolt-defeat-crest-img" src="./assets/ui/menus/defeat_crest.png" alt="" />
        </div>
        <div class="bolt-overlay-eyebrow hud-mono" style="color:#fda4af">FALHA DE INTEGRIDADE ESTRUTURAL</div>
        <h2 class="bolt-overlay-title" style="color:#ff5c7c">SISTEMAS DE BOLT DESATIVADOS</h2>
        <p class="bolt-overlay-sub">${level?.title || ''}</p>
        <div class="bolt-nexo-tip-box" style="display:flex;align-items:center;gap:10px;text-align:left">${renderNexoPortrait('worried', 44)}<span>${nexoTip}</span></div>
        <div class="bolt-overlay-stack">
          <button id="def-checkpoint" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-overlay-btn" type="button">${renderUiIcon('portal', 16)} ${hasCheckpoint ? 'Retornar ao Checkpoint Ativo' : 'Retornar ao Ponto de Entrada'}</button>
          <button id="def-restart" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-overlay-btn" type="button">${renderUiIcon('restart', 16)} Reiniciar Fase</button>
          <button id="def-menu" class="bolt-chamfer-btn bolt-chamfer-danger bolt-overlay-btn" type="button">${renderUiIcon('back', 16)} Voltar ao Menu Principal</button>
        </div>
      </section>
    </div>
  `;
}

export function buildCreditsHtml(progress) {
  return `
    <div class="bolt-holo-screen-backdrop">
      <div class="bolt-chrome-top" aria-hidden="true">
        <div class="bolt-chrome-brand">
          <img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" />
          <div class="bolt-chrome-motto-pill">SETE UNIVERSOS. SETE FRAGMENTOS. UMA ÚLTIMA ESPERANÇA.</div>
        </div>
        <div class="bolt-chrome-right-tag">CRÉDITOS<br/>OFICIAIS</div>
      </div>

      <section class="bolt-menu-frame bolt-credits-frame" role="region" aria-label="Créditos de BOLT AVENTURA">
        <div class="bolt-overlay-eyebrow hud-mono" style="color:#ffca28">
          ${progress.state.architect_defeated ? 'CAMPANHA CONCLUÍDA — EQUILÍBRIO RESTAURADO' : 'CRÉDITOS OFICIAIS · ANDROID'}
        </div>
        <h2 class="hero-game-title" style="font-size:clamp(1.5rem, 4.2vh, 2.05rem);margin:2px 0">
          <span class="title-bolt">B⚡LT</span><span class="title-dot">·</span><span class="title-aventura">AVENTURA</span>
        </h2>

        <div class="bolt-credits-plaque">
          <div class="hud-mono" style="color:#38e8ff;font-size:0.72rem;letter-spacing:0.14em;margin-bottom:4px">
            CRIAÇÃO, DIREÇÃO E DESENVOLVIMENTO
          </div>
          <div class="bolt-credits-author">JUANZY10</div>
        </div>

        <div class="bolt-overlay-stats-strip hud-mono">
          <span class="bolt-stat-chip">Slot 0${progress.activeSlotId || 1}</span>
          <span class="bolt-stat-chip is-emerald">${progress.state.completed_level_ids.length} Fases</span>
          <span class="bolt-stat-chip is-gold">◆ ${progress.state.fragments.length}/7 Fragmentos</span>
          <span class="bolt-stat-chip is-cyan">◈ ${progress.state.chrono_crystals || 0} Cristais</span>
          <span class="bolt-stat-chip">★ ${progress.state.collected_secrets.length} Registros</span>
        </div>

        <div class="bolt-overlay-actions">
          <button id="cred-back" class="bolt-chamfer-btn bolt-chamfer-cyan" type="button">◀ Voltar ao Menu Principal</button>
        </div>
      </section>

      <div class="bolt-chrome-bottom" aria-hidden="true">
        <span class="bolt-chrome-wing">EXPLORAR · LUTAR · EVOLUIR · SEMPRE</span>
        <span class="bolt-chrome-center">— A AVENTURA CONTINUA —</span>
        <span class="bolt-chrome-wing">PEQUENOS PASSOS · GRANDES HORIZONTES</span>
      </div>
    </div>
  `;
}

export function buildConfirmModalHtml({ title, message, confirmId, confirmLabel = 'Confirmar', cancelId = 'btn-modal-cancel', danger = true }) {
  return `
    <div class="bolt-holo-overlay-backdrop">
      <section class="bolt-menu-frame bolt-overlay-frame bolt-modal-frame ${danger ? 'is-danger' : ''}" role="dialog" aria-modal="true" aria-label="${title}">
        <div class="bolt-overlay-eyebrow hud-mono" style="color:${danger ? '#ffca28' : '#38e8ff'}">CONFIRMAÇÃO DO SISTEMA</div>
        <h2 class="bolt-overlay-title" style="color:${danger ? '#ffca28' : '#38e8ff'}">${title}</h2>
        <p class="bolt-modal-message">${message}</p>
        <div class="bolt-overlay-actions">
          <button id="${cancelId}" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">Cancelar</button>
          <button id="${confirmId}" class="bolt-chamfer-btn ${danger ? 'bolt-chamfer-danger' : 'bolt-chamfer-cyan'}" type="button">${confirmLabel}</button>
        </div>
      </section>
    </div>
  `;
}
