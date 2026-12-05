import { MENU_TRANSITIONS } from './MenuTransitions.js';

/**
 * Navegador Centralizado de Menus — BOLT · AVENTURA (`1.0.0-rc95`).
 * Controla pilha de rotas, retorno à tela anterior, bloqueio anti-duplo-clique
 * durante transições e restauração de foco para toque/teclado.
 */
export class MenuNavigator {
  constructor({ onCue = null } = {}) {
    this.stack = [];
    this.onCue = onCue;
    this._lockedUntil = 0;
  }

  isLocked() {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return now < this._lockedUntil;
  }

  lockFor(ms = 180) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    this._lockedUntil = Math.max(this._lockedUntil, now + ms);
  }

  current() {
    return this.stack.length ? this.stack[this.stack.length - 1] : null;
  }

  canGoBack() {
    return this.stack.length > 1;
  }

  reset(routeId = 'main_menu', renderFn = null, transition = MENU_TRANSITIONS.DIMENSIONAL_DISSOLVE) {
    this.stack = [{ routeId, renderFn, transition }];
  }

  push(routeId, renderFn, { transition = MENU_TRANSITIONS.PANEL_SLIDE, cue = 'confirm' } = {}) {
    if (this.isLocked()) return false;
    this.lockFor(170);
    const cur = this.current();
    if (!cur || cur.routeId !== routeId) {
      this.stack.push({ routeId, renderFn, transition });
      if (this.stack.length > 16) this.stack.shift();
    } else {
      cur.renderFn = renderFn;
    }
    this.onCue?.(cue);
    if (typeof renderFn === 'function') renderFn();
    return true;
  }

  back(fallbackFn = null) {
    if (this.isLocked()) return false;
    this.lockFor(160);
    this.onCue?.('back');
    if (this.stack.length > 1) {
      this.stack.pop();
      const prev = this.current();
      if (prev && typeof prev.renderFn === 'function') {
        prev.renderFn();
        return true;
      }
    }
    if (typeof fallbackFn === 'function') {
      fallbackFn();
      return true;
    }
    return false;
  }
}
