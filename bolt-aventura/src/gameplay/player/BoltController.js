import { ACTIONS } from '../../core/constants.js';
import { PLAYER_CONFIG } from './PlayerConfig.js';
import { HealthComponent } from '../combat/HealthComponent.js';
import { BoltAnimator } from '../../animation/BoltAnimator.js';

export class BoltController {
  constructor(x = 64, y = 360) {
    this.x = x;
    this.y = y;
    this.prevX = x;
    this.prevY = y;
    this.w = PLAYER_CONFIG.width;
    this.h = PLAYER_CONFIG.height;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;

    this.onGround = false;
    this.wasOnGround = false;
    this.onWallLeft = false;
    this.onWallRight = false;
    this.hitCeiling = false;
    this.ridingPlatform = null;
    this.surfaceFriction = 1.0;
    this.surfaceConveyorVx = 0;
    this.triggeredBounce = 0;

    this.coyoteTimer = 0;
    this.airJumpsRemaining = 1;
    this.isWallSliding = false;
    this.wallSlideDir = 0;
    this.wallCoyoteTimer = 0;
    this.wallCoyoteDir = 0;
    this.wallJumpLockTimer = 0;
    this._wallSlideFxTimer = 0;
    this.wallJumpableLeft = false;
    this.wallJumpableRight = false;

    // ADR-001 Approved Dash state
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.dashCooldownScale = 1.0;
    this.dashDir = 1;
    this.dashAfterimages = [];

    this.hasOverchargeShield = false;
    this.damageTakenInLevel = 0;

    this.scaleX = 1;
    this.scaleY = 1;
    this.recoilTimer = 0;
    this.expression = 'normal';

    this.hurtTimer = 0;
    this.landTimer = 0;
    this.animTime = 0;
    this.state = 'idle';
    this.isGroundSlamming = false;
    this.animator = new BoltAnimator();
    this.animator.reset(x, y, 1);
    this.health = new HealthComponent(PLAYER_CONFIG.maxHp, PLAYER_CONFIG.invulnerabilitySec);
  }

  spawnAt(x, y, restoreHp = true, { resetStats = false, physicsWorld = null } = {}) {
    let safeY = y;
    if (physicsWorld?.solids) {
      for (const s of physicsWorld.solids) {
        if (x + this.w > s.x && x < s.x + s.w && safeY < s.y && safeY + this.h > s.y && (s.y - safeY) >= 24) {
          safeY = s.y - this.h;
        }
      }
    }
    this.x = x;
    this.y = safeY;
    this.prevX = x;
    this.prevY = safeY;
    this.isGroundSlamming = false;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.onGround = false;
    this.wasOnGround = false;
    this.ridingPlatform = null;
    this.surfaceFriction = 1.0;
    this.surfaceConveyorVx = 0;
    this.triggeredBounce = 0;
    this.coyoteTimer = 0;
    this.airJumpsRemaining = 1;
    this.isWallSliding = false;
    this.wallSlideDir = 0;
    this.wallCoyoteTimer = 0;
    this.wallCoyoteDir = 0;
    this.wallJumpLockTimer = 0;
    this._wallSlideFxTimer = 0;
    this.wallJumpableLeft = false;
    this.wallJumpableRight = false;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.dashAfterimages.length = 0;
    this.hurtTimer = 0;
    this.landTimer = 0;
    this.scaleX = 1;
    this.scaleY = 1;
    this.recoilTimer = 0;
    this.expression = 'normal';
    this.state = 'idle';
    this.animator.reset(x, safeY, 1);
    if (restoreHp) {
      this.health.reset(PLAYER_CONFIG.maxHp);
    }
    if (resetStats) {
      this.damageTakenInLevel = 0;
      this.hasOverchargeShield = false;
    }
  }

  getRenderPosition(alpha = 1) {
    const t = Math.max(0, Math.min(1, alpha));
    return {
      x: this.prevX + (this.x - this.prevX) * t,
      y: this.prevY + (this.y - this.prevY) * t
    };
  }

  grantOverchargeShield() {
    this.hasOverchargeShield = true;
  }

  triggerFireRecoil(weaponId = 'pistol') {
    this.recoilTimer = 0.14;
    this.expression = 'focused';
    this.animator.triggerWeaponFire(weaponId);
  }

  get isDashing() {
    return this.dashTimer > 0;
  }

  get dashReadyRatio() {
    if (this.dashCooldown <= 0) return 1;
    return Math.max(0, Math.min(1, 1 - this.dashCooldown / PLAYER_CONFIG.dashCooldownSec));
  }

