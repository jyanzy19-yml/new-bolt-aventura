import { getWorldUiProfile, renderCrystalSvg } from './MenuVisuals.js';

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
  } catch (_) {}
  return false;
}

export function buildSettingsHtml(settings, { qaAvailable = false } = {}) {
  const qualityMode = settings.graphicsQuality || (settings.maxDpr <= 1 ? 'low' : (settings.maxDpr <= 1.5 ? 'medium' : 'high'));
  return `
    <div class="screen-card wide-panel holo-frame">
      <div class="brand-hero">
        <div>
          <h2 style="margin:0">Configurações Android</h2>
          <p class="brand-subtitle">Áudio, vozes, controles touch customizáveis e desempenho — salvamento imediato.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button id="btn-open-customizer" class="btn btn-primary btn-sm" type="button">🎛 CUSTOMIZAR BOTÕES</button>
          <button id="btn-settings-reset" class="btn btn-ghost btn-sm" type="button">Restaurar Padrões</button>
          <button id="btn-settings-back" class="btn btn-primary btn-sm" type="button">◀ Voltar</button>
        </div>
      </div>

      <div class="settings-grid">
        <label class="setting-item">
          <span id="lbl-master">Volume Geral (${Math.round(settings.masterVolume * 100)}%)</span>
          <input id="set-master" type="range" min="0" max="1" step="0.05" value="${settings.masterVolume}" />
        </label>

        <label class="setting-item">
          <span id="lbl-music">Música (${Math.round(settings.musicVolume * 100)}%)</span>
          <input id="set-music" type="range" min="0" max="1" step="0.05" value="${settings.musicVolume}" />
        </label>

        <label class="setting-item">
          <span id="lbl-sfx">Efeitos Sonoros (${Math.round(settings.sfxVolume * 100)}%)</span>
          <input id="set-sfx" type="range" min="0" max="1" step="0.05" value="${settings.sfxVolume}" />
        </label>

        <label class="setting-item">
          <span id="lbl-voice">Vozes de BOLT (${Math.round((settings.voiceVolume ?? 0.8) * 100)}%)</span>
          <input id="set-voice" type="range" min="0" max="1" step="0.05" value="${settings.voiceVolume ?? 0.8}" />
        </label>

        <label class="setting-item">
          <span id="lbl-touch-scale">Escala dos Controles (${settings.touchScale.toFixed(2)}x)</span>
          <input id="set-touch-scale" type="range" min="0.8" max="1.3" step="0.05" value="${settings.touchScale}" />
        </label>

        <label class="setting-item">
          <span id="lbl-touch-opacity">Opacidade dos Controles (${Math.round(settings.touchOpacity * 100)}%)</span>
          <input id="set-touch-opacity" type="range" min="0.3" max="0.95" step="0.05" value="${settings.touchOpacity}" />
        </label>

        <label class="setting-item">
          <span>Lado dos Controles Touch</span>
          <select id="set-left-handed-select">
            <option value="right" ${!settings.leftHandedTouch ? 'selected' : ''}>Padrão Destro (Direcional à Esquerda)</option>
            <option value="left" ${settings.leftHandedTouch ? 'selected' : ''}>Canhoto Invertido (Direcional à Direita)</option>
          </select>
        </label>

        <div class="setting-item">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
            <input id="set-haptics" type="checkbox" ${settings.hapticsEnabled !== false ? 'checked' : ''} />
            <span>Vibração Tátil (Dash e Impactos)</span>
          </label>
          <button id="btn-test-haptics" class="btn btn-ghost btn-sm" type="button">Testar Vibração</button>
        </div>

        <label class="setting-item">
          <span>Qualidade Gráfica</span>
          <select id="set-graphics-quality">
            <option value="low" ${qualityMode === 'low' ? 'selected' : ''}>Econômica · 1.0x DPR (Ideal ≤ 4 GB RAM)</option>
            <option value="medium" ${qualityMode === 'medium' ? 'selected' : ''}>Equilibrada · 1.5x DPR + Adaptativa</option>
            <option value="high" ${qualityMode === 'high' ? 'selected' : ''}>Alta Nitidez · 2.0x DPR</option>
          </select>
        </label>

        <label class="setting-item">
          <span><input id="set-muted" type="checkbox" ${settings.muted ? 'checked' : ''} /> Silenciar todo o áudio</span>
        </label>

        <label class="setting-item">
          <span><input id="set-adaptive" type="checkbox" ${settings.adaptiveQuality !== false ? 'checked' : ''} /> Qualidade adaptativa automática (Eco em queda de FPS)</span>
        </label>

        <label class="setting-item">
          <span><input id="set-perf" type="checkbox" ${settings.showPerfHud ? 'checked' : ''} /> Exibir Telemetria FPS / Frame Time</span>
        </label>

        ${qaAvailable ? `
          <label class="setting-item" style="border-color:#ffca28">
            <span><input id="set-qa-unlock" type="checkbox" ${settings.qaUnlockAllLevels ? 'checked' : ''} /> Modo QA (?qa=1): Desbloquear todas as 42 fases + Final</span>
          </label>
        ` : ''}
      </div>
    </div>
  `;
}

