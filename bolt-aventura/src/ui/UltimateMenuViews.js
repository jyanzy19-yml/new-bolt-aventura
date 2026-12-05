import { CAMPAIGN_WORLDS } from '../levels/LevelRegistry.js';
import { TUTORIAL_LEVEL_ID } from '../core/constants.js';
import { ECOS_HUB_LEVEL_ID } from '../levels/EcosHubLevel.js';
import { WEAPON_LIST } from '../gameplay/combat/WeaponDefs.js';
import { NEXO_ABILITIES, UPGRADE_CATALOG, getUpgradeLevel, getNextUpgradeCost, canAffordUpgrade } from '../gameplay/equipment/EquipmentUpgradeSystem.js';
import { ARSENAL_CARD_MAP, ART_GALLERY_CATALOG, FRAGMENT_ORDER_7 } from '../systems/ExtrasCatalog.js';
import { ACHIEVEMENT_TROPHIES, TROPHY_TIERS, BOSS_GALLERY_CATALOG, computeGlobalStats, buildUnlockNewsFeed } from '../systems/TrophiesAndStatsCatalog.js';
import { RELICS_48 } from '../systems/RelicAndMarketCatalog.js';
import { renderUiIcon, renderNexoPortrait, renderTrophyCup, renderArsenalCardVisual, renderWorldEmblem } from './MenuVisuals.js';

function wrapUltimateView(eyebrow, title, subtitle, backId, bodyHtml, extraButtons = '') {
  return `
    <div class="bolt-holo-screen-backdrop bolt-astral-obs-bg">
      <div class="bolt-chrome-top" aria-hidden="true">
        <div class="bolt-chrome-brand">
          <img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" />
        </div>
        <div class="bolt-chrome-right-tag hud-mono">${eyebrow}</div>
      </div>
      <section class="bolt-menu-frame bolt-hub-frame" role="region" aria-label="${title}">
        <header class="bolt-menu-frame-header">
          <div class="bolt-menu-head-text">
            <div class="bolt-skins-eyebrow hud-mono">${eyebrow}</div>
            <h2 class="bolt-menu-head-title">${title}</h2>
            <p class="bolt-menu-head-sub">${subtitle}</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            ${extraButtons}
            <button id="${backId}" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-head-back-btn" type="button">${renderUiIcon('back', 16)} Voltar</button>
          </div>
        </header>
        <div class="bolt-hub-scroll-area">${bodyHtml}</div>
      </section>
      <div class="bolt-chrome-bottom" aria-hidden="true">
        <span class="bolt-chrome-wing">EXPLORAR · LUTAR · EVOLUIR · SEMPRE</span>
        <span class="bolt-chrome-center">— A AVENTURA CONTINUA —</span>
        <span class="bolt-chrome-wing">PEQUENOS PASSOS · GRANDES HORIZONTES</span>
      </div>
    </div>
  `;
}

