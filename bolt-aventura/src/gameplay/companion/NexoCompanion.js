export class NexoCompanion {
  constructor() {
    this.x = 40;
    this.y = 360;
    this.vx = 0;
    this.vy = 0;
    this.w = 34;
    this.h = 34;
    this.facing = 1;
    this.animTime = 0;

    this.expression = 'idle';
    this._reactionTimer = 0;
    this._blinkTimer = 2.6;

    // 3 Habilidades Oficiais do NEXO: emp_pulse, phase_shield, chrono_overcharge
    this.activeAbilityId = 'emp_pulse';
    this.pulseCooldown = 0;
    this.pulseMaxCooldown = 2.4;
    this.pulseTimer = 0;
    this.pulseRadius = 0;

    this.phaseCooldown = 0;
    this.overchargeCooldown = 0;
    this.overchargeTimer = 0;

    this.modifiers = {
      empRadius: 165,
      empCooldown: 2.4,
      phaseCooldown: 9.0,
      overchargeDuration: 4.0,
      overchargeCooldown: 11.0
    };

    this.speech = null;
    this._guideTarget = null;
  }

  applyModifiers(mods = {}) {
    this.modifiers = { ...this.modifiers, ...mods };
    this.pulseMaxCooldown = this.modifiers.empCooldown;
  }

  setActiveAbility(abilityId) {
    if (['emp_pulse', 'phase_shield', 'chrono_overcharge'].includes(abilityId)) {
      this.activeAbilityId = abilityId;
    }
  }

  get isOverchargeActive() {
    return this.overchargeTimer > 0;
  }

  getActiveCooldownRatio() {
    if (this.activeAbilityId === 'phase_shield') {
      return this.phaseCooldown <= 0 ? 1 : Math.max(0, 1 - this.phaseCooldown / this.modifiers.phaseCooldown);
    }
    if (this.activeAbilityId === 'chrono_overcharge') {
      return this.overchargeCooldown <= 0 ? 1 : Math.max(0, 1 - this.overchargeCooldown / this.modifiers.overchargeCooldown);
    }
    return this.pulseCooldown <= 0 ? 1 : Math.max(0, 1 - this.pulseCooldown / this.modifiers.empCooldown);
  }

  snapToPlayer(player) {
    if (!player) return;
    this.facing = player.facing || 1;
    this.x = player.x - this.facing * 36;
    this.y = player.y - 24;
    this.vx = 0;
    this.vy = 0;
    this.expression = 'idle';
    this._reactionTimer = 0;
    this.pulseTimer = 0;
    this.pulseRadius = 0;
    this.overchargeTimer = 0;
  }

  setGuideTarget(pos) {
    this._guideTarget = pos || null;
  }

  react(expression, durationSec = 1.1) {
    this.expression = expression;
    this._reactionTimer = Math.max(this._reactionTimer, durationSec);
  }

  say(text, { durationSec = 0, stepLabel = '', expression = 'happy' } = {}) {
    if (!text) {
      this.speech = null;
      return;
    }
    this.speech = {
      text,
      stepLabel,
      remainingSec: durationSec > 0 ? durationSec : null,
      elapsedSec: 0
    };
    if (expression) {
      this.react(expression, Math.max(1.2, durationSec || 1.6));
    }
  }

  clearSpeech() {
    this.speech = null;
  }

  triggerActiveAbility(player, enemies = [], physics = null, events = null) {
    if (this.activeAbilityId === 'phase_shield') {
      return this.triggerPhaseShield(player, events);
    }
    if (this.activeAbilityId === 'chrono_overcharge') {
      return this.triggerChronoOvercharge(player, events);
    }
    return this.triggerPulse(enemies, physics, events);
  }

  triggerPhaseShield(player, events = null) {
    if (this.phaseCooldown > 0 || !player || player.health.dead) return false;
    this.phaseCooldown = this.modifiers.phaseCooldown;
    player.grantOverchargeShield();
    this.react('energy_field', 1.1);
    events?.emit('nexo:phaseShield', { x: player.x + player.w * 0.5, y: player.y + player.h * 0.5 });
    return true;
  }

  triggerChronoOvercharge(player, events = null) {
    if (this.overchargeCooldown > 0 || !player || player.health.dead) return false;
    this.overchargeCooldown = this.modifiers.overchargeCooldown;
    this.overchargeTimer = this.modifiers.overchargeDuration;
    this.react('thruster_pulse', 1.2);
    events?.emit('nexo:overcharge', {
      x: this.x + this.w * 0.5,
      y: this.y + this.h * 0.5,
      duration: this.overchargeTimer
    });
    return true;
  }

  triggerPulse(enemies = [], physics = null, events = null) {
    if (this.pulseCooldown > 0) return false;
    this.pulseCooldown = this.modifiers.empCooldown;
    this.pulseTimer = 0.65;
    this.pulseRadius = 18;
    this.react('energy_field', 0.9);

    const cx = this.x + this.w * 0.5;
    const cy = this.y + this.h * 0.5;
    const maxRange = this.modifiers.empRadius;

    for (const enemy of enemies) {
      if (enemy.dead) continue;
      const ex = enemy.x + enemy.w * 0.5;
      const ey = enemy.y + enemy.h * 0.5;
      const dist = Math.hypot(ex - cx, ey - cy);
      if (dist <= maxRange) {
        const pushDir = ex >= cx ? 1 : -1;
        enemy.vx = pushDir * 240;
        enemy.telegraphing = false;
        if (typeof enemy.stateTimer === 'number') {
          enemy.stateTimer = Math.max(enemy.stateTimer, 0.75);
        }
      }
    }

    events?.emit('nexo:pulse', { x: cx, y: cy, radius: maxRange, physics });
    return true;
  }

  update(dt, player, { secrets = [], npcs = [] } = {}) {
    this.animTime += dt;

    if (this.pulseCooldown > 0) this.pulseCooldown = Math.max(0, this.pulseCooldown - dt);
    if (this.phaseCooldown > 0) this.phaseCooldown = Math.max(0, this.phaseCooldown - dt);
    if (this.overchargeCooldown > 0) this.overchargeCooldown = Math.max(0, this.overchargeCooldown - dt);
    if (this.overchargeTimer > 0) this.overchargeTimer = Math.max(0, this.overchargeTimer - dt);

    if (this.pulseTimer > 0) {
      this.pulseTimer = Math.max(0, this.pulseTimer - dt);
      this.pulseRadius = (1 - this.pulseTimer / 0.65) * this.modifiers.empRadius;
    } else {
      this.pulseRadius = 0;
    }

    if (this.speech) {
      this.speech.elapsedSec += dt;
      if (this.speech.remainingSec !== null) {
        this.speech.remainingSec -= dt;
        if (this.speech.remainingSec <= 0) {
          this.speech = null;
        }
      }
    }

    if (!player) return;

    let targetX = player.x - (player.facing || 1) * 38;
    let targetY = player.y - 24;
    if (this._guideTarget) {
      targetX = this._guideTarget.x;
      targetY = this._guideTarget.y;
    }

    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.hypot(dx, dy);

    const stiffness = dist > 260 ? 11.5 : (dist > 130 ? 7.8 : 5.2);
    const blend = 1 - Math.exp(-stiffness * dt);
    this.vx = (dx * blend) / Math.max(0.001, dt);
    this.vy = (dy * blend) / Math.max(0.001, dt);
    this.x += dx * blend;
    this.y += dy * blend;

    if (Math.abs(dx) > 6) {
      this.facing = dx >= 0 ? 1 : -1;
    } else {
      this.facing = player.facing || 1;
    }

    if (this._reactionTimer > 0) {
      this._reactionTimer = Math.max(0, this._reactionTimer - dt);
    } else {
      this._blinkTimer -= dt;
      if (this._blinkTimer <= 0) {
        this.expression = 'blink';
        if (this._blinkTimer <= -0.14) {
          this._blinkTimer = 3.2 + (Math.sin(this.animTime) + 1) * 1.1;
          this.expression = 'idle';
        }
      } else if (this.overchargeTimer > 0) {
        this.expression = 'thruster_pulse';
      } else if (dist > 165) {
        this.expression = this.facing >= 0 ? 'fly_right' : 'fly_left';
      } else if (Math.abs(player.vx) > 220) {
        this.expression = 'dash_trail';
      } else {
        const nearSecret = secrets.some((s) => !s.collected && Math.hypot(s.x - player.x, s.y - player.y) < 190);
        const nearNpc = npcs.some((n) => Math.hypot(n.x - player.x, n.y - player.y) < 160);
        if (nearSecret) {
          this.expression = 'alert_smile';
        } else if (nearNpc) {
          this.expression = this.facing >= 0 ? 'tilt_right' : 'tilt_left';
        } else {
          this.expression = 'idle';
        }
      }
    }
  }

  getRenderPosition() {
    const hoverY = Math.sin(this.animTime * 3.4) * 5.5;
    const driftX = Math.cos(this.animTime * 2.1) * 2.2;
    return {
      x: this.x + driftX,
      y: this.y + hoverY
    };
  }
}
