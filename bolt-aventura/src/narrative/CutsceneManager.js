export class CutsceneManager {
  constructor({ layerEl, titleEl, counterEl, canvasEl, captionEl, nextBtn, skipBtn, assets = null, audio = null }) {
    this.layerEl = layerEl;
    this.titleEl = titleEl;
    this.counterEl = counterEl;
    this.canvasEl = canvasEl;
    this.captionEl = captionEl;
    this.nextBtn = nextBtn;
    this.skipBtn = skipBtn;
    this.assets = assets;
    this.audio = audio;
    this.active = false;
    this.scene = null;
    this.index = 0;
    this._resolve = null;
    this._rafId = null;
    this._panelStartMs = 0;
    this._captionFullyShown = false;
    this._boundKey = this._onKeyDown.bind(this);
    this._boundFrame = this._animatePanel.bind(this);

    this.nextBtn?.addEventListener('click', () => this.advance());
    this.skipBtn?.addEventListener('click', () => this.finish());
  }

  async play(cutsceneDef) {
    if (!cutsceneDef || !cutsceneDef.panels?.length) return;
    await this.assets?.loadCutsceneArt?.(cutsceneDef.id);
    this.active = true;
    this.scene = cutsceneDef;
    this.index = 0;
    this.layerEl?.classList.remove('hidden');
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this._boundKey);
    }
    this._beginPanel();
    return new Promise((resolve) => {
      this._resolve = resolve;
    });
  }

  advance() {
    if (!this.active) return;
    // First tap completes typewriter text immediately; second tap advances panel
    const panel = this.scene.panels[this.index];
    if (!this._captionFullyShown && this.captionEl && panel) {
      this._captionFullyShown = true;
      this.captionEl.textContent = panel.caption;
      return;
    }

    this.audio?.playSfx?.('ui');
    this.index++;
    if (this.index >= this.scene.panels.length) {
      this.finish();
    } else {
      this._beginPanel();
    }
  }

  finish() {
    if (!this.active) return;
    this.active = false;
    if (this._rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    this.layerEl?.classList.add('hidden');
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this._boundKey);
    }
    const cb = this._resolve;
    this._resolve = null;
    cb?.();
  }

  _onKeyDown(e) {
    if (!this.active) return;
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowRight') {
      e.preventDefault();
      this.advance();
    } else if (e.code === 'Escape') {
      e.preventDefault();
      this.finish();
    }
  }

  _beginPanel() {
    const panel = this.scene.panels[this.index];
    this._panelStartMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    this._captionFullyShown = false;

    if (this.titleEl) this.titleEl.textContent = this.scene.title;
    if (this.counterEl) this.counterEl.textContent = `${this.index + 1} / ${this.scene.panels.length}`;
    if (this.captionEl) this.captionEl.textContent = '';
    if (this.nextBtn) {
      this.nextBtn.textContent = this.index === this.scene.panels.length - 1 ? 'Iniciar ▶' : 'Próximo ▶';
    }

    this._renderFrame(0);
    if (typeof requestAnimationFrame === 'function' && this._rafId === null) {
      this._rafId = requestAnimationFrame(this._boundFrame);
    } else if (typeof requestAnimationFrame !== 'function') {
      this._captionFullyShown = true;
      if (this.captionEl) this.captionEl.textContent = panel.caption;
    }
  }

  _animatePanel(now) {
    if (!this.active) {
      this._rafId = null;
      return;
    }
    const elapsedSec = Math.max(0, (now - this._panelStartMs) / 1000);
    this._renderFrame(elapsedSec);

    const panel = this.scene.panels[this.index];
    if (!this._captionFullyShown && this.captionEl && panel) {
      const chars = Math.min(panel.caption.length, Math.floor(elapsedSec * 46));
      this.captionEl.textContent = panel.caption.slice(0, chars);
      if (chars >= panel.caption.length) this._captionFullyShown = true;
    }

    this._rafId = requestAnimationFrame(this._boundFrame);
  }

  _renderFrame(elapsedSec) {
    if (!this.canvasEl) return;
    const ctx = this.canvasEl.getContext('2d');
    if (!ctx) return;
    const w = this.canvasEl.width;
    const h = this.canvasEl.height;
    const panel = this.scene.panels[this.index];
    const artKey = `cutscene_${this.scene.id}_${this.index}`;
    const img = this.assets?.get?.(artKey);

    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = false;
    ctx.save();

    // Subtle cinematic Ken Burns pan & slow zoom (1.0 -> 1.07 over 6 seconds)
    const progress = Math.min(1, elapsedSec / 6.0);
    const zoom = 1.0 + progress * 0.07;
    const panX = (this.index % 2 === 0 ? -1 : 1) * progress * 14;

    if (img) {
      ctx.translate(w * 0.5 + panX, h * 0.5);
      ctx.scale(zoom, zoom);
      ctx.drawImage(img, -w * 0.5, -h * 0.5, w, h);
    } else {
      const [c0, c1, c2] = panel.palette;
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, c0);
      grad.addColorStop(1, c1);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, 36 * zoom, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Floating atmospheric cinematic sparks
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    for (let i = 0; i < 14; i++) {
      const sx = ((i * 73 + elapsedSec * 16) % w);
      const sy = ((i * 41 - elapsedSec * 12) % h + h) % h;
      ctx.fillRect(sx, sy, 2, 2);
    }

    // Soft cinematic letterbox bars + fade-in transition
    ctx.fillStyle = 'rgba(4, 7, 15, 0.85)';
    ctx.fillRect(0, 0, w, 10);
    ctx.fillRect(0, h - 10, w, 10);

    if (elapsedSec < 0.35) {
      ctx.fillStyle = `rgba(3, 6, 12, ${1 - elapsedSec / 0.35})`;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }
}