export function buildPauseHtml(level, runStats = {}) {
  const elapsed = typeof runStats.elapsedSec === 'number' ? `${runStats.elapsedSec.toFixed(1)}s` : '—';
  const crystals = typeof runStats.crystals === 'number' ? runStats.crystals : 0;
  return `
    <div class="screen-card holo-frame" style="max-width:480px;text-align:center">
      <div class="hud-mono" style="color:#00e5ff;font-size:0.74rem;letter-spacing:0.14em;font-weight:800">SISTEMA EM PAUSA</div>
      <h2 style="margin:4px 0 4px">JOGO PAUSADO</h2>
      <p style="margin:0 0 10px;color:#cbd5e1;font-weight:700">${level?.title || ''}</p>
      <div class="hud-mono" style="display:flex;justify-content:center;gap:14px;font-size:0.76rem;color:#9eb3d4;margin-bottom:14px">
        <span>Tempo: <strong style="color:#f8fafc">${elapsed}</strong></span>
        <span>Cristais: <strong style="color:#00e5ff">◈ ${crystals}</strong></span>
      </div>
      <div class="menu-grid" style="grid-template-columns:1fr">
        <button id="pause-resume" class="btn btn-primary" type="button">▶ Retomar Gameplay</button>
        <button id="pause-checkpoint" class="btn" type="button">🚩 Voltar ao Checkpoint</button>
        <button id="pause-restart" class="btn" type="button">↻ Reiniciar Fase</button>
        <button id="pause-settings" class="btn" type="button">⚙ Configurações</button>
        <button id="pause-exit" class="btn btn-danger" type="button">⌂ Sair para o Menu Principal</button>
      </div>
    </div>
  `;
}

export function buildVictoryHtml({ level, elapsedSec, damageTaken, crystalsFound, secretsFound, totalSecretsInLevel = null, rank, nextLevelId, grantedFragment }) {
  const prof = getWorldUiProfile(level.world_id);
  const rankColor = rank === 'S' ? '#ffd700' : (rank === 'A' ? '#2ee59d' : '#00e5ff');
  const totalSecrets = typeof totalSecretsInLevel === 'number' ? totalSecretsInLevel : (level.secrets?.length || 0);
  return `
    <div class="screen-card holo-frame" style="max-width:560px;text-align:center;border-color:${prof.primary}">
      <div class="hud-mono" style="color:${prof.primary};font-size:0.74rem;font-weight:800;letter-spacing:0.12em">
        ${prof.name.toUpperCase()} · SETOR ESTABILIZADO
      </div>
      <h2 style="color:#2ee59d;margin:4px 0">VITÓRIA! FASE CONCLUÍDA</h2>
      <p style="font-weight:700;margin:0 0 8px">${level.title}</p>

      <div style="font-size:2.4rem;font-weight:900;color:${rankColor};text-shadow:0 0 18px ${rankColor}55;margin:4px 0">
        CLASSIFICAÇÃO ${rank}
      </div>

      ${grantedFragment ? `
        <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 14px;margin:6px 0;border-radius:99px;background:rgba(255,202,40,0.16);border:1px solid #ffca28;color:#ffca28;font-weight:800">
          ${renderCrystalSvg('#ffca28', 20)} <span>Fragmento Recuperado: ${grantedFragment}</span>
        </div>
      ` : ''}

      <div class="settings-grid" style="grid-template-columns:repeat(2, 1fr);text-align:left;margin:12px 0">
        <div class="setting-item">
          <span style="color:#9eb3d4;font-size:0.74rem">TEMPO DE MISSÃO</span>
          <strong class="hud-mono" style="font-size:1rem">${elapsedSec.toFixed(1)}s <span style="color:#94a3b8;font-size:0.76rem">(Meta: ${level.par_time_sec || 75}s)</span></strong>
        </div>
        <div class="setting-item">
          <span style="color:#9eb3d4;font-size:0.74rem">CRISTAIS GANHOS</span>
          <strong class="hud-mono" style="font-size:1rem;color:#00e5ff">◈ ${crystalsFound}</strong>
        </div>
        <div class="setting-item">
          <span style="color:#9eb3d4;font-size:0.74rem">SEGREDOS / REGISTROS</span>
          <strong class="hud-mono" style="font-size:1rem;color:#ffd700">★ ${secretsFound}${totalSecrets > 0 ? `/${totalSecrets}` : ''}</strong>
        </div>
        <div class="setting-item">
          <span style="color:#9eb3d4;font-size:0.74rem">DANO SOFRIDO</span>
          <strong class="hud-mono" style="font-size:1rem;color:${damageTaken === 0 ? '#2ee59d' : '#f8fafc'}">${damageTaken} HP</strong>
        </div>
      </div>

      <div class="screen-footer" style="justify-content:center">
        <button id="vic-worlds" class="btn btn-ghost" type="button">Hub Central</button>
        <button id="vic-menu" class="btn btn-ghost" type="button">Menu Principal</button>
        <button id="vic-replay" class="btn" type="button">Jogar Novamente</button>
        ${nextLevelId && nextLevelId !== level.level_id
          ? `<button id="vic-next" class="btn btn-primary" type="button">Próxima Fase (${nextLevelId}) ▶</button>`
          : `<button id="vic-credits" class="btn btn-primary" type="button">Ver Encerramento e Créditos</button>`}
      </div>
    </div>
  `;
}

