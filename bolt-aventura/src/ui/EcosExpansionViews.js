import { ECOS_HUB_LEVEL_ID, ECOS_HUB_SECTORS } from '../levels/EcosHubLevel.js';
import { NARRATIVE_NPCS_34 } from '../systems/NarrativeNpcCatalog.js';
import { SIDE_QUESTS_14 } from '../systems/SideQuestCatalog.js';
import { RELICS_48, DIMENSIONAL_MARKET_ITEMS } from '../systems/RelicAndMarketCatalog.js';
import { JUKEBOX_TRACKS, MEMORY_CINEMA_ENTRIES } from '../systems/ExtrasCatalog.js';
import { renderUiIcon } from './MenuVisuals.js';

function wrapEcosView(eyebrow, title, subtitle, backId, bodyHtml, extraButtonHtml = '') {
  return `
    <div class="bolt-holo-screen-backdrop">
      <section class="bolt-menu-frame bolt-hub-frame" role="region" aria-label="${title}">
        <header class="bolt-menu-frame-header">
          <div class="bolt-menu-head-text">
            <div class="bolt-skins-eyebrow hud-mono">${eyebrow}</div>
            <h2 class="bolt-menu-head-title">${title}</h2>
            <p class="bolt-menu-head-sub">${subtitle}</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            ${extraButtonHtml}
            <button id="${backId}" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-head-back-btn" type="button">${renderUiIcon('back', 16)} Voltar</button>
          </div>
        </header>
        <div class="bolt-hub-scroll-area">${bodyHtml}</div>
      </section>
    </div>
  `;
}

function buildWorldFilterRow(worldFilter = 'ALL') {
  const opts = ['ALL', 'W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'];
  return `<div class="bolt-world-filter-row" role="group" aria-label="Filtrar por Universo">${opts.map((w) => `<button class="bolt-filter-pill ${worldFilter === w ? 'active' : ''}" data-ecos-world="${w}" type="button">${w === 'ALL' ? 'Todos' : w}</button>`).join('')}</div>`;
}

export function buildEcosHubOverviewHtml(_progress) {
  const sectorsHtml = ECOS_HUB_SECTORS.map((s) => `
    <article class="bolt-codex-card" style="--card-col:#38bdf8">
      <div class="hud-mono" style="font-size:0.66rem;color:#38bdf8;font-weight:800">SETOR · ${s.xStart}–${s.xEnd}px</div>
      <div class="bolt-codex-title">${s.name}</div>
      <div class="bolt-codex-body">${s.desc}</div>
    </article>
  `).join('');
  return wrapEcosView('ECOS DOS SETE UNIVERSOS · HUB CENTRAL EXPLORÁVEL', 'REFÚGIO ENTRE OS SETE UNIVERSOS', `8 setores exploráveis · ${NARRATIVE_NPCS_34.length} NPCs · ${SIDE_QUESTS_14.length} Missões · ${RELICS_48.length} Relíquias`, 'btn-back-ecos-hub', `<div class="bolt-codex-grid">${sectorsHtml}</div>`, `<button data-start-ecos-level="${ECOS_HUB_LEVEL_ID}" class="bolt-chamfer-btn bolt-chamfer-emerald" type="button">${renderUiIcon('portal', 16)} Caminhar no Hub 2D</button>`);
}

