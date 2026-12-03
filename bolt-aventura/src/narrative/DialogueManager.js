export class DialogueManager {
  constructor({ layerEl, speakerEl, tagEl, textEl, nextBtn, skipBtn, onOpen = null, onClose = null }) {
    this.layerEl = layerEl; this.speakerEl = speakerEl; this.tagEl = tagEl; this.textEl = textEl;
    this.nextBtn = nextBtn; this.skipBtn = skipBtn; this.onOpen = onOpen; this.onClose = onClose;
    this.active = false; this.queue = []; this.index = 0; this._resolve = null;
    this.nextBtn?.addEventListener('click', () => this.advance());
    this.skipBtn?.addEventListener('click', () => this.finish());
  }
  open({ speaker = 'NEXO', status = 'PROVISIONAL', lines = [] }) {
    if (!lines.length) return Promise.resolve();
    this.active = true; this.speaker = speaker; this.status = status; this.queue = lines; this.index = 0;
    this.onOpen?.(); this._renderCurrent(); this.layerEl?.classList.remove('hidden');
    return new Promise((resolve) => { this._resolve = resolve; });
  }
  advance() { if (!this.active) return; this.index++; if (this.index >= this.queue.length) this.finish(); else this._renderCurrent(); }
  finish() { if (!this.active) return; this.active = false; this.layerEl?.classList.add('hidden'); const cb = this._resolve; this._resolve = null; this.onClose?.(); cb?.(); }
  _renderCurrent() {
    const total = this.queue.length || 1, step = Math.min(total, this.index + 1);
    if (this.speakerEl) this.speakerEl.textContent = this.speaker;
    if (this.tagEl) this.tagEl.textContent = `${this.status === 'CANON' ? 'HISTÓRIA' : 'NEXO · TRANSMISSÃO'} · ${step}/${total}`;
    if (this.textEl) this.textEl.textContent = this.queue[this.index];
    if (this.nextBtn) this.nextBtn.textContent = step >= total ? 'Concluir ✓' : 'Continuar ▶';
  }
}
