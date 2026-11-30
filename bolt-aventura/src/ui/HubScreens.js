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
import { getWorldUiProfile, renderWorldLandmarkSvg, renderCrystalSvg } from './MenuVisuals.js';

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
    const statusBadge = worldCompleted
      ? '<span class="stage-state-pill completed">CONCLUÍDO</span>'
      : (unlocked
          ? '<span class="stage-state-pill unlocked">DISPONÍVEL</span>'
          : '<span class="stage-state-pill locked">BLOQUEADO</span>');

    return `
      <button
        class="world-hub-card ${unlocked ? 'is-unlocked' : 'is-locked'} ${worldCompleted ? 'is-completed' : ''}"
        data-open-world="${w.id}"
        type="button"
        style="--w-primary:${prof.primary};--w-glow:${prof.glow};--w-grad:${prof.gradient}"
        ${unlocked ? '' : 'disabled'}
      >
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <span class="hud-mono" style="font-weight:800;color:${prof.primary};font-size:0.7rem">MUNDO ${prof.number} · ${prof.themeWord.toUpperCase()}</span>
          ${statusBadge}
        </div>
        <div class="world-hub-preview">${renderWorldLandmarkSvg(w.id)}</div>
        <div style="font-weight:800;font-size:0.94rem">${idx + 1}. ${w.name}</div>
        <div class="hud-mono" style="font-size:0.68rem;color:#93c5fd">Estado: ${envStatus.label} ${puzSolved ? '· ✓ Puzzle' : ''}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:2px;font-size:0.72rem" class="hud-mono">
          <span>Fases: <strong>${doneCount}/6</strong></span>
          <span style="color:${hasFrag ? '#ffca28' : '#94a3b8'}">${hasFrag ? '◆ Fragmento' : '◇ Fragmento'}</span>
        </div>
      </button>
    `;
  }).join('');

  return `
    <div class="screen-card wide-panel holo-frame" style="border-color:${hub.accent}">
      <div class="brand-hero">
        <div>
          <div class="hud-mono" style="color:${hub.accent};font-size:0.72rem;font-weight:800;letter-spacing:0.12em">
            HUB CENTRAL EVOLUTIVO · ESTÁGIO ${hub.level + 1}/5 (${hub.code}) · RESTAURAÇÃO ${hub.restorationPct}%
          </div>
          <h2 style="margin:2px 0 2px">${hub.title}</h2>
          <p class="brand-subtitle">${hub.subtitle}</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
          <button class="btn btn-primary btn-sm" data-level-id="${FINAL_BOSS_LEVEL_ID}" type="button" ${finalUnlocked ? '' : 'disabled'}>
            ⚡ Arquiteto Temporal ${finalUnlocked ? '' : `(${progress.state.fragments.length}/7 ◆)`}
          </button>
          <button id="btn-back-menu" class="btn btn-ghost btn-sm" type="button">◀ Menu</button>
        </div>
      </div>

      <div class="hub-evolution-banner" style="background:${hub.lighting};border-color:${hub.accent}">
        <div style="flex:1;min-width:210px">
          <div style="font-size:0.8rem;color:#e0f2fe;line-height:1.4;margin-bottom:6px">
            <strong style="color:#00e5ff">NEXO:</strong> “${hub.nexoComment}”
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:0.7rem" class="hud-mono">
            <span class="hud-pill" style="border-color:#00e5ff">◈ ${progress.state.chrono_crystals || 0} Cristais</span>
            <span class="hud-pill" style="border-color:#ffca28">⚙ ${progress.state.upgrade_components || 0} Componentes</span>
            <span class="hud-pill" style="border-color:#2ee59d">✓ ${hub.missionsDone}/14 Expedições</span>
            <span class="hud-pill" style="border-color:#c084fc">❖ ${hub.puzzlesDone}/7 Puzzles</span>
            <span class="hud-pill" style="border-color:#fbbf24">📖 ${(progress.state.discovered_stories || []).length}/${HIDDEN_STORIES.length} Histórias</span>
            <span class="hud-pill" style="border-color:#38bdf8">◎ ${(progress.state.mastery_trials_completed || []).length} Anéis Crono</span>
          </div>
        </div>
        <div style="width:260px;max-width:42vw;flex-shrink:0">
          ${renderHubEvolutionSvg(hub, progress.state.fragments || [])}
        </div>
      </div>

      ${(() => {
        const bk = progress.computeCompletionBreakdown?.();
        if (!bk) return '';
        return `
          <div class="hub-completion-strip hud-mono" aria-label="Progresso 100% do Slot">
            <span><strong>SLOT 0${progress.activeSlotId || 1} · ${bk.overallPct}%</strong></span>
            <span>Fases ${bk.mainLevelsCleared}/42</span>
            <span>Ranks S: ${bk.sRanks}</span>
            <span>Baús ${bk.chests}/${bk.totalChests}</span>
            <span>Bestiário ${bk.bestiary}/${bk.totalBestiary}</span>
            <span style="color:${bk.eternitySkinUnlocked ? '#ffd700' : '#94a3b8'}">${bk.eternitySkinUnlocked ? '★ Unidade Infinita Desbloqueada' : '☆ 9ª Skin: Derrote o Arquiteto'}</span>
          </div>
        `;
      })()}

      <div class="hub-nav-bar" role="navigation" aria-label="Setores do Hub Central">
        <button id="hub-open-expeditions" class="btn btn-sm" type="button">🧭 Expedições (${hub.missionsDone}/14)</button>
        <button id="hub-open-equipment" class="btn btn-sm" type="button">⚙ Equipamentos & Melhorias</button>
        <button id="hub-open-encyclopedia" class="btn btn-sm" type="button">📘 Enciclopédia & Coleções (${(progress.state.unlocked_collections || []).length}/14)</button>
        <button id="hub-open-skins" class="btn btn-sm" type="button">🛡 Skins (${progress.state.unlocked_cosmetics.length}/9)</button>
        <button id="hub-talk-nexo" class="btn btn-ghost btn-sm" type="button">💬 Falar com NPCs do Hub</button>
      </div>

      <div class="world-hub-grid">${worldCards}</div>
    </div>
  `;
}