  applyDamage(amount, sourceX, events) {
    if (this.health.dead || amount <= 0) return { applied: false, dealt: 0, killed: false };

    if (this.hasOverchargeShield && amount < 500 && this.health.invulnTimer <= 0) {
      this.hasOverchargeShield = false;
      this.health.invulnTimer = PLAYER_CONFIG.invulnerabilitySec * 0.85;
      this.scaleX = 1.24;
      this.scaleY = 0.82;
      events?.emit('player:shieldAbsorb', { x: this.x + this.w * 0.5, y: this.y + this.h * 0.5 });
      return { applied: false, absorbed: true, dealt: 0, killed: false };
    }

    const res = this.health.takeDamage(amount);
    if (!res.applied) return res;

    this.damageTakenInLevel += res.dealt;
    const pushDir = sourceX >= this.x + this.w * 0.5 ? -1 : 1;
    this.dashTimer = 0;
    this.isGroundSlamming = false;
    this.hurtTimer = PLAYER_CONFIG.hurtStunSec;
    this.vx = pushDir * PLAYER_CONFIG.hurtKnockbackX;
    this.vy = PLAYER_CONFIG.hurtKnockbackY;
    this.scaleX = 0.8;
    this.scaleY = 1.22;
    this.expression = 'hurt';
    this.state = res.killed ? 'death' : 'hurt';

    events?.emit('player:hurt', { amount: res.dealt, hp: this.health.hp, killed: res.killed });
    return res;
  }

