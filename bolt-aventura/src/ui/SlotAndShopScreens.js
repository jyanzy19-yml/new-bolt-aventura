import { getCosmeticById } from '../gameplay/player/Cosmetics.js';
import { WEAPON_LIST } from '../gameplay/combat/WeaponDefs.js';
import {
  UPGRADE_CATALOG,
  getUpgradeLevel,
  getNextUpgradeCost,
  canAffordUpgrade
} from '../gameplay/equipment/EquipmentUpgradeSystem.js';
import { getWorldUiProfile, renderCrystalSvg, renderUiIcon } from './MenuVisuals.js';

function formatPlaytime(sec = 0) {
  const s = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (hrs > 0) return `${String(hrs).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m`;
  return `${String(mins).padStart(2, '0')}m ${String(rem).padStart(2, '0')}s`;
}

function formatDateBr(iso) {
  if (!iso) return 'Sem sessão registrada';
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Sessão recente';
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${dd}/${mm}/${yy} ${hh}:${mi}`;
  } catch (_) {
    return 'Sessão recente';
  }
}

export function buildSaveSlotsHtml(summaries, mode = 'new_game') {
  const isContinue = mode === 'continue';
  const cards = summaries.map((slot) => {
    const skin = getCosmeticById(slot.skinId);
    const prof = getWorldUiProfile(slot.currentWorldId || 'W1');
    const disabled = isContinue && !slot.occupied;
    const isDone = slot.status === 'completed';
    const cardStateCls = isDone ? 'is-completed' : (slot.occupied ? 'is-active' : 'is-empty');
    const statusBadge = isDone
      ? '<span class="bolt-slot-pill is-done">✓ CONCLUÍDA</span>'
      : (slot.occupied
          ? '<span class="bolt-slot-pill is-progress">EM ANDAMENTO</span>'
          : '<span class="bolt-slot-pill is-empty">VAZIO</span>');

    return `
      <div class="save-slot-card bolt-slot-card ${cardStateCls}">
        <div class="bolt-slot-card-head">
          <strong class="bolt-slot-label hud-mono">${slot.label}</strong>
          ${statusBadge}
        </div>

        ${slot.occupied ? `
          <div class="bolt-slot-hero-row">
            <div class="bolt-slot-avatar-box">
              <div class="bolt-slot-avatar-sprite" style="background-image:url('./assets/sprites/skins/${skin.id}.png')" aria-hidden="true"></div>
              <div class="bolt-slot-mini-pad" aria-hidden="true"></div>
            </div>
            <div class="bolt-slot-info">
              <div class="bolt-slot-world-title">${prof.name} · ${slot.currentLevelId}</div>
              <div class="bolt-slot-skin-name">Skin: ${skin.name}</div>
              <div class="bolt-slot-stats-inline hud-mono">
                <span>Mundos: ${slot.worldsCompleted}/7</span>
                <span>·</span>
                <span class="bolt-ico-frag">◆ ${slot.fragmentsCount}/7</span>
                <span>·</span>
                <span class="bolt-ico-cryst">◈ ${slot.crystals}</span>
              </div>
            </div>
          </div>

          <div class="bolt-slot-progress-track">
            <div class="bolt-slot-progress-fill" style="width:${Math.max(2, slot.completionPct || 0)}%"></div>
          </div>

          <div class="bolt-slot-meta-row hud-mono">
            <span>Conclusão: <strong>${slot.completionPct}%</strong></span>
            <span>Tempo: <strong>${formatPlaytime(slot.playtimeSec)}</strong></span>
          </div>
          <div class="bolt-slot-date hud-mono">
            Última sessão: ${formatDateBr(slot.lastSavedAt)}
          </div>
        ` : `
          <div class="bolt-slot-empty-inner">
            <div class="bolt-slot-empty-bolt" aria-hidden="true">⚡</div>
            <div class="bolt-slot-empty-title">Núcleo Disponível</div>
            <div class="bolt-slot-empty-desc">Pronto para iniciar uma campanha independente nos Sete Universos.</div>
          </div>
        `}

        <div class="bolt-slot-actions-row">
          <button
            class="bolt-chamfer-btn ${slot.occupied ? (isContinue ? 'bolt-chamfer-cyan' : 'bolt-chamfer-danger') : (isContinue ? 'bolt-chamfer-muted' : 'bolt-chamfer-cyan')} bolt-slot-cta"
            data-pick-slot="${slot.slotId}"
            data-slot-occupied="${slot.occupied ? '1' : '0'}"
            type="button"
            ${disabled ? 'disabled' : ''}
          >
            ${isContinue
              ? (slot.occupied ? '▶ Continuar' : 'Slot Vazio')
              : (slot.occupied ? '↻ Substituir' : '▶ Iniciar Novo Jogo')}
          </button>
          ${slot.occupied ? `
            <button
              class="bolt-chamfer-btn bolt-chamfer-ghost bolt-slot-trash"
              data-export-slot="${slot.slotId}"
              type="button"
              title="Exportar backup JSON deste slot"
              aria-label="Exportar ${slot.label}"
            >${renderUiIcon('save', 16)}</button>
            <button
              class="bolt-chamfer-btn bolt-chamfer-ghost bolt-slot-trash"
              data-delete-slot="${slot.slotId}"
              type="button"
              title="Apagar campanha deste slot"
              aria-label="Apagar ${slot.label}"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm1 6h2v9h-2V9Zm4 0h2v9h-2V9ZM6 9h12l-1 11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 9Z"/>
              </svg>
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="bolt-holo-screen-backdrop bolt-slots-backdrop">
      <div class="bolt-chrome-top" aria-hidden="true">
        <div class="bolt-chrome-brand">
          <img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" />
          <div class="bolt-chrome-motto-pill">SETE UNIVERSOS. SETE FRAGMENTOS. UMA ÚLTIMA ESPERANÇA.</div>
        </div>
        <div class="bolt-chrome-right-tag">MAIS<br/>MUNDOS<br/>AGUARDAM</div>
      </div>

      <section class="bolt-menu-frame bolt-slots-frame" role="dialog" aria-label="${isContinue ? 'Continuar Campanha — Selecione seu Slot' : 'Novo Jogo — Selecione um Slot'}">
        <header class="bolt-menu-frame-header">
          <div class="bolt-menu-head-text">
            <h2 class="bolt-menu-head-title">${isContinue ? 'Continuar Campanha – Selecione seu Slot' : 'Novo Jogo – Selecione um Slot'}</h2>
            <p class="bolt-menu-head-sub">
              ${isContinue
                ? 'Cada slot mantém progresso, skins, cristais e melhorias isolados. Após escolher o slot, selecione sua skin de BOLT.'
                : 'Os três slots funcionam como campanhas independentes. Slots ocupados sempre pedem confirmação antes de substituir.'}
            </p>
          </div>
          <button id="btn-slots-back" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-head-back-btn" type="button">
            <span>◀ Menu<br/>Principal</span>
          </button>
        </header>

        <div class="bolt-slots-grid-3">${cards}</div>
      </section>

      <div class="bolt-chrome-bottom" aria-hidden="true">
        <span class="bolt-chrome-wing">EXPLORAR · LUTAR · EVOLUIR · SEMPRE</span>
        <span class="bolt-chrome-center">— A AVENTURA CONTINUA —</span>
        <span class="bolt-chrome-wing">PEQUENOS PASSOS · GRANDES HORIZONTES</span>
      </div>
    </div>
  `;
}

export function buildWeaponShopHtml(progress) {
  const crystals = progress.state.chrono_crystals || 0;
  const slotId = progress.activeSlotId || progress.state.slot_id || 1;
  const weaponUpgrades = UPGRADE_CATALOG.filter((u) => u.group === 'weapon');

  const cards = weaponUpgrades.map((u) => {
    const weaponDef = WEAPON_LIST.find((w) => w.id === u.target) || WEAPON_LIST[0];
    const lvl = getUpgradeLevel(progress.state, u.id);
    const cost = getNextUpgradeCost(progress.state, u.id);
    const affordable = canAffordUpgrade(progress.state, u.id);
    const maxed = lvl >= u.maxLevel;
    const nextTierName = !maxed && u.tierNames ? u.tierNames[lvl + 1] : 'Nível Máximo';

    const levelPips = Array.from({ length: u.maxLevel }, (_, idx) => (
      `<span class="bolt-shop-pip ${idx < lvl ? 'filled' : ''}" style="--pip-col:${weaponDef.color}"></span>`
    )).join('');

    return `
      <article class="bolt-shop-card ${maxed ? 'is-maxed' : ''}" style="--w-col:${weaponDef.color}">
        <div class="bolt-shop-card-head">
          <span class="hud-mono bolt-shop-short" style="color:${weaponDef.color}">${weaponDef.shortName}</span>
          <span class="bolt-slot-pill ${maxed ? 'is-done' : 'is-progress'}">NV ${lvl}/${u.maxLevel}</span>
        </div>
        <h3 class="bolt-shop-weapon-name">${weaponDef.name}</h3>
        <div class="bolt-shop-pips-row" aria-label="Progresso de melhoria">${levelPips}</div>
        <p class="bolt-shop-desc">${weaponDef.description}</p>
        <div class="bolt-shop-tier-box">
          <div class="bolt-shop-tier-cur"><strong>Atual:</strong> ${u.levelDescriptions[lvl]}</div>
          ${!maxed
            ? `<div class="bolt-shop-tier-next"><strong>Próxima (${nextTierName}):</strong> ${u.levelDescriptions[lvl + 1]}</div>`
            : '<div class="bolt-shop-tier-max">✓ Todas as melhorias desta arma estão instaladas!</div>'}
        </div>
        <button
          class="bolt-chamfer-btn ${maxed ? 'bolt-chamfer-emerald' : (affordable ? 'bolt-chamfer-gold' : 'bolt-chamfer-muted')} bolt-shop-buy-btn"
          data-shop-buy="${u.id}"
          type="button"
          ${affordable ? '' : 'disabled'}
        >
          ${maxed
            ? '✓ Arma no Nível Máximo'
            : (affordable
                ? `◈ Comprar Melhoria (${cost.crystals} Cristais)`
                : `◈ Cristais Insuficientes (${cost.crystals})`)}
        </button>
      </article>
    `;
  }).join('');

  return `
    <div class="bolt-holo-screen-backdrop">
      <div class="bolt-chrome-top" aria-hidden="true">
        <div class="bolt-chrome-brand">
          <img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" />
          <div class="bolt-chrome-motto-pill">SETE UNIVERSOS. SETE FRAGMENTOS. UMA ÚLTIMA ESPERANÇA.</div>
        </div>
        <div class="bolt-chrome-right-tag">OFICINA DE<br/>CRISTAIS</div>
      </div>

      <section class="bolt-menu-frame bolt-shop-frame" role="region" aria-label="Loja Permanente de Melhorias">
        <header class="bolt-menu-frame-header">
          <div class="bolt-menu-head-text">
            <div class="bolt-skins-eyebrow hud-mono">LOJA PERMANENTE DE MELHORIAS · SLOT 0${slotId}</div>
            <h2 class="bolt-menu-head-title">ARSENAL DE BOLT — OFICINA DE CRISTAIS</h2>
            <p class="bolt-menu-head-sub">Cristais são obtidos explorando e lutando (isolados por slot de campanha).</p>
          </div>
          <div class="bolt-shop-header-right">
            <div class="bolt-crystal-counter hud-mono">
              ${renderCrystalSvg('#00e5ff', 18)}
              <strong>${crystals} CRISTAIS</strong>
            </div>
            <button id="btn-shop-back" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-head-back-btn" type="button">◀ Menu</button>
          </div>
        </header>

        <div class="bolt-shop-grid-3">${cards}</div>
      </section>

      <div class="bolt-chrome-bottom" aria-hidden="true">
        <span class="bolt-chrome-wing">EXPLORAR · LUTAR · EVOLUIR · SEMPRE</span>
        <span class="bolt-chrome-center">— A AVENTURA CONTINUA —</span>
        <span class="bolt-chrome-wing">PEQUENOS PASSOS · GRANDES HORIZONTES</span>
      </div>
    </div>
  `;
}