// 1. HANGAR DE BOLT & LABORATÓRIO DE NEXO (Arsenal + Demo Canvas Vivo + Habilidades NEXO + Melhorias)
export function buildArsenalHangarHtml(progress, activeTab = 'weapons', selectedItemId = 'pistol') {
  const st = progress?.state || {};
  const activeAb = st.selected_nexo_ability || 'emp_pulse';
  const tabs = `
    <div class="bolt-codex-tabs" style="margin-bottom:10px">
      <button class="bolt-codex-tab ${activeTab === 'weapons' ? 'active' : ''}" data-hangar-tab="weapons" type="button">${renderUiIcon('weapon', 15)} Arsenal Canônico (3)</button>
      <button class="bolt-codex-tab ${activeTab === 'nexo' ? 'active' : ''}" data-hangar-tab="nexo" type="button">${renderUiIcon('nexo', 15)} Laboratório NEXO (3)</button>
      <button class="bolt-codex-tab ${activeTab === 'upgrades' ? 'active' : ''}" data-hangar-tab="upgrades" type="button">${renderUiIcon('crystal', 15)} Melhorias (${st.chrono_crystals || 0} ◈)</button>
    </div>
  `;

  if (activeTab === 'upgrades') {
    const upgCards = UPGRADE_CATALOG.map((u) => {
      const lv = getUpgradeLevel(st, u.id);
      const maxLv = u.maxLevel || 3;
      const cost = getNextUpgradeCost(st, u.id);
      const affordable = canAffordUpgrade(st, u.id);
      const maxed = lv >= maxLv;
      return `
        <article class="bolt-codex-card" style="--card-col:${maxed ? '#2ee59d' : '#00e5ff'}">
          <div class="hud-mono" style="font-size:0.66rem;color:${maxed ? '#2ee59d' : '#38bdf8'};font-weight:800">NÍVEL ${lv}/${maxLv} · ${u.category || 'MÓDULO'}</div>
          <div class="bolt-codex-title">${u.name}</div>
          <div class="bolt-codex-body">${u.description}</div>
          <button data-hangar-upgrade="${u.id}" class="bolt-chamfer-btn ${maxed ? 'bolt-chamfer-emerald' : 'bolt-chamfer-cyan'}" style="margin-top:8px" type="button" ${(!maxed && affordable) ? '' : 'disabled'}>
            ${maxed ? `${renderUiIcon('check', 15)} Nível Máximo` : `${renderUiIcon('crystal', 15)} Evoluir (${cost} ◈)`}
          </button>
        </article>
      `;
    }).join('');
    return wrapUltimateView('HANGAR DE BOLT · OFICINA', 'ARSENAL, LABORATÓRIO NEXO & MELHORIAS', `Cristais Crono: ${st.chrono_crystals || 0} · Componentes: ${st.components || 0}`, 'btn-back-hangar', `${tabs}<div class="bolt-codex-grid">${upgCards}</div>`);
  }

  const isWeapons = activeTab === 'weapons';
  const items = isWeapons
    ? WEAPON_LIST.map((w) => ({ id: w.id, name: w.name, meta: `Dano ${w.damage} · Cadência ${(1 / Math.max(0.05, w.cooldown)).toFixed(1)}/s`, spec: ARSENAL_CARD_MAP[w.id] || ARSENAL_CARD_MAP.pistol, equipped: false }))
    : Object.values(NEXO_ABILITIES).map((a) => ({ id: a.id, name: a.name, meta: `Recarga ${a.cooldown}s`, spec: ARSENAL_CARD_MAP[a.id] || ARSENAL_CARD_MAP.emp_pulse, equipped: activeAb === a.id }));

  const current = items.find((it) => it.id === selectedItemId) || items[0];
  const cardsHtml = items.map((it) => `
    <article class="bolt-codex-card bolt-hangar-pick-card ${it.id === current.id ? 'is-selected' : ''}" data-hangar-pick="${it.id}" style="--card-col:${it.spec.color}">
      <div style="display:flex;gap:10px;align-items:center">
        ${renderArsenalCardVisual(it.id, 66, 86)}
        <div style="flex:1">
          <div class="hud-mono" style="font-size:0.62rem;color:${it.spec.color};font-weight:800">${it.spec.tag}</div>
          <div class="bolt-codex-title" style="margin:2px 0">${it.name}</div>
          <div class="hud-mono" style="font-size:0.66rem;color:#94a3b8">${it.meta}</div>
          ${(!isWeapons) ? `<button data-hangar-equip-nexo="${it.id}" class="bolt-chamfer-btn ${it.equipped ? 'bolt-chamfer-emerald' : 'bolt-chamfer-cyan'}" style="margin-top:6px;padding:4px 10px;font-size:0.68rem" type="button" ${it.equipped ? 'disabled' : ''}>${it.equipped ? '✓ Ativa' : 'Ativar'}</button>` : ''}
        </div>
      </div>
    </article>
  `).join('');

  const showcaseHtml = `
    <div class="bolt-hangar-layout">
      <div class="bolt-hangar-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <span class="hud-mono" style="font-size:0.68rem;color:${current.spec.color};font-weight:800">${renderUiIcon('radar', 14)} SIMULADOR DE DISPARO AO VIVO</span>
          <button id="btn-hangar-fire-demo" class="bolt-chamfer-btn bolt-chamfer-gold" style="padding:4px 12px;font-size:0.72rem" type="button">${renderUiIcon('play', 14)} Testar ${isWeapons ? 'Disparo' : 'Habilidade'}</button>
        </div>
        <canvas id="hangar-demo-canvas" width="380" height="170" class="bolt-hangar-canvas" aria-label="Demonstração visual de ${current.name}"></canvas>
        <div style="display:flex;gap:10px;align-items:center;margin-top:8px">
          ${renderNexoPortrait('tactical', 42)}
          <div>
            <strong style="color:#f8fafc;font-size:0.86rem">${current.name}</strong>
            <p style="margin:2px 0 0;color:#bae6fd;font-size:0.74rem;line-height:1.35">${current.spec.desc}</p>
          </div>
        </div>
      </div>
      <div class="bolt-hangar-list">${cardsHtml}</div>
    </div>
  `;
  return wrapUltimateView('HANGAR DE BOLT · OFICINA', 'ARSENAL CANÔNICO & LABORATÓRIO NEXO', 'Demonstração visual em tempo real preservando 100% do equilíbrio original das armas.', 'btn-back-hangar', `${tabs}${showcaseHtml}`);
}

