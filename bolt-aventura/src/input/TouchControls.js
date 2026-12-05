export const DEFAULT_TOUCH_LAYOUT = Object.freeze({
  joystick: { xPct: 0.025, yPct: 0.64, scale: 1.0, label: 'Analógico Virtual' },
  weapon:   { xPct: 0.725, yPct: 0.62, scale: 1.0, label: 'Trocar Arma (ARMA)' },
  nexo:     { xPct: 0.815, yPct: 0.62, scale: 1.0, label: 'Pulso NEXO (NEXO)' },
  interact: { xPct: 0.905, yPct: 0.62, scale: 1.0, label: 'Interagir (INT)' },
  dash:     { xPct: 0.695, yPct: 0.78, scale: 1.0, label: 'Dash (DASH)' },
  shoot:    { xPct: 0.795, yPct: 0.78, scale: 1.0, label: 'Atirar (TIRO)' },
  jump:     { xPct: 0.895, yPct: 0.76, scale: 1.0, label: 'Saltar (PULO)' }
});

export class TouchControls {
  constructor({ container, inputManager, deadzone = 0.14, maxRadiusPx = 42 }) {
    this.container = container;
    this.input = inputManager;
    this.deadzone = Math.max(0.05, Math.min(0.4, Number(deadzone) || 0.14));
    this.maxRadiusPx = Math.max(24, Number(maxRadiusPx) || 42);

    this._pointerToAction = new Map();
    this._actionCounts = new Map();
    this._actionButtons = new Map();
    this._bound = {};
    this._attached = false;
    this._customLayout = null;
    this._baseScale = 1.0;

    // Virtual Analog Joystick state (isolated pointerId so second finger cannot steal control)
    this._joyZoneEl = null;
    this._joyBaseEl = null;
    this._joyKnobEl = null;
    this._joyDirEl = null;
    this._joyPointerId = null;
    this._joyOriginX = 0;
    this._joyOriginY = 0;
    this._joyAxisX = 0;
  }

  get analogAxisX() {
    return this._joyAxisX;
  }

