import { CAMPAIGN_WORLDS } from '../levels/LevelRegistry.js';
import { FINAL_BOSS_LEVEL_ID } from '../core/constants.js';
import { FRAGMENT_CATALOG } from '../gameplay/world/ItemCatalog.js';
import { ENEMY_ARCHETYPES } from '../gameplay/enemies/EnemyArchetypes.js';
import { BOSS_DEFS } from '../gameplay/enemies/BossSystem.js';
import { WEAPON_LIST } from '../gameplay/combat/WeaponDefs.js';
import { computeHubState, renderHubEvolutionSvg } from '../systems/HubEvolution.js';
import { computeWorldEnvironmentalStatus } from '../systems/EnvironmentalState.js';
import { EXPEDITION_MISSIONS } from '../systems/ExpeditionSystem.js';
import { NEXO_ABILITIES, UPGRADE_CATALOG, getUpgradeLevel, getNextUpgradeCost, canAffordUpgrade } from '../gameplay/equipment/EquipmentUpgradeSystem.js';
import { COLLECTION_CATALOG, NARRATIVE_CHRONICLES } from '../systems/EncyclopediaCatalog.js';
import { HIDDEN_STORIES } from '../systems/HiddenStoriesCatalog.js';
import { RELICS_48 } from '../systems/RelicAndMarketCatalog.js';
import { DF_NEUTRAL_SPECIES_CATALOG } from '../gameplay/world/DarkFantasyCinematicSystems.js';
import { getWorldUiProfile, renderWorldLandmarkSvg, renderCrystalSvg, renderUiIcon } from './MenuVisuals.js';

function wrapHoloBackdrop(tagRight, innerHtml) {
  return `
    <div class="bolt-holo-screen-backdrop">
      <div class="bolt-chrome-top" aria-hidden="true">
        <div class="bolt-chrome-brand">
          <img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" />
          <div class="bolt-chrome-motto-pill">SETE UNIVERSOS. SETE FRAGMENTOS. UMA ÚLTIMA ESPERANÇA.</div>
        </div>
        <div class="bolt-chrome-right-tag">${tagRight}</div>
      </div>
      ${innerHtml}
      <div class="bolt-chrome-bottom" aria-hidden="true">
        <span class="bolt-chrome-wing">EXPLORAR · LUTAR · EVOLUIR · SEMPRE</span>
        <span class="bolt-chrome-center">— A AVENTURA CONTINUA —</span>
        <span class="bolt-chrome-wing">PEQUENOS PASSOS · GRANDES HORIZONTES</span>
      </div>
    </div>
  `;
}

