import { DEFAULT_TOUCH_LAYOUT } from '../input/TouchControls.js';

const ACTION_KEYS = ['joystick', 'weapon', 'nexo', 'interact', 'dash', 'shoot', 'jump'];

function cloneDefaultLayout() {
  const out = {};
  for (const key of ACTION_KEYS) {
    out[key] = { ...DEFAULT_TOUCH_LAYOUT[key] };
  }
  return out;
}

function getControlDims(key, scale) {
  if (key === 'joystick') {
    const s = Math.round(132 * scale);
    return { w: s, h: s };
  }
  if (key === 'weapon' || key === 'nexo' || key === 'interact') {
    return { w: Math.round(78 * scale), h: Math.round(47 * scale) };
  }
  if (key === 'jump') {
    const s = Math.round(84 * scale);
    return { w: s, h: s };
  }
  const s = Math.round(76 * scale);
  return { w: s, h: s };
}

function clampPct(val, min, max) {
  return Math.max(0, Math.min(100, Math.round(((val - min) / Math.max(0.0001, max - min)) * 100)));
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
    const sizePct = clampPct(selItem.scale, 0.75, 1.50);
    const opPct = clampPct(this.opacity, 0.20, 1.00);

    const padsHtml = ACTION_KEYS.map((key) => {
      const cfg = this.layout[key];
      const isSelected = key === this.selectedAction && !this.previewOnly;
      const { w, h } = getControlDims(key, cfg.scale);
      const kindCls =
        key === 'joystick' ? 'cust-pad-joystick' :
        key === 'weapon' ? 'cust-pad-png cust-pad-arma' :
        key === 'nexo' ? 'cust-pad-png cust-pad-nexo' :
        key === 'interact' ? 'cust-pad-png cust-pad-int' :
        key === 'dash' ? 'cust-pad-png cust-pad-dash' :
        key === 'shoot' ? 'cust-pad-png cust-pad-tiro' :
        'cust-pad-png cust-pad-pulo';

      const inner = key === 'joystick'
        ? '<span class="cust-joy-knob" aria-hidden="true"></span>'
        : `<span class="sr-only">${cfg.label}</span>`;

      const selTag = isSelected
        ? `<span class="cust-selected-ring" aria-hidden="true"><i>▲</i><i>▶</i><i>▼</i><i>◀</i></span><span class="cust-selected-tag">${cfg.label}</span>`
        : '';

      return `
        <button
          type="button"
          class="customizer-pad-btn ${kindCls} ${isSelected ? 'is-selected' : ''} key-${key}"
          data-cust-action="${key}"
          aria-label="${cfg.label}"
          style="left:${(cfg.xPct * 100).toFixed(2)}%;top:${(cfg.yPct * 100).toFixed(2)}%;width:${w}px;height:${h}px;opacity:${this.opacity}"
        >${inner}${selTag}</button>
      `;
    }).join('');

    containerEl.innerHTML = `
      <div id="touch-customizer-stage" class="touch-customizer-stage">
        <div class="customizer-grid-overlay" aria-hidden="true"></div>
        <div class="customizer-safe-frame" aria-hidden="true">
          <span class="customizer-safe-label">ÁREA SEGURA DE TOQUE</span>
        </div>

        <div class="customizer-toolbar bolt-holo-toolbar ${this.previewOnly ? 'is-collapsed' : ''}">
          <div class="customizer-header-row">
            <div class="customizer-title-wrap">
              <span class="customizer-title-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.1 7.1 0 0 0-1.63-.94l-.36-2.54a.5.5 0 0 0-.49-.42h-3.84a.5.5 0 0 0-.49.42l-.36 2.54c-.58.23-1.12.54-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.5.4 1.05.72 1.63.94l.36 2.54a.5.5 0 0 0 .49.42h3.84a.5.5 0 0 0 .49-.42l.36-2.54c.58-.23 1.12-.54 1.63-.94l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2Z"/>
                </svg>
              </span>
              <div>
                <strong class="customizer-title-main">CUSTOMIZAÇÃO DE BOTÕES TOUCH</strong>
                <div class="customizer-title-sub">Arraste qualquer controle na tela · Ajuste tamanho e opacidade</div>
              </div>
            </div>
            <div class="customizer-top-actions">
              <button id="cust-preview-toggle" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-chamfer-sm" type="button">
                ${this.previewOnly ? '✎ VOLTAR À EDIÇÃO' : '👁 PRÉ-VISUALIZAR'}
              </button>
              <button id="cust-reset-all" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-chamfer-sm" type="button">RESTAURAR PADRÕES</button>
              <button id="cust-cancel" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-chamfer-sm" type="button">◀ CANCELAR</button>
              <button id="cust-save" class="bolt-chamfer-btn bolt-chamfer-emerald bolt-chamfer-sm" type="button">✓ SALVAR E APLICAR</button>
            </div>
          </div>

          ${this.previewOnly ? '' : `
            <div class="customizer-controls-row">
              <div class="customizer-slider-group">
                <span id="cust-size-label" class="bolt-row-label">Tamanho (${selItem.label})</span>
                <input id="cust-size-slider" class="bolt-neon-slider" type="range" min="0.75" max="1.50" step="0.05" value="${selItem.scale}" style="--fill-pct:${sizePct}%" />
                <span id="cust-size-val" class="bolt-row-val hud-mono">${Math.round(selItem.scale * 100)}%</span>
              </div>

              <div class="customizer-slider-group">
                <span id="cust-opacity-label" class="bolt-row-label">Opacidade</span>
                <input id="cust-opacity-slider" class="bolt-neon-slider" type="range" min="0.20" max="1.00" step="0.02" value="${this.opacity}" style="--fill-pct:${opPct}%" />
                <span id="cust-opacity-val" class="bolt-row-val hud-mono">${Math.round(this.opacity * 100)}%</span>
              </div>

              <div class="customizer-reset-btns">
                <button id="cust-reset-pos" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-chamfer-xs" type="button">RESTAURAR POSIÇÕES</button>
                <button id="cust-reset-size" class="bolt-chamfer-btn bolt-chamfer-ghost bolt-chamfer-xs" type="button">RESTAURAR TAMANHOS</button>
              </div>
            </div>
          `}
        </div>

        <div class="customizer-pads-canvas">
          ${padsHtml}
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
      sizeSlider.style.setProperty('--fill-pct', `${clampPct(val, 0.75, 1.50)}%`);
      const valEl = document.getElementById('cust-size-val');
      if (valEl) valEl.textContent = `${Math.round(val * 100)}%`;
      const btn = this._stageEl?.querySelector(`[data-cust-action="${this.selectedAction}"]`);
      if (btn) {
        const { w, h } = getControlDims(this.selectedAction, val);
        btn.style.width = `${w}px`;
        btn.style.height = `${h}px`;
      }
    });

    const opSlider = document.getElementById('cust-opacity-slider');
    opSlider?.addEventListener('input', () => {
      this.opacity = parseFloat(opSlider.value);
      opSlider.style.setProperty('--fill-pct', `${clampPct(this.opacity, 0.20, 1.00)}%`);
      const valEl = document.getElementById('cust-opacity-val');
      if (valEl) valEl.textContent = `${Math.round(this.opacity * 100)}%`;
      this._stageEl?.querySelectorAll('[data-cust-action]').forEach((b) => {
        b.style.opacity = String(this.opacity);
      });
    });

    document.getElementById('cust-reset-all')?.addEventListener('click', () => {
      this.layout = cloneDefaultLayout();
      this.opacity = 0.64;
      this._render(containerEl);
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

    try { btnEl.setPointerCapture?.(e.pointerId); } catch (_) { console.warn('[TouchCustomizer] Falha tratada:', _?.message || _); }

    const onMove = (ev) => {
      const dxPct = (ev.clientX - startX) / Math.max(1, rect.width);
      const dyPct = (ev.clientY - startY) / Math.max(1, rect.height);
      const maxX = key === 'joystick' ? 0.80 : 0.90;
      const maxY = key === 'joystick' ? 0.78 : 0.86;
      const nextX = Math.max(0.015, Math.min(maxX, origXPct + dxPct));
      const nextY = Math.max(0.24, Math.min(maxY, origYPct + dyPct));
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
    const minDist = 0.08;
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
            a.xPct = Math.max(0.015, Math.min(0.90, a.xPct - nx * push));
            a.yPct = Math.max(0.24, Math.min(0.86, a.yPct - ny * push));
            b.xPct = Math.max(0.015, Math.min(0.90, b.xPct + nx * push));
            b.yPct = Math.max(0.24, Math.min(0.86, b.yPct + ny * push));
          }
        }
      }
    }
  }
}
