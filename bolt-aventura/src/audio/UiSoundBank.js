/**
 * Banco de Sons de Interface Web Audio API — BOLT · AVENTURA (`1.0.0-rc95`).
 * Gera efeitos sonoros nítidos e leves para todas as interações de menu sem alocar buffers pesados.
 */
const UI_CUE_RECIPES = Object.freeze({
  ui:        { notes: [660, 880],          dur: 0.055, type: 'triangle', gain: 0.14 },
  hover:     { notes: [520],               dur: 0.032, type: 'sine',     gain: 0.08 },
  confirm:   { notes: [587.3, 880, 1174],  dur: 0.075, type: 'triangle', gain: 0.16 },
  back:      { notes: [520, 340],          dur: 0.065, type: 'triangle', gain: 0.13 },
  tab:       { notes: [740, 987.8],        dur: 0.045, type: 'sine',     gain: 0.11 },
  equip:     { notes: [523.2, 659.2, 1046],dur: 0.085, type: 'triangle', gain: 0.17 },
  locked:    { notes: [220, 175],          dur: 0.090, type: 'sawtooth', gain: 0.10 },
  portal:    { notes: [330, 494, 740, 1110],dur: 0.11, type: 'sine',     gain: 0.15 },
  unlock:    { notes: [523.2, 659.2, 784, 1046.5], dur: 0.11, type: 'triangle', gain: 0.18 },
  shutter:   { notes: [1480, 740],         dur: 0.040, type: 'square',   gain: 0.12 },
  nexo_ping: { notes: [880, 1318.5],       dur: 0.060, type: 'sine',     gain: 0.13 }
});

export const UI_SOUND_CUES = Object.freeze(Object.keys(UI_CUE_RECIPES));

export class UiSoundBank {
  constructor() {
    this.volume = 0.85;
    this._lastAt = 0;
  }

  setVolume(v) {
    if (typeof v === 'number' && Number.isFinite(v)) {
      this.volume = Math.max(0, Math.min(1, v));
    }
  }

  play(ctx, destination, cue = 'ui', { muted = false } = {}) {
    if (muted || !ctx || !destination || this.volume <= 0.001) return false;
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (cue === 'hover' && nowMs - this._lastAt < 45) return false;
    this._lastAt = nowMs;

    const recipe = UI_CUE_RECIPES[cue] || UI_CUE_RECIPES.ui;
    const t0 = ctx.currentTime;
    const step = recipe.dur * 0.62;
    try {
      recipe.notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = recipe.type;
        osc.frequency.setValueAtTime(freq, t0 + idx * step);
        const peak = Math.max(0.001, recipe.gain * this.volume);
        g.gain.setValueAtTime(0.0001, t0 + idx * step);
        g.gain.exponentialRampToValueAtTime(peak, t0 + idx * step + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + idx * step + recipe.dur);
        osc.connect(g);
        g.connect(destination);
        osc.start(t0 + idx * step);
        osc.stop(t0 + idx * step + recipe.dur + 0.01);
      });
      return true;
    } catch (err) {
      console.warn('[UiSoundBank] Falha ao sintetizar som de UI:', err?.message || err);
      return false;
    }
  }
}
