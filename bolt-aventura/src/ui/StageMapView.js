import { RELICS_48 } from '../systems/RelicAndMarketCatalog.js';
import { getWorldUiProfile, renderUiIcon, renderRankMedal, renderWorldEmblem } from './MenuVisuals.js';

/**
 * Mapa Ilustrado de Seleção de Fases com Trilhas Dimensionais & Portais Animados (`1.0.0-rc95`).
 * Conecta todas as fases do universo em trilha visual, destaca segredos/chefe e exibe prévia ampliada.
 */
export function buildStageMapHtml(world, progress, selectedLevelId = null) {
  const st = progress?.state || {};
  const prof = getWorldUiProfile(world.id);
  const levels = world.levels || [];
  const total = levels.length;
  const completedSet = new Set(st.completed_level_ids || []);
  const unlockedRelics = new Set(st.unlocked_relics || []);
  const ranks = st.level_ranks || {};
  const worldIdx = Math.max(0, Number(String(world.id).replace(/\D/g, '')) - 1);

  const doneCount = levels.filter((l) => completedSet.has(l.level_id)).length;
  const hasFrag = (st.fragments || []).includes(world.fragment_id);

  // Pick initial focused stage (selected or latest unlocked)
  const fallbackStage = [...levels].reverse().find((l) => progress.isLevelUnlocked(l.level_id)) || levels[0];
  const focused = levels.find((l) => l.level_id === selectedLevelId) || fallbackStage;
  const fIdx = Math.max(0, levels.indexOf(focused));
  const fUnlocked = progress.isLevelUnlocked(focused.level_id);
  const fDone = completedSet.has(focused.level_id);
  const fRank = ranks[focused.level_id] || null;
  const fSecretsTotal = (focused.secrets || []).length;
  const fSecretsFound = (focused.secrets || []).filter((s) => (st.collected_secrets || []).includes(s.id)).length;
  const fCrystals = (focused.crystals || []).length;
  const fPar = focused.par_time_sec || 75;
  const fIsBoss = Boolean(focused.is_boss_level || focused.boss);
  const fCleanTitle = (focused.title || focused.level_id).replace(/^W\d-L\d+\s*[·\-–]\s*/i, '');
  const widLower = world.id.toLowerCase();
  const fThumb = world.id === 'W4'
    ? `./assets/ui/stages/w4_l${fIdx + 1}.png`
    : `./assets/ui/loading/load_${widLower}.png`;

  const wRelics = RELICS_48.filter((r) => r.worldId === world.id);
  const stageRelic = wRelics[fIdx % Math.max(1, wRelics.length)] || null;
  const relicDone = stageRelic ? unlockedRelics.has(stageRelic.id) : false;

  // Build connected trail nodes with animated 8-frame dimensional portals!
  const nodesHtml = levels.map((lvl, idx) => {
    const unlocked = progress.isLevelUnlocked(lvl.level_id);
    const done = completedSet.has(lvl.level_id);
    const rank = ranks[lvl.level_id] || null;
    const isBoss = Boolean(lvl.is_boss_level || lvl.boss);
    const isSecret = Boolean(lvl.is_secret_level || ((lvl.secrets || []).length >= 2));
    const isSel = lvl.level_id === focused.level_id;
    const shortName = (lvl.title || lvl.level_id).replace(/^W\d-L\d+\s*[·\-–]\s*/i, '').split('—')[0].trim();
    const connector = idx < total - 1
      ? `<span class="bolt-map-connector ${done ? 'is-lit' : ''}" aria-hidden="true"></span>`
      : '';
    return `
      <div class="bolt-map-node-wrap">
        <button
          class="stage-select-card bolt-map-node ${isSel ? 'is-focused' : ''} ${done ? 'is-done' : (unlocked ? 'is-open' : 'is-locked')} ${isBoss ? 'is-boss' : ''}"
          data-map-select="${lvl.level_id}"
          data-level-id="${lvl.level_id}"
          type="button"
          style="--node-col:${prof.primary}"
          ${unlocked ? '' : 'disabled'}
        >
          <span class="bolt-portal-sprite-8f ${unlocked ? 'is-spinning' : 'is-dim'}" aria-hidden="true"></span>
          <span class="bolt-map-node-num hud-mono">${isBoss ? renderUiIcon('crown', 13) : ''}${idx + 1}</span>
          ${rank ? `<span class="bolt-map-rank-tag">${renderRankMedal(rank, 22)}</span>` : ''}
          ${isSecret && !isBoss ? `<span class="bolt-map-secret-dot" title="Contém segredos">${renderUiIcon('star', 11)}</span>` : ''}
          <span class="bolt-map-node-lbl">${shortName}</span>
        </button>
        ${connector}
      </div>
    `;
  }).join('');

  return `
    <div class="bolt-holo-screen-backdrop bolt-stages-backdrop" style="--w-primary:${prof.primary};--w-glow:${prof.glow};background-image:linear-gradient(180deg, rgba(6,10,26,0.52), rgba(5,8,22,0.82)), url('./assets/ui/loading/load_${widLower}.png');background-size:cover;background-position:center">
      <div class="bolt-chrome-top" aria-hidden="true">
        <div class="bolt-chrome-brand">
          <img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" />
        </div>
        <div class="bolt-chrome-right-tag hud-mono">MAPA DIMENSIONAL<br/>${world.name.toUpperCase()}</div>
      </div>

      <section class="bolt-menu-frame bolt-stages-frame bolt-stage-map-frame" role="region" aria-label="Mapa de Fases — ${world.name}">
        <header class="bolt-stages-header">
          <div style="display:flex;align-items:center;gap:10px">
            ${renderWorldEmblem(worldIdx, 44)}
            <div>
              <div class="bolt-stages-eyebrow hud-mono">UNIVERSO ${prof.number} · <span style="color:${prof.primary}">${prof.themeWord.toUpperCase()}</span> · ${doneCount}/${total} FASES · FRAGMENTO: ${hasFrag ? 'SINCRONIZADO' : 'PENDENTE'}</div>
              <h2 class="bolt-stages-world-title">${world.name.toUpperCase()}</h2>
            </div>
          </div>
          <button id="btn-back-worlds" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-back-worlds-btn" type="button">${renderUiIcon('back', 15)} Seleção de Universos</button>
        </header>

        <div class="bolt-stage-map-body">
          <div class="bolt-stage-trail-panel">
            <div class="hud-mono" style="font-size:0.65rem;color:#93c5fd;margin-bottom:6px">${renderUiIcon('starmap', 13)} TRILHA DIMENSIONAL CONECTADA — TOQUE EM UM PORTAL PARA INSPECIONAR</div>
            <div class="bolt-map-trail-grid">${nodesHtml}</div>
          </div>

          <aside class="bolt-stage-preview-panel" style="--card-col:${prof.primary}">
            <div class="bolt-stage-preview-art" style="background-image:url('${fThumb}')">
              <span class="bolt-stage-preview-badge hud-mono">${fIsBoss ? 'CONFRONTO DE GUARDIÃO' : `FASE ${fIdx + 1}/${total} · ${focused.level_id}`}</span>
              ${fRank ? `<span class="bolt-stage-preview-medal">${renderRankMedal(fRank, 44)}</span>` : ''}
            </div>
            <h3 class="bolt-stage-preview-title">${fCleanTitle}</h3>
            <div class="bolt-stage-preview-metrics hud-mono">
              <span>${renderUiIcon('crystal', 14)} ${fCrystals} Cristais</span>
              <span>${renderUiIcon('star', 14)} Segredos ${fSecretsFound}/${fSecretsTotal}</span>
              <span>${renderUiIcon('clock', 14)} Meta ${fPar}s</span>
              <span>${renderUiIcon('relic', 14)} Relíquia: ${relicDone ? 'Catalogada' : 'Na Fase'}</span>
            </div>
            <div class="bolt-stage-preview-status hud-mono" style="color:${fDone ? '#2ee59d' : '#38bdf8'}">
              ${fDone ? '✓ SETOR ESTABILIZADO — PRONTO PARA REJOGAR' : (fUnlocked ? 'PORTAL ABERTO — PRONTO PARA ENTRAR' : 'CONCLUA A FASE ANTERIOR PARA DESBLOQUEAR')}
            </div>
            <button id="btn-launch-selected-stage" data-launch-level="${focused.level_id}" class="bolt-chamfer-btn ${fIsBoss ? 'bolt-chamfer-gold' : 'bolt-chamfer-emerald'}" style="width:100%;margin-top:8px" type="button" ${fUnlocked ? '' : 'disabled'}>
              ${fUnlocked ? `${renderUiIcon('play', 16)} Iniciar ${focused.level_id}` : `${renderUiIcon('lock', 15)} Portal Bloqueado`}
            </button>
          </aside>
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
