import { ANIMATION_PIPELINE_SPECS } from './AnimationCatalog.js';

// Controlador multi-frame de animação dos Chefes (RC52):
// 16 estados animados (intro, idle, reposition, dash, jump, fall, land, telegraph,
// attack, signature_cast, phase_shift, vulnerable, vulnerable_recover, hurt, defeated, victory_pose)
// com squash/stretch elástico, detecção de salto/aterrissagem na arena e explosão de mudança de fase.
export class BossAnimator {
  constructor() {
    this.state = 'intro';
    this.prevState = 'intro';
    this.stateTime = 0;
    this.wasGrounded = true;
    this.landTimer = 0;
    this.phaseShiftTimer = 0;
    this.hurtTimer = 0;
    this.bobY = 0;
    this.tiltRad = 0;
    this.scaleX = 1;
    this.scaleY = 1;
  }

  reset() {
    this.state = 'intro';
    this.prevState = 'intro';
    this.stateTime = 0;
    this.wasGrounded = true;
    this.landTimer = 0;
    this.phaseShiftTimer = 0;
    this.hurtTimer = 0;
    this.bobY = 0;
    this.tiltRad = 0;
    this.scaleX = 1;
    this.scaleY = 1;
  }

  triggerPhaseShift(duration = 0.55) {
    this.phaseShiftTimer = Math.max(this.phaseShiftTimer, duration);
    this.scaleX = 1.18;
    this.scaleY = 0.86;
  }

  triggerHurt(duration = 0.16) {
    this.hurtTimer = Math.max(this.hurtTimer, duration);
    this.scaleX = 1.14;
    this.scaleY = 0.88;
  }

  update(dt, boss) {
    if (!boss) return;
    this.stateTime += dt;
    if (this.landTimer > 0) this.landTimer = Math.max(0, this.landTimer - dt);
    if (this.phaseShiftTimer > 0) this.phaseShiftTimer = Math.max(0, this.phaseShiftTimer - dt);
    if (this.hurtTimer > 0) this.hurtTimer = Math.max(0, this.hurtTimer - dt);

    const floorY = boss.arena?.floorY ?? 440;
    const grounded = Boolean(boss.onGround) || ((boss.y + boss.h) >= floorY - 2 && (boss.vy || 0) >= 0);
    if (!this.wasGrounded && grounded) {
      this.landTimer = 0.18;
      this.scaleX = 1.16;
      this.scaleY = 0.84;
    }
    this.wasGrounded = grounded;

    const speedX = Math.abs(boss.vx || 0);
    const isSig = Boolean(boss.activePattern && boss.activePattern === boss.def?.signaturePattern);

    let next = 'idle';
    if (boss.dead || boss.state === 'defeated') {
      next = 'defeated';
    } else if (this.phaseShiftTimer > 0) {
      next = 'phase_shift';
    } else if (this.hurtTimer > 0 || (boss.health?.hitFlashTimer || 0) > 0) {
      next = 'hurt';
    } else if (boss.state === 'intro') {
      next = 'intro';
    } else if (boss.state === 'vulnerable' || boss.vulnerable) {
      next = (boss.stateTimer ?? 1) < 0.24 ? 'vulnerable_recover' : 'vulnerable';
    } else if (boss.state === 'telegraph' || boss.telegraphing) {
      next = 'telegraph';
    } else if (!grounded && (boss.vy || 0) < -80) {
      next = 'jump';
    } else if (!grounded && (boss.vy || 0) > 110) {
      next = 'fall';
    } else if (this.landTimer > 0) {
      next = 'land';
    } else if (speedX > 260 || boss.activePattern === 'cyber_dash') {
      next = 'dash';
    } else if (boss.state === 'attack') {
      next = isSig ? 'signature_cast' : 'attack';
    } else if (boss.state === 'reposition' || speedX > 25) {
      next = 'reposition';
    } else {
      next = 'idle';
    }

    if (next !== this.state) {
      this.prevState = this.state;
      this.state = next;
      this.stateTime = 0;
    }

    // Retorno elástico de squash/stretch
    const spring = Math.min(1, dt * 12);
    this.scaleX += (1 - this.scaleX) * spring;
    this.scaleY += (1 - this.scaleY) * spring;

    // Inclinação e flutuação/passo monumentais
    const f = boss.facing || -1;
    let targetTilt = 0;
    if (this.state === 'reposition') targetTilt = f * 0.05;
    else if (this.state === 'dash') targetTilt = f * 0.14;
    else if (this.state === 'hurt') targetTilt = -f * 0.10;
    this.tiltRad += (targetTilt - this.tiltRad) * Math.min(1, dt * 12);

    if (this.state === 'idle' || this.state === 'intro') {
      this.bobY = Math.sin((boss.animTime || 0) * 3.8) * 2.2;
    } else if (this.state === 'reposition') {
      this.bobY = -Math.abs(Math.sin((boss.animTime || 0) * 9.0)) * 3.0;
    } else {
      this.bobY = 0;
    }
  }

  getFrameRect(atlas = null) {
    const states = ANIMATION_PIPELINE_SPECS.bosses.states;
    const spec = states[this.state] || states.idle;
    const frames = atlas?.frames || ANIMATION_PIPELINE_SPECS.bosses.frames;
    const totalCols = frames.length || 16;
    const fw = atlas?.frameWidth || 192;
    const fh = atlas?.frameHeight || 192;
    const cols = spec.cols || [0];

    let localIdx = 0;
    if (cols.length > 1) {
      const rawIdx = Math.floor(this.stateTime * (spec.fps || 8));
      const mode = spec.mode || (spec.loop ? 'loop' : 'hold_last');
      localIdx = mode === 'loop'
        ? (rawIdx % cols.length)
        : Math.min(cols.length - 1, Math.max(0, rawIdx));
    }

    const col = Math.min(totalCols - 1, Math.max(0, cols[localIdx] ?? 0));
    return {
      clip: spec.clip,
      state: this.state,
      row: 0,
      col,
      frameIndex: localIdx,
      frameName: frames[col] || 'idle0',
      sx: col * fw,
      sy: 0,
      sw: fw,
      sh: fh
    };
  }
}
