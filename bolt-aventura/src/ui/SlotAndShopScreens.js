import { COSMETICS, getCosmeticById } from '../gameplay/player/Cosmetics.js';
import { WEAPON_LIST } from '../gameplay/combat/WeaponDefs.js';
import {
  UPGRADE_CATALOG,
  getUpgradeLevel,
  getNextUpgradeCost,
  canAffordUpgrade
} from '../gameplay/equipment/EquipmentUpgradeSystem.js';
import { getWorldUiProfile, renderCrystalSvg } from './MenuVisuals.js';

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
    const skinIdx = Math.max(0, COSMETICS.findIndex((c) => c.id === skin.id));
    const prof = getWorldUiProfile(slot.currentWorldId || 'W1');
    const disabled = isContinue && !slot.occupied;
    const statusBadge = slot.status === 'completed'
      ? '<span class="stage-state-pill completed">CONCLUÍDA</span>'
      : (slot.occupied
          ? '<span class="stage-state-pill unlocked">EM ANDAMENTO</span>'
          : '<span class="stage-state-pill locked">VAZIO</span>');

    return `
      <div class="save-slot-card ${slot.occupied ? 'is-occupied' : 'is-empty'} ${slot.status === 'completed' ? 'is-completed' : ''}" style="border-color:${slot.occupied ? prof.primary : 'rgba(0,229,255,0.32)'}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">
          <strong class="hud-mono" style="color:${slot.occupied ? '#ffca28' : '#7dd3fc'};letter-spacing:0.1em">${slot.label}</strong>
          ${statusBadge}
        </div>

        ${slot.occupied ? `
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <div class="skin-sprite-preview" style="margin:0;flex-shrink:0;background-position: 0px -${skinIdx * 64}px" aria-hidden="true"></div>
            <div style="min-width:0;text-align:left">
              <div style="font-weight:800;font-size:0.88rem;color:#f8fafc">${prof.name} · ${slot.currentLevelId}</div>
              <div style="font-size:0.74rem;color:#7dd3fc">Skin: ${skin.name}</div>
              <div class="hud-mono" style="font-size:0.68rem;color:#cbd5e1;margin-top:2px">
                Mundos: ${slot.worldsCompleted}/7 · ◆ ${slot.fragmentsCount}/7 · ◈ ${slot.crystals}
              </div>
            </div>
          </div>
          <div class="campaign-progress-track" style="margin-bottom:6px">
            <div class="campaign-progress-fill" style="width:${slot.completionPct}%"></div>
          </div>
          <div class="hud-mono" style="display:flex;justify-content:space-between;font-size:0.68rem;color:#94a3b8;margin-bottom:10px">
            <span>Conclusão: ${slot.completionPct}%</span>
            <span>Tempo: ${formatPlaytime(slot.playtimeSec)}</span>
          </div>
          <div class="hud-mono" style="font-size:0.66rem;color:#9eb3d4;margin-bottom:10px">
            Última sessão: ${formatDateBr(slot.lastSavedAt)}
          </div>
        ` : `
          <div class="empty-slot-preview">
            <div style="font-size:1.7rem;color:#00e5ff;opacity:0.75">⚡</div>
            <div style="font-weight:800;font-size:0.84rem;color:#e0f2fe">Núcleo Disponível</div>
            <div style="font-size:0.72rem;color:#94a3b8">Pronto para iniciar uma campanha independente nos Sete Universos.</div>
          </div>
        `}

        <div style="display:flex;gap:6px">
          <button
            class="btn ${slot.occupied && isContinue ? 'btn-primary' : (isContinue ? '' : (slot.occupied ? 'btn-danger' : 'btn-primary'))}"
            data-pick-slot="${slot.slotId}"
            data-slot-occupied="${slot.occupied ? '1' : '0'}"
            type="button"
            style="flex:1"
            ${disabled ? 'disabled' : ''}
          >
            ${isContinue
              ? (slot.occupied ? '▶ Continuar' : 'Slot Vazio')
              : (slot.occupied ? '↻ Substituir' : '＋ Criar Campanha')}
          </button>
          ${slot.occupied ? `
            <button
              class="btn btn-ghost btn-sm"
              data-delete-slot="${slot.slotId}"
              type="button"
              title="Apagar campanha deste slot"
              aria-label="Apagar ${slot.label}"
            >🗑</button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="screen-card wide-panel holo-frame">
      <div class="brand-hero">
        <div>
          <h2 style="margin:0">${isContinue ? 'Continuar Campanha — Selecione seu Slot' : 'Novo Jogo — Escolha um Slot de Campanha'}</h2>
          <p class="brand-subtitle">
            ${isContinue
              ? 'Cada slot mantém progresso, skins, cristais e melhorias isolados. Após escolher o slot, selecione sua skin de BOLT.'
              : 'Os três slots funcionam como campanhas independentes. Slots ocupados sempre pedem confirmação antes de substituir.'}
          </p>
        </div>
        <button id="btn-slots-back" class="btn btn-ghost btn-sm" type="button">◀ Menu Principal</button>
      </div>
      <div class="save-slots-grid">${cards}</div>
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
      `<span class="shop-pip ${idx < lvl ? 'filled' : ''}" style="--pip-col:${weaponDef.color}"></span>`
    )).join('');

    return `
      <div class="shop-weapon-card" style="border-color:${weaponDef.color}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
          <span class="hud-mono" style="color:${weaponDef.color};font-weight:800;font-size:0.74rem">${weaponDef.shortName}</span>
          <span class="stage-state-pill ${maxed ? 'completed' : 'unlocked'}">NV ${lvl}/${u.maxLevel}</span>
        </div>
        <h3 style="margin:2px 0 4px;font-size:1.05rem">${weaponDef.name}</h3>
        <div class="shop-pips-row" aria-label="Progresso de melhoria">${levelPips}</div>
        <p style="margin:6px 0;font-size:0.76rem;color:#cbd5e1;line-height:1.38">${weaponDef.description}</p>
        <div class="setting-item" style="margin-bottom:8px;padding:8px 10px">
          <div style="font-size:0.74rem;color:#e2e8f0"><strong>Atual:</strong> ${u.levelDescriptions[lvl]}</div>
          ${!maxed
            ? `<div style="font-size:0.74rem;color:#fde68a"><strong>Próxima (${nextTierName}):</strong> ${u.levelDescriptions[lvl + 1]}</div>`
            : '<div style="font-size:0.74rem;color:#6ee7b7">Todas as melhorias desta arma estão instaladas!</div>'}
        </div>
        <button
          class="btn ${affordable ? 'btn-primary' : ''}"
          data-shop-buy="${u.id}"
          type="button"
          style="width:100%"
          ${affordable ? '' : 'disabled'}
        >
          ${maxed
            ? '✓ Arma no Nível Máximo'
            : (affordable
                ? `◈ Comprar Melhoria (${cost.crystals} Cristais)`
                : `◈ Cristais Insuficientes (${cost.crystals} necessários)`)}
        </button>
      </div>
    `;
  }).join('');

  return `
    <div class="screen-card wide-panel holo-frame" style="border-color:#ffca28">
      <div class="brand-hero">
        <div>
          <div class="hud-mono" style="color:#ffca28;font-size:0.74rem;font-weight:800;letter-spacing:0.12em">
            LOJA PERMANENTE DE MELHORIAS · SLOT 0${slotId}
          </div>
          <h2 style="margin:2px 0 2px">Arsenal de BOLT — Oficina de Cristais</h2>
          <p class="brand-subtitle">Cristais são moeda econômica obtida jogando (independente dos 7 Fragmentos de Coerência e isolada por slot).</p>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <div class="hud-pill" style="border-color:#00e5ff;padding:6px 12px;font-size:0.86rem">
            ${renderCrystalSvg('#00e5ff', 18)}
            <strong style="color:#00e5ff">${crystals} Cristais</strong>
          </div>
          <button id="btn-shop-back" class="btn btn-ghost btn-sm" type="button">◀ Menu Principal</button>
        </div>
      </div>

      <div class="shop-weapons-grid">${cards}</div>
    </div>
  `;
}