export function buildExpeditionsHtml(progress) {
  const doneSet = new Set(progress.state.completed_missions || []);
  const cards = EXPEDITION_MISSIONS.map((m) => {
    const done = doneSet.has(m.id);
    const prof = getWorldUiProfile(m.worldId);
    const unlocked = progress.isWorldUnlocked(m.worldId);
    return `
      <div class="bestiary-card" style="border-color:${done ? '#2ee59d' : prof.primary};opacity:${unlocked ? 1 : 0.52}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
          <span class="hud-mono" style="font-size:0.68rem;color:${prof.primary}">${m.worldId} · ${m.category.toUpperCase()}</span>
          <span class="stage-state-pill ${done ? 'completed' : (unlocked ? 'unlocked' : 'locked')}">${done ? 'CONCLUÍDA' : (unlocked ? 'ATIVA' : 'BLOQUEADA')}</span>
        </div>
        <div style="font-weight:800;font-size:0.9rem;margin-bottom:4px">${m.title}</div>
        <div style="font-size:0.75rem;color:#cbd5e1;margin-bottom:6px">${m.context}</div>
        <div style="font-size:0.74rem;color:#fef08a;margin-bottom:4px"><strong>Objetivo:</strong> ${m.objective}</div>
        <div class="hud-mono" style="font-size:0.68rem;color:#94a3b8">Local: ${m.locationHint}</div>
        <div class="hud-mono" style="font-size:0.7rem;color:#67e8f9;margin-top:4px">
          Recompensa: ◈ +${m.reward.crystals} · ⚙ +${m.reward.components} · Artefato Colecionável
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="screen-card wide-panel holo-frame">
      <div class="brand-hero">
        <div>
          <h2 style="margin:0">Expedições e Missões Secundárias (${doneSet.size}/${EXPEDITION_MISSIONS.length})</h2>
          <p class="brand-subtitle">Atividades opcionais nos sete universos que desbloqueiam componentes, artefatos e restauração ambiental.</p>
        </div>
        <button id="btn-back-hub" class="btn btn-primary btn-sm" type="button">◀ Hub Central</button>
      </div>
      <div class="bestiary-grid">${cards}</div>
    </div>
  `;
}

export function buildEquipmentHtml(progress) {
  const selectedAb = progress.state.selected_nexo_ability || 'emp_pulse';
  const weaponCards = WEAPON_LIST.map((w) => `
    <div class="bestiary-card" style="border-color:${w.color}">
      <div class="hud-mono" style="color:${w.color};font-size:0.7rem;font-weight:800">ARMA PRINCIPAL</div>
      <div style="font-weight:800;font-size:0.92rem;margin:2px 0">${w.name}</div>
      <div style="font-size:0.75rem;color:#cbd5e1">${w.description}</div>
    </div>
  `).join('');

  const abilityCards = NEXO_ABILITIES.map((ab) => {
    const active = selectedAb === ab.id;
    return `
      <div class="bestiary-card" style="border-color:${active ? '#ffca28' : ab.color}">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="hud-mono" style="color:${ab.color};font-size:0.7rem;font-weight:800">HABILIDADE NEXO</span>
          <button class="btn btn-sm ${active ? 'btn-primary' : ''}" data-select-nexo-ab="${ab.id}" type="button">
            ${active ? '✓ Ativa' : 'Selecionar'}
          </button>
        </div>
        <div style="font-weight:800;font-size:0.92rem;margin:4px 0">${ab.name}</div>
        <div style="font-size:0.75rem;color:#cbd5e1">${ab.description}</div>
      </div>
    `;
  }).join('');

  const upgCards = UPGRADE_CATALOG.map((u) => {
    const lvl = getUpgradeLevel(progress.state, u.id);
    const cost = getNextUpgradeCost(progress.state, u.id);
    const affordable = canAffordUpgrade(progress.state, u.id);
    const maxed = lvl >= u.maxLevel;
    return `
      <div class="bestiary-card" style="border-color:${maxed ? '#2ee59d' : 'rgba(0,229,255,0.4)'}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
          <span class="hud-mono" style="font-size:0.68rem;color:#38bdf8">${u.statLabel.toUpperCase()}</span>
          <span class="stage-state-pill ${maxed ? 'completed' : 'unlocked'}">NV ${lvl}/${u.maxLevel}</span>
        </div>
        <div style="font-weight:800;font-size:0.88rem;margin-bottom:4px">${u.name}</div>
        <div style="font-size:0.74rem;color:#e2e8f0;margin-bottom:4px"><strong>Atual:</strong> ${u.levelDescriptions[lvl]}</div>
        ${!maxed ? `<div style="font-size:0.74rem;color:#fde68a;margin-bottom:8px"><strong>Próximo:</strong> ${u.levelDescriptions[lvl + 1]}</div>` : '<div style="font-size:0.74rem;color:#6ee7b7;margin-bottom:8px">Melhoria máxima instalada.</div>'}
        <button class="btn btn-sm ${affordable ? 'btn-primary' : ''}" data-buy-upgrade="${u.id}" type="button" ${affordable ? '' : 'disabled'} style="width:100%">
          ${maxed ? '✓ Máximo' : `Melhorar (◈ ${cost.crystals}${cost.components ? ` · ⚙ ${cost.components}` : ''})`}
        </button>
      </div>
    `;
  }).join('');

  return `
    <div class="screen-card wide-panel holo-frame">
      <div class="brand-hero">
        <div>
          <h2 style="margin:0">Oficina de Equipamentos e Melhorias</h2>
          <p class="brand-subtitle">Recursos disponíveis: <strong style="color:#00e5ff">◈ ${progress.state.chrono_crystals || 0} Cristais</strong> · <strong style="color:#ffca28">⚙ ${progress.state.upgrade_components || 0} Componentes</strong></p>
        </div>
        <button id="btn-back-hub" class="btn btn-primary btn-sm" type="button">◀ Hub Central</button>
      </div>

      <h3 style="margin:6px 0;color:#00e5ff">Arsenal de BOLT (3 Armas) & Habilidades do NEXO (3)</h3>
      <div class="bestiary-grid" style="margin-bottom:12px">${weaponCards}${abilityCards}</div>

      <h3 style="margin:10px 0 6px;color:#ffca28">Melhorias Equilibradas</h3>
      <div class="bestiary-grid">${upgCards}</div>
    </div>
  `;
}

export function buildEncyclopediaHtml(progress, activeTab = 'chronicles') {
  const unlockedCols = new Set(progress.state.unlocked_collections || []);
  const seenEnemies = progress.state.discovered_enemies || [];
  const seenBosses = progress.state.discovered_bosses || [];
  const metNpcs = progress.state.met_npcs || [];
  const memoryEntries = Object.entries(progress.state.memory_archive || {});

  let contentHtml = '';
  if (activeTab === 'collections') {
    contentHtml = `<div class="bestiary-grid">${COLLECTION_CATALOG.map((c) => {
      const owned = unlockedCols.has(c.id);
      return `
        <div class="bestiary-card ${owned ? '' : 'undiscovered'}" style="border-color:${owned ? c.color : 'rgba(255,255,255,0.14)'}">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            ${renderCrystalSvg(owned ? c.color : '#64748b', 22)}
            <div>
              <div style="font-weight:800;font-size:0.88rem">${owned ? c.name : 'Artefato Não Descoberto'}</div>
              <div class="hud-mono" style="font-size:0.68rem;color:${c.color}">${c.worldId} · ${owned ? 'OBTIDO' : 'PENDENTE'}</div>
            </div>
          </div>
          <div style="font-size:0.75rem;color:#cbd5e1">${owned ? c.description : c.hint}</div>
        </div>
      `;
    }).join('')}</div>`;
  } else if (activeTab === 'chronicles') {
    contentHtml = `<div class="bestiary-grid">${NARRATIVE_CHRONICLES.map((ch) => {
      const ok = ch.isUnlocked(progress.state);
      return `
        <div class="bestiary-card ${ok ? '' : 'undiscovered'}" style="border-color:${ok ? '#00e5ff' : 'rgba(255,255,255,0.14)'}">
          <div class="hud-mono" style="font-size:0.68rem;color:#ffca28">${ch.category.toUpperCase()}</div>
          <div style="font-weight:800;font-size:0.9rem;margin:3px 0">${ok ? ch.title : 'Registro Bloqueado (Sem Spoiler)'}</div>
          <div style="font-size:0.76rem;color:#d6e4f7;line-height:1.45">${ok ? ch.body : ch.unlockHint}</div>
        </div>
      `;
    }).join('')}</div>`;
  } else if (activeTab === 'worlds') {
    contentHtml = `<div class="bestiary-grid">${FRAGMENT_CATALOG.map((f) => {
      const owned = progress.state.fragments.includes(f.id);
      const env = computeWorldEnvironmentalStatus(f.worldId, progress.state);
      const prof = getWorldUiProfile(f.worldId);
      return `
        <div class="bestiary-card" style="border-color:${prof.primary}">
          <div class="hud-mono" style="font-size:0.7rem;color:${prof.primary}">${f.worldId} · ${env.label.toUpperCase()}</div>
          <div style="font-weight:800;font-size:0.92rem;margin:2px 0">${f.worldName}</div>
          <div style="font-size:0.75rem;color:#cbd5e1">${owned ? f.lore : 'Derrote o Guardião deste universo para recuperar o fragmento e registrar sua história completa.'}</div>
        </div>
      `;
    }).join('')}</div>`;
  } else if (activeTab === 'bestiary') {
    const allArch = Object.values(ENEMY_ARCHETYPES);
    const enemyCards = allArch.map((def) => {
      const seen = seenEnemies.includes(def.id);
      const tierTag = def.tier === 'elite' ? ' · 👑 ELITE' : (def.tier === 'specialist' ? ' · ⚙ ESPEC.' : (def.tier === 'neutral' ? ' · 🌿 NEUTRA' : ''));
      return `
        <div class="bestiary-card ${seen ? '' : 'undiscovered'}" style="${seen ? `border-color:${def.accent}` : ''}">
          <div class="hud-mono" style="font-size:0.68rem;color:${seen ? def.accent : '#94a3b8'}">${def.world}${tierTag} · ${seen ? `HP ${def.hp}` : 'NÃO CATALOGADO'}</div>
          <div style="font-weight:800;font-size:0.84rem">${seen ? def.name : '???'}</div>
        </div>
      `;
    }).join('');
    const bossCards = Object.values(BOSS_DEFS).map((b) => {
      const seen = seenBosses.includes(b.id);
      return `
        <div class="bestiary-card ${seen ? '' : 'undiscovered'}" style="${seen ? `border-color:${b.color}` : ''}">
          <div class="hud-mono" style="font-size:0.68rem;color:#ffca28">${b.world} · CHEFE</div>
          <div style="font-weight:800;font-size:0.86rem">${seen ? `👑 ${b.name}` : '👑 ??? (Não Encontrado)'}</div>
        </div>
      `;
    }).join('');
    contentHtml = `<div class="bestiary-grid">${bossCards}${enemyCards}</div>`;
  } else {
    contentHtml = `
      <div class="bestiary-grid">
        ${memoryEntries.map(([id, m]) => `
          <div class="bestiary-card" style="border-color:#ffd700">
            <strong style="color:#ffd700">★ ${m.name || id}</strong>
            <div style="font-size:0.76rem;color:#d6e4f7;margin-top:4px">${m.lore}</div>
          </div>
        `).join('') || '<p style="color:#9eb3d4">Nenhum Registro de Memória encontrado ainda.</p>'}
      </div>
      <h3 style="margin:14px 0 6px;color:#00e5ff">Histórias Escondidas & Objetos com Passado (${(progress.state.discovered_stories || []).length}/${HIDDEN_STORIES.length})</h3>
      <div class="bestiary-grid">
        ${HIDDEN_STORIES.map((st) => {
          const ok = (progress.state.discovered_stories || []).includes(st.id);
          return `
            <div class="bestiary-card ${ok ? '' : 'undiscovered'}" style="border-color:${ok ? st.color : 'rgba(255,255,255,0.14)'}">
              <div class="hud-mono" style="font-size:0.68rem;color:${st.color}">${st.worldId} · ${ok ? st.objectLabel : 'OBJETO NÃO ENCONTRADO'}</div>
              <div style="font-weight:800;font-size:0.86rem;margin:2px 0">${ok ? st.title : '???'}</div>
              <div style="font-size:0.74rem;color:#cbd5e1;line-height:1.4">${ok ? st.vignette : `Explore ${st.levelHint} para descobrir este objeto com passado.`}</div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="hud-mono" style="margin-top:10px;font-size:0.74rem;color:#93c5fd">
        NPCs conhecidos: ${metNpcs.length ? metNpcs.join(' · ') : 'Converse com habitantes nos universos para registrá-los.'}
        · Criaturas catalogadas: ${(progress.state.discovered_creatures || []).length}
      </div>
    `;
  }

  return `
    <div class="screen-card wide-panel holo-frame">
      <div class="brand-hero">
        <div>
          <h2 style="margin:0">Enciclopédia de NEXO & Coleções</h2>
          <p class="brand-subtitle">Coleções (${unlockedCols.size}/${COLLECTION_CATALOG.length}) · Fragmentos (${progress.state.fragments.length}/7) · Inimigos (${seenEnemies.length}/${Object.keys(ENEMY_ARCHETYPES).length}) · Chefes (${seenBosses.length}/8)</p>
        </div>
        <button id="btn-back-enc" class="btn btn-primary btn-sm" type="button">◀ Voltar</button>
      </div>

      <div class="codex-tabs" role="tablist">
        <button class="codex-tab-btn ${activeTab === 'chronicles' ? 'active' : ''}" data-enc-tab="chronicles" type="button">Crônicas & Personagens</button>
        <button class="codex-tab-btn ${activeTab === 'collections' ? 'active' : ''}" data-enc-tab="collections" type="button">Coleções (${unlockedCols.size}/14)</button>
        <button class="codex-tab-btn ${activeTab === 'worlds' ? 'active' : ''}" data-enc-tab="worlds" type="button">Sete Universos</button>
        <button class="codex-tab-btn ${activeTab === 'bestiary' ? 'active' : ''}" data-enc-tab="bestiary" type="button">Bestiário & Chefes</button>
        <button class="codex-tab-btn ${activeTab === 'records' ? 'active' : ''}" data-enc-tab="records" type="button">Registros & NPCs (${memoryEntries.length})</button>
      </div>

      ${contentHtml}
    </div>
  `;
}
