import { ANIMATION_PIPELINE_SPECS } from './AnimationCatalog.js';

// Controlador multi-frame fluido de BOLT (RC54):
// - Reprodução por clipes (loop / once / hold_last) com 10 movimentos + estados auxiliares
// - Interpolação suave de inclinação, respiração e bob de corrida sem cortes bruscos
// - Sincronização de fase das pernas (`locomotionPhase`) entre `run`, `accel` e `run_shoot`
// - Sem capa/cachecol (visual cibernético limpo).
export class BoltAnimator {
  constructor() {
    this.state = 'idle';
    this.prevState = 'idle';
    this.stateTime = 0;
    this.locomotionPhase = 0;
    this.airControlMode = 'forward'; // 'forward' | 'reverse'
    this.idleTimer = 0;
    this.fallDuration = 0;
    this.footstepAccum = 0;
    this.tiltRad = 0;
    this.spinRad = 0;
    this.bobY = 0;
    this.transitionBlend = 1;
    this.transitionDuration = 0.14;
    this.thrusterPulse = 0;
    this.shootWeaponId = 'pistol';
    this.interactTimer = 0;
    this.reactionKind = null;
    this.reactionTimer = 0;
    this.ambientReaction = null;
    this.victoryActive = false;
  }

  reset() {
    this.state = 'idle';
    this.prevState = 'idle';
    this.stateTime = 0;
    this.locomotionPhase = 0;
    this.airControlMode = 'forward';
    this.idleTimer = 0;
    this.fallDuration = 0;
    this.footstepAccum = 0;
    this.tiltRad = 0;
    this.spinRad = 0;
    this.bobY = 0;
    this.thrusterPulse = 0;
    this.interactTimer = 0;
    this.reactionKind = null;
    this.reactionTimer = 0;
    this.ambientReaction = null;
    this.victoryActive = false;
  }

  triggerWeaponFire(weaponId = 'pistol') {
    this.shootWeaponId = weaponId;
  }

  triggerInteract() {
    this.interactTimer = 0.45;
    this.triggerReaction('pull_lever', 0.55);
  }

  triggerReaction(kind, durationSec = 0.9) {
    this.reactionKind = kind || null;
    this.reactionTimer = Math.max(0, durationSec);
  }

  setAmbientReaction(kind = null) {
    this.ambientReaction = kind || null;
  }

  getActiveReaction() {
    if (this.reactionTimer > 0 && this.reactionKind) return this.reactionKind;
    if ((this.state === 'idle' || this.state === 'idle_alt') && this.ambientReaction) return this.ambientReaction;
    return null;
  }

  triggerVictory() {
    this.victoryActive = true;
  }

