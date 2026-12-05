import { CAMPAIGN_WORLDS } from '../levels/LevelRegistry.js';
import { FRAGMENT_ORDER_7 } from '../systems/ExtrasCatalog.js';
import { RELICS_48 } from '../systems/RelicAndMarketCatalog.js';
import { computeWorldEnvironmentalStatus } from '../systems/EnvironmentalState.js';
import { getWorldUiProfile, renderUiIcon, renderWorldEmblem, renderNexoPortrait, renderCrystalSvg } from './MenuVisuals.js';

// Cronologia Oficial da Aventura (estritamente anti-spoiler!)
export const CHRONOLOGY_EVENTS = Object.freeze([
  { id: 'chr_collapse', era: 'ERA 0 · O COLAPSO',   worldId: 'W1', title: 'Os Sete Segundos do Grande Colapso', body: 'O Arquiteto fraturou o Núcleo da Eternidade em sete fragmentos, espalhando desequilíbrio pelos mundos.', isUnlocked: () => true },
  { id: 'chr_awake',    era: 'ATO I · ORIGEM',      worldId: 'W1', title: 'Despertar de BOLT & NEXO em Cybercore', body: 'Sob a chuva neon, BOLT desperta nas ruínas da oficina e reencontra o drone NEXO.', isUnlocked: (st) => (st?.completed_level_ids || []).includes('W1-L1') || Boolean(st?.tutorial_completed) },
  { id: 'chr_w1',       era: 'FRAGMENTO 01',        worldId: 'W1', title: 'Origem Restaurada — Núcleo Aegis-01', body: 'O primeiro fragmento volta a pulsar e abre a passagem dimensional para o Egito Futurista.', isUnlocked: (st) => (st?.fragments || []).includes('FRAG_ORIGEM') },
  { id: 'chr_w2',       era: 'FRAGMENTO 02',        worldId: 'W2', title: 'Memória Desperta — Dunas dos Sete Sóis', body: 'Após vencer a Esfinge Solar, os primeiros registros perdidos da oficina de Lira surgem nos hologramas.', isUnlocked: (st) => (st?.fragments || []).includes('FRAG_MEMORIA') },
  { id: 'chr_w3',       era: 'FRAGMENTO 03',        worldId: 'W3', title: 'Verdade Revelada — O Relógio de 23h59', body: 'O tempo volta a avançar na Cidade dos Segredos após a queda do Relojoeiro.', isUnlocked: (st) => (st?.fragments || []).includes('FRAG_VERDADE') },
  { id: 'chr_w4',       era: 'FRAGMENTO 04',        worldId: 'W4', title: 'Medo Superado — O Fim do Eclipse de Malakor', body: 'Os Doze Reinos de Dark Fantasy celebram o retorno da luz após a derrota de Malakor.', isUnlocked: (st) => (st?.fragments || []).includes('FRAG_MEDO') },
  { id: 'chr_w5',       era: 'FRAGMENTO 05',        worldId: 'W5', title: 'Luz Renovada — Asas de Solarius', body: 'O Reino Medieval recupera seu equilíbrio entre o dia e o crepúsculo.', isUnlocked: (st) => (st?.fragments || []).includes('FRAG_LUZ') },
  { id: 'chr_w6',       era: 'FRAGMENTO 06',        worldId: 'W6', title: 'Além da Ilusão — Espelhos de Vaporwave', body: 'As cortinas holográficas caem revelando o verdadeiro horizonte real.', isUnlocked: (st) => (st?.fragments || []).includes('FRAG_ILUSAO') },
  { id: 'chr_w7',       era: 'FRAGMENTO 07',        worldId: 'W7', title: 'Equilíbrio Alcançado — Estação Aurora', body: 'Com o sétimo fragmento reunido, a constelação abre o portal definitivo para o Núcleo da Eternidade.', isUnlocked: (st) => (st?.fragments || []).includes('FRAG_EQUILIBRIO') },
  { id: 'chr_final',    era: 'CONCLUSÃO',           worldId: 'FINAL', title: 'A Ponte Viva — Equilíbrio dos Sete Universos', body: 'O Arquiteto Temporal é derrotado e a constelação viva volta a conectar todos os povos.', isUnlocked: (st) => Boolean(st?.architect_defeated) }
]);