export function buildCentralHubHtml(progress, settings) {
  const qaAll = Boolean(settings.qaUnlockAllLevels);
  const finalUnlocked = progress.isLevelUnlocked(FINAL_BOSS_LEVEL_ID, qaAll);
  const hub = computeHubState(progress.state);

  const worldCards = CAMPAIGN_WORLDS.map((w, idx) => {
    const prof = getWorldUiProfile(w.id);
    const unlocked = progress.isWorldUnlocked(w.id, qaAll);
    const doneCount = w.levels.filter((lvl) => progress.state.completed_level_ids.includes(lvl.level_id)).length;
    const worldCompleted = doneCount === w.levels.length;
    const hasFrag = prof.fragmentId && progress.state.fragments.includes(prof.fragmentId);
    const envStatus = computeWorldEnvironmentalStatus(w.id, progress.state);
    const puzSolved = (progress.state.solved_puzzles || []).includes(`PUZ_${w.id}`);
    const worldRelicsDone = RELICS_48.filter((r) => r.worldId === w.id && (progress.state.unlocked_relics || []).includes(r.id)).length;
    const worldRelicsTotal = RELICS_48.filter((r) => r.worldId === w.id).length;
    const statusBadge = worldCompleted
      ? '<span class="bolt-slot-pill is-done">CONCLUÍDO</span>'
      : (unlocked
          ? '<span class="bolt-slot-pill is-progress">DISPONÍVEL</span>'
          : '<span class="bolt-slot-pill is-empty">BLOQUEADO</span>');

    return `
      <button
        class="world-hub-card bolt-hub-world-card ${unlocked ? 'is-unlocked' : 'is-locked'} ${worldCompleted ? 'is-completed' : ''}"
        data-open-world="${w.id}"
        type="button"
        style="--w-primary:${prof.primary};--w-glow:${prof.glow};--w-grad:${prof.gradient}"
        ${unlocked ? '' : 'disabled'}
      >
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <span class="hud-mono" style="font-weight:800;color:${prof.primary};font-size:0.68rem">MUNDO ${prof.number} · ${prof.themeWord.toUpperCase()}</span>
          ${statusBadge}
        </div>
        <div class="world-hub-preview">${renderWorldLandmarkSvg(w.id)}</div>
        <div style="font-weight:800;font-size:0.88rem">${idx + 1}. ${w.name}</div>
        <div class="hud-mono" style="font-size:0.66rem;color:#93c5fd">Estado: ${envStatus.label} ${puzSolved ? '· ✓ Puzzle' : ''}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:2px;font-size:0.7rem" class="hud-mono">
          <span>Fases: <strong>${doneCount}/${w.levels.length}</strong> · 🏺 <strong>${worldRelicsDone}/${worldRelicsTotal}</strong></span>
          <span style="color:${hasFrag ? '#ffca28' : '#94a3b8'}">${hasFrag ? '◆ Fragmento' : '◇ Fragmento'}</span>
        </div>
      </button>
    `;
  }).join('');

  const bk = progress.computeCompletionBreakdown?.();
  return wrapHoloBackdrop('HUB CENTRAL<br/>EVOLUTIVO', `
    <section class="bolt-menu-frame bolt-hub-frame" style="border-color:${hub.accent}" role="region" aria-label="Hub Central Evolutivo">
      <header class="bolt-menu-frame-header">
        <div class="bolt-menu-head-text">
          <div class="bolt-stages-eyebrow hud-mono" style="color:${hub.accent}">
            HUB CENTRAL EVOLUTIVO · ESTÁGIO ${hub.level + 1}/5 (${hub.code}) · RESTAURAÇÃO ${hub.restorationPct}%
          </div>
          <h2 class="bolt-menu-head-title">${hub.title}</h2>
          <p class="bolt-menu-head-sub">${hub.subtitle}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">
          <button class="bolt-chamfer-btn ${finalUnlocked ? 'bolt-chamfer-gold' : 'bolt-chamfer-muted'}" data-level-id="${FINAL_BOSS_LEVEL_ID}" type="button" ${finalUnlocked ? '' : 'disabled'}>
            ⚡ Arquiteto Temporal ${finalUnlocked ? '' : `(${progress.state.fragments.length}/7 ◆)`}
          </button>
          <button id="btn-back-menu" class="bolt-chamfer-btn bolt-chamfer-cyan" type="button">◀ Menu</button>
        </div>
      </header>

      <div class="hub-evolution-banner bolt-holo-banner" style="background:${hub.lighting};border-color:${hub.accent}">
        <div style="flex:1;min-width:210px">
          <div style="font-size:0.78rem;color:#e0f2fe;line-height:1.38;margin-bottom:6px">
            <strong style="color:#00e5ff">NEXO:</strong> “${hub.nexoComment}”
          </div>
          <div class="bolt-overlay-stats-strip hud-mono" style="justify-content:flex-start">
            <span class="bolt-stat-chip is-cyan">◈ ${progress.state.chrono_crystals || 0} Cristais</span>
            <span class="bolt-stat-chip is-gold">⚙ ${progress.state.upgrade_components || 0} Comp.</span>
            <span class="bolt-stat-chip is-emerald">✓ ${hub.missionsDone}/14 Exped.</span>
            <span class="bolt-stat-chip">❖ ${hub.puzzlesDone}/7 Puzzles</span>
            <span class="bolt-stat-chip">📖 ${(progress.state.discovered_stories || []).length}/${HIDDEN_STORIES.length} Hist.</span>
          </div>
        </div>
        <div style="width:230px;max-width:38vw;flex-shrink:0">
          ${renderHubEvolutionSvg(hub, progress.state.fragments || [])}
        </div>
      </div>

      ${bk ? `
        <div class="bolt-completion-bar hud-mono" aria-label="Progresso 100% do Slot">
          <span><strong>SLOT 0${progress.activeSlotId || 1} · ${bk.overallPct}%</strong></span>
          <span>Fases ${bk.mainLevelsCleared}/${bk.totalMainLevels}</span>
          <span>Ranks S: ${bk.sRanks}</span>
          <span>Baús ${bk.chests}/${bk.totalChests}</span>
          <span>Bestiário ${bk.bestiary}/${bk.totalBestiary}</span>
          <span style="color:${bk.eternitySkinUnlocked ? '#ffd700' : '#94a3b8'}">${bk.eternitySkinUnlocked ? '★ Unidade Infinita Desbloqueada' : '☆ 9ª Skin: Derrote o Arquiteto'}</span>
        </div>
      ` : ''}

      <div class="bolt-hub-nav" role="navigation" aria-label="Setores do Hub Central">
        <button id="hub-open-expeditions" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">🧭 Expedições (${hub.missionsDone}/14)</button>
        <button id="hub-open-equipment" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button"><span class="menu-nav-icon nav-gear" aria-hidden="true"></span> Equipamentos & NEXO</button>
        <button id="hub-open-ecos-hub" class="bolt-chamfer-btn bolt-chamfer-cyan" type="button">${renderUiIcon('portal', 15)} Refúgio Ecos (8 Setores)</button>
        <button id="hub-open-quests" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('quest', 15)} Missões & 34 NPCs</button>
        <button id="hub-open-relics" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('relic', 15)} Relíquias & Mercado</button>
        <button id="hub-open-hangar" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('weapon', 15)} Arsenal & NEXO</button>
        <button id="hub-open-boss-arena" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('skull', 15)} Chefes</button>
        <button id="hub-open-trophies" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('trophy', 15)} Troféus</button>
        <button id="hub-open-extras" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('jukebox', 15)} Jukebox & Cinema</button>
        <button id="hub-open-gallery" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('palette', 15)} Galeria</button>
        <button id="hub-open-training" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('speedrun', 15)} Treino</button>
        <button id="hub-open-encyclopedia" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button"><span class="menu-nav-icon nav-book" aria-hidden="true"></span> Enciclopédia (${(progress.state.unlocked_collections || []).length}/14)</button>
        <button id="hub-open-skins" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button"><span class="menu-nav-icon nav-skins" aria-hidden="true"></span> Skins (${progress.state.unlocked_cosmetics.length}/9)</button>
        <button id="hub-talk-nexo" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">💬 NPCs do Hub</button>
      </div>

      <div class="world-hub-grid bolt-hub-scroll-grid">${worldCards}</div>
    </section>
  `);
}