  update(dt, input, physicsWorld, events) {
    this.prevX = this.x;
    this.prevY = this.y;
    this.animTime += dt;
    this.health.update(dt);
    if (this.dashCooldown > 0) this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    if (this.hurtTimer > 0) this.hurtTimer = Math.max(0, this.hurtTimer - dt);
    if (this.landTimer > 0) this.landTimer = Math.max(0, this.landTimer - dt);
    if (this.recoilTimer > 0) this.recoilTimer = Math.max(0, this.recoilTimer - dt);
    if (this.wallCoyoteTimer > 0) this.wallCoyoteTimer = Math.max(0, this.wallCoyoteTimer - dt);
    if (this.wallJumpLockTimer > 0) this.wallJumpLockTimer = Math.max(0, this.wallJumpLockTimer - dt);

    const spring = Math.min(1, dt * 14);
    this.scaleX += (1 - this.scaleX) * spring;
    this.scaleY += (1 - this.scaleY) * spring;

    for (let i = this.dashAfterimages.length - 1; i >= 0; i--) {
      this.dashAfterimages[i].life -= dt;
      if (this.dashAfterimages[i].life <= 0) this.dashAfterimages.splice(i, 1);
    }

    if (this.health.dead) {
      this.state = 'death';
      this.expression = 'hurt';
      this.vy = Math.min(PLAYER_CONFIG.maxFallSpeed, this.vy + PLAYER_CONFIG.gravity * dt);
      this.vx *= 0.9;
      physicsWorld.moveAndCollide(this, dt, events);
      this.animator.update(dt, this, 0, events);
      return;
    }

    const moveAxis = input.getMoveAxis();
    if (moveAxis !== 0 && !this.isDashing && this.hurtTimer <= 0) {
      this.facing = moveAxis > 0 ? 1 : -1;
    }

    // Queda Sísmica (Ground Slam — estilo Apple Knight 2): BAIXO no ar + DASH
    if (
      this.hurtTimer <= 0 &&
      !this.onGround &&
      !this.isDashing &&
      !this.isGroundSlamming &&
      !this.isWallSliding &&
      input.isHeld(ACTIONS.DOWN) &&
      input.consumeBuffered(ACTIONS.DASH)
    ) {
      this.isGroundSlamming = true;
      this.vx *= 0.2;
      this.vy = 860;
      this.scaleX = 0.78;
      this.scaleY = 1.28;
      this.expression = 'focused';
      this.state = 'fall';
      events?.emit('player:groundSlamStart', { x: this.x + this.w * 0.5, y: this.y + this.h * 0.5 });
    }

    // ADR-001 Approved Dash
    if (this.hurtTimer <= 0 && !this.isDashing && !this.isGroundSlamming && this.dashCooldown <= 0 && input.consumeBuffered(ACTIONS.DASH)) {
      this.dashDir = moveAxis !== 0 ? (moveAxis > 0 ? 1 : -1) : this.facing;
      this.facing = this.dashDir;
      this.dashTimer = PLAYER_CONFIG.dashDurationSec;
      this.dashCooldown = PLAYER_CONFIG.dashCooldownSec * (this.dashCooldownScale || 1.0);
      this.vx = this.dashDir * PLAYER_CONFIG.dashSpeed;
      this.vy = 0;
      this.scaleX = 1.28;
      this.scaleY = 0.78;
      this.expression = 'focused';
      this.state = 'dash';
      events?.emit('player:dash', { x: this.x + this.w * 0.5, y: this.y + this.h * 0.5, dir: this.dashDir });
    }

    if (this.isDashing) {
      this.dashAfterimages.push({ x: this.x, y: this.y, facing: this.facing, life: 0.16, maxLife: 0.16 });
      this.dashTimer = Math.max(0, this.dashTimer - dt);
      this.vx = this.dashDir * PLAYER_CONFIG.dashSpeed;
      this.vy = 0;
      physicsWorld.moveAndCollide(this, dt, events);
      if (this.onWallLeft || this.onWallRight) {
        this.dashTimer = 0;
      }
      if (this.dashTimer <= 0) {
        this.vx *= 0.52;
        this._updateGroundCounters(dt, events);
        this._resolveState();
      } else {
        this._updateGroundCounters(dt, events);
      }
      this.animator.update(dt, this, moveAxis, events);
      return;
    }

    if (this.hurtTimer <= 0) {
      const friction = this.onGround ? this.surfaceFriction : 1.0;
      const accel = (this.onGround ? PLAYER_CONFIG.groundAccel : PLAYER_CONFIG.airAccel) * friction;
      const decel = (this.onGround ? PLAYER_CONFIG.groundDecel : PLAYER_CONFIG.airDecel) * friction;
      const conveyorOffset = this.onGround ? this.surfaceConveyorVx : 0;

      if (this.wallJumpLockTimer > 0) {
        // Mantém trajetória de afastamento do Wall Jump por 130ms
      } else if (moveAxis !== 0) {
        const target = moveAxis * PLAYER_CONFIG.maxRunSpeed + conveyorOffset;
        const turningAround = (this.vx - conveyorOffset) !== 0 && Math.sign(moveAxis) !== Math.sign(this.vx - conveyorOffset);
        const effectiveAccel = turningAround ? accel * 1.45 : accel;
        if (this.vx < target) {
          this.vx = Math.min(target, this.vx + effectiveAccel * dt);
        } else {
          this.vx = Math.max(target, this.vx - effectiveAccel * dt);
        }
      } else {
        const restTarget = conveyorOffset;
        const diff = restTarget - this.vx;
        if (Math.abs(diff) <= decel * dt) {
          this.vx = restTarget;
        } else {
          this.vx += Math.sign(diff) * decel * dt;
        }
      }

      const wantsJump = input.buffer.has(ACTIONS.JUMP);
      if (wantsJump) {
        if (this.onGround || this.coyoteTimer > 0) {
          input.consumeBuffered(ACTIONS.JUMP);
          this.vy = -PLAYER_CONFIG.jumpSpeed;
          this.onGround = false;
          this.coyoteTimer = 0;
          this.scaleX = 0.82;
          this.scaleY = 1.24;
          this.state = 'jump';
          events?.emit('player:jump', { x: this.x + this.w * 0.5, y: this.y + this.h, double: false });
        } else if (this.isWallSliding || this.wallCoyoteTimer > 0) {
          input.consumeBuffered(ACTIONS.JUMP);
          const wallDir = this.isWallSliding ? this.wallSlideDir : this.wallCoyoteDir; // -1 = parede à esquerda, +1 = parede à direita
          const pushDir = wallDir === 0 ? -this.facing : -wallDir;
          this.facing = pushDir;
          this.vx = pushDir * 335;
          this.vy = -515;
          this.isWallSliding = false;
          this.wallCoyoteTimer = 0;
          this.wallJumpLockTimer = 0.13;
          this.airJumpsRemaining = 1;
          this.scaleX = 0.80;
          this.scaleY = 1.24;
          this.state = 'wall_jump';
          events?.emit('player:wallJump', { x: this.x + this.w * 0.5, y: this.y + this.h * 0.5, dir: pushDir });
        } else if (this.airJumpsRemaining > 0) {
          input.consumeBuffered(ACTIONS.JUMP);
          this.airJumpsRemaining--;
          this.vy = -PLAYER_CONFIG.doubleJumpSpeed;
          this.scaleX = 0.84;
          this.scaleY = 1.2;
          this.state = 'double_jump';
          events?.emit('player:jump', { x: this.x + this.w * 0.5, y: this.y + this.h, double: true });
        }
      }

      if (input.wasReleased(ACTIONS.JUMP) && this.vy < -120) {
        this.vy *= PLAYER_CONFIG.variableJumpCutMultiplier;
      }
    }

    const maxFall = this.isGroundSlamming ? 920 : (this.isWallSliding ? 145 : PLAYER_CONFIG.maxFallSpeed);
    this.vy = Math.min(maxFall, this.vy + PLAYER_CONFIG.gravity * dt);
    physicsWorld.moveAndCollide(this, dt, events);

    // Atualização do estado de Wall Slide e Wall Coyote Time (apenas em paredes elegíveis)
    const pushingLeftWall = !this.onGround && this.wallJumpableLeft && (moveAxis < 0 || this.vy > 0);
    const pushingRightWall = !this.onGround && this.wallJumpableRight && (moveAxis > 0 || this.vy > 0);
    if (!this.onGround && this.hurtTimer <= 0 && this.wallJumpLockTimer <= 0 && (pushingLeftWall || pushingRightWall)) {
      const nextWallDir = pushingRightWall ? 1 : -1;
      this._wallSlideFxTimer -= dt;
      if (!this.isWallSliding || this._wallSlideFxTimer <= 0) {
        this._wallSlideFxTimer = 0.14;
        events?.emit('player:wallSlide', { x: nextWallDir > 0 ? this.x + this.w : this.x, y: this.y + this.h * 0.5, dir: nextWallDir });
      }
      this.isWallSliding = true;
      this.wallSlideDir = nextWallDir;
      this.wallCoyoteTimer = 0.11;
      this.wallCoyoteDir = nextWallDir;
      if (this.vy > 145) this.vy = 145;
    } else {
      this.isWallSliding = false;
      this.wallSlideDir = 0;
    }

    if (this.triggeredBounce > 0) {
      this.isGroundSlamming = false;
      this.airJumpsRemaining = 1;
      this.scaleX = 0.78;
      this.scaleY = 1.3;
    }

    this._updateGroundCounters(dt, events);
    this._resolveState();
    this.animator.update(dt, this, moveAxis, events);
  }