export function buildEcosQuestsAndNpcsHtml(progress, activeSub = 'quests', worldFilter = 'ALL') {
  const st = progress?.state || {};
  const tabs = `
    <div class="bolt-codex-tabs" style="margin-bottom:8px">
      <button class="bolt-codex-tab ${activeSub === 'quests' ? 'active' : ''}" data-ecos-sub="quests" type="button">${renderUiIcon('quest', 15)} Missões (${SIDE_QUESTS_14.length})</button>
      <button class="bolt-codex-tab ${activeSub === 'npcs' ? 'active' : ''}" data-ecos-sub="npcs" type="button">${renderUiIcon('npc', 15)} NPCs Vivos (${NARRATIVE_NPCS_34.length})</button>
    </div>
    ${buildWorldFilterRow(worldFilter)}
  `;
  if (activeSub === 'npcs') {
    const filtered = worldFilter === 'ALL' ? NARRATIVE_NPCS_34 : NARRATIVE_NPCS_34.filter((n) => n.worldId === worldFilter);
    const cards = filtered.map((n) => {
      const yPct = NARRATIVE_NPCS_34.length > 1 ? ((n.row / (NARRATIVE_NPCS_34.length - 1)) * 100).toFixed(3) : '0';
      return `<article class="bolt-codex-card" style="--card-col:#00e5ff"><div style="display:flex;align-items:center;gap:10px"><div style="width:52px;height:52px;flex:0 0 52px;image-rendering:pixelated;background-image:url('./assets/sprites/narrative_npcs/ecos_named_npcs_4x34.png');background-size:400% ${NARRATIVE_NPCS_34.length * 100}%;background-position:0% ${yPct}%;border-radius:8px;border:1px solid rgba(56,189,248,0.45)"></div><div><div class="hud-mono" style="font-size:0.65rem;color:#38bdf8;font-weight:800">${n.worldId} · ${n.role}</div><div class="bolt-codex-title" style="margin:2px 0">${n.name}</div></div></div><div class="bolt-codex-body" style="margin-top:6px">${n.story}</div></article>`;
    }).join('');
    return wrapEcosView('HABITANTES DOS SETE UNIVERSOS', '34 PERSONAGENS NARRATIVOS VIVOS', 'Histórias individuais, diálogos contextuais e presença no Hub e nos mundos.', 'btn-back-ecos-hub', `${tabs}<div class="bolt-codex-grid">${cards}</div>`);
  }
  const filteredQ = worldFilter === 'ALL' ? SIDE_QUESTS_14 : SIDE_QUESTS_14.filter((q) => q.worldId === worldFilter);
  const qCards = filteredQ.map((q) => {
    const unlocked = q.isUnlocked(st); const criteriaMet = q.isCompleted(st); const claimed = (st.completed_quest_ids || []).includes(q.id);
    const canClaim = unlocked && criteriaMet && !claimed;
    return `<article class="bolt-codex-card ${unlocked ? '' : 'is-undiscovered'}" style="--card-col:${claimed ? '#2ee59d' : (criteriaMet ? '#38bdf8' : (unlocked ? '#fbbf24' : '#64748b'))}"><div class="hud-mono" style="font-size:0.66rem;color:${claimed ? '#2ee59d' : (criteriaMet ? '#38bdf8' : '#fbbf24')};font-weight:800">${q.worldId} · ${claimed ? 'CONCLUÍDA' : (canClaim ? 'PRONTA PARA RESGATAR' : (unlocked ? 'EM ANDAMENTO' : 'BLOQUEADA'))}</div><div class="bolt-codex-title">${q.title}</div><div class="bolt-codex-body">${unlocked ? `${q.context} Objetivo: ${q.objective} Recompensa: +${q.reward.crystals} Cristais · ${q.reward.hubUnlock}.` : q.unlockRule}</div>${canClaim ? `<button data-claim-ecos-quest="${q.id}" class="bolt-chamfer-btn bolt-chamfer-emerald" style="margin-top:8px" type="button">${renderUiIcon('check', 15)} Concluir & Receber (+${q.reward.crystals})</button>` : ''}</article>`;
  }).join('');
  return wrapEcosView('HISTÓRIAS & MISSÕES SECUNDÁRIAS', '14 MISSÕES DOS SETE UNIVERSOS', 'Missões com etapas claras, recompensas persistentes e impacto visual no Hub.', 'btn-back-ecos-hub', `${tabs}<div class="bolt-codex-grid">${qCards}</div>`);
}