// 1. TELA CINEMATOGRÁFICA DE CONCLUSÃO DE UNIVERSO (COM NOVO BRASÃO `universe_clear_crest.png`!)
export function buildUniverseClearedHtml({ worldId = 'W1', grantedFragment = 'FRAG_ORIGEM', rank = 'S', crystalsFound = 0, elapsedSec = 0 } = {}) {
  const prof = getWorldUiProfile(worldId);
  const frag = FRAGMENT_ORDER_7.find((f) => f.worldId === worldId) || FRAGMENT_ORDER_7[0];
  return `
    <div class="bolt-holo-overlay-backdrop">
      <section class="bolt-menu-frame bolt-overlay-frame bolt-universe-clear-frame" role="dialog" aria-modal="true" aria-label="Universo Concluído" style="--ov-accent:${prof.primary}">
        <img src="./assets/ui/menus/universe_clear_crest.png" alt="" class="bolt-universe-crest-img" draggable="false" />
        <div class="bolt-overlay-eyebrow hud-mono" style="color:${prof.primary}">UNIVERSO ${prof.number} RESTAURADO · CONEXÃO DIMENSIONAL REESTABELECIDA</div>
        <h2 class="bolt-overlay-title" style="color:#fde047">${prof.name.toUpperCase()} CONCLUÍDO!</h2>
        <div class="bolt-fragment-banner" style="margin:8px auto">
          ${renderCrystalSvg(frag.color, 20)} <span>Fragmento Sincronizado: <strong>${frag.name.toUpperCase()}</strong> (${grantedFragment})</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;justify-content:center;margin:8px 0;padding:8px 12px;border-radius:8px;background:rgba(8,20,46,0.86);border:1px solid rgba(56,189,248,0.45)">
          ${renderNexoPortrait('proud', 44)}
          <span style="text-align:left;font-size:0.78rem;color:#e0f2fe">NEXO: “Conseguimos, BOLT! O portal deste universo foi estabilizado, novos registros foram gravados no Museu e o Refúgio evoluiu!”</span>
        </div>
        <div class="bolt-overlay-stats-strip hud-mono">
          <span class="bolt-stat-chip is-gold">${renderUiIcon('star', 14)} Rank ${rank}</span>
          <span class="bolt-stat-chip is-cyan">${renderUiIcon('crystal', 14)} +${crystalsFound} Cristais</span>
          <span class="bolt-stat-chip">${renderUiIcon('clock', 14)} ${elapsedSec.toFixed(1)}s</span>
        </div>
        <div class="bolt-overlay-actions" style="margin-top:10px">
          <button id="uc-chronology" class="bolt-chamfer-btn bolt-chamfer-ghost" type="button">${renderUiIcon('compass', 15)} Ver Cronologia</button>
          <button id="uc-worlds" class="bolt-chamfer-btn bolt-chamfer-emerald" type="button">${renderUiIcon('starmap', 15)} Próximo Universo ▶</button>
        </div>
      </section>
    </div>
  `;
}