  update(dt, player, moveAxis = 0, events = null) {
    this.stateTime += dt;
    this.thrusterPulse = (this.thrusterPulse + dt * 24) % (Math.PI * 2);
    if (this.interactTimer > 0) this.interactTimer = Math.max(0, this.interactTimer - dt);
    if (this.reactionTimer > 0) {
      this.reactionTimer = Math.max(0, this.reactionTimer - dt);
      if (this.reactionTimer === 0) this.reactionKind = null;
    }

    const speedX = Math.abs(player.vx);
    const turning = moveAxis !== 0 && speedX > 60 && Math.sign(moveAxis) !== Math.sign(player.vx);

    if (!player.onGround && player.vy > 120) {
      this.fallDuration += dt;
    } else if (player.onGround) {
      this.fallDuration = 0;
    }

    // Avança a fase compartilhada de corrida continuamente (sincroniza `run` <-> `run_shoot` sem resetar o passo)
    if (player.onGround && speedX > 25) {
      const cycleRate = Math.max(0.85, (speedX / 240) * 1.9);
      this.locomotionPhase = (this.locomotionPhase + dt * cycleRate) % 1;
    } else if (player.onGround && speedX <= 15) {
      this.locomotionPhase = 0;
    }

    // Resolver estado multi-frame respeitando prioridades
    let next = 'idle';
    if (player.health.dead) {
      next = 'defeat';
    } else if (this.victoryActive) {
      next = 'victory';
    } else if (player.hurtTimer > 0) {
      next = 'hurt';
    } else if (player.isDashing) {
      next = 'dash';
    } else if (!player.onGround) {
      if (player.isWallSliding) {
        next = 'wall_slide';
      } else if (player.state === 'wall_jump' && player.vy < 40) {
        next = 'wall_jump';
      } else if (player.state === 'double_jump' && player.vy < 40) {
        next = 'double_jump';
      } else {
        const reversingAir = moveAxis !== 0 && speedX > 50 && Math.sign(moveAxis) !== Math.sign(player.vx);
        const steeringMidAir = moveAxis !== 0 && speedX > 55 && player.vy >= -145 && player.vy <= 195;
        if (reversingAir || steeringMidAir) {
          next = 'air_control';
          this.airControlMode = reversingAir ? 'reverse' : 'forward';
        } else if (player.vy < -85) {
          next = 'jump_rise';
        } else if (Math.abs(player.vy) <= 85) {
          next = 'jump_apex';
        } else if (this.fallDuration > 0.42) {
          next = 'long_fall';
        } else {
          next = 'fall';
        }
      }
    } else if (player.landTimer > 0) {
      next = 'land';
    } else if (this.interactTimer > 0) {
      next = 'interact';
    } else if (player.health.invulnTimer > 0.65 && player.hurtTimer <= 0) {
      next = 'recover';
    } else if (turning || (moveAxis === 0 && speedX > 85)) {
      next = 'decel';
    } else if (speedX > 25 && speedX < 145 && moveAxis !== 0) {
      next = player.recoilTimer > 0 ? 'run_shoot' : 'accel';
    } else if (speedX >= 145) {
      next = player.recoilTimer > 0 ? 'run_shoot' : 'run';
    } else if (player.recoilTimer > 0) {
      next = this.shootWeaponId === 'laser'
        ? 'shoot_laser'
        : (this.shootWeaponId === 'triple' ? 'shoot_triple' : 'shoot_pistol');
    } else {
      this.idleTimer += dt;
      next = (this.idleTimer > 3.6 && (this.idleTimer % 5.4) < 1.2) ? 'idle_alt' : 'idle';
    }

    if (next !== 'idle' && next !== 'idle_alt') {
      this.idleTimer = 0;
    }

    if (next !== this.state) {
      const statesSpec = ANIMATION_PIPELINE_SPECS.bolt.states;
      const prevSpec = statesSpec[this.state];
      const nextSpec = statesSpec[next];
      const sameSyncGroup = Boolean(prevSpec?.syncGroup && prevSpec.syncGroup === nextSpec?.syncGroup);
      this.prevState = this.state;
      this.state = next;
      if (!sameSyncGroup) {
        this.stateTime = 0;
        this.transitionBlend = 0;
        this.transitionDuration = (next === 'land' || next === 'recover' || this.prevState === 'land') ? 0.16 : 0.11;
      }
      if (next === 'double_jump') this.spinRad = 0;
    }
    if (this.transitionBlend < 1) {
      this.transitionBlend = Math.min(1, this.transitionBlend + dt / Math.max(0.05, this.transitionDuration));
    }

    // Inclinação corporal suave interpolada
    let targetTilt = 0;
    if (this.state === 'run' || this.state === 'run_shoot' || this.state === 'accel') {
      targetTilt = player.facing * 0.065;
    } else if (this.state === 'decel') {
      targetTilt = -player.facing * 0.09;
    } else if (this.state === 'air_control') {
      targetTilt = (this.airControlMode === 'reverse' ? -player.facing : player.facing) * 0.11;
    } else if (this.state === 'dash') {
      targetTilt = player.facing * 0.15;
    } else if (this.state === 'wall_slide') {
      targetTilt = -(player.wallSlideDir || player.facing) * 0.11;
    } else if (this.state === 'wall_jump') {
      targetTilt = player.facing * 0.13;
    } else if (this.state === 'shoot_pistol' || this.state === 'shoot_triple' || this.state === 'shoot_laser') {
      targetTilt = -player.facing * Math.min(0.055, (player.recoilTimer || 0) * 0.35);
    } else if (this.state === 'long_fall') {
      targetTilt = -player.facing * 0.05;
    }
    const smoothRate = 10 + 10 * this.transitionBlend;
    this.tiltRad += (targetTilt - this.tiltRad) * Math.min(1, dt * smoothRate);

    // Arco rotacional suave no pulo duplo
    if (this.state === 'double_jump') {
      this.spinRad = Math.min(Math.PI * 2, this.spinRad + dt * 16.0);
    } else {
      this.spinRad = 0;
    }

    // Passos rítmicos e micro-respiração interpolada suavemente
    let targetBob = 0;
    if (this.state === 'run' || this.state === 'run_shoot' || this.state === 'accel') {
      targetBob = -Math.abs(Math.sin(this.locomotionPhase * Math.PI * 2)) * 1.8;
      this.footstepAccum += dt * (speedX / 240);
      if (this.footstepAccum >= 0.30) {
        this.footstepAccum = 0;
        events?.emit('player:footstep', {
          x: player.x + player.w * 0.5,
          y: player.y + player.h,
          facing: player.facing
        });
      }
    } else if (this.state === 'idle' || this.state === 'idle_alt') {
      targetBob = Math.sin(player.animTime * 3.2) * 0.9;
      this.footstepAccum = 0.22;
    } else {
      targetBob = 0;
      this.footstepAccum = 0.22;
    }
    this.bobY += (targetBob - this.bobY) * Math.min(1, dt * 18);

    if (this.state === 'decel' && this.stateTime < 0.05 && speedX > 140) {
      events?.emit('player:skid', {
        x: player.x + player.w * 0.5,
        y: player.y + player.h,
        facing: player.facing
      });
    }
  }

  getFrameRect(atlas = null) {
    const spec = ANIMATION_PIPELINE_SPECS.bolt.states[this.state] || ANIMATION_PIPELINE_SPECS.bolt.states.idle;
    const fw = atlas?.frameWidth || ANIMATION_PIPELINE_SPECS.bolt.frameWidth;
    const fh = atlas?.frameHeight || ANIMATION_PIPELINE_SPECS.bolt.frameHeight;

    let cols = spec.cols || [0];
    if (this.state === 'air_control') {
      cols = this.airControlMode === 'reverse' ? [2, 3] : [0, 1];
    }

    let localIdx = 0;
    if (spec.syncGroup === 'locomotion' && cols.length > 1) {
      localIdx = Math.floor(this.locomotionPhase * cols.length) % cols.length;
    } else if (cols.length > 1) {
      const rawIdx = Math.floor(this.stateTime * (spec.fps || 10));
      const mode = spec.mode || (spec.loop ? 'loop' : 'hold_last');
      if (mode === 'loop') {
        localIdx = rawIdx % cols.length;
      } else {
        localIdx = Math.min(cols.length - 1, Math.max(0, rawIdx));
      }
    }

    const col = cols[localIdx] ?? 0;
    const row = spec.row ?? 0;
    return {
      clip: spec.clip,
      state: this.state,
      row,
      col,
      frameIndex: localIdx,
      sx: col * fw,
      sy: row * fh,
      sw: fw,
      sh: fh
    };
  }
}
