const DIR_ACTIONS = new Set(['left', 'right']);

export const DEFAULT_TOUCH_LAYOUT = Object.freeze({
  left:     { xPct: 0.032, yPct: 0.77, scale: 1.0, label: 'Esquerda (◀)' },
  right:    { xPct: 0.132, yPct: 0.77, scale: 1.0, label: 'Direita (▶)' },
  weapon:   { xPct: 0.725, yPct: 0.62, scale: 1.0, label: 'Trocar Arma (ARMA)' },
  nexo:     { xPct: 0.815, yPct: 0.62, scale: 1.0, label: 'Pulso NEXO (NEXO)' },
  interact: { xPct: 0.905, yPct: 0.62, scale: 1.0, label: 'Interagir (INT)' },
  dash:     { xPct: 0.695, yPct: 0.78, scale: 1.0, label: 'Dash (DASH)' },
  shoot:    { xPct: 0.795, yPct: 0.78, scale: 1.0, label: 'Atirar (TIRO)' },
  jump:     { xPct: 0.895, yPct: 0.76, scale: 1.0, label: 'Saltar (PULO)' }
});

export class TouchControls {
  constructor({ container, inputManager }) {
    this.container = container;
    this.input = inputManager;
    this._pointerToAction = new Map();
    this._actionCounts = new Map();
    this._actionButtons = new Map();
    this._bound = {};
    this._attached = false;
    this._customLayout = null;
    this._baseScale = 1.0;
  }

  attach() {
    if (this._attached || !this.container) return;
    const buttons = this.container.querySelectorAll('[data-action]');
    for (const btn of buttons) {
      const action = btn.getAttribute('data-action');
      this._actionButtons.set(action, btn);
    }

    this._bound.down = (e) => {
      const btn = e.target.closest?.('[data-action]');
      if (!btn) return;
      e.preventDefault();
      const action = btn.getAttribute('data-action');
      const pid = e.pointerId;
      if (this._pointerToAction.has(pid)) {
        this._releasePointer(pid);
      }
      if (!DIR_ACTIONS.has(action)) {
        try {
          btn.setPointerCapture?.(pid);
        } catch (_) {}
      }
      this._pointerToAction.set(pid, action);
      this._incrementAction(action);
    };

    this._bound.move = (e) => {
      const currentAction = this._pointerToAction.get(e.pointerId);
      if (!currentAction || !DIR_ACTIONS.has(currentAction)) return;
      const hitEl = typeof document !== 'undefined' && document.elementFromPoint
        ? document.elementFromPoint(e.clientX, e.clientY)
        : null;
      const targetBtn = hitEl?.closest?.('[data-action]');
      const nextAction = targetBtn?.getAttribute('data-action');
      if (nextAction && DIR_ACTIONS.has(nextAction) && nextAction !== currentAction) {
        this._switchPointerAction(e.pointerId, nextAction);
      }
    };

    this._bound.up = (e) => {
      if (this._pointerToAction.has(e.pointerId)) {
        e.preventDefault();
        this._releasePointer(e.pointerId);
      }
    };

    this._bound.cancel = (e) => {
      if (this._pointerToAction.has(e.pointerId)) {
        this._releasePointer(e.pointerId);
      }
    };
    this._bound.contextmenu = (e) => e.preventDefault();

    this.container.addEventListener('pointerdown', this._bound.down, { passive: false });
    this.container.addEventListener('pointermove', this._bound.move, { passive: true });
    this.container.addEventListener('pointerup', this._bound.up, { passive: false });
    this.container.addEventListener('pointercancel', this._bound.cancel);
    this.container.addEventListener('lostpointercapture', this._bound.cancel);
    this.container.addEventListener('contextmenu', this._bound.contextmenu);
    if (typeof window !== 'undefined') {
      window.addEventListener('pointerup', this._bound.up);
      window.addEventListener('pointercancel', this._bound.cancel);
    }
    this._attached = true;
    this._applyButtonLayout();
  }