// 2. ARENA DE REVANCHE DOS GUARDIÕES (GALERIA DE CHEFES & BOSS RUSH — ZERO SPOILERS)
export function buildBossArenaHtml(progress, filterTier = 'all') {
  const st = progress?.state || {};
  const seenBosses = new Set(st.discovered_bosses || []);
  const completed = new Set(st.completed_level_ids || []);
  const ownedFrags = new Set(st.fragments || []);
  const bossRushReady = Boolean(st.architect_defeated);

  const list = BOSS_GALLERY_CATALOG.filter((b) => filterTier === 'all' || b.tier === filterTier);
  const cards = list.map((b) => {
    const unlocked = seenBosses.has(b.id) || completed.has(b.levelId) || (b.fragId && ownedFrags.has(b.fragId)) || (b.id === 'boss_final' && st.architect_defeated);
    const defeated = completed.has(b.levelId) || (b.fragId && ownedFrags.has(b.fragId)) || (b.id === 'boss_final' && st.architect_defeated);
    return `
      <article class="bolt-codex-card ${unlocked ? '' : 'is-undiscovered'}" style="--card-col:${unlocked ? b.color : 'rgba(148,163,184,0.3)'}">
        <div style="display:flex;gap:10px;align-items:center">
          <div class="bolt-boss-thumb" style="background-image:url('${b.sprite}');filter:${unlocked ? 'none' : 'brightness(0) opacity(0.35)'}"></div>
          <div style="flex:1">
            <div class="hud-mono" style="font-size:0.64rem;color:${unlocked ? b.color : '#94a3b8'};font-weight:800">${b.worldId} · ${b.tier === 'sub' ? 'SUBCHEFE' : 'GUARDIÃO'}</div>
            <div class="bolt-codex-title" style="margin:2px 0">${unlocked ? b.name : '??? (Guardião Não Encontrado)'}</div>
            <div class="bolt-codex-body">${unlocked ? b.role : `Avance em ${b.worldId} para registrar este guardião sem spoilers.`}</div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
          <span class="hud-mono" style="font-size:0.66rem;color:${defeated ? '#2ee59d' : '#94a3b8'}">${defeated ? `${renderUiIcon('check', 13)} Derrotado` : (unlocked ? 'Encontrado' : 'Bloqueado')}</span>
          <button data-boss-rematch="${b.levelId}" class="bolt-chamfer-btn ${unlocked ? 'bolt-chamfer-gold' : 'bolt-chamfer-muted'}" style="padding:4px 12px;font-size:0.72rem" type="button" ${unlocked ? '' : 'disabled'}>
            ${unlocked ? `${renderUiIcon('swords', 14)} Revanche` : `${renderUiIcon('lock', 13)} Trancado`}
          </button>
        </div>
      </article>
    `;
  }).join('');

  const filters = `
    <div class="bolt-codex-tabs" style="margin-bottom:10px">
      <button class="bolt-codex-tab ${filterTier === 'all' ? 'active' : ''}" data-boss-filter="all" type="button">${renderUiIcon('crown', 14)} Todos (${BOSS_GALLERY_CATALOG.length})</button>
      <button class="bolt-codex-tab ${filterTier === 'main' ? 'active' : ''}" data-boss-filter="main" type="button">${renderUiIcon('skull', 14)} Guardiões Principais (7)</button>
      <button class="bolt-codex-tab ${filterTier === 'sub' ? 'active' : ''}" data-boss-filter="sub" type="button">${renderUiIcon('swords', 14)} Subchefes Dark Fantasy (6)</button>
    </div>
  `;
  const rushBtn = bossRushReady
    ? `<button data-boss-rematch="W1-L6" class="bolt-chamfer-btn bolt-chamfer-gold" type="button">${renderUiIcon('speedrun', 15)} Iniciar Boss Rush</button>`
    : '';
  return wrapUltimateView('ARENA DOS GUARDIÕES', 'GALERIA DE CHEFES & REVANCHE', 'Reenfrente guardiões já descobertos sem spoilers de encontros futuros.', 'btn-back-boss-arena', `${filters}<div class="bolt-codex-grid">${cards}</div>`, rushBtn);
}