export function buildDefeatHtml(level, hasCheckpoint = true) {
  return `
    <div class="screen-card holo-frame" style="max-width:480px;text-align:center;border-color:#ff4d6d">
      <div class="hud-mono" style="color:#ff8fa3;font-size:0.74rem;font-weight:800;letter-spacing:0.12em">
        FALHA DE INTEGRIDADE ESTRUTURAL
      </div>
      <h2 style="color:#ff4d6d;margin:6px 0">SISTEMAS DE BOLT DESATIVADOS</h2>
      <p style="color:#9eb3d4;margin-bottom:14px">${level?.title || ''}</p>
      <div class="menu-grid" style="grid-template-columns:1fr">
        <button id="def-checkpoint" class="btn btn-primary" type="button">
          ${hasCheckpoint ? '🚩 Retornar ao Checkpoint Ativo' : '🚩 Retornar ao Ponto de Entrada'}
        </button>
        <button id="def-restart" class="btn" type="button">↻ Reiniciar Fase</button>
        <button id="def-menu" class="btn btn-ghost" type="button">⌂ Voltar ao Menu Principal</button>
      </div>
    </div>
  `;
}

export function buildCreditsHtml(progress) {
  return `
    <div class="screen-card wide-panel holo-frame" style="max-width:640px;text-align:center">
      <h2 class="hero-game-title" style="font-size:1.85rem">
        <span class="title-bolt">B⚡LT</span><span class="title-dot">·</span><span class="title-aventura">AVENTURA</span>
      </h2>
      <p style="color:#ffca28;font-weight:800;letter-spacing:0.12em;margin:4px 0 14px">
        ${progress.state.architect_defeated ? 'CAMPANHA CONCLUÍDA — EQUILÍBRIO RESTAURADO' : 'CRÉDITOS OFICIAIS · ANDROID'}
      </p>

      <div class="holo-frame" style="padding:18px;border-radius:14px;background:rgba(8,20,44,0.94);margin-bottom:14px">
        <div class="hud-mono" style="color:#00e5ff;font-size:0.76rem;letter-spacing:0.14em;margin-bottom:4px">
          CRIAÇÃO, DIREÇÃO E DESENVOLVIMENTO
        </div>
        <div style="font-size:2.1rem;font-weight:900;letter-spacing:0.1em;color:#ffca28;text-shadow:0 0 18px rgba(255,202,40,0.6)">
          JUANZY10
        </div>
      </div>

      <div class="hud-mono" style="padding:10px;border-radius:10px;background:rgba(0,0,0,0.34);color:#9eb3d4;font-size:0.78rem">
        Slot 0${progress.activeSlotId || 1} · ${progress.state.completed_level_ids.length} fases concluídas · ${progress.state.fragments.length}/7 fragmentos · ${progress.state.chrono_crystals || 0} cristais · ${progress.state.collected_secrets.length} registros.
      </div>

      <div class="screen-footer" style="justify-content:center">
        <button id="cred-back" class="btn btn-primary" type="button">Voltar ao Menu Principal</button>
      </div>
    </div>
  `;
}

export function buildConfirmModalHtml({ title, message, confirmId, confirmLabel = 'Confirmar', cancelId = 'btn-modal-cancel', danger = true }) {
  return `
    <div class="screen-card holo-frame" role="dialog" aria-modal="true" style="max-width:460px">
      <h2 style="margin-top:0;color:${danger ? '#ffca28' : '#00e5ff'}">${title}</h2>
      <p style="color:#cbd5e1;line-height:1.45">${message}</p>
      <div class="screen-footer">
        <button id="${cancelId}" class="btn btn-ghost" type="button">Cancelar</button>
        <button id="${confirmId}" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" type="button">${confirmLabel}</button>
      </div>
    </div>
  `;
}