export function buildEcosRelicsAndMarketHtml(progress, activeSub = 'relics', worldFilter = 'ALL') {
  const st = progress.state || {};
  const ownedSet = new Set(st.unlocked_relics || []);
  const tabs = `<div class="bolt-codex-tabs" style="margin-bottom:8px"><button class="bolt-codex-tab ${activeSub === 'relics' ? 'active' : ''}" data-ecos-sub="relics" type="button">${renderUiIcon('relic', 15)} Relíquias (${ownedSet.size}/${RELICS_48.length})</button><button class="bolt-codex-tab ${activeSub === 'market' ? 'active' : ''}" data-ecos-sub="market" type="button">${renderUiIcon('market', 15)} Mercado (${st.chrono_crystals || 0} Cristais)</button></div>${activeSub === 'relics' ? buildWorldFilterRow(worldFilter) : ''}`;
  if (activeSub === 'market') {
    const ownedCos = new Set(st.unlocked_cosmetics || []); const ownedDec = new Set(st.hub_decorations || []);
    const mCards = DIMENSIONAL_MARKET_ITEMS.map((it) => {
      const already = it.kind === 'cosmetic' ? ownedCos.has(it.cosmeticId) : ownedDec.has(it.decorId);
      const canBuy = !already && (st.chrono_crystals || 0) >= it.cost;
      return `<article class="bolt-codex-card" style="--card-col:#ff4ecd"><div class="hud-mono" style="font-size:0.66rem;color:#ff4ecd;font-weight:800">${it.worldId} · ${it.cost} Cristais · ${already ? 'ADQUIRIDO' : 'COSMÉTICO / DECORAÇÃO'}</div><div class="bolt-codex-title">${it.name}</div><div class="bolt-codex-body">${it.desc}</div><button data-buy-ecos-mkt="${it.id}" class="bolt-chamfer-btn ${already ? 'bolt-chamfer-emerald' : 'bolt-chamfer-cyan'}" style="margin-top:8px" type="button" ${canBuy ? '' : 'disabled'}>${already ? `${renderUiIcon('check', 15)} Já Adquirido` : `${renderUiIcon('crystal', 15)} Comprar (${it.cost})`}</button></article>`;
    }).join('');
    return wrapEcosView('COMERCIANTES DOS SETE UNIVERSOS', 'MERCADO DIMENSIONAL', 'Itens cosméticos e decorações visíveis no Hub (zero vantagem de combate).', 'btn-back-ecos-hub', `${tabs}<div class="bolt-codex-grid">${mCards}</div>`);
  }
  const filteredR = worldFilter === 'ALL' ? RELICS_48 : RELICS_48.filter((r) => r.worldId === worldFilter);
  const rCards = filteredR.map((r) => {
    const found = ownedSet.has(r.id);
    const yPct = RELICS_48.length > 1 ? ((r.row / (RELICS_48.length - 1)) * 100).toFixed(3) : '0';
    return `<article class="bolt-codex-card ${found ? '' : 'is-undiscovered'}" style="--card-col:${found ? '#fbbf24' : 'rgba(148,163,184,0.3)'}"><div style="display:flex;align-items:center;gap:10px"><div style="width:48px;height:48px;flex:0 0 48px;image-rendering:pixelated;background-image:url('./assets/sprites/relics/ecos_relics_4x48.png');background-size:400% ${RELICS_48.length * 100}%;background-position:0% ${yPct}%;opacity:${found ? '1' : '0.28'};border-radius:8px;border:1px solid rgba(251,191,36,0.42)"></div><div><div class="hud-mono" style="font-size:0.64rem;color:#fbbf24;font-weight:800">${r.worldId} · ${r.category}</div><div class="bolt-codex-title" style="margin:2px 0">${found ? r.name : 'Relíquia Não Descoberta'}</div></div></div><div class="bolt-codex-body" style="margin-top:6px">${found ? `${r.description} (${r.origin})` : `Origem: ${r.origin}. Use o Scanner NEXO nas fases para catalogar.`}</div></article>`;
  }).join('');
  return wrapEcosView('EXPLORAÇÃO & MEMÓRIA', '48 RELÍQUIAS & COLECIONÁVEIS', '42 relíquias principais (6 por universo) + 6 artefatos do refúgio.', 'btn-back-ecos-hub', `${tabs}<div class="bolt-codex-grid">${rCards}</div>`);
}