// 3. SALA DE TROFÉUS, CONQUISTAS, ESTATÍSTICAS, DIÁRIO DE EXPLORAÇÃO & PAINEL DE NOVIDADES
export function buildTrophiesAndStatsHtml(progress, activeTab = 'trophies') {
  const st = progress?.state || {};
  const stats = computeGlobalStats(st);
  const tabs = `
    <div class="bolt-codex-tabs" style="margin-bottom:10px">
      <button class="bolt-codex-tab ${activeTab === 'trophies' ? 'active' : ''}" data-trophy-tab="trophies" type="button">${renderUiIcon('trophy', 15)} Sala de Troféus (${stats.unlockedTrophies}/${stats.totalTrophies})</button>
      <button class="bolt-codex-tab ${activeTab === 'stats' ? 'active' : ''}" data-trophy-tab="stats" type="button">${renderUiIcon('radar', 15)} Estatísticas & 100%</button>
      <button class="bolt-codex-tab ${activeTab === 'journal' ? 'active' : ''}" data-trophy-tab="journal" type="button">${renderUiIcon('compass', 15)} Diário de Exploração</button>
      <button class="bolt-codex-tab ${activeTab === 'news' ? 'active' : ''}" data-trophy-tab="news" type="button">${renderUiIcon('alert', 15)} Painel de Novidades</button>
    </div>
  `;

  let inner = '';
  if (activeTab === 'stats') {
    const mins = Math.floor((stats.playtimeSec || 0) / 60);
    const hrs = Math.floor(mins / 60);
    const timeStr = hrs > 0 ? `${hrs}h ${String(mins % 60).padStart(2, '0')}m` : `${mins}m`;
    inner = `
      <div class="bolt-stats-hero-row">
        <div class="bolt-completion-ring" style="--pct:${stats.overallPct}">
          <div class="bolt-completion-ring-inner hud-mono">
            <strong>${stats.overallPct}%</strong>
            <span>MULTIVERSO</span>
          </div>
        </div>
        <div class="bolt-stats-grid">
          <div class="bolt-metric-box"><span class="bolt-metric-label hud-mono">FASES CONCLUÍDAS</span><strong class="bolt-metric-val hud-mono">${stats.completedStages}/${stats.totalStages}</strong></div>
          <div class="bolt-metric-box"><span class="bolt-metric-label hud-mono">RANKS S</span><strong class="bolt-metric-val hud-mono" style="color:#fde047">${stats.rankS}/${stats.totalStages}</strong></div>
          <div class="bolt-metric-box"><span class="bolt-metric-label hud-mono">FRAGMENTOS</span><strong class="bolt-metric-val hud-mono" style="color:#c084fc">${stats.frags}/7</strong></div>
          <div class="bolt-metric-box"><span class="bolt-metric-label hud-mono">RELÍQUIAS</span><strong class="bolt-metric-val hud-mono" style="color:#fbbf24">${stats.relics}/${stats.totalRelics}</strong></div>
          <div class="bolt-metric-box"><span class="bolt-metric-label hud-mono">MISSÕES CONCLUÍDAS</span><strong class="bolt-metric-val hud-mono" style="color:#2ee59d">${stats.quests}/${stats.totalQuests}</strong></div>
          <div class="bolt-metric-box"><span class="bolt-metric-label hud-mono">TEMPO DE JOGO</span><strong class="bolt-metric-val hud-mono" style="color:#38bdf8">${timeStr}</strong></div>
          <div class="bolt-metric-box"><span class="bolt-metric-label hud-mono">CRISTAIS CRONO</span><strong class="bolt-metric-val hud-mono" style="color:#00e5ff">${stats.crystals} ◈</strong></div>
          <div class="bolt-metric-box"><span class="bolt-metric-label hud-mono">SKINS LIBERADAS</span><strong class="bolt-metric-val hud-mono">${stats.skins}/${stats.totalSkins}</strong></div>
        </div>
      </div>
    `;
  } else if (activeTab === 'journal') {
    const completedSet = new Set(st.completed_level_ids || []);
    const unlockedRelics = new Set(st.unlocked_relics || []);
    inner = `<div class="bolt-codex-grid">${FRAGMENT_ORDER_7.map((f, idx) => {
      const wObj = CAMPAIGN_WORLDS.find((w) => w.id === f.worldId);
      const lvls = wObj?.levels || [];
      const done = lvls.filter((l) => completedSet.has(l.level_id)).length;
      const wRel = RELICS_48.filter((r) => r.worldId === f.worldId);
      const relDone = wRel.filter((r) => unlockedRelics.has(r.id)).length;
      const nextLvl = lvls.find((l) => !completedSet.has(l.level_id)) || lvls[0];
      const ok = progress?.isWorldUnlocked?.(f.worldId);
      return `
        <article class="bolt-codex-card" style="--card-col:${f.color}">
          <div style="display:flex;gap:10px;align-items:center">
            ${renderWorldEmblem(idx, 48)}
            <div>
              <div class="hud-mono" style="font-size:0.65rem;color:${f.color};font-weight:800">${f.worldId} · FRAGMENTO: ${f.name.toUpperCase()}</div>
              <div class="bolt-codex-title" style="margin:2px 0">${f.worldName}</div>
              <div class="hud-mono" style="font-size:0.66rem;color:#bae6fd">Fases ${done}/${lvls.length} · Relíquias ${relDone}/${wRel.length}</div>
            </div>
          </div>
          ${ok && nextLvl ? `<button data-trophy-jump="${nextLvl.level_id}" class="bolt-chamfer-btn bolt-chamfer-cyan" style="margin-top:8px" type="button">${renderUiIcon('play', 14)} Ir Direto (${nextLvl.level_id})</button>` : ''}
        </article>
      `;
    }).join('')}</div>`;
  } else if (activeTab === 'news') {
    const feed = buildUnlockNewsFeed(st);
    inner = `<div class="bolt-codex-grid">${feed.map((n) => `
      <article class="bolt-codex-card" style="--card-col:${n.color}">
        <div class="hud-mono" style="font-size:0.66rem;color:${n.color};font-weight:800">${renderUiIcon(n.icon, 15)} ATUALIZAÇÃO DA CAMPANHA</div>
        <div class="bolt-codex-title">${n.title}</div>
        <div class="bolt-codex-body">${n.body}</div>
      </article>
    `).join('')}</div>`;
  } else {
    inner = `<div class="bolt-codex-grid">${ACHIEVEMENT_TROPHIES.map((t) => {
      const p = t.progress(st);
      const done = p.cur >= p.max;
      const tier = TROPHY_TIERS[t.tier] || TROPHY_TIERS.bronze;
      const pct = Math.min(100, Math.round((p.cur / Math.max(1, p.max)) * 100));
      return `
        <article class="bolt-codex-card ${done ? '' : 'is-undiscovered'}" style="--card-col:${done ? tier.color : 'rgba(148,163,184,0.3)'}">
          <div style="display:flex;gap:10px;align-items:center">
            ${renderTrophyCup(tier.col, 46, !done)}
            <div style="flex:1">
              <div class="hud-mono" style="font-size:0.64rem;color:${tier.color};font-weight:800">${t.category.toUpperCase()} · ${tier.label.toUpperCase()}</div>
              <div class="bolt-codex-title" style="margin:2px 0">${t.title}</div>
              <div class="bolt-codex-body">${t.desc}</div>
            </div>
          </div>
          <div class="bolt-slot-progress-track" style="margin-top:8px"><div class="bolt-slot-progress-fill" style="width:${pct}%"></div></div>
          <div class="hud-mono" style="font-size:0.64rem;color:${done ? '#2ee59d' : '#94a3b8'};margin-top:4px">${done ? '✓ CONQUISTADO' : `Progresso: ${p.cur}/${p.max} (${pct}%)`}</div>
        </article>
      `;
    }).join('')}</div>`;
  }

  return wrapUltimateView('SALA DE TROFÉUS & DADOS REAIS', 'CONQUISTAS, ESTATÍSTICAS & DIÁRIO', `Slot 0${progress?.activeSlotId || 1} · Conclusão Global: ${stats.overallPct}% · Troféus: ${stats.unlockedTrophies}/${stats.totalTrophies}`, 'btn-back-trophies', `${tabs}${inner}`);
}