  attach() {
    if (this._attached || !this.container) return;
    const buttons = this.container.querySelectorAll('[data-action]');
    for (const btn of buttons) {
      const action = btn.getAttribute('data-action');
      this._actionButtons.set(action, btn);
    }

    this._joyZoneEl = this.container.querySelector('#touch-joystick-zone') || null;
    this._joyBaseEl = this.container.querySelector('#touch-joystick-base') || null;
    this._joyKnobEl = this.container.querySelector('#touch-joystick-knob') || null;
    this._joyDirEl = this.container.querySelector('#touch-joystick-dir') || null;

    this._bound.down = (e) => {
      const pid = e.pointerId;

      // 1. Virtual Analog Joystick (large touch area in bottom-left corner)
      const joyZone = e.target.closest?.('#touch-joystick-zone');
      if (joyZone) {
        e.preventDefault();
        // Do NOT allow a second finger to steal an already-active joystick
        if (this._joyPointerId !== null && this._joyPointerId !== pid) return;
        this._joyPointerId = pid;
        try {
          joyZone.setPointerCapture?.(pid);
        } catch (_) { console.warn('[TouchControls] Falha tratada:', _?.message || _); }

        const rect = this._joyBaseEl?.getBoundingClientRect?.() || joyZone.getBoundingClientRect?.();
        if (rect && rect.width > 0) {
          this._joyOriginX = rect.left + rect.width * 0.5;
          this._joyOriginY = rect.top + rect.height * 0.5;
        } else {
          this._joyOriginX = e.clientX || 0;
          this._joyOriginY = e.clientY || 0;
        }
        this._joyZoneEl?.classList?.add('is-active');
        this._updateJoystickFromCoords(e.clientX, e.clientY);
        return;
      }

      // 2. Action buttons (Jump, Shoot, Dash, Weapon, NEXO, Interact — full multitouch)
      const btn = e.target.closest?.('[data-action]');
      if (!btn) return;
      e.preventDefault();
      const action = btn.getAttribute('data-action');
      if (this._pointerToAction.has(pid)) {
        this._releasePointer(pid);
      }
      try {
        btn.setPointerCapture?.(pid);
      } catch (_) { console.warn('[TouchControls] Falha tratada:', _?.message || _); }
      this._pointerToAction.set(pid, action);
      this._incrementAction(action);
    };

    this._bound.move = (e) => {
      if (this._joyPointerId !== null && e.pointerId === this._joyPointerId) {
        e.preventDefault?.();
        this._updateJoystickFromCoords(e.clientX, e.clientY);
      }
    };

    this._bound.up = (e) => {
      if (this._joyPointerId !== null && e.pointerId === this._joyPointerId) {
        e.preventDefault?.();
        this._resetJoystick();
        return;
      }
      if (this._pointerToAction.has(e.pointerId)) {
        e.preventDefault?.();
        this._releasePointer(e.pointerId);
      }
    };

    this._bound.cancel = (e) => {
      if (this._joyPointerId !== null && e.pointerId === this._joyPointerId) {
        this._resetJoystick();
        return;
      }
      if (this._pointerToAction.has(e.pointerId)) {
        this._releasePointer(e.pointerId);
      }
    };

    this._bound.blur = () => this.resetAll();
    this._bound.visibility = () => {
      if (typeof document !== 'undefined' && document.hidden) this.resetAll();
    };
    this._bound.contextmenu = (e) => e.preventDefault();

    this.container.addEventListener('pointerdown', this._bound.down, { passive: false });
    this.container.addEventListener('pointermove', this._bound.move, { passive: false });
    this.container.addEventListener('pointerup', this._bound.up, { passive: false });
    this.container.addEventListener('pointercancel', this._bound.cancel);
    this.container.addEventListener('lostpointercapture', this._bound.cancel);
    this.container.addEventListener('contextmenu', this._bound.contextmenu);
    if (typeof window !== 'undefined') {
      window.addEventListener('pointermove', this._bound.move, { passive: false });
      window.addEventListener('pointerup', this._bound.up);
      window.addEventListener('pointercancel', this._bound.cancel);
      window.addEventListener('blur', this._bound.blur);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._bound.visibility);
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
      window.removeEventListener('pointermove', this._bound.move);
      window.removeEventListener('pointerup', this._bound.up);
      window.removeEventListener('pointercancel', this._bound.cancel);
      window.removeEventListener('blur', this._bound.blur);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._bound.visibility);
    }
    this.resetAll();
    this._attached = false;
  }

  _updateJoystickFromCoords(clientX, clientY) {
    const dx = (Number(clientX) || 0) - this._joyOriginX;
    const dy = (Number(clientY) || 0) - this._joyOriginY;
    const baseRect = this._joyBaseEl?.getBoundingClientRect?.();
    const visualRadius = baseRect && baseRect.width > 40
      ? Math.max(26, baseRect.width * 0.30)
      : this.maxRadiusPx * Math.max(0.75, this._baseScale);
    const radius = visualRadius;
    const dist = Math.hypot(dx, dy);
    const clampedDist = Math.min(radius, dist);
    const angle = dist > 0.001 ? Math.atan2(dy, dx) : 0;
    const kx = Math.cos(angle) * clampedDist;
    const ky = Math.sin(angle) * clampedDist * 0.72;

    const rawX = radius > 0 ? Math.max(-1, Math.min(1, dx / radius)) : 0;
    let axisX = 0;
    if (Math.abs(rawX) > this.deadzone) {
      const norm = (Math.abs(rawX) - this.deadzone) / (1 - this.deadzone);
      axisX = Math.sign(rawX) * Math.min(1, norm);
    }
    this._joyAxisX = axisX;
    this.input?.setAnalogAxis?.('touch_joystick', axisX);
    const rawY = radius > 0 ? Math.max(-1, Math.min(1, dy / radius)) : 0;
    this.input?.setSourceAction?.('touch_joystick', 'down', rawY > 0.62);

    if (this._joyKnobEl?.style) {
      this._joyKnobEl.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0)`;
    }
    if (this._joyZoneEl?.classList) {
      this._joyZoneEl.classList.toggle('dir-left', axisX < -0.05);
      this._joyZoneEl.classList.toggle('dir-right', axisX > 0.05);
      this._joyZoneEl.classList.toggle('dir-up', rawY < -0.45);
      this._joyZoneEl.classList.toggle('dir-down', rawY > 0.45);
    }
    if (this._joyDirEl) {
      this._joyDirEl.textContent = axisX < -0.05 ? '◀' : (axisX > 0.05 ? '▶' : '•');
    }
  }

  _resetJoystick() {
    this._joyPointerId = null;
    this._joyAxisX = 0;
    this.input?.setAnalogAxis?.('touch_joystick', 0);
    this.input?.setSourceAction?.('touch_joystick', 'down', false);
    if (this._joyKnobEl?.style) {
      this._joyKnobEl.style.transform = 'translate3d(0px, 0px, 0)';
    }
    if (this._joyZoneEl?.classList) {
      this._joyZoneEl.classList.remove('is-active', 'dir-left', 'dir-right', 'dir-up', 'dir-down');
    }
    if (this._joyDirEl) {
      this._joyDirEl.textContent = '•';
    }
  }

  applyVisualSettings({ scale = 1, opacity = 0.64, leftHanded = false, customLayout = null, deadzone = null }) {
    this._baseScale = Number(scale) || 1;
    if (deadzone !== null && Number.isFinite(Number(deadzone))) {
      this.deadzone = Math.max(0.05, Math.min(0.4, Number(deadzone)));
    }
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
    if (this._joyZoneEl?.classList) {
      this._joyZoneEl.classList.toggle('tutorial-highlight', activeSet.has('left') || activeSet.has('right'));
    }
  }

  _applyButtonLayout() {
    if (!this.container) return;

    // Aplica posição/escala customizada ao Analógico Virtual Circular
    const joyZone = this._joyZoneEl || this.container.querySelector?.('#touch-joystick-zone');
    if (joyZone?.style) {
      const joyEntry = this._customLayout?.joystick;
      if (joyEntry && typeof joyEntry.xPct === 'number' && typeof joyEntry.yPct === 'number') {
        const joyScale = Number(joyEntry.scale) || 1.0;
        joyZone.style.position = 'fixed';
        joyZone.style.left = `${Math.max(0.5, Math.min(82, joyEntry.xPct * 100)).toFixed(2)}%`;
        joyZone.style.top = `${Math.max(12, Math.min(80, joyEntry.yPct * 100)).toFixed(2)}%`;
        joyZone.style.right = 'auto';
        joyZone.style.bottom = 'auto';
        joyZone.style.transform = `scale(${joyScale.toFixed(2)})`;
        joyZone.style.transformOrigin = 'center center';
      } else {
        joyZone.style.position = '';
        joyZone.style.left = '';
        joyZone.style.top = '';
        joyZone.style.right = '';
        joyZone.style.bottom = '';
        joyZone.style.transform = '';
        joyZone.style.transformOrigin = '';
      }
    }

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
        btn.style.top = `${Math.max(8, Math.min(88, entry.yPct * 100)).toFixed(2)}%`;
        btn.style.right = 'auto';
        btn.style.bottom = 'auto';
        btn.style.transform = `scale(${(this._baseScale * indScale).toFixed(2)})`;
        btn.style.transformOrigin = 'center center';
      } else {
        btn.style.position = '';
        btn.style.left = '';
        btn.style.top = '';
        btn.style.right = '';
        btn.style.bottom = '';
        btn.style.transform = '';
        btn.style.transformOrigin = '';
      }
    }
  }

  resetAll() {
    this._resetJoystick();
    for (const action of this._actionCounts.keys()) {
      this.input.setSourceAction('touch', action, false);
      const btn = this._actionButtons.get(action);
      btn?.classList.remove('active');
    }
    this._pointerToAction.clear();
    this._actionCounts.clear();
  }

  _incrementAction(action) {
    const next = (this._actionCounts.get(action) || 0) + 1;
    this._actionCounts.set(action, next);
    if (next === 1) {
      this.input.setSourceAction('touch', action, true);
      this._actionButtons.get(action)?.classList.add('active');
    }
  }

  _decrementAction(action) {
    const next = Math.max(0, (this._actionCounts.get(action) || 0) - 1);
    if (next === 0) {
      this._actionCounts.delete(action);
      this.input.setSourceAction('touch', action, false);
      this._actionButtons.get(action)?.classList.remove('active');
    } else {
      this._actionCounts.set(action, next);
    }
  }

  _releasePointer(pointerId) {
    const action = this._pointerToAction.get(pointerId);
    if (!action) return;
    this._pointerToAction.delete(pointerId);
    this._decrementAction(action);
  }
}