export function buildExpeditionsHtml(progress) {
  const doneSet = new Set(progress.state.completed_missions || []);
  const cards = EXPEDITION_MISSIONS.map((m) => {
    const done = doneSet.has(m.id);
    const prof = getWorldUiProfile(m.worldId);
    const unlocked = progress.isWorldUnlocked(m.worldId);
    return `
      <article class="bolt-codex-card ${done ? 'is-done' : ''}" style="--card-col:${done ? '#2ee59d' : prof.primary};opacity:${unlocked ? 1 : 0.54}">
        <div class="bolt-codex-card-head">
          <span class="hud-mono" style="font-size:0.66rem;color:${prof.primary};font-weight:800">${m.worldId} · ${m.category.toUpperCase()}</span>
          <span class="bolt-slot-pill ${done ? 'is-done' : (unlocked ? 'is-progress' : 'is-empty')}">${done ? 'CONCLUÍDA' : (unlocked ? 'ATIVA' : 'BLOQUEADA')}</span>
        </div>
        <div class="bolt-codex-title">${m.title}</div>
        <div class="bolt-codex-body">${m.context}</div>
        <div class="bolt-codex-obj"><strong>Objetivo:</strong> ${m.objective}</div>
        <div class="hud-mono bolt-codex-meta">Local: ${m.locationHint}</div>
        <div class="hud-mono bolt-codex-reward">
          Recompensa: ◈ +${m.reward.crystals} · ⚙ +${m.reward.components} · Artefato Colecionável
        </div>
      </article>
    `;
  }).join('');

  return wrapHoloBackdrop('EXPEDIÇÕES<br/>DOS MUNDOS', `
    <section class="bolt-menu-frame bolt-hub-frame" role="region" aria-label="Expedições e Missões Secundárias">
      <header class="bolt-menu-frame-header">
        <div class="bolt-menu-head-text">
          <div class="bolt-skins-eyebrow hud-mono">MISSÕES SECUNDÁRIAS · ${doneSet.size}/${EXPEDITION_MISSIONS.length} CONCLUÍDAS</div>
          <h2 class="bolt-menu-head-title">EXPEDIÇÕES NOS SETE UNIVERSOS</h2>
          <p class="bolt-menu-head-sub">Atividades opcionais que desbloqueiam componentes, artefatos e restauração ambiental.</p>
        </div>
        <button id="btn-back-hub" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-head-back-btn" type="button">◀ Hub Central</button>
      </header>
      <div class="bolt-codex-grid bolt-hub-scroll-grid">${cards}</div>
    </section>
  `);
}