// 4. GALERIA DE ARTES DESBLOQUEÁVEIS (COM LIGHTBOX — SEM SPOILERS)
export function buildArtGalleryHtml(progress, zoomedArtId = null) {
  const st = progress?.state || {};
  const unlockedCount = ART_GALLERY_CATALOG.filter((a) => a.isUnlocked(st)).length;
  const zoomed = zoomedArtId ? ART_GALLERY_CATALOG.find((a) => a.id === zoomedArtId && a.isUnlocked(st)) : null;

  const cards = ART_GALLERY_CATALOG.map((a) => {
    const ok = a.isUnlocked(st);
    return `
      <article class="bolt-codex-card ${ok ? '' : 'is-undiscovered'}" style="--card-col:${ok ? '#00e5ff' : 'rgba(148,163,184,0.3)'}">
        <div class="bolt-cinema-thumb" style="background-image:url('${a.src}');height:92px;opacity:${ok ? '1' : '0.16'}"></div>
        <div class="hud-mono" style="font-size:0.64rem;color:#38bdf8;font-weight:800;margin-top:6px">${a.category.toUpperCase()}</div>
        <div class="bolt-codex-title">${ok ? a.title : 'Ilustração Bloqueada'}</div>
        <button data-gallery-zoom="${a.id}" class="bolt-chamfer-btn ${ok ? 'bolt-chamfer-cyan' : 'bolt-chamfer-muted'}" style="margin-top:6px" type="button" ${ok ? '' : 'disabled'}>
          ${ok ? `${renderUiIcon('starmap', 14)} Ampliar` : `${renderUiIcon('lock', 13)} Explore para liberar`}
        </button>
      </article>
    `;
  }).join('');

  const lightbox = zoomed ? `
    <div class="bolt-art-lightbox" role="dialog" aria-label="${zoomed.title}">
      <img src="${zoomed.src}" alt="${zoomed.title}" class="bolt-art-lightbox-img" />
      <div class="bolt-art-lightbox-bar">
        <strong>${zoomed.title}</strong>
        <button id="btn-close-art-zoom" class="bolt-chamfer-btn bolt-chamfer-cyan" type="button">${renderUiIcon('back', 14)} Fechar</button>
      </div>
    </div>
  ` : '';

  return wrapUltimateView('GALERIA OFICIAL DE ARTES', `ILUSTRAÇÕES & CENÁRIOS (${unlockedCount}/${ART_GALLERY_CATALOG.length})`, 'Artes desbloqueadas conforme você explora os Sete Universos.', 'btn-back-gallery', `${lightbox}<div class="bolt-codex-grid">${cards}</div>`);
}

