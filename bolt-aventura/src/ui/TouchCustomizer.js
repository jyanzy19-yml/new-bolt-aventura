import { DEFAULT_TOUCH_LAYOUT } from '../input/TouchControls.js';

const ACTION_KEYS = ['left', 'right', 'dash', 'shoot', 'jump', 'weapon', 'nexo', 'interact'];

function cloneDefaultLayout() {
  const out = {};
  for (const key of ACTION_KEYS) {
    out[key] = { ...DEFAULT_TOUCH_LAYOUT[key] };
  }
  return out;
}

export class TouchCustomizer {
  constructor({ onSave, onCancel }) {
    this.onSave = onSave;
    this.onCancel = onCancel;
    this.layout = cloneDefaultLayout();
    this.opacity = 0.64;
    this.selectedAction = 'jump';
    this.previewOnly = false;
    this._dragState = null;
    this._stageEl = null;
  }

  open(containerEl, currentSettings = {}) {
    if (!containerEl) return;
    this.opacity = typeof currentSettings.touchOpacity === 'number' ? currentSettings.touchOpacity : 0.64;
    this.layout = cloneDefaultLayout();
    if (currentSettings.touchCustomLayout && typeof currentSettings.touchCustomLayout === 'object') {
      for (const key of ACTION_KEYS) {
        const saved = currentSettings.touchCustomLayout[key];
        if (saved && typeof saved.xPct === 'number' && typeof saved.yPct === 'number') {
          this.layout[key] = {
            ...this.layout[key],
            xPct: saved.xPct,
            yPct: saved.yPct,
            scale: typeof saved.scale === 'number' ? saved.scale : 1.0
          };
        }
      }
    }
    this.selectedAction = 'jump';
    this.previewOnly = false;
    this._render(containerEl);
  }

  _render(containerEl) {
    const selItem = this.layout[this.selectedAction] || this.layout.jump;
    const buttonsHtml = ACTION_KEYS.map((key) => {
      const cfg = this.layout[key];
      const isSelected = key === this.selectedAction;
      const badge =
        key === 'left' ? '◀' :
        key === 'right' ? '▶' :
        key === 'dash' ? 'DASH' :
        key === 'shoot' ? 'TIRO' :
        key === 'jump' ? 'PULO' :
        key === 'weapon' ? 'ARMA' :
        key === 'nexo' ? 'NEXO' : 'INT';
      const sizePx = Math.round((key === 'jump' ? 68 : (['weapon', 'nexo', 'interact'].includes(key) ? 46 : 62)) * cfg.scale);
      return `
        <button
          type="button"
          class="customizer-pad-btn ${isSelected ? 'is-selected' : ''} key-${key}"
          data-cust-action="${key}"
          style="left:${(cfg.xPct * 100).toFixed(2)}%;top:${(cfg.yPct * 100).toFixed(2)}%;width:${sizePx}px;height:${sizePx}px;opacity:${this.opacity}"
        >${badge}</button>
      `;
    }).join('');

    containerEl.innerHTML = `
      <div id="touch-customizer-stage" class="touch-customizer-stage">
        <div class="customizer-safe-frame" aria-hidden="true"></div>

        <div class="customizer-toolbar ${this.previewOnly ? 'is-collapsed' : ''}">
          <div class="customizer-header-row">
            <div>
              <strong style="color:#00e5ff;letter-spacing:0.08em">CUSTOMIZAR BOTÕES TOUCH</strong>
              <span class="hud-mono" style="margin-left:8px;color:#cbd5e1">Arraste qualquer botão na tela</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button id="cust-preview-toggle" class="btn btn-sm" type="button">
                ${this.previewOnly ? '✎ Voltar à Edição' : '👁 Pré-visualizar Controles'}
              </button>
              <button id="cust-cancel" class="btn btn-ghost btn-sm" type="button">Cancelar</button>
              <button id="cust-save" class="btn btn-primary btn-sm" type="button">✓ Salvar e Aplicar</button>
            </div>
          </div>

          ${this.previewOnly ? '' : `
            <div class="customizer-controls-row">
              <label class="customizer-control-chip">
                <span id="cust-size-label">Tamanho (${selItem.label}): ${Math.round(selItem.scale * 100)}%</span>
                <input id="cust-size-slider" type="range" min="0.75" max="1.45" step="0.05" value="${selItem.scale}" />
              </label>

              <label class="customizer-control-chip">
                <span id="cust-opacity-label">Opacidade: ${Math.round(this.opacity * 100)}%</span>
                <input id="cust-opacity-slider" type="range" min="0.30" max="0.95" step="0.05" value="${this.opacity}" />
              </label>

              <button id="cust-reset-pos" class="btn btn-ghost btn-sm" type="button">Restaurar Posições</button>
              <button id="cust-reset-size" class="btn btn-ghost btn-sm" type="button">Restaurar Tamanhos</button>
            </div>
          `}
        </div>

        <div class="customizer-pads-canvas">
          ${buttonsHtml}
        </div>
      </div>
    `;

    this._stageEl = document.getElementById('touch-customizer-stage');
    this._wireEvents(containerEl);
  }

