import { ANIMATION_PIPELINE_SPECS } from './AnimationCatalog.js';

// Controlador avançado de animação de BOLT:
// Aplica antecipação, follow-through, overlapping action (cachecol vermelho dinâmico),
// squash & stretch moderado, inclinação de corrida/frenagem, giro no pulo duplo e recuo por arma.
export class BoltAnimator {
  constructor() {
    this.state = 'idle';
    this.prevState = 'idle';
    this.stateTime = 0;
    this.idleTimer = 0;
    this.fallDuration = 0;
    this.footstepAccum = 0;
    this.tiltRad = 0;
    this.spinRad = 0;
    this.bobY = 0;
    this.shootWeaponId = 'pistol';
    this.interactTimer = 0;
    this.victoryActive = false;

    // Cadeia de 4 nós para overlapping action do cachecol vermelho de BOLT
    this.scarfNodes = [
      { x: 0, y: 0 },
      { x: -7, y: 2 },
      { x: -14, y: 4 },
      { x: -21, y: 6 }
    ];
  }

  reset(x = 0, y = 0, facing = 1) {
    this.state = 'idle';
    this.prevState = 'idle';
    this.stateTime = 0;
    this.idleTimer = 0;
    this.fallDuration = 0;
    this.footstepAccum = 0;
    this.tiltRad = 0;
    this.spinRad = 0;
    this.bobY = 0;
    this.interactTimer = 0;
    this.victoryActive = false;
    for (let i = 0; i < this.scarfNodes.length; i++) {
      this.scarfNodes[i].x = x - facing * i * 6;
      this.scarfNodes[i].y = y + 14 + i * 1.5;
    }
  }

  triggerWeaponFire(weaponId = 'pistol') {
    this.shootWeaponId = weaponId;
  }

  triggerInteract() {
    this.interactTimer = 0.45;
  }

  triggerVictory() {
    this.victoryActive = true;
  }

  update(dt, player, moveAxis = 0, events = null) {
    this.stateTime += dt;
    if (this.interactTimer > 0) this.interactTimer = Math.max(0, this.interactTimer - dt);

    const speedX = Math.abs(player.vx);
    const turning = moveAxis !== 0 && speedX > 60 && Math.sign(moveAxis) !== Math.sign(player.vx);

    if (!player.onGround && player.vy > 120) {
      this.fallDuration += dt;
    } else if (player.onGround) {
      this.fallDuration = 0;
    }

    // Determinar o estado rico de animação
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
      } else if (player.vy < -85) {
        next = 'jump_rise';
      } else if (Math.abs(player.vy) <= 85) {
        next = 'jump_apex';
      } else if (this.fallDuration > 0.42) {
        next = 'long_fall';
      } else {
        next = 'fall';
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
      this.prevState = this.state;
      this.state = next;
      this.stateTime = 0;
      if (next === 'double_jump') this.spinRad = 0;
    }

    // Inclinação corporal (anticipation & momentum)
    let targetTilt = 0;
    if (this.state === 'run' || this.state === 'run_shoot' || this.state === 'accel') {
      targetTilt = player.facing * 0.085;
    } else if (this.state === 'decel') {
      targetTilt = -player.facing * 0.11;
    } else if (this.state === 'dash') {
      targetTilt = player.facing * 0.18;
    } else if (this.state === 'wall_slide') {
      targetTilt = -(player.wallSlideDir || player.facing) * 0.14;
    } else if (this.state === 'wall_jump') {
      targetTilt = player.facing * 0.16;
    } else if (this.state === 'long_fall') {
      targetTilt = -player.facing * 0.06;
    }
    this.tiltRad += (targetTilt - this.tiltRad) * Math.min(1, dt * 16);

    // Arco rotacional suave no pulo duplo
    if (this.state === 'double_jump') {
      this.spinRad = Math.min(Math.PI * 2, this.spinRad + dt * 19.5);
    } else {
      this.spinRad = 0;
    }

    // Respiração sutil no idle / bounce rítmico na corrida
    if (this.state === 'run' || this.state === 'run_shoot') {
      this.bobY = -Math.abs(Math.sin(player.animTime * 15)) * 2.2;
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
      this.bobY = Math.sin(player.animTime * 3.1) * 1.1;
      this.footstepAccum = 0.22;
    } else {
      this.bobY = 0;
      this.footstepAccum = 0.22;
    }

    if (this.state === 'decel' && this.stateTime < 0.05 && speedX > 140) {
      events?.emit('player:skid', {
        x: player.x + player.w * 0.5,
        y: player.y + player.h,
        facing: player.facing
      });
    }

    // Overlapping action: física leve do cachecol vermelho (4 nós)
    const anchorX = player.x + player.w * 0.5 - player.facing * 4;
    const anchorY = player.y + 15 + this.bobY;
    this.scarfNodes[0].x = anchorX;
    this.scarfNodes[0].y = anchorY;

    const windX = -player.facing * (7 + Math.min(14, speedX * 0.045));
    const windY = Math.sin(player.animTime * 9.5) * 1.9 - player.vy * 0.008;
    const follow = Math.min(1, dt * 18);

    for (let i = 1; i < this.scarfNodes.length; i++) {
      const prev = this.scarfNodes[i - 1];
      const cur = this.scarfNodes[i];
      const desiredX = prev.x + windX * 0.62;
      const desiredY = prev.y + 1.4 + windY * (0.45 + i * 0.2);
      cur.x += (desiredX - cur.x) * follow;
      cur.y += (desiredY - cur.y) * follow;
    }
  }

  getSpriteFrameName(atlasFrames) {
    const spec = ANIMATION_PIPELINE_SPECS.bolt.states[this.state] || ANIMATION_PIPELINE_SPECS.bolt.states.idle;
    const list = spec.frames || ['idle0'];
    const idx = spec.loop
      ? Math.floor(this.stateTime * spec.fps) % list.length
      : Math.min(list.length - 1, Math.floor(this.stateTime * spec.fps));
    const candidate = list[idx] || 'idle0';
    return atlasFrames && atlasFrames.includes(candidate) ? candidate : 'idle0';
  }
}