// 5. SALA DE TREINAMENTO SEGURA (SEM ALTERAR A CAMPANHA)
export function buildTrainingRoomHtml(_progress) {
  const body = `
    <div class="bolt-codex-grid">
      <article class="bolt-codex-card" style="--card-col:#00e5ff">
        <div class="hud-mono" style="font-size:0.66rem;color:#00e5ff;font-weight:800">${renderUiIcon('speedrun', 14)} CIRCUITO DE MOVIMENTAÇÃO</div>
        <div class="bolt-codex-title">Treino de Pulo, Dash & Wall Jump</div>
        <div class="bolt-codex-body">Pratique saltos duplos, coyote time, wall jumps e controle aéreo na arena de tutorial sem afetar o avanço da campanha.</div>
        <button data-training-launch="${TUTORIAL_LEVEL_ID}" class="bolt-chamfer-btn bolt-chamfer-cyan" style="margin-top:10px" type="button">${renderUiIcon('play', 15)} Entrar no Circuito</button>
      </article>
      <article class="bolt-codex-card" style="--card-col:#2ee59d">
        <div class="hud-mono" style="font-size:0.66rem;color:#2ee59d;font-weight:800">${renderUiIcon('weapon', 14)} ALVOS DO REFÚGIO 2D</div>
        <div class="bolt-codex-title">Arena de Alvos do Hub Central</div>
        <div class="bolt-codex-body">Teste Pistola Crono, Tríplice Prisma, Laser Nexo e as habilidades de NEXO contra alvos vivos no Refúgio Dimensional 2D.</div>
        <button data-training-launch="${ECOS_HUB_LEVEL_ID}" class="bolt-chamfer-btn bolt-chamfer-emerald" style="margin-top:10px" type="button">${renderUiIcon('portal', 15)} Ir para Alvos 2D</button>
      </article>
    </div>
  `;
  return wrapUltimateView('SALA DE TREINAMENTO', 'PRÁTICA DE MECÂNICAS DE BOLT & NEXO', 'Treine livremente movimentos, armas e habilidades sem risco para sua campanha.', 'btn-back-training', body);
}
