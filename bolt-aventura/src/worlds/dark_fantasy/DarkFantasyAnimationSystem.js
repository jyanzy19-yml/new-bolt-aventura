/**
 * Motor de Animação Multi-Estado e Alta Contagem de Frames — Universo 4 (Dark Fantasy).
 * Suporta:
 *  - Estados independentes com contagem livre de quadros (8–32+ frames por estado).
 *  - FPS individual por estado e modo loop vs. one-shot (ex: despertar de estátua, transformação, morte).
 *  - Múltiplas spritesheets por entidade (`sheetKey` por estado) para nunca estourar limite de textura mobile.
 *  - Event Frames (`events: { [frameIdx]: string[] }`) disparando hitbox, VFX, SFX e tremor no quadro exato.
 *  - Âncora consistente de pés (`footY`) para zero trepidação entre transições de estado.
 */
export class DarkFantasyAnimationController {
  constructor(definition) {
    this.definition = definition || { frameWidth: 96, frameHeight: 96, defaultSheetKey: null, states: {} };
    this.states = this.definition.states || {};
    const firstState = Object.keys(this.states)[0] || 'idle';
    this.currentState = firstState;
    this.frameIndex = 0;
    this.elapsed = 0;
    this.finished = false;
    this._firedEventsInLoop = new Set();
  }

  setState(nextState, { reset = false } = {}) {
    if (!this.states[nextState]) return false;
    if (this.currentState === nextState && !reset) return false;
    this.currentState = nextState;
    this.frameIndex = 0;
    this.elapsed = 0;
    this.finished = false;
    this._firedEventsInLoop.clear();
    return true;
  }

  getStateSpec() {
    return this.states[this.currentState] || Object.values(this.states)[0] || { row: 0, startCol: 0, frames: 1, fps: 8, loop: true };
  }

  /**
   * Avança a animação em `dt` segundos e retorna todos os Animation Events disparados neste passo.
   */
  update(dt, onEvent = null) {
    const spec = this.getStateSpec();
    const totalFrames = Math.max(1, spec.frames || 1);
    const fps = Math.max(1, spec.fps || 8);
    const frameDur = 1 / fps;
    const triggered = [];

    if (this.finished) return triggered;

    // Dispara eventos do quadro 0 imediatamente ao entrar no estado
    this._emitFrameEvents(spec, this.frameIndex, triggered, onEvent);

    this.elapsed += Math.max(0, dt || 0);
    while (this.elapsed >= frameDur) {
      this.elapsed -= frameDur;
      const nextIdx = this.frameIndex + 1;
      if (nextIdx >= totalFrames) {
        if (spec.loop === false) {
          this.frameIndex = totalFrames - 1;
          this.finished = true;
          if (spec.nextState && this.states[spec.nextState]) {
            this.setState(spec.nextState, { reset: true });
          }
          break;
        }
        this.frameIndex = 0;
        this._firedEventsInLoop.clear();
      } else {
        this.frameIndex = nextIdx;
      }
      this._emitFrameEvents(spec, this.frameIndex, triggered, onEvent);
    }
    return triggered;
  }

  _emitFrameEvents(spec, idx, outArr, onEvent) {
    const evList = spec.events?.[idx];
    if (!Array.isArray(evList) || this._firedEventsInLoop.has(idx)) return;
    this._firedEventsInLoop.add(idx);
    for (let i = 0; i < evList.length; i++) {
      const evName = evList[i];
      outArr.push(evName);
      if (typeof onEvent === 'function') onEvent(evName, idx, this.currentState);
    }
  }

  getCurrentDrawSpec() {
    const spec = this.getStateSpec();
    const fw = spec.frameWidth || this.definition.frameWidth || 96;
    const fh = spec.frameHeight || this.definition.frameHeight || 96;
    const startCol = spec.startCol || 0;
    const row = spec.row || 0;
    const col = startCol + this.frameIndex;
    return {
      sheetKey: spec.sheetKey || this.definition.defaultSheetKey || null,
      sx: col * fw,
      sy: row * fh,
      sw: fw,
      sh: fh,
      frameIndex: this.frameIndex,
      state: this.currentState,
      footInsetPx: spec.footInsetPx ?? this.definition.footInsetPx ?? 4
    };
  }

  draw(ctx, assets, cx, footY, drawW, drawH, { flipX = false, anchorBottom = true } = {}) {
    if (!ctx || !assets?.get) return false;
    const d = this.getCurrentDrawSpec();
    if (!d.sheetKey) return false;
    const sheet = assets.get(d.sheetKey);
    if (!sheet || !sheet.width || !sheet.height) return false;
    if (d.sx + d.sw > sheet.width || d.sy + d.sh > sheet.height) return false;

    const dx = Math.round(cx);
    const dy = Math.round(footY);
    const offsetY = anchorBottom ? -drawH + Math.round((d.footInsetPx / d.sh) * drawH) : Math.round(-drawH * 0.5);

    ctx.save();
    ctx.translate(dx, dy);
    if (flipX) ctx.scale(-1, 1);
    ctx.drawImage(sheet, d.sx, d.sy, d.sw, d.sh, Math.round(-drawW * 0.5), offsetY, Math.round(drawW), Math.round(drawH));
    ctx.restore();
    return true;
  }
}

/**
 * Helper para criar definições padronizadas de criaturas/chefes de alta fluidez com event frames.
 */
export function buildStandardDarkFantasyAnimDef({ defaultSheetKey, frameWidth = 96, frameHeight = 96, row = 0, attackEventFrame = 1 } = {}) {
  return {
    defaultSheetKey,
    frameWidth,
    frameHeight,
    footInsetPx: 4,
    states: {
      idle:      { row, startCol: 0,  frames: 2, fps: 5,  loop: true },
      decel:     { row, startCol: 2,  frames: 1, fps: 8,  loop: false },
      move:      { row, startCol: 3,  frames: 4, fps: 10, loop: true },
      windup:    { row, startCol: 13, frames: 1, fps: 6,  loop: false, events: { 0: ['telegraph_flash'] } },
      attack:    { row, startCol: 13, frames: 2, fps: 12, loop: false, events: { [attackEventFrame]: ['attack_strike', 'attack_vfx'] } },
      hurt:      { row, startCol: 15, frames: 1, fps: 10, loop: false }
    }
  };
}
