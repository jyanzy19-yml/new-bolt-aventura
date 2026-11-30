import { getWorldPuzzle } from '../gameplay/puzzles/WorldPuzzleSystem.js';
import { getWorldUiProfile } from './MenuVisuals.js';

export class PuzzleModal {
  constructor({ onSolved, onClose, onUiClick, onNexoScan = null }) {
    this.onSolved = onSolved;
    this.onClose = onClose;
    this.onUiClick = onUiClick;
    this.onNexoScan = onNexoScan;
    this._state = null;
    this._puzzle = null;
    this._nexoScanActive = false;
  }

  open(containerEl, worldId, alreadySolved = false) {
    if (!containerEl) return;
    this._puzzle = getWorldPuzzle(worldId);
    this._alreadySolved = Boolean(alreadySolved);
    this._nexoScanActive = false;
    this._feedback = alreadySolved ? '✓ Puzzle cooperativo já resolvido neste universo (pode praticar novamente).' : '';
    this._initPuzzleState();
    this._render(containerEl);
  }

  _initPuzzleState() {
    const p = this._puzzle;
    if (p.mechanic === 'circuit_alignment') this._state = [...p.initial];
    else if (p.mechanic === 'glyph_memory') this._state = [];
    else if (p.mechanic === 'truth_deduction') this._state = null;
    else if (p.mechanic === 'rune_toggle') this._state = [...p.initial];
    else if (p.mechanic === 'mirror_reflection') this._state = [...p.initial];
    else if (p.mechanic === 'hologram_filter') this._state = [];
    else if (p.mechanic === 'harmonic_sync') this._state = [...p.initial];
  }