// 2. TERMINAL DIMENSIONAL & CRONOLOGIA DA AVENTURA
export function buildDimensionalTerminalHtml(progress, activeTab = 'terminal') {
  const st = progress?.state || {};
  const completedSet = new Set(st.completed_level_ids || []);
  const unlockedRelics = new Set(st.unlocked_relics || []);
  const frags = new Set(st.fragments || []);

  const tabs = `
    <div class="bolt-codex-tabs" style="margin-bottom:10px">
      <button class="bolt-codex-tab ${activeTab === 'terminal' ? 'active' : ''}" data-term-tab="terminal" type="button">${renderUiIcon('radar', 15)} Terminal dos 7 Universos</button>
      <button class="bolt-codex-tab ${activeTab === 'chronology' ? 'active' : ''}" data-term-tab="chronology" type="button">${renderUiIcon('compass', 15)} Cronologia da Aventura</button>
    </div>
  `;

  let inner = '';
  if (activeTab === 'chronology') {
    const unlockedEvs = CHRONOLOGY_EVENTS.filter((e) => e.isUnlocked(st)).length;
    inner = `
      <div class="hud-mono" style="font-size:0.68rem;color:#93c5fd;margin-bottom:8px">MARCOS DESCOBERTOS: ${unlockedEvs}/${CHRONOLOGY_EVENTS.length} · REGISTROS FUTUROS PROTEGIDOS CONTRA SPOILERS</div>
      <div class="bolt-chronology-list">
        ${CHRONOLOGY_EVENTS.map((ev) => {
          const ok = ev.isUnlocked(st);
          return `
            <article class="bolt-chronology-item ${ok ? 'is-unlocked' : 'is-locked'}">
              <div class="bolt-chronology-dot"></div>
              <div class="bolt-chronology-card">
                <div class="hud-mono" style="font-size:0.64rem;color:${ok ? '#00e5ff' : '#64748b'};font-weight:800">${ev.era} · ${ev.worldId}</div>
                <div class="bolt-codex-title" style="margin:2px 0">${ok ? ev.title : 'Evento Ainda Não Vivido'}</div>
                <div class="bolt-codex-body">${ok ? ev.body : 'Continue avançando na campanha para desbloquear este marco histórico.'}</div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  } else {
    inner = `<div class="bolt-codex-grid">${FRAGMENT_ORDER_7.map((f, idx) => {
      const wObj = CAMPAIGN_WORLDS.find((w) => w.id === f.worldId);
      const lvls = wObj?.levels || [];
      const done = lvls.filter((l) => completedSet.has(l.level_id)).length;
      const rel = RELICS_48.filter((r) => r.worldId === f.worldId);
      const relDone = rel.filter((r) => unlockedRelics.has(r.id)).length;
      const env = computeWorldEnvironmentalStatus(f.worldId, st);
      const hasF = frags.has(f.id);
      const pct = Math.round((done / Math.max(1, lvls.length)) * 100);
      return `
        <article class="bolt-codex-card" style="--card-col:${f.color}">
          <div style="display:flex;gap:10px;align-items:center">
            ${renderWorldEmblem(idx, 46)}
            <div style="flex:1">
              <div class="hud-mono" style="font-size:0.64rem;color:${f.color};font-weight:800">${f.worldId} · ${env.label.toUpperCase()}</div>
              <div class="bolt-codex-title" style="margin:2px 0">${f.worldName}</div>
              <div class="hud-mono" style="font-size:0.65rem;color:#bae6fd">Fases ${done}/${lvls.length} · Relíquias ${relDone}/${rel.length} · Frag: ${hasF ? 'OK' : 'Pend.'}</div>
            </div>
          </div>
          <div class="bolt-slot-progress-track" style="margin-top:8px"><div class="bolt-slot-progress-fill" style="width:${pct}%"></div></div>
        </article>
      `;
    }).join('')}</div>`;
  }

  return `
    <div class="bolt-holo-screen-backdrop bolt-astral-obs-bg">
      <div class="bolt-chrome-top" aria-hidden="true">
        <div class="bolt-chrome-brand"><img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" /></div>
        <div class="bolt-chrome-right-tag hud-mono">TERMINAL<br/>DIMENSIONAL</div>
      </div>
      <section class="bolt-menu-frame bolt-hub-frame" role="region" aria-label="Terminal Dimensional e Cronologia">
        <header class="bolt-menu-frame-header">
          <div class="bolt-menu-head-text">
            <div class="bolt-skins-eyebrow hud-mono">TELEMETRIA MULTIVERSAL · FRAGMENTOS ${frags.size}/7</div>
            <h2 class="bolt-menu-head-title">TERMINAL DIMENSIONAL & CRONOLOGIA</h2>
            <p class="bolt-menu-head-sub">Estado em tempo real dos Sete Universos e linha temporal oficial da jornada.</p>
          </div>
          <button id="btn-back-terminal" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-head-back-btn" type="button">${renderUiIcon('back', 15)} Voltar</button>
        </header>
        <div class="bolt-hub-scroll-area">${tabs}${inner}</div>
      </section>
    </div>
  `;
}