export function buildEquipmentHtml(progress) {
  const selectedAb = progress.state.selected_nexo_ability || 'emp_pulse';
  const weaponCards = WEAPON_LIST.map((w) => `
    <article class="bolt-codex-card" style="--card-col:${w.color}">
      <div class="hud-mono" style="color:${w.color};font-size:0.66rem;font-weight:800">ARMA PRINCIPAL</div>
      <div class="bolt-codex-title">${w.name}</div>
      <div class="bolt-codex-body">${w.description}</div>
    </article>
  `).join('');

  const abilityCards = NEXO_ABILITIES.map((ab) => {
    const active = selectedAb === ab.id;
    return `
      <article class="bolt-codex-card ${active ? 'is-highlight' : ''}" style="--card-col:${active ? '#ffca28' : ab.color}">
        <div class="bolt-codex-card-head">
          <span class="hud-mono" style="color:${ab.color};font-size:0.66rem;font-weight:800">HABILIDADE NEXO</span>
          <button class="bolt-chamfer-btn ${active ? 'bolt-chamfer-emerald' : 'bolt-chamfer-cyan'} bolt-mini-cta" data-select-nexo-ab="${ab.id}" type="button">
            ${active ? '✓ Ativa' : 'Selecionar'}
          </button>
        </div>
        <div class="bolt-codex-title">${ab.name}</div>
        <div class="bolt-codex-body">${ab.description}</div>
      </article>
    `;
  }).join('');

  const upgCards = UPGRADE_CATALOG.map((u) => {
    const lvl = getUpgradeLevel(progress.state, u.id);
    const cost = getNextUpgradeCost(progress.state, u.id);
    const affordable = canAffordUpgrade(progress.state, u.id);
    const maxed = lvl >= u.maxLevel;
    return `
      <article class="bolt-codex-card ${maxed ? 'is-done' : ''}" style="--card-col:${maxed ? '#2ee59d' : '#00e5ff'}">
        <div class="bolt-codex-card-head">
          <span class="hud-mono" style="font-size:0.66rem;color:#38bdf8;font-weight:800">${u.statLabel.toUpperCase()}</span>
          <span class="bolt-slot-pill ${maxed ? 'is-done' : 'is-progress'}">NV ${lvl}/${u.maxLevel}</span>
        </div>
        <div class="bolt-codex-title">${u.name}</div>
        <div class="bolt-codex-body"><strong>Atual:</strong> ${u.levelDescriptions[lvl]}</div>
        ${!maxed
          ? `<div class="bolt-codex-obj"><strong>Próximo:</strong> ${u.levelDescriptions[lvl + 1]}</div>`
          : '<div class="bolt-shop-tier-max">✓ Melhoria máxima instalada.</div>'}
        <button
          class="bolt-chamfer-btn ${maxed ? 'bolt-chamfer-emerald' : (affordable ? 'bolt-chamfer-gold' : 'bolt-chamfer-muted')} bolt-shop-buy-btn"
          data-buy-upgrade="${u.id}"
          type="button"
          ${affordable ? '' : 'disabled'}
        >
          ${maxed ? '✓ Máximo' : `Melhorar (◈ ${cost.crystals}${cost.components ? ` · ⚙ ${cost.components}` : ''})`}
        </button>
      </article>
    `;
  }).join('');

  return wrapHoloBackdrop('EQUIPAMENTOS<br/>& NEXO', `
    <section class="bolt-menu-frame bolt-hub-frame" role="region" aria-label="Oficina de Equipamentos e Melhorias">
      <header class="bolt-menu-frame-header">
        <div class="bolt-menu-head-text">
          <div class="bolt-skins-eyebrow hud-mono">OFICINA TÁTICA · BOLT & NEXO</div>
          <h2 class="bolt-menu-head-title">EQUIPAMENTOS E MELHORIAS</h2>
          <p class="bolt-menu-head-sub">
            Recursos: <strong style="color:#38e8ff">◈ ${progress.state.chrono_crystals || 0} Cristais</strong> ·
            <strong style="color:#ffca28">⚙ ${progress.state.upgrade_components || 0} Componentes</strong>
          </p>
        </div>
        <button id="btn-back-hub" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-head-back-btn" type="button">◀ Hub Central</button>
      </header>

      <div class="bolt-hub-scroll-area">
        <h3 class="bolt-section-subhead">ARSENAL DE BOLT (3 ARMAS) & HABILIDADES DO NEXO (3)</h3>
        <div class="bolt-codex-grid" style="margin-bottom:10px">${weaponCards}${abilityCards}</div>
        <h3 class="bolt-section-subhead is-gold">MELHORIAS EQUILIBRADAS</h3>
        <div class="bolt-codex-grid">${upgCards}</div>
      </div>
    </section>
  `);
}