  _render(containerEl) {
    const p = this._puzzle;
    const prof = getWorldUiProfile(p.worldId);
    const highlights = this._nexoScanActive && typeof p.getNexoTargetHighlight === 'function'
      ? new Set(p.getNexoTargetHighlight(this._state))
      : new Set();
    let bodyHtml = '';

    if (p.mechanic === 'circuit_alignment') {
      bodyHtml = `
        <div class="puzzle-row">
          ${this._state.map((deg, idx) => `
            <button class="btn puzzle-node ${deg % 180 === 0 ? 'is-aligned' : ''} ${highlights.has(idx) ? 'is-nexo-hint' : ''}" data-puz-act="rot" data-idx="${idx}" type="button">
              <div class="hud-mono" style="font-size:1.3rem">${deg % 180 === 0 ? '━━━' : '┃'}</div>
              <div style="font-size:0.72rem">Nó ${idx + 1} (${deg}°)</div>
            </button>
          `).join('')}
        </div>
      `;
    } else if (p.mechanic === 'glyph_memory') {
      bodyHtml = `
        <div class="hud-mono" style="margin-bottom:8px;color:#ffca28">Sequência inserida: ${this._state.length ? this._state.join(' → ') : '(toque na ordem)'}</div>
        <div class="puzzle-row">
          ${p.options.map((opt) => `
            <button class="btn puzzle-node ${this._state.includes(opt.key) ? 'is-aligned' : ''} ${highlights.has(opt.key) ? 'is-nexo-hint' : ''}" data-puz-act="glyph" data-key="${opt.key}" type="button">${opt.label}</button>
          `).join('')}
        </div>
      `;
    } else if (p.mechanic === 'truth_deduction') {
      bodyHtml = `
        <div style="display:flex;flex-direction:column;gap:8px;margin:10px 0">
          ${p.choices.map((ch) => `
            <button class="btn ${this._state === ch.id ? 'btn-primary' : ''} ${highlights.has(ch.id) ? 'is-nexo-hint' : ''}" style="text-align:left" data-puz-act="truth" data-key="${ch.id}" type="button">${ch.label}</button>
          `).join('')}
        </div>
      `;
    } else if (p.mechanic === 'rune_toggle') {
      bodyHtml = `
        <div class="puzzle-row">
          ${this._state.map((lit, idx) => `
            <button class="btn puzzle-node ${lit ? 'is-aligned' : ''} ${highlights.has(idx) ? 'is-nexo-hint' : ''}" data-puz-act="rune" data-idx="${idx}" type="button">
              <div style="font-size:1.3rem">${lit ? '🔥' : '🌑'}</div>
              <div style="font-size:0.72rem">Runa ${idx + 1}</div>
            </button>
          `).join('')}
        </div>
      `;
    } else if (p.mechanic === 'mirror_reflection') {
      bodyHtml = `
        <div class="puzzle-row">
          ${this._state.map((ang, idx) => `
            <button class="btn puzzle-node ${ang === p.target[idx] ? 'is-aligned' : ''} ${highlights.has(idx) ? 'is-nexo-hint' : ''}" data-puz-act="mirror" data-idx="${idx}" type="button">
              <div class="hud-mono" style="font-size:1.1rem">◢ ${ang}°</div>
              <div style="font-size:0.72rem">Espelho ${idx + 1} (Alvo ${p.target[idx]}°)</div>
            </button>
          `).join('')}
        </div>
      `;
    } else if (p.mechanic === 'hologram_filter') {
      bodyHtml = `
        <div class="puzzle-grid-3">
          ${p.grid.map((cell) => {
            const active = this._state.includes(cell.idx);
            return `
              <button class="btn puzzle-node ${active ? 'is-aligned' : ''} ${highlights.has(cell.idx) ? 'is-nexo-hint' : ''}" data-puz-act="holo" data-idx="${cell.idx}" type="button">
                <span style="font-size:1.25rem;color:${cell.real ? '#00f5ff' : '#ff4ecd'}">${cell.glyph}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (p.mechanic === 'harmonic_sync') {
      const sum = this._state.reduce((a, b) => a + b, 0);
      bodyHtml = `
        <div class="hud-mono" style="margin-bottom:8px;color:#2dd4bf">Soma Atual: ${sum} / 12 (equilibre todos em 4)</div>
        <div class="puzzle-row">
          ${this._state.map((val, idx) => `
            <div class="setting-item ${highlights.has(idx) ? 'is-nexo-hint' : ''}" style="align-items:center;min-width:110px">
              <strong style="color:${val === 4 ? '#2ee59d' : '#f8fafc'}">Canal ${idx + 1}: ${val}</strong>
              <div style="display:flex;gap:6px">
                <button class="btn btn-sm" data-puz-act="sync_dec" data-idx="${idx}" type="button">−</button>
                <button class="btn btn-sm" data-puz-act="sync_inc" data-idx="${idx}" type="button">+</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    containerEl.classList.remove('main-menu-mode');
    containerEl.classList.remove('hidden');
    containerEl.innerHTML = `
      <div class="screen-card holo-frame" style="max-width:640px;border-color:${prof.primary}">
        <div class="hud-mono" style="color:${prof.primary};font-size:0.72rem;font-weight:800;letter-spacing:0.1em">
          COOPERAÇÃO BOLT + NEXO · ${p.coopCategory || prof.name}
        </div>
        <h2 style="margin:4px 0 6px">${p.title}</h2>
        <p style="margin:0 0 10px;font-size:0.84rem;color:#cbd5e1;line-height:1.45">${p.instruction}</p>
        ${this._nexoScanActive ? `
          <div class="nexo-coop-banner">
            <span class="cutscene-portrait" style="width:28px;height:28px;flex-shrink:0" aria-hidden="true"></span>
            <span>${p.nexoScanHint}</span>
          </div>
        ` : ''}
        ${bodyHtml}
        ${this._feedback ? `<div class="hud-mono" style="margin-top:10px;color:#ffca28;font-size:0.78rem">${this._feedback}</div>` : ''}
        <div class="screen-footer">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button id="puz-nexo-scan" class="btn btn-sm" style="border-color:#00e5ff;color:#7dd3fc" type="button">🤖 Analisar com NEXO</button>
            <button id="puz-reset" class="btn btn-ghost btn-sm" type="button">↻ Reiniciar</button>
          </div>
          <div style="display:flex;gap:8px">
            <button id="puz-close" class="btn btn-ghost" type="button">Fechar</button>
            <button id="puz-verify" class="btn btn-primary" type="button">✓ Validar Solução</button>
          </div>
        </div>
      </div>
    `;

    containerEl.querySelectorAll('[data-puz-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.onUiClick?.('puzzle_tick');
        const act = btn.getAttribute('data-puz-act');
        const idx = Number(btn.getAttribute('data-idx'));
        const key = btn.getAttribute('data-key');

        if (act === 'rot') {
          this._state[idx] = (this._state[idx] + 90) % 360;
        } else if (act === 'glyph') {
          if (!this._state.includes(key) && this._state.length < 4) this._state.push(key);
        } else if (act === 'truth') {
          this._state = key;
        } else if (act === 'rune') {
          this._state = this._puzzle.toggleAt(this._state, idx);
        } else if (act === 'mirror') {
          const steps = [0, 45, 90, 135];
          const cur = steps.indexOf(this._state[idx]);
          this._state[idx] = steps[(cur + 1) % steps.length];
        } else if (act === 'holo') {
          if (this._state.includes(idx)) this._state = this._state.filter((v) => v !== idx);
          else if (this._state.length < 3) this._state.push(idx);
        } else if (act === 'sync_dec') {
          this._state[idx] = Math.max(2, this._state[idx] - 1);
        } else if (act === 'sync_inc') {
          this._state[idx] = Math.min(6, this._state[idx] + 1);
        }
        this._feedback = '';
        this._render(containerEl);
      });
    });

    document.getElementById('puz-nexo-scan')?.addEventListener('click', () => {
      this._nexoScanActive = true;
      this.onNexoScan?.(this._puzzle);
      this.onUiClick?.('puzzle_scan');
      this._render(containerEl);
    });
    document.getElementById('puz-reset')?.addEventListener('click', () => {
      this.onUiClick?.('ui_cancel');
      this._initPuzzleState();
      this._feedback = 'Estado do puzzle reiniciado.';
      this._render(containerEl);
    });
    document.getElementById('puz-close')?.addEventListener('click', () => {
      this.onUiClick?.('ui_cancel');
      this.onClose?.();
    });
    document.getElementById('puz-verify')?.addEventListener('click', () => {
      if (this._puzzle.validate(this._state)) {
        this.onUiClick?.('puzzle_solve');
        this.onSolved?.(this._puzzle);
      } else {
        this.onUiClick?.('shop_denied');
        this._feedback = 'Ainda não está alinhado! Toque em “Analisar com NEXO” para destacar o padrão.';
        this._render(containerEl);
      }
    });
  }
}
