export class DialogueManager {
  constructor({ layerEl, speakerEl, tagEl, textEl, nextBtn, skipBtn, onClose }) {
    this.layerEl = layerEl;
    this.speakerEl = speakerEl;
    this.tagEl = tagEl;
    this.textEl = textEl;
    this.nextBtn = nextBtn;
    this.skipBtn = skipBtn;
    this.onClose = onClose;
    this.active = false;
    this.queue = [];
    this.index = 0;
    this._resolve = null;
    this._boundKey = this._onKeyDown.bind(this);

    this.nextBtn?.addEventListener('click', () => this.advance());
    this.skipBtn?.addEventListener('click', () => this.finish());
  }

  open({ speaker = 'NEXO', status = 'PROVISIONAL', lines = [] }) {
    if (!lines.length) return Promise.resolve();
    this.active = true;
    this.speaker = speaker;
    this.status = status;
    this.queue = lines;
    this.index = 0;
    this._renderCurrent();
    this.layerEl?.classList.remove('hidden');
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this._boundKey);
    }
    return new Promise((resolve) => {
      this._resolve = resolve;
    });
  }

  advance() {
    if (!this.active) return;
    this.index++;
    if (this.index >= this.queue.length) {
      this.finish();
    } else {
      this._renderCurrent();
    }
  }

  finish() {
    if (!this.active) return;
    this.active = false;
    this.layerEl?.classList.add('hidden');
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this._boundKey);
    }
    const cb = this._resolve;
    this._resolve = null;
    this.onClose?.();
    cb?.();
  }

  _onKeyDown(e) {
    if (!this.active) return;
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') {
      e.preventDefault();
      this.advance();
    } else if (e.code === 'Escape') {
      e.preventDefault();
      this.finish();
    }
  }

  _renderCurrent() {
    if (this.speakerEl) this.speakerEl.textContent = this.speaker;
    if (this.tagEl) this.tagEl.textContent = this.status === 'CANON' ? 'CANON' : 'DIÁLOGO PROVISÓRIO';
    if (this.textEl) this.textEl.textContent = this.queue[this.index];
  }
}
