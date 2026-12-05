import { renderUiIcon } from './MenuVisuals.js';

/**
 * Central de Notificações 32-Bit — BOLT · AVENTURA (`1.0.0-rc95`).
 * Enfileira avisos discretos de Conquistas, Skins, Fragmentos, Relíquias e Registros.
 */
export class NotificationCenter {
  constructor({ onCue = null } = {}) {
    this.queue = [];
    this.active = null;
    this._timer = null;
    this.onCue = onCue;
  }

  enqueue({ kind = 'discovery', icon = 'star', title = 'Novidade Desbloqueada', body = '', color = '#00e5ff', durationMs = 2800 } = {}) {
    this.queue.push({ kind, icon, title, body, color, durationMs });
    if (!this.active) this._showNext();
    return this.queue.length + (this.active ? 1 : 0);
  }

  clear() {
    this.queue = [];
    this.active = null;
    if (this._timer) clearTimeout(this._timer);
    this._timer = null;
    if (typeof document !== 'undefined') {
      document.getElementById('bolt-notif-banner')?.remove();
    }
  }

  _showNext() {
    if (!this.queue.length) {
      this.active = null;
      return;
    }
    this.active = this.queue.shift();
    this.onCue?.('unlock');

    if (typeof document !== 'undefined' && document.body) {
      let el = document.getElementById('bolt-notif-banner');
      if (!el) {
        el = document.createElement('div');
        el.id = 'bolt-notif-banner';
        el.className = 'bolt-notif-banner';
        el.setAttribute('role', 'status');
        el.setAttribute('aria-live', 'polite');
        document.body.appendChild(el);
      }
      el.style.setProperty('--notif-col', this.active.color);
      el.innerHTML = `
        <div class="bolt-notif-ico">${renderUiIcon(this.active.icon, 22)}</div>
        <div class="bolt-notif-copy">
          <div class="bolt-notif-title">${this.active.title}</div>
          ${this.active.body ? `<div class="bolt-notif-body">${this.active.body}</div>` : ''}
        </div>
      `;
      el.classList.add('is-visible');
    }

    if (this._timer) clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      if (typeof document !== 'undefined') {
        document.getElementById('bolt-notif-banner')?.classList.remove('is-visible');
      }
      this.active = null;
      this._showNext();
    }, this.active.durationMs);
  }
}