  detach() {
    if (!this._attached || !this.container) return;
    this.container.removeEventListener('pointerdown', this._bound.down);
    this.container.removeEventListener('pointermove', this._bound.move);
    this.container.removeEventListener('pointerup', this._bound.up);
    this.container.removeEventListener('pointercancel', this._bound.cancel);
    this.container.removeEventListener('lostpointercapture', this._bound.cancel);
    this.container.removeEventListener('contextmenu', this._bound.contextmenu);
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointerup', this._bound.up);
      window.removeEventListener('pointercancel', this._bound.cancel);
    }
    this.resetAll();
    this._attached = false;
  }

  applyVisualSettings({ scale = 1, opacity = 0.64, leftHanded = false, customLayout = null }) {
    this._baseScale = Number(scale) || 1;
    this._customLayout = customLayout && typeof customLayout === 'object' ? customLayout : null;
    if (!this.container) return;
    this.container.style.setProperty('--touch-scale', String(this._baseScale));
    this.container.style.setProperty('--touch-opacity', String(opacity));
    this.container.classList.toggle('left-handed', Boolean(leftHanded));
    this.container.classList.toggle('has-custom-layout', Boolean(this._customLayout));
    this._applyButtonLayout();
  }

  setHighlightedActions(actions = []) {
    const activeSet = new Set(actions || []);
    for (const [action, btn] of this._actionButtons.entries()) {
      btn.classList.toggle('tutorial-highlight', activeSet.has(action));
    }
  }

  _applyButtonLayout() {
    if (!this.container) return;
    const buttons = this._actionButtons.size
      ? [...this._actionButtons.entries()]
      : [...this.container.querySelectorAll('[data-action]')].map((b) => [b.getAttribute('data-action'), b]);

    for (const [action, btn] of buttons) {
      if (!btn?.style) continue;
      const entry = this._customLayout?.[action];
      if (entry && typeof entry.xPct === 'number' && typeof entry.yPct === 'number') {
        const indScale = Number(entry.scale) || 1.0;
        btn.style.position = 'fixed';
        btn.style.left = `${Math.max(1, Math.min(92, entry.xPct * 100)).toFixed(2)}%`;
        btn.style.top = `${Math.max(10, Math.min(90, entry.yPct * 100)).toFixed(2)}%`;
        btn.style.setProperty('--btn-custom-scale', String(indScale));
      } else {
        btn.style.position = '';
        btn.style.left = '';
        btn.style.top = '';
        btn.style.removeProperty('--btn-custom-scale');
      }
    }
  }

  resetAll() {
    for (const pid of [...this._pointerToAction.keys()]) {
      this._releasePointer(pid);
    }
    this._pointerToAction.clear();
    this._actionCounts.clear();
    for (const btn of this._actionButtons.values()) {
      btn.classList.remove('is-pressed');
    }
  }

  _switchPointerAction(pointerId, newAction) {
    const oldAction = this._pointerToAction.get(pointerId);
    if (!oldAction || oldAction === newAction) return;
    this._pointerToAction.set(pointerId, newAction);
    this._decrementAction(oldAction);
    this._incrementAction(newAction);
  }

  _incrementAction(action) {
    const next = (this._actionCounts.get(action) || 0) + 1;
    this._actionCounts.set(action, next);
    if (next === 1) {
      this._actionButtons.get(action)?.classList.add('is-pressed');
      this.input.setSourceAction('touch', action, true);
    }
  }

  _decrementAction(action) {
    const next = Math.max(0, (this._actionCounts.get(action) || 1) - 1);
    this._actionCounts.set(action, next);
    if (next === 0) {
      this._actionButtons.get(action)?.classList.remove('is-pressed');
      this.input.setSourceAction('touch', action, false);
    }
  }

  _releasePointer(pointerId) {
    const action = this._pointerToAction.get(pointerId);
    if (!action) return;
    this._pointerToAction.delete(pointerId);
    this._decrementAction(action);
  }
}