export function buildExtrasHtml(progress, activeSub = 'jukebox', playingTrackId = null) {
  const st = progress?.state || {};
  const tabs = `<div class="bolt-codex-tabs" style="margin-bottom:10px"><button class="bolt-codex-tab ${activeSub === 'jukebox' ? 'active' : ''}" data-extras-sub="jukebox" type="button">${renderUiIcon('jukebox', 15)} Jukebox Dimensional (${JUKEBOX_TRACKS.length})</button><button class="bolt-codex-tab ${activeSub === 'cinema' ? 'active' : ''}" data-extras-sub="cinema" type="button">${renderUiIcon('cinema', 15)} Cinema de Memórias (${MEMORY_CINEMA_ENTRIES.length})</button></div>`;
  if (activeSub === 'cinema') {
    const cCards = MEMORY_CINEMA_ENTRIES.map((m) => {
      const ok = m.isUnlocked(st);
      return `<article class="bolt-codex-card ${ok ? '' : 'is-undiscovered'}" style="--card-col:${ok ? '#00e5ff' : 'rgba(148,163,184,0.3)'}"><div class="bolt-cinema-thumb" style="background-image:url('${m.art}');opacity:${ok ? '1' : '0.22'}"></div><div class="hud-mono" style="font-size:0.64rem;color:#38bdf8;font-weight:800;margin-top:6px">${m.worldId} · ${ok ? 'DESBLOQUEADA' : 'BLOQUEADA (SEM SPOILER)'}</div><div class="bolt-codex-title">${ok ? m.title : 'Memória Aguardando Descoberta'}</div><div class="bolt-codex-body">${ok ? 'Reveja este registro cinematográfico em tela cheia.' : m.hint}</div><button data-replay-cutscene="${m.cutsceneKey}" class="bolt-chamfer-btn ${ok ? 'bolt-chamfer-cyan' : 'bolt-chamfer-muted'}" style="margin-top:8px" type="button" ${ok ? '' : 'disabled'}>${ok ? `${renderUiIcon('play', 14)} Assistir` : `${renderUiIcon('lock', 14)} Bloqueada`}</button></article>`;
    }).join('');
    return wrapEcosView('EXTRAS · ARQUIVO AUDIOVISUAL', 'CINEMA DE MEMÓRIAS', 'Reveja cutscenes já vividas na campanha sem revelar spoilers futuros.', 'btn-back-extras', `${tabs}<div class="bolt-codex-grid">${cCards}</div>`);
  }
  const jCards = JUKEBOX_TRACKS.map((trk) => {
    const ok = trk.isUnlocked(st); const isPlaying = playingTrackId === trk.id;
    return `<article class="bolt-codex-card ${ok ? '' : 'is-undiscovered'} ${isPlaying ? 'is-playing-track' : ''}" style="--card-col:${isPlaying ? '#2ee59d' : (ok ? '#c084fc' : 'rgba(148,163,184,0.3)')}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div><div class="hud-mono" style="font-size:0.64rem;color:${isPlaying ? '#2ee59d' : '#c084fc'};font-weight:800">${trk.sub.toUpperCase()}</div><div class="bolt-codex-title">${ok ? trk.title : 'Trilha Bloqueada'}</div></div>${isPlaying ? '<div class="bolt-eq-bars" aria-label="Tocando"><span></span><span></span><span></span><span></span></div>' : ''}</div><button data-play-jukebox="${trk.id}" class="bolt-chamfer-btn ${isPlaying ? 'bolt-chamfer-emerald' : (ok ? 'bolt-chamfer-cyan' : 'bolt-chamfer-muted')}" style="margin-top:8px" type="button" ${ok ? '' : 'disabled'}>${isPlaying ? `${renderUiIcon('pause', 14)} Pausar` : (ok ? `${renderUiIcon('play', 14)} Tocar Trilha` : `${renderUiIcon('lock', 14)} Bloqueada`)}</button></article>`;
  }).join('');
  return wrapEcosView('EXTRAS · TRILHA SONORA OFICIAL', 'JUKEBOX DIMENSIONAL', 'Ouça livremente as trilhas dos universos já alcançados na aventura.', 'btn-back-extras', `${tabs}<div class="bolt-codex-grid">${jCards}</div>`);
}