  _wireEvents(containerEl) {
    this._stageEl?.querySelectorAll('[data-cust-action]').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const key = btn.getAttribute('data-cust-action');
        if (!key) return;
        if (this.selectedAction !== key && !this.previewOnly) {
          this.selectedAction = key;
          this._render(containerEl);
          const freshBtn = this._stageEl?.querySelector(`[data-cust-action="${key}"]`);
          if (freshBtn) this._beginDrag(e, key, freshBtn);
          return;
        }
        if (!this.previewOnly) {
          this._beginDrag(e, key, btn);
        }
      });
    });

    const sizeSlider = document.getElementById('cust-size-slider');
    sizeSlider?.addEventListener('input', () => {
      const val = parseFloat(sizeSlider.value);
      this.layout[this.selectedAction].scale = val;
      const lbl = document.getElementById('cust-size-label');
      if (lbl) lbl.textContent = `Tamanho (${this.layout[this.selectedAction].label}): ${Math.round(val * 100)}%`;
      const btn = this._stageEl?.querySelector(`[data-cust-action="${this.selectedAction}"]`);
      if (btn) {
        const sizePx = Math.round((this.selectedAction === 'jump' ? 68 : (['weapon', 'nexo', 'interact'].includes(this.selectedAction) ? 46 : 62)) * val);
        btn.style.width = `${sizePx}px`;
        btn.style.height = `${sizePx}px`;
      }
    });

    const opSlider = document.getElementById('cust-opacity-slider');
    opSlider?.addEventListener('input', () => {
      this.opacity = parseFloat(opSlider.value);
      const lbl = document.getElementById('cust-opacity-label');
      if (lbl) lbl.textContent = `Opacidade: ${Math.round(this.opacity * 100)}%`;
      this._stageEl?.querySelectorAll('[data-cust-action]').forEach((b) => {
        b.style.opacity = String(this.opacity);
      });
    });

    document.getElementById('cust-reset-pos')?.addEventListener('click', () => {
      for (const key of ACTION_KEYS) {
        this.layout[key].xPct = DEFAULT_TOUCH_LAYOUT[key].xPct;
        this.layout[key].yPct = DEFAULT_TOUCH_LAYOUT[key].yPct;
      }
      this._render(containerEl);
    });

    document.getElementById('cust-reset-size')?.addEventListener('click', () => {
      for (const key of ACTION_KEYS) {
        this.layout[key].scale = 1.0;
      }
      this._render(containerEl);
    });

    document.getElementById('cust-preview-toggle')?.addEventListener('click', () => {
      this.previewOnly = !this.previewOnly;
      this._render(containerEl);
    });

    document.getElementById('cust-cancel')?.addEventListener('click', () => {
      this.onCancel?.();
    });

    document.getElementById('cust-save')?.addEventListener('click', () => {
      this._resolveOverlaps();
      const cleanLayout = {};
      for (const key of ACTION_KEYS) {
        cleanLayout[key] = {
          xPct: Number(this.layout[key].xPct.toFixed(4)),
          yPct: Number(this.layout[key].yPct.toFixed(4)),
          scale: Number(this.layout[key].scale.toFixed(2))
        };
      }
      this.onSave?.({
        touchCustomLayout: cleanLayout,
        touchOpacity: Number(this.opacity.toFixed(2))
      });
    });
  }

  _beginDrag(e, key, btnEl) {
    if (!this._stageEl) return;
    const rect = this._stageEl.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const origXPct = this.layout[key].xPct;
    const origYPct = this.layout[key].yPct;

    try { btnEl.setPointerCapture?.(e.pointerId); } catch (_) {}

    const onMove = (ev) => {
      const dxPct = (ev.clientX - startX) / Math.max(1, rect.width);
      const dyPct = (ev.clientY - startY) / Math.max(1, rect.height);
      const nextX = Math.max(0.02, Math.min(0.90, origXPct + dxPct));
      const nextY = Math.max(0.22, Math.min(0.86, origYPct + dyPct));
      this.layout[key].xPct = nextX;
      this.layout[key].yPct = nextY;
      btnEl.style.left = `${(nextX * 100).toFixed(2)}%`;
      btnEl.style.top = `${(nextY * 100).toFixed(2)}%`;
    };

    const onUp = () => {
      btnEl.removeEventListener('pointermove', onMove);
      btnEl.removeEventListener('pointerup', onUp);
      btnEl.removeEventListener('pointercancel', onUp);
      this._resolveOverlaps();
      for (const k of ACTION_KEYS) {
        const el = this._stageEl?.querySelector(`[data-cust-action="${k}"]`);
        if (el) {
          el.style.left = `${(this.layout[k].xPct * 100).toFixed(2)}%`;
          el.style.top = `${(this.layout[k].yPct * 100).toFixed(2)}%`;
        }
      }
    };

    btnEl.addEventListener('pointermove', onMove);
    btnEl.addEventListener('pointerup', onUp);
    btnEl.addEventListener('pointercancel', onUp);
  }

  _resolveOverlaps() {
    const minDist = 0.075;
    for (let iter = 0; iter < 4; iter++) {
      for (let i = 0; i < ACTION_KEYS.length; i++) {
        for (let j = i + 1; j < ACTION_KEYS.length; j++) {
          const a = this.layout[ACTION_KEYS[i]];
          const b = this.layout[ACTION_KEYS[j]];
          const dx = b.xPct - a.xPct;
          const dy = b.yPct - a.yPct;
          const dist = Math.hypot(dx, dy);
          if (dist < minDist) {
            const push = (minDist - Math.max(0.001, dist)) * 0.55;
            const nx = dist > 0.001 ? dx / dist : 1;
            const ny = dist > 0.001 ? dy / dist : 0;
            a.xPct = Math.max(0.02, Math.min(0.90, a.xPct - nx * push));
            a.yPct = Math.max(0.22, Math.min(0.86, a.yPct - ny * push));
            b.xPct = Math.max(0.02, Math.min(0.90, b.xPct + nx * push));
            b.yPct = Math.max(0.22, Math.min(0.86, b.yPct + ny * push));
          }
        }
      }
    }
  }
}