  _updateGroundCounters(dt, events) {
    if (this.onGround) {
      if (!this.wasOnGround) {
        if (this.isGroundSlamming) {
          this.isGroundSlamming = false;
          this.landTimer = 0.16;
          this.scaleX = 1.38;
          this.scaleY = 0.68;
          events?.emit('player:groundSlam', {
            x: this.x + this.w * 0.5,
            y: this.y + this.h,
            radius: 138,
            damage: 28
          });
        } else {
          this.landTimer = 0.09;
          this.scaleX = 1.22;
          this.scaleY = 0.8;
        }
        events?.emit('player:land', { x: this.x + this.w * 0.5, y: this.y + this.h });
      }
      this.coyoteTimer = PLAYER_CONFIG.coyoteTimeSec;
      this.airJumpsRemaining = 1;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }
    this.wasOnGround = this.onGround;
  }

  _resolveState() {
    if (this.health.dead) {
      this.state = 'death';
      this.expression = 'hurt';
    } else if (this.hurtTimer > 0) {
      this.state = 'hurt';
      this.expression = 'hurt';
    } else if (this.isDashing) {
      this.state = 'dash';
      this.expression = 'focused';
    } else if (!this.onGround) {
      if (this.isWallSliding) {
        this.state = 'wall_slide';
      } else if (this.wallJumpLockTimer > 0 && this.vy < 0) {
        this.state = 'wall_jump';
      } else {
        this.state = this.vy < 0 ? (this.airJumpsRemaining === 0 ? 'double_jump' : 'jump') : 'fall';
      }
      this.expression = this.recoilTimer > 0 ? 'focused' : 'normal';
    } else if (this.landTimer > 0 && Math.abs(this.vx) < 20) {
      this.state = 'land';
      this.expression = 'normal';
    } else if (Math.abs(this.vx) > 15) {
      this.state = 'run';
      this.expression = this.recoilTimer > 0 ? 'focused' : 'normal';
    } else {
      this.state = 'idle';
      this.expression = this.recoilTimer > 0 ? 'focused' : 'normal';
    }
  }
}