export function buildEncyclopediaHtml(progress, activeTab = 'chronicles') {
  const unlockedCols = new Set(progress.state.unlocked_collections || []);
  const seenEnemies = progress.state.discovered_enemies || [];
  const seenBosses = progress.state.discovered_bosses || [];
  const metNpcs = progress.state.met_npcs || [];
  const memoryEntries = Object.entries(progress.state.memory_archive || {});
  const bk = progress.computeCompletionBreakdown?.();

  let contentHtml = '';
  if (activeTab === 'collections') {
    contentHtml = `<div class="bolt-codex-grid">${COLLECTION_CATALOG.map((c) => {
      const owned = unlockedCols.has(c.id);
      return `
        <article class="bolt-codex-card ${owned ? '' : 'is-undiscovered'}" style="--card-col:${owned ? c.color : 'rgba(148,163,184,0.3)'}">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            ${renderCrystalSvg(owned ? c.color : '#64748b', 22)}
            <div>
              <div class="bolt-codex-title" style="margin:0">${owned ? c.name : 'Artefato Não Descoberto'}</div>
              <div class="hud-mono" style="font-size:0.66rem;color:${c.color}">${c.worldId} · ${owned ? 'OBTIDO' : 'PENDENTE'}</div>
            </div>
          </div>
          <div class="bolt-codex-body">${owned ? c.description : c.hint}</div>
        </article>
      `;
    }).join('')}</div>`;
  } else if (activeTab === 'chronicles') {
    contentHtml = `<div class="bolt-codex-grid">${NARRATIVE_CHRONICLES.map((ch) => {
      const ok = ch.isUnlocked(progress.state);
      return `
        <article class="bolt-codex-card ${ok ? '' : 'is-undiscovered'}" style="--card-col:${ok ? '#00e5ff' : 'rgba(148,163,184,0.3)'}">
          <div class="hud-mono" style="font-size:0.66rem;color:#ffca28;font-weight:800">${ch.category.toUpperCase()}</div>
          <div class="bolt-codex-title">${ok ? ch.title : 'Registro Bloqueado (Sem Spoiler)'}</div>
          <div class="bolt-codex-body">${ok ? ch.body : ch.unlockHint}</div>
        </article>
      `;
    }).join('')}</div>`;
  } else if (activeTab === 'worlds') {
    const completedSet = new Set(progress.state.completed_level_ids || []);
    const unlockedRelics = new Set(progress.state.unlocked_relics || []);
    const ranks = progress.state.level_ranks || {};
    contentHtml = `<div class="bolt-codex-grid">${FRAGMENT_CATALOG.map((f) => {
      const owned = progress.state.fragments.includes(f.id);
      const env = computeWorldEnvironmentalStatus(f.worldId, progress.state);
      const prof = getWorldUiProfile(f.worldId);
      const wObj = CAMPAIGN_WORLDS.find((w) => w.id === f.worldId);
      const lvls = wObj?.levels || [];
      const doneCount = lvls.filter((l) => completedSet.has(l.level_id)).length;
      const sCount = lvls.filter((l) => ranks[l.level_id] === 'S').length;
      const wRelics = RELICS_48.filter((r) => r.worldId === f.worldId);
      const relDone = wRelics.filter((r) => unlockedRelics.has(r.id)).length;
      const puzOk = (progress.state.solved_puzzles || []).includes(`PUZ_${f.worldId}`);
      const nextPending = lvls.find((l) => !completedSet.has(l.level_id)) || lvls[0];
      const worldUnlocked = progress.isWorldUnlocked?.(f.worldId);
      return `
        <article class="bolt-codex-card" style="--card-col:${prof.primary}">
          <div class="hud-mono" style="font-size:0.68rem;color:${prof.primary};font-weight:800">${f.worldId} · ${env.label.toUpperCase()}</div>
          <div class="bolt-codex-title">${f.worldName}</div>
          <div class="bolt-tracker-pills hud-mono">
            <span>${renderUiIcon('check', 13)} Fases ${doneCount}/${lvls.length}</span>
            <span>${renderUiIcon('star', 13)} Rank S ${sCount}/${lvls.length}</span>
            <span>${renderUiIcon('relic', 13)} Relíquias ${relDone}/${wRelics.length}</span>
            <span>${renderUiIcon('fragment', 13)} Puzzle ${puzOk ? 'OK' : 'Pend.'}</span>
          </div>
          <div class="bolt-codex-body">${owned ? f.lore : 'Derrote o Guardião deste universo para recuperar o fragmento e registrar sua história completa.'}</div>
          ${worldUnlocked && nextPending ? `<button data-jump-stage="${nextPending.level_id}" class="bolt-chamfer-btn bolt-chamfer-cyan" style="margin-top:8px" type="button">${renderUiIcon('play', 14)} Ir Direto (${nextPending.level_id})</button>` : ''}
        </article>
      `;
    }).join('')}</div>`;
  } else if (activeTab === 'museum') {
    const unlockedRelicsCount = unlockedCols.size + memoryEntries.length + progress.state.fragments.length;
    contentHtml = `
      <div class="df-museum-banner">
        <div class="df-museum-sprite-slot" style="background-position:0% 0%" title="Vitrine de Relíquias"></div>
        <div class="df-museum-sprite-slot" style="background-position:33.333% 0%" title="Astrolábio dos Sete Universos"></div>
        <div class="df-museum-sprite-slot" style="background-position:66.666% 0%" title="Púlpito dos Cronistas"></div>
        <div class="df-museum-sprite-slot" style="background-position:100% 0%" title="Estandarte da Constelação"></div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:4px 0 10px">
        <p class="bolt-menu-head-sub" style="margin:0;flex:1">
          Museu dos Sete Universos · Peças em exposição (${unlockedRelicsCount}): evolui conforme fragmentos, relíquias e memórias são recuperados sem revelar spoilers antecipados.
        </p>
        <button id="btn-enter-museum-2d" class="bolt-chamfer-btn bolt-chamfer-cyan" type="button">🚶 Explorar Museu 2D</button>
      </div>
      <div class="bolt-codex-grid">
        ${FRAGMENT_CATALOG.map((f) => {
          const owned = progress.state.fragments.includes(f.id);
          return `
            <article class="bolt-codex-card ${owned ? '' : 'is-undiscovered'}" style="--card-col:${owned ? '#fbbf24' : 'rgba(148,163,184,0.3)'}">
              <div class="hud-mono" style="font-size:0.66rem;color:#fbbf24;font-weight:800">VITRINE ${f.worldId} · ${owned ? 'EXPOSTO' : 'PEDESTAL VAZIO'}</div>
              <div class="bolt-codex-title">${owned ? f.name : 'Fragmento Aguardando Recuperação'}</div>
              <div class="bolt-codex-body">${owned ? f.lore : `Explore ${f.worldName} para preencher esta vitrine do Museu.`}</div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  } else if (activeTab === 'garden') {
    const seenCreatures = new Set(progress.state.discovered_creatures || []);
    const foundCount = DF_NEUTRAL_SPECIES_CATALOG.filter((sp) => seenCreatures.has(sp.id)).length;
    contentHtml = `
      <div class="df-museum-banner">
        <div class="df-museum-sprite-slot" style="background-position:0% 100%" title="Estufa Botânica"></div>
        <div class="df-museum-sprite-slot" style="background-position:33.333% 100%" title="Fonte de Observação"></div>
        <div class="df-museum-sprite-slot" style="background-position:66.666% 100%" title="Abrigo de Espécies Raras"></div>
        <div class="df-museum-sprite-slot" style="background-position:100% 100%" title="Painel Ecológico"></div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:4px 0 10px">
        <p class="bolt-menu-head-sub" style="margin:0;flex:1">
          Jardim de Espécies Dimensionais · Espécies catalogadas (${foundCount}/${DF_NEUTRAL_SPECIES_CATALOG.length}): criaturas neutras e raras observadas em paz durante a jornada.
        </p>
        <button id="btn-enter-garden-2d" class="bolt-chamfer-btn bolt-chamfer-cyan" type="button">🌿 Explorar Jardim 2D</button>
      </div>
      <div class="bolt-codex-grid">
        ${DF_NEUTRAL_SPECIES_CATALOG.map((sp) => {
          const ok = seenCreatures.has(sp.id);
          const isFox = sp.id === 'silver_fox';
          const bgImg = isFox ? './assets/dark_fantasy/fauna/silver_fox_12f.png' : './assets/dark_fantasy/fauna/df_neutral_species_6x4.png';
          const bgSize = isFox ? '400% 300%' : '600% 400%';
          const bgPos = isFox ? '0% 0%' : `${Math.round(sp.col * 20)}% 0%`;
          return `
            <article class="bolt-codex-card ${ok ? '' : 'is-undiscovered'}" style="--card-col:${ok ? (sp.rare ? '#38bdf8' : '#2ee59d') : 'rgba(148,163,184,0.3)'}">
              <div style="display:flex;align-items:center;gap:10px">
                <div class="df-species-thumb" style="background-image:url('${bgImg}');background-size:${bgSize};background-position:${bgPos};opacity:${ok ? '1' : '0.24'}"></div>
                <div>
                  <div class="hud-mono" style="font-size:0.65rem;color:${sp.rare ? '#38bdf8' : '#2ee59d'};font-weight:800">${sp.realm}${sp.rare ? ' · ★ RARA' : ''}</div>
                  <div class="bolt-codex-title" style="margin:2px 0">${ok ? sp.name : 'Espécie Ainda Não Observada'}</div>
                </div>
              </div>
              <div class="bolt-codex-body" style="margin-top:6px">${ok ? `${sp.behavior} Habitat: ${sp.habitat}.` : `Explore ${sp.realm} com atenção para observar e registrar esta espécie.`}</div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  } else if (activeTab === 'bestiary') {
    const allArch = Object.values(ENEMY_ARCHETYPES);
    const enemyCards = allArch.map((def) => {
      const seen = seenEnemies.includes(def.id);
      const tierTag = def.tier === 'elite' ? ' · 👑 ELITE' : (def.tier === 'specialist' ? ' · ⚙ ESPEC.' : (def.tier === 'neutral' ? ' · 🌿 NEUTRA' : ''));
      return `
        <article class="bolt-codex-card ${seen ? '' : 'is-undiscovered'}" style="--card-col:${seen ? def.accent : 'rgba(148,163,184,0.3)'}">
          <div class="hud-mono" style="font-size:0.66rem;color:${seen ? def.accent : '#94a3b8'};font-weight:800">${def.world}${tierTag} · ${seen ? `HP ${def.hp}` : 'NÃO CATALOGADO'}</div>
          <div class="bolt-codex-title">${seen ? def.name : '???'}</div>
        </article>
      `;
    }).join('');
    const bossCards = Object.values(BOSS_DEFS).map((b) => {
      const seen = seenBosses.includes(b.id);
      return `
        <article class="bolt-codex-card ${seen ? '' : 'is-undiscovered'}" style="--card-col:${seen ? b.color : 'rgba(148,163,184,0.3)'}">
          <div class="hud-mono" style="font-size:0.66rem;color:#ffca28;font-weight:800">${b.world} · CHEFE</div>
          <div class="bolt-codex-title">${seen ? `👑 ${b.name}` : '👑 ??? (Não Encontrado)'}</div>
        </article>
      `;
    }).join('');
    contentHtml = `<div class="bolt-codex-grid">${bossCards}${enemyCards}</div>`;
  } else {
    contentHtml = `
      <div class="bolt-codex-grid">
        ${memoryEntries.map(([id, m]) => `
          <article class="bolt-codex-card" style="--card-col:#ffd700">
            <strong style="color:#ffd700;font-size:0.84rem">★ ${m.name || id}</strong>
            <div class="bolt-codex-body" style="margin-top:4px">${m.lore}</div>
          </article>
        `).join('') || '<p style="color:#9eb3d4;font-size:0.78rem;margin:4px 0">Nenhum Registro de Memória encontrado ainda.</p>'}
      </div>
      <h3 class="bolt-section-subhead" style="margin-top:10px">HISTÓRIAS ESCONDIDAS & OBJETOS COM PASSADO (${(progress.state.discovered_stories || []).length}/${HIDDEN_STORIES.length})</h3>
      <div class="bolt-codex-grid">
        ${HIDDEN_STORIES.map((st) => {
          const ok = (progress.state.discovered_stories || []).includes(st.id);
          return `
            <article class="bolt-codex-card ${ok ? '' : 'is-undiscovered'}" style="--card-col:${ok ? st.color : 'rgba(148,163,184,0.3)'}">
              <div class="hud-mono" style="font-size:0.66rem;color:${st.color};font-weight:800">${st.worldId} · ${ok ? st.objectLabel : 'OBJETO NÃO ENCONTRADO'}</div>
              <div class="bolt-codex-title">${ok ? st.title : '???'}</div>
              <div class="bolt-codex-body">${ok ? st.vignette : `Explore ${st.levelHint} para descobrir este objeto com passado.`}</div>
            </article>
          `;
        }).join('')}
      </div>
      <div class="hud-mono bolt-codex-meta" style="margin-top:8px">
        NPCs conhecidos: ${metNpcs.length ? metNpcs.join(' · ') : 'Converse com habitantes nos universos para registrá-los.'}
        · Criaturas catalogadas: ${(progress.state.discovered_creatures || []).length}
      </div>
    `;
  }

  return wrapHoloBackdrop('ARQUIVO &<br/>CONQUISTAS', `
    <section class="bolt-menu-frame bolt-hub-frame" role="region" aria-label="Enciclopédia de NEXO, Conquistas e Progresso">
      <header class="bolt-menu-frame-header">
        <div class="bolt-menu-head-text">
          <div class="bolt-skins-eyebrow hud-mono">
            ARQUIVO DE NEXO · SLOT 0${progress.activeSlotId || 1}${bk ? ` · PROGRESSO TOTAL ${bk.overallPct}%` : ''}
          </div>
          <h2 class="bolt-menu-head-title">ENCICLOPÉDIA, CONQUISTAS & BESTIÁRIO</h2>
          <p class="bolt-menu-head-sub">
            Coleções (${unlockedCols.size}/${COLLECTION_CATALOG.length}) · Fragmentos (${progress.state.fragments.length}/7) ·
            Inimigos (${seenEnemies.length}/${Object.keys(ENEMY_ARCHETYPES).length}) · Chefes (${seenBosses.length}/8)
          </p>
        </div>
        <button id="btn-back-enc" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-head-back-btn" type="button">◀ Voltar</button>
      </header>

      <div class="bolt-codex-tabs" role="tablist">
        <button class="bolt-codex-tab ${activeTab === 'chronicles' ? 'active' : ''}" data-enc-tab="chronicles" type="button">Crônicas & História</button>
        <button class="bolt-codex-tab ${activeTab === 'collections' ? 'active' : ''}" data-enc-tab="collections" type="button">Conquistas (${unlockedCols.size}/14)</button>
        <button class="bolt-codex-tab ${activeTab === 'museum' ? 'active' : ''}" data-enc-tab="museum" type="button">🏛 Museu</button>
        <button class="bolt-codex-tab ${activeTab === 'garden' ? 'active' : ''}" data-enc-tab="garden" type="button">🌿 Jardim de Espécies</button>
        <button class="bolt-codex-tab ${activeTab === 'worlds' ? 'active' : ''}" data-enc-tab="worlds" type="button">Sete Universos</button>
        <button class="bolt-codex-tab ${activeTab === 'bestiary' ? 'active' : ''}" data-enc-tab="bestiary" type="button">Bestiário & Chefes</button>
        <button class="bolt-codex-tab ${activeTab === 'records' ? 'active' : ''}" data-enc-tab="records" type="button">Registros & NPCs (${memoryEntries.length})</button>
        <button id="btn-enc-open-extras" class="bolt-codex-tab" type="button">${renderUiIcon('jukebox', 14)} Jukebox & Cinema</button>
      </div>

      <div class="bolt-hub-scroll-area">${contentHtml}</div>
    </section>
  `);
}
