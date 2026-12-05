export class CutsceneManager {
  constructor({
    layerEl,
    titleEl,
    counterEl,
    canvasEl,
    captionEl,
    speakerEl = null,
    portraitEl = null,
    nextBtn,
    skipBtn,
    assets = null,
    audio = null
  }) {
    this.layerEl = layerEl;
    this.titleEl = titleEl;
    this.counterEl = counterEl;
    this.canvasEl = canvasEl;
    this.captionEl = captionEl;
    this.speakerEl = speakerEl;
    this.portraitEl = portraitEl;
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
    this._boundFrame = this._animatePanel.bind(this);

    this.nextBtn?.addEventListener('click', () => this.advance());
    this.skipBtn?.addEventListener('click', () => this.finish());
  }

  async play(cutsceneDef) {
    if (!cutsceneDef || !cutsceneDef.panels?.length) return;
    const artKeys = [...new Set(cutsceneDef.panels.map((p) => p?.artKey).filter(Boolean))];
    await this.assets?.loadCutsceneArt?.(cutsceneDef.id, artKeys);
    this.active = true;
    this.scene = cutsceneDef;
    this.index = 0;
    this.layerEl?.classList.remove('hidden');
    this._beginPanel();
    return new Promise((resolve) => {
      this._resolve = resolve;
    });
  }

  advance() {
    if (!this.active) return;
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
    const finishedId = this.scene?.id || null;
    if (finishedId) {
      this.assets?.releaseCutsceneArt?.(finishedId);
    }
    const cb = this._resolve;
    this._resolve = null;
    cb?.();
  }

  _beginPanel() {
    const panel = this.scene.panels[this.index];
    this._panelStartMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    this._captionFullyShown = false;

    if (panel?.sfx) {
      this.audio?.playSfx?.(panel.sfx);
    }

    if (this.titleEl) this.titleEl.textContent = this.scene.title;
    if (this.counterEl) this.counterEl.textContent = `${this.index + 1} / ${this.scene.panels.length}`;
    if (this.speakerEl) {
      this.speakerEl.textContent = panel?.speaker || 'NEXO';
      this.speakerEl.classList.toggle('is-nexo', panel?.speaker === 'NEXO');
    }
    if (this.portraitEl) {
      const showNexo = Boolean(panel?.nexoPortrait);
      this.portraitEl.classList.toggle('hidden', !showNexo);
    }
    if (this.captionEl) this.captionEl.textContent = '';
    if (this.nextBtn) {
      const doneLabel = this.scene.finishLabel || (this.scene.id === 'opening' ? 'Iniciar Tutorial ▶' : 'Continuar ▶');
      this.nextBtn.textContent = this.index === this.scene.panels.length - 1 ? doneLabel : 'Próximo ▶';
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
      const chars = Math.min(panel.caption.length, Math.floor(elapsedSec * 42));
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
    const artKey = panel.artKey || `cutscene_${this.scene.id}_${this.index}`;
    const img = this.assets?.get?.(artKey);

    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = false;
    ctx.save();

    const rawT = Math.min(1, elapsedSec / 7.5);
    const ease = rawT * rawT * (3 - 2 * rawT);
    const cam = panel.camera || { z0: 1.0, z1: 1.08, x0: (this.index % 2 === 0 ? -10 : 10), x1: (this.index % 2 === 0 ? 10 : -10), y0: 0, y1: 0 };
    const zoom = (cam.z0 ?? 1.0) + ((cam.z1 ?? 1.07) - (cam.z0 ?? 1.0)) * ease;
    let panX = (cam.x0 ?? 0) + ((cam.x1 ?? 0) - (cam.x0 ?? 0)) * ease;
    let panY = (cam.y0 ?? 0) + ((cam.y1 ?? 0) - (cam.y0 ?? 0)) * ease;

    if (panel.fx === 'shake_sparks' && elapsedSec < 0.85) {
      const decay = 1 - elapsedSec / 0.85;
      panX += Math.sin(elapsedSec * 65) * 6 * decay;
      panY += Math.cos(elapsedSec * 52) * 4 * decay;
    }

    if (img) {
      ctx.translate(w * 0.5 + panX, h * 0.5 + panY);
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

    ctx.save();
    if (panel.fx === 'rain') {
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < 28; i++) {
        const rx = ((i * 53 - elapsedSec * 140) % w + w) % w;
        const ry = ((i * 37 + elapsedSec * 360) % h);
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 4, ry + 12);
      }
      ctx.stroke();
    } else if (panel.fx === 'shards') {
      const colors = ['#00e5ff', '#fbbf24', '#f59e0b', '#c084fc', '#fb923c', '#ff4ecd', '#2dd4bf'];
      for (let i = 0; i < 7; i++) {
        const ang = elapsedSec * 0.9 + (i / 7) * Math.PI * 2;
        const dist = 34 + Math.min(1, elapsedSec / 3.5) * (65 + (i % 3) * 18);
        const sx = w * 0.5 + Math.cos(ang) * dist * 1.5;
        const sy = h * 0.48 + Math.sin(ang) * dist * 0.65;
        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.moveTo(sx, sy - 6);
        ctx.lineTo(sx + 5, sy);
        ctx.lineTo(sx, sy + 6);
        ctx.lineTo(sx - 5, sy);
        ctx.closePath();
        ctx.fill();
      }
    } else if (panel.fx === 'nexo_pulse') {
      const pulseR = 24 + ((elapsedSec * 48) % 90);
      const alpha = Math.max(0, 0.65 - (pulseR - 24) / 140);
      ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(w * 0.64, h * 0.48, pulseR, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      for (let i = 0; i < 16; i++) {
        const sx = ((i * 73 + elapsedSec * 18) % w);
        const sy = ((i * 41 - elapsedSec * 14) % h + h) % h;
        ctx.fillRect(sx, sy, 2, 2);
      }
    }

    ctx.fillStyle = 'rgba(4, 7, 15, 0.88)';
    ctx.fillRect(0, 0, w, 10);
    ctx.fillRect(0, h - 10, w, 10);

    if (elapsedSec < 0.4) {
      ctx.fillStyle = `rgba(3, 6, 12, ${1 - elapsedSec / 0.4})`;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }
}
