import { ANIMATION_PIPELINE_SPECS } from './AnimationCatalog.js';

// Controlador multi-frame de animação dos inimigos (RC50):
// Espelha o motor de animação de BOLT (idle, decel, accel, run, run_shoot, jump_rise,
// jump_apex, double_jump, fall, long_fall, land, air_control, dash, wall_slide, wall_jump)
// integrado aos estados de IA e combate (alert, telegraph, attack, defend, hurt, defeat).
export class EnemyAnimator {
  constructor() {
    this.state = 'idle';
    this.prevState = 'idle';
    this.stateTime = 0;
    this.locomotionPhase = 0;
    this.wasOnGround = true;
    this.landTimer = 0;
    this.fallDuration = 0;
    this.prevVx = 0;
    this.bobY = 0;
    this.tiltRad = 0;
  }

  reset() {
    this.state = 'idle';
    this.prevState = 'idle';
    this.stateTime = 0;
    this.locomotionPhase = 0;
    this.wasOnGround = true;
    this.landTimer = 0;
    this.fallDuration = 0;
    this.prevVx = 0;
    this.bobY = 0;
    this.tiltRad = 0;
  }

  update(dt, enemy) {
    if (!enemy) return;
    this.stateTime += dt;
    if (this.landTimer > 0) this.landTimer = Math.max(0, this.landTimer - dt);

    const isFlying = Boolean(enemy.def?.flying);
    const speedX = Math.abs(enemy.vx || 0);
    const baseSpeed = Math.max(40, enemy.def?.speed || 85);

    // Detectar aterrissagem real (transição ar -> solo)
    if (!isFlying) {
      if (!this.wasOnGround && enemy.onGround) {
        this.landTimer = 0.14;
        this.fallDuration = 0;
      } else if (!enemy.onGround && (enemy.vy || 0) > 85) {
        this.fallDuration += dt;
      } else if (enemy.onGround) {
        this.fallDuration = 0;
      }
      this.wasOnGround = Boolean(enemy.onGround);
    }

    // Fase compartilhada de corrida (sincroniza `run` <-> `run_shoot` sem resetar a passada)
    if (speedX > 18) {
      const rate = Math.max(0.85, (speedX / baseSpeed) * 1.65);
      this.locomotionPhase = (this.locomotionPhase + dt * rate) % 1;
    } else {
      this.locomotionPhase = 0;
    }

    const braking = Math.abs(this.prevVx) > 65 && (speedX < 25 || Math.sign(enemy.vx || 0) !== Math.sign(this.prevVx));
    this.prevVx = enemy.vx || 0;

    // Resolver estado multi-frame por prioridade
    let next = 'idle';
    if (enemy.dead || enemy.state === 'dead') {
      next = 'defeat';
    } else if ((enemy.health?.hitFlashTimer || 0) > 0 || (enemy.staggerTimer || 0) > 0) {
      next = 'hurt';
    } else if (enemy.telegraphing) {
      next = 'telegraph';
    } else if (enemy.state === 'defend') {
      next = 'defend';
    } else if (enemy.state === 'attack') {
      if (speedX > baseSpeed * 1.28) {
        next = 'dash';
      } else if (speedX > 28) {
        next = 'run_shoot';
      } else {
        next = 'attack';
      }
    } else if (!isFlying && !enemy.onGround) {
      if (enemy.isWallSliding) {
        next = 'wall_slide';
      } else if (enemy.state === 'wall_jump') {
        next = 'wall_jump';
      } else if ((enemy.vy || 0) < -220 && speedX > baseSpeed * 0.9) {
        next = 'double_jump';
      } else if ((enemy.vy || 0) < -70) {
        next = 'jump_rise';
      } else if (Math.abs(enemy.vy || 0) <= 70) {
        next = speedX > 45 ? 'air_control' : 'jump_apex';
      } else if (this.fallDuration > 0.35) {
        next = 'long_fall';
      } else {
        next = speedX > 65 ? 'air_control' : 'fall';
      }
    } else if (this.landTimer > 0 && !isFlying) {
      next = 'land';
    } else if (speedX > baseSpeed * 1.35) {
      next = 'dash';
    } else if (braking) {
      next = 'decel';
    } else if (speedX > 18 && speedX < baseSpeed * 0.65) {
      next = 'accel';
    } else if (speedX >= baseSpeed * 0.65) {
      next = 'run';
    } else if (enemy.state === 'alert' || (enemy.alertTimer || 0) > 0) {
      next = 'alert';
    } else {
      next = 'idle';
    }

    if (next !== this.state) {
      const statesSpec = ANIMATION_PIPELINE_SPECS.enemies.states;
      const prevSpec = statesSpec[this.state];
      const nextSpec = statesSpec[next];
      const sameSyncGroup = Boolean(prevSpec?.syncGroup && prevSpec.syncGroup === nextSpec?.syncGroup);
      this.prevState = this.state;
      this.state = next;
      if (!sameSyncGroup) {
        this.stateTime = 0;
      }
    }

    // Inclinação corporal e ritmo de passo/voo suaves
    let targetTilt = 0;
    const f = enemy.facing || -1;
    if (this.state === 'run' || this.state === 'run_shoot' || this.state === 'accel') {
      targetTilt = f * 0.06;
    } else if (this.state === 'dash') {
      targetTilt = f * 0.14;
    } else if (this.state === 'decel') {
      targetTilt = -f * 0.09;
    } else if (this.state === 'air_control') {
      targetTilt = f * 0.10;
    } else if (this.state === 'hurt') {
      targetTilt = -f * 0.12;
    }
    this.tiltRad += (targetTilt - this.tiltRad) * Math.min(1, dt * 14);

    if (isFlying) {
      this.bobY = Math.sin((enemy.animTime || 0) * 6.5) * 3.0;
    } else if (this.state === 'run' || this.state === 'run_shoot' || this.state === 'accel') {
      this.bobY = -Math.abs(Math.sin(this.locomotionPhase * Math.PI * 2)) * 2.0;
    } else if (this.state === 'idle') {
      this.bobY = Math.sin((enemy.animTime || 0) * 3.4) * 0.7;
    } else {
      this.bobY = 0;
    }
  }

  getFrameRect(atlas = null, rowIdx = 0) {
    const states = ANIMATION_PIPELINE_SPECS.enemies.states;
    const spec = states[this.state] || states.idle;
    const frames = atlas?.frames || ANIMATION_PIPELINE_SPECS.enemies.frames;
    const totalCols = frames.length || 16;
    const fw = atlas?.frameWidth || 96;
    const fh = atlas?.frameHeight || 96;
    const cols = spec.cols || [0];

    let localIdx = 0;
    if (spec.syncGroup === 'locomotion' && cols.length > 1) {
      localIdx = Math.floor(this.locomotionPhase * cols.length) % cols.length;
    } else if (cols.length > 1) {
      const rawIdx = Math.floor(this.stateTime * (spec.fps || 10));
      const mode = spec.mode || (spec.loop ? 'loop' : 'hold_last');
      localIdx = mode === 'loop'
        ? (rawIdx % cols.length)
        : Math.min(cols.length - 1, Math.max(0, rawIdx));
    }

    const col = Math.min(totalCols - 1, Math.max(0, cols[localIdx] ?? 0));
    return {
      clip: spec.clip,
      state: this.state,
      row: rowIdx,
      col,
      frameIndex: localIdx,
      frameName: frames[col] || 'idle0',
      sx: col * fw,
      sy: rowIdx * fh,
      sw: fw,
      sh: fh
    };
  }
}
