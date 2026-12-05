import { intersects } from '../physics/AABB.js';
import { HealthComponent } from '../combat/HealthComponent.js';
import { BALANCE_CONFIG } from '../../config/BalanceConfig.js';
import { getEnemyArchetype } from './EnemyArchetypes.js';
import { getEnemyPersonality } from './EnemyAIProfiles.js';
import { EnemyAnimator } from '../../animation/EnemyAnimator.js';
import { tickDarkFantasyLifelikeBehavior } from '../../worlds/dark_fantasy/DarkFantasyCreatureAI.js';

export class EnemyEntity {
  constructor({ id, archetypeId, x, y, patrolWidth = 160 }) {
    const def = getEnemyArchetype(archetypeId);
    this.id = id;
    this.def = def;
    this.archetypeId = def.id;
    this.personality = getEnemyPersonality(def);
    this.x = x;
    this.y = y;
    this.homeX = x;
    this.homeY = y;
    this.patrolMinX = x - patrolWidth * 0.5;
    this.patrolMaxX = x + patrolWidth * 0.5;
    this.w = def.w;
    this.h = def.h;
    this.vx = 0;
    this.vy = 0;
    this.facing = -1;
    this.onGround = false;

    this.health = new HealthComponent(def.hp, 0);
    this.state = def.passive ? 'ambient' : (def.role === 'specialist_support' ? 'ambient' : 'patrol');
    this.stateTimer = 0;
    this.cooldown = Math.random() * 0.6;
    this.telegraphing = false;
    this.animTime = Math.random() * 5;
    this.stateAnimTime = 0;
    this._lastAnimRow = -1;
    this.dead = false;
    this.deathAnimTimer = 0;
    this.deathAnimDuration = 0.65;
    this.idleLookTimer = 1.4 + Math.random() * 1.8;
    this.diveTargetX = x;
    this.diveTargetY = y;

    // Estados expandidos de percepção e animação por categoria
    this.lastSeenX = x;
    this.alertTimer = 0;
    this.staggerTimer = 0;
    this.scaleX = 1;
    this.scaleY = 1;
    this.tiltRad = 0;
    this.socialTimer = 0.8 + Math.random() * 1.4;
    this.playerJumpCount = 0;
    this.playerDashCount = 0;
    this._prevPlayerGround = true;
    this._prevPlayerDash = false;
    this.adaptedGlintTimer = 0;
    this.animator = new EnemyAnimator();
  }

  resetToHome() {
    this.x = this.homeX;
    this.y = this.homeY;
    this.vx = 0;
    this.vy = 0;
    this.state = this.def.passive ? 'ambient' : (this.def.role === 'specialist_support' ? 'ambient' : 'patrol');
    this.stateTimer = 0;
    this.cooldown = 0.65;
    this.telegraphing = false;
    this.alertTimer = 0;
    this.staggerTimer = 0;
    this.scaleX = 1;
    this.scaleY = 1;
    this.tiltRad = 0;
    this.animator = new EnemyAnimator();
  }

  updateSquadInteractions(allEnemies, dt) {
    if (this.dead || !Array.isArray(allEnemies) || allEnemies.length < 2) return;
    this.socialTimer -= dt;
    if (this.socialTimer > 0) return;
    this.socialTimer = 0.45;
    const cx = this.x + this.w * 0.5;
    const cy = this.y + this.h * 0.5;
    for (const other of allEnemies) {
      if (!other || other === this || other.dead) continue;
      const dx = (other.x + other.w * 0.5) - cx;
      const dy = Math.abs((other.y + other.h * 0.5) - cy);
      if (Math.abs(dx) > 210 || dy > 96) continue;
      // 1. Espécies pacíficas/cautelosas cedem espaço diante de predadores agressivos
      if (this.def.passive && !other.def.passive && Math.abs(dx) < 120) {
        this.facing = dx >= 0 ? -1 : 1;
        this.state = 'retreat';
        this.stateTimer = 0.8;
        return;
      }
      // 2. Guardas investigam alertas de aliados próximos da mesma zona
      if (!this.def.passive && (this.state === 'patrol' || this.state === 'ambient') && (other.state === 'attack' || other.state === 'telegraph' || other.state === 'alert')) {
        this.facing = other.lastSeenX >= cx ? 1 : -1;
        this.lastSeenX = other.lastSeenX || (other.x + other.w * 0.5);
        this.state = 'alert';
        this.stateTimer = 0.32;
        this.alertTimer = 0.45;
        return;
      }
      // 3. Patrulha coordenada em dupla (mantém espaçamento limpo sem sobrepor sprites)
      if (!this.def.passive && this.state === 'patrol' && other.state === 'patrol' && Math.abs(dx) < 52) {
        this.facing = dx >= 0 ? -1 : 1;
      }
    }
  }

  _trackPlayerPattern(player, dt) {
    if (!player) return;
    if (this.adaptedGlintTimer > 0) this.adaptedGlintTimer = Math.max(0, this.adaptedGlintTimer - dt);
    if (this._prevPlayerGround && !player.onGround && player.vy < -180) {
      this.playerJumpCount = Math.min(4, this.playerJumpCount + 1);
    } else {
      this.playerJumpCount = Math.max(0, this.playerJumpCount - dt * 0.35);
    }
    if (!this._prevPlayerDash && player.isDashing) {
      this.playerDashCount = Math.min(4, this.playerDashCount + 1);
    } else {
      this.playerDashCount = Math.max(0, this.playerDashCount - dt * 0.35);
    }
    this._prevPlayerGround = Boolean(player.onGround);
    this._prevPlayerDash = Boolean(player.isDashing);
  }

  notifySquadAlert(playerX, alertX, alertY) {
    if (this.dead || this.def.passive) return false;
    if (this.state !== 'patrol' && this.state !== 'ambient' && this.state !== 'observe') return false;
    const cx = this.x + this.w * 0.5;
    const cy = this.y + this.h * 0.5;
    if (Math.abs(cx - alertX) <= 240 && Math.abs(cy - alertY) <= 130) {
      this.facing = playerX >= cx ? 1 : -1;
      this.lastSeenX = playerX;
      this.state = 'alert';
      this.stateTimer = Math.max(0.14, this.personality.alertSec * 0.85);
      this.alertTimer = 0.5;
      return true;
    }
    return false;
  }

  takeDamage(amount, { armorBreak = false, sourceX = this.x } = {}, events) {
    if (this.dead) return { applied: false };
    // Criaturas neutras/pacíficas nunca morrem letalmente: assustam-se e fogem com graça
    if (this.def.passive) {
      this.facing = sourceX >= this.x + this.w * 0.5 ? -1 : 1;
      this.state = 'retreat';
      this.stateTimer = 1.35;
      this.vx = this.facing * Math.max(135, this.def.speed * 1.35);
      this.scaleX = 0.86;
      this.scaleY = 1.18;
      events?.emit('enemy:alert', { id: this.id, x: this.x + this.w * 0.5, y: this.y });
      return { applied: false, dealt: 0, killed: false, fled: true };
    }
    let effective = amount;
    const isDefending = this.state === 'defend';
    if ((this.def.shieldedFront || isDefending) && !armorBreak) {
      const fromFront = (this.facing > 0 && sourceX > this.x + this.w * 0.5) ||
                        (this.facing < 0 && sourceX < this.x + this.w * 0.5);
      if ((fromFront || isDefending) && this.state !== 'recover') {
        effective = Math.max(
          BALANCE_CONFIG.combat.shieldFrontMinDamage,
          Math.round(amount * BALANCE_CONFIG.combat.shieldFrontDamageScale)
        );
        this.scaleX = 0.9;
        this.scaleY = 1.08;
        events?.emit('enemy:shieldBlock', { x: this.x + this.w * 0.5, y: this.y + this.h * 0.5 });
      }
    }
    const res = this.health.takeDamage(effective, { ignoreInvuln: true });
    if (res.applied) {
      // Reação física e visual ao impacto (squash & micro recuo)
      this.scaleX = 1.22;
      this.scaleY = 0.82;
      this.staggerTimer = 0.14;
      if (this.def.speed > 0 && !this.def.shieldedFront && this.state !== 'attack') {
        const pushDir = sourceX >= this.x + this.w * 0.5 ? -1 : 1;
        this.vx = pushDir * 85;
      }
      if (this.state === 'patrol' || this.state === 'investigate' || this.state === 'ambient' || this.state === 'observe') {
        this.facing = sourceX >= this.x + this.w * 0.5 ? 1 : -1;
        this.lastSeenX = sourceX;
        this.state = 'pursue';
      } else if (this.personality.canDefend && !armorBreak && this.state === 'pursue' && this.health.ratio < 0.78) {
        this.state = 'defend';
        this.stateTimer = 0.85;
        this.vx = 0;
      }
      events?.emit('enemy:hurt', { id: this.id, x: this.x + this.w * 0.5, y: this.y + this.h * 0.5, dealt: res.dealt });
      if (res.killed) {
        this.dead = true;
        this.state = 'dead';
        this.deathAnimTimer = this.deathAnimDuration;
        this.vx *= 0.25;
        events?.emit('enemy:killed', { id: this.id, archetypeId: this.archetypeId, x: this.x + this.w * 0.5, y: this.y + this.h * 0.5 });
      }
    }
    return res;
  }

  updateDeathAnimation(dt) {
    if (!this.dead || this.deathAnimTimer <= 0) return false;
    this.deathAnimTimer = Math.max(0, this.deathAnimTimer - dt);
    this.animTime += dt;
    this.stateAnimTime += dt;
    this.animator?.update?.(dt, this);
    return true;
  }

  update(dt, player, physicsWorld, combatSystem, events, encounterCoordinator = null) {
    if (this.dead) {
      this.updateDeathAnimation(dt);
      return;
    }
    this.animTime += dt;
    this.stateAnimTime += dt;
    this.health.update(dt);
    this._trackPlayerPattern(player, dt);
    if (this.cooldown > 0) this.cooldown = Math.max(0, this.cooldown - dt);
    if (this.alertTimer > 0) this.alertTimer = Math.max(0, this.alertTimer - dt);
    if (this.staggerTimer > 0) this.staggerTimer = Math.max(0, this.staggerTimer - dt);

    const spring = Math.min(1, dt * 13);
    this.scaleX += (1 - this.scaleX) * spring;
    this.scaleY += (1 - this.scaleY) * spring;

    const cx = this.x + this.w * 0.5;
    const cy = this.y + this.h * 0.5;
    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;
    const dx = px - cx;
    const dy = py - cy;
    const dist = Math.hypot(dx, dy);

    if (dist > 780) return;

    this.telegraphing = this.state === 'telegraph';
    if (this.def.world === 'W4') {
      tickDarkFantasyLifelikeBehavior(this, dt, { player });
    }

    switch (this.state) {
      case 'ambient': {
        this._doPatrol(dt, physicsWorld);
        if (!player.health.dead) {
          if (this.def.passive) {
            if (dist <= this.def.detectRange) {
              this.state = 'retreat';
              this.stateTimer = 1.1;
              this.facing = dx >= 0 ? -1 : 1;
            }
          } else if (dist <= this.def.detectRange) {
            this.facing = dx >= 0 ? 1 : -1;
            this.lastSeenX = px;
            this.state = 'alert';
            this.stateTimer = this.personality.alertSec;
            this.alertTimer = 0.55;
            events?.emit('enemy:alert', { id: this.id, x: cx, y: this.y });
          } else if (this.personality.canObserve && dist <= this.def.detectRange * 1.32) {
            this.facing = dx >= 0 ? 1 : -1;
            this.state = 'observe';
            this.stateTimer = 0.85;
          }
        }
        break;
      }

      case 'observe': {
        this.stateTimer -= dt;
        this.vx *= 0.82;
        if (this.def.flying) this.vy = Math.sin(this.animTime * 2.4) * 20;
        this.facing = dx >= 0 ? 1 : -1;
        if (!player.health.dead && dist <= this.def.detectRange) {
          this.lastSeenX = px;
          this.state = this.def.passive ? 'retreat' : 'alert';
          this.stateTimer = this.def.passive ? 1.1 : this.personality.alertSec;
          this.alertTimer = 0.55;
          events?.emit('enemy:alert', { id: this.id, x: cx, y: this.y });
        } else if (dist > this.def.detectRange * 1.45 || this.stateTimer <= 0) {
          this.state = (this.def.passive || this.def.role === 'specialist_support') ? 'ambient' : 'patrol';
        }
        break;
      }

      case 'defend': {
        this.stateTimer -= dt;
        this.vx *= 0.72;
        this.facing = dx >= 0 ? 1 : -1;
        if (this.stateTimer <= 0) {
          if (!player.health.dead && dist <= this.def.attackRange && this.cooldown <= 0) {
            this._enterTelegraph(px, py);
          } else {
            this.state = 'pursue';
          }
        }
        break;
      }

      case 'patrol': {
        this._doPatrol(dt, physicsWorld);
        if (!player.health.dead && dist <= this.def.detectRange) {
          this.facing = dx >= 0 ? 1 : -1;
          this.lastSeenX = px;
          this.state = 'alert';
          this.stateTimer = this.personality.alertSec;
          this.alertTimer = 0.55;
          this.scaleX = 0.88;
          this.scaleY = 1.15;
          events?.emit('enemy:alert', { id: this.id, x: cx, y: this.y });
        } else if (!player.health.dead && this.personality.canObserve && dist <= this.def.detectRange * 1.32) {
          this.facing = dx >= 0 ? 1 : -1;
          this.state = 'observe';
          this.stateTimer = 0.8;
        }
        break;
      }

      case 'alert': {
        this.stateTimer -= dt;
        this.vx *= 0.8;
        if (this.def.flying) this.vy *= 0.8;
        this.facing = dx >= 0 ? 1 : -1;
        this.lastSeenX = px;
        if (this.stateTimer <= 0) {
          if (dist <= this.def.attackRange && this.cooldown <= 0 && (!encounterCoordinator || encounterCoordinator.requestAttackSlot(this.id, this.def.telegraphSec + 0.45))) {
            this._enterTelegraph(px, py);
          } else {
            this.state = 'pursue';
          }
        }
        break;
      }

      case 'pursue': {
        if (player.health.dead || dist > this.def.detectRange * 1.45) {
          this.state = 'investigate';
          this.stateTimer = this.personality.investigateSec;
          break;
        }
        this.facing = dx >= 0 ? 1 : -1;
        this.lastSeenX = px;

        // Personalidades evasivas / ranged recuam estrategicamente se BOLT ficar perto demais
        if (this.personality.retreatRange > 0 && dist < this.personality.retreatRange && this.cooldown > 0.25) {
          this.state = 'retreat';
          this.stateTimer = 0.45;
          break;
        }

        const pSpeed = this.def.speed * this.personality.pursueSpeedScale;
        if (this.def.flying) {
          const desiredY = py - 95;
          this.vx = Math.sign(dx) * pSpeed;
          this.vy = Math.max(-115, Math.min(115, (desiredY - cy) * 2.2));
        } else if (pSpeed > 0) {
          const canVault = (this.personality.id === 'aggressive' || this.personality.id === 'elite_commander') && this.onGround && dy < -56 && Math.abs(dx) < 170 && this.cooldown <= 0.1;
          if (canVault) {
            this.vy = -370;
            this.vx = this.facing * (pSpeed * 1.08);
            this.onGround = false;
            this.cooldown = 0.9;
          } else if (this.onGround && !this._hasFloorAhead(physicsWorld, this.facing)) {
            this.vx = 0;
          } else {
            this.vx = this.facing * pSpeed;
          }
        } else {
          this.vx = 0;
        }

        if (dist <= this.def.attackRange && this.cooldown <= 0 && (!encounterCoordinator || encounterCoordinator.requestAttackSlot(this.id, this.def.telegraphSec + 0.45))) {
          this._enterTelegraph(px, py);
        }
        break;
      }

      case 'retreat': {
        this.stateTimer -= dt;
        const awayDir = dx >= 0 ? -1 : 1;
        this.facing = -awayDir; // mantém o olhar em BOLT enquanto recua
        if (this.def.flying) {
          this.vx = awayDir * this.def.speed * 1.08;
          this.vy = -45;
        } else if (this.def.speed > 0 && (!this.onGround || this._hasFloorAhead(physicsWorld, awayDir))) {
          this.vx = awayDir * this.def.speed * 0.92;
        } else {
          this.vx = 0;
        }
        if (this.stateTimer <= 0 || dist >= this.personality.retreatRange * 1.45) {
          if (this.def.passive) {
            this.state = 'ambient';
          } else {
            this.state = this.cooldown <= 0 ? 'telegraph' : 'pursue';
            if (this.state === 'telegraph') this._enterTelegraph(px, py);
          }
        }
        break;
      }

      case 'investigate': {
        this.stateTimer -= dt;
        if (!player.health.dead && dist <= this.def.detectRange) {
          this.state = 'pursue';
          break;
        }
        const toLast = this.lastSeenX - cx;
        if (Math.abs(toLast) > 22 && this.def.speed > 0) {
          const dir = toLast >= 0 ? 1 : -1;
          this.facing = dir;
          if (!this.def.flying && this.onGround && !this._hasFloorAhead(physicsWorld, dir)) {
            this.vx = 0;
          } else {
            this.vx = dir * this.def.speed * 0.62;
          }
        } else {
          this.vx *= 0.8;
        }
        if (this.def.flying) {
          this.vy = Math.sin(this.animTime * 3.5) * 24;
        }
        if (this.stateTimer <= 0) {
          this.state = this.def.passive ? 'ambient' : (this.def.role === 'specialist_support' ? 'ambient' : 'patrol');
        }
        break;
      }

      case 'telegraph': {
        this.stateTimer -= dt;
        this.vx *= 0.78;
        if (this.def.flying) this.vy *= 0.78;
        this.facing = dx >= 0 ? 1 : -1;
        this.scaleX = 0.92 + Math.sin(this.animTime * 32) * 0.06;
        this.scaleY = 1.08 - Math.sin(this.animTime * 32) * 0.06;
        if (this.stateTimer <= 0) {
          this._executeAttack(dx, dy, dist, physicsWorld, combatSystem, events);
        }
        break;
      }

      case 'attack': {
        this.stateTimer -= dt;
        if (this.def.behavior === 'swoop_dive') {
          const ddx = this.diveTargetX - cx;
          const ddy = this.diveTargetY - cy;
          const d = Math.hypot(ddx, ddy) || 1;
          this.vx = (ddx / d) * 320;
          this.vy = (ddy / d) * 320;
        }
        if (this.stateTimer <= 0) {
          this.state = 'recover';
          this.stateTimer = 0.5 * this.personality.recoverScale;
          this.cooldown = this.def.attackCooldown;
          this.vx *= 0.35;
          if (this.def.flying) this.vy = -50;
        }
        break;
      }

      case 'recover': {
        this.stateTimer -= dt;
        this.vx *= 0.85;
        if (this.def.flying) {
          this.vy = Math.max(-90, Math.min(90, (this.homeY - this.y) * 1.8));
        }
        if (this.stateTimer <= 0) {
          this.state = this.def.passive ? 'ambient' : (this.def.role === 'specialist_support' ? 'ambient' : 'patrol');
        }
        break;
      }
    }

    // Inclinação animada por categoria (aéreos inclinam na direção do voo; terrestres inclinam no avanço)
    const targetTilt = this.def.flying
      ? Math.max(-0.22, Math.min(0.22, this.vx / 520))
      : (this.state === 'attack' ? this.facing * 0.14 : (Math.abs(this.vx) > 40 ? this.facing * 0.06 : 0));
    this.tiltRad += (targetTilt - this.tiltRad) * Math.min(1, dt * 12);

    if (!this.def.flying) {
      this.vy = Math.min(720, this.vy + 1420 * dt);
      physicsWorld.moveAndCollide(this, dt);
      if (this.onWallLeft || this.onWallRight) {
        this.facing *= -1;
        if (this.state === 'attack') this.stateTimer = 0;
      }
      if (this.y > physicsWorld.bounds.height + 80) {
        this.dead = true;
        this.state = 'dead';
        return;
      }
    } else {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.x = Math.max(8, Math.min(physicsWorld.bounds.width - this.w - 8, this.x));
      this.y = Math.max(24, Math.min(physicsWorld.bounds.height - this.h - 40, this.y));
    }

    if (!this.def.passive && this.def.damage > 0 && !player.health.dead && intersects(this, player)) {
      player.applyDamage(this.def.damage, cx, events);
    }
    this.animator.update(dt, this);
    this.tiltRad = this.animator.tiltRad;
  }

  _hasFloorAhead(physicsWorld, dir) {
    const probeX = dir > 0 ? this.x + this.w + 8 : this.x - 8;
    const probeY = this.y + this.h + 6;
    for (const s of physicsWorld.solids) {
      if (probeX >= s.x && probeX <= s.x + s.w && probeY >= s.y && probeY <= s.y + 36) {
        return true;
      }
    }
    return false;
  }

  _doPatrol(dt, physicsWorld) {
    if (this.def.speed <= 0) {
      this.vx = 0;
      return;
    }
    if (this.x <= this.patrolMinX) this.facing = 1;
    if (this.x >= this.patrolMaxX) this.facing = -1;
    if (!this.def.flying && this.onGround && !this._hasFloorAhead(physicsWorld, this.facing)) {
      this.facing *= -1;
    }
    this.vx = this.facing * this.def.speed * 0.72;
    if (this.def.flying) {
      this.vy = Math.sin(this.animTime * 2.8) * 34;
    }
  }

  _enterTelegraph(px, py) {
    this.state = 'telegraph';
    const isAdapting = (this.playerJumpCount >= 2.6 || this.playerDashCount >= 2.4);
    const adaptDelta = isAdapting ? 0.08 : 0;
    if (isAdapting) this.adaptedGlintTimer = 0.55;
    this.stateTimer = Math.max(0.34, (this.def.telegraphSec || 0.45) - adaptDelta);
    this.diveTargetX = px;
    this.diveTargetY = py;
  }

  _executeAttack(dx, dy, dist, physicsWorld, combatSystem, events) {
    const cx = this.x + this.w * 0.5;
    const cy = this.y + this.h * 0.5;
    const b = this.def.behavior;
    this.state = 'attack';
    this.scaleX = 1.16;
    this.scaleY = 0.88;

    if (b === 'patrol_burst') {
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx + this.facing * 16, y: cy,
        vx: this.facing * 320, vy: 0, damage: this.def.damage,
        color: this.def.accent, range: 360, size: 9
      });
      this.stateTimer = 0.25;
    } else if (b === 'ground_charge') {
      this.vx = this.facing * (this.def.chargeSpeed || 340);
      this.stateTimer = 0.42;
    } else if (b === 'dash_feint_striker') {
      this.vx = this.facing * (this.def.chargeSpeed || 360);
      this.vy = -210;
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx + this.facing * 18, y: cy,
        vx: this.facing * 380, vy: 0, damage: this.def.damage,
        color: this.def.accent, range: 220, size: 11
      });
      this.stateTimer = 0.38;
    } else if (b === 'leap_pounce') {
      this.vx = this.facing * 270;
      this.vy = -420;
      this.stateTimer = 0.45;
    } else if (b === 'hover_aimed_shot') {
      const d = dist || 1;
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx, y: cy,
        vx: (dx / d) * 300, vy: (dy / d) * 300,
        damage: this.def.damage, color: this.def.accent, range: 420, size: 9
      });
      this.stateTimer = 0.28;
    } else if (b === 'hover_spread') {
      const baseAngle = Math.atan2(dy, dx);
      for (const offset of [-0.26, 0, 0.26]) {
        const ang = baseAngle + offset;
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(ang) * 265, vy: Math.sin(ang) * 265,
          damage: this.def.damage, color: this.def.accent, range: 380, size: 8
        });
      }
      this.stateTimer = 0.3;
    } else if (b === 'mine_dropper') {
      this.vx = -this.facing * 140;
      for (const ox of [-18, 18]) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx + ox, y: this.y + this.h,
          vx: ox * 2.2, vy: 70, damage: this.def.damage,
          color: this.def.accent, range: 440, size: 11, gravity: 520
        });
      }
      this.stateTimer = 0.35;
    } else if (b === 'tri_laser_sweep') {
      for (const vy of [-115, 0, 115]) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx + this.facing * 18, y: cy,
          vx: this.facing * 290, vy, damage: this.def.damage,
          color: this.def.accent, range: 410, size: 9
        });
      }
      this.stateTimer = 0.34;
    } else if (b === 'arc_mortar') {
      const vx = Math.max(-240, Math.min(240, dx * 0.9));
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx, y: this.y,
        vx, vy: -420, damage: this.def.damage,
        color: this.def.accent, range: 640, size: 11, gravity: 780, interceptable: true
      });
      this.stateTimer = 0.35;
    } else if (b === 'shield_advance_shock') {
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx + this.facing * 20, y: this.y + this.h - 10,
        vx: this.facing * 250, vy: 0, damage: this.def.damage,
        color: this.def.accent, range: 260, size: 13
      });
      this.vx = this.facing * 120;
      this.stateTimer = 0.4;
    } else if (b === 'frost_nova_guard') {
      for (const dir of [-1, 1]) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx + dir * 18, y: this.y + this.h - 10,
          vx: dir * 235, vy: 0, damage: this.def.damage,
          color: this.def.accent, range: 270, size: 12
        });
      }
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx, y: this.y + 8,
        vx: this.facing * 210, vy: -140, damage: this.def.damage,
        color: this.def.accent, range: 300, size: 9, gravity: 320
      });
      this.stateTimer = 0.42;
    } else if (b === 'blink_and_cast') {
      const candidateX = Math.max(
        24,
        Math.min(
          physicsWorld.bounds.width - this.w - 24,
          Math.max(this.patrolMinX - 80, Math.min(this.patrolMaxX + 80, cx + (dx > 0 ? -110 : 110)))
        )
      );
      const probe = { x: candidateX, y: this.y, w: this.w, h: this.h };
      const solids = physicsWorld.getActiveSolids();
      let blocked = false;
      for (let i = 0; i < solids.length; i++) {
        if (intersects(probe, solids[i])) {
          blocked = true;
          break;
        }
      }
      if (!blocked) {
        this.x = candidateX;
      }
      combatSystem.spawnProjectile({
        owner: 'enemy', x: this.x + this.w * 0.5, y: cy,
        vx: this.facing * 310, vy: -35, damage: this.def.damage,
        color: this.def.accent, range: 400, size: 10
      });
      this.stateTimer = 0.32;
    } else if (b === 'lob_grenadier') {
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx + this.facing * 12, y: cy - 10,
        vx: this.facing * Math.max(150, Math.min(285, Math.abs(dx) * 0.85)),
        vy: -360,
        damage: this.def.damage, color: this.def.accent || '#2dd4bf',
        range: 620, size: 8, gravity: 780
      });
    } else if (b === 'homing_orb_caster') {
      const d = dist || 1;
      const nx = dx / d;
      const ny = dy / d;
      for (const spread of [-0.15, 0.15]) {
        const ang = Math.atan2(ny, nx) + spread;
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(ang) * 235, vy: Math.sin(ang) * 235,
          damage: this.def.damage, color: this.def.accent, range: 440, size: 11, interceptable: true
        });
      }
      this.stateTimer = 0.36;
    } else if (b === 'swoop_dive') {
      this.stateTimer = 0.52;
    } else if (b === 'support_pulse') {
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx + this.facing * 14, y: cy,
        vx: this.facing * 260, vy: 0, damage: this.def.damage,
        color: this.def.accent, range: 300, size: 10, interceptable: true
      });
      this.stateTimer = 0.34;
    } else if (b === 'deflect_guard') {
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx + this.facing * 16, y: cy,
        vx: this.facing * 310, vy: -30, damage: this.def.damage,
        color: this.def.accent, range: 340, size: 10, interceptable: true
      });
      this.stateTimer = 0.36;
    } else if (b === 'alarm_call') {
      events?.emit('enemy:alert', { id: this.id, x: cx, y: this.y });
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx + this.facing * 14, y: cy,
        vx: this.facing * 290, vy: 0, damage: this.def.damage,
        color: this.def.accent, range: 330, size: 9
      });
      this.stateTimer = 0.32;
    } else if (b === 'ambush_pounce') {
      this.vx = this.facing * 300;
      this.vy = -410;
      this.stateTimer = 0.44;
    } else if (b === 'decoy_flash') {
      const baseAng = Math.atan2(dy, dx);
      for (const off of [-0.2, 0.2]) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(baseAng + off) * 240, vy: Math.sin(baseAng + off) * 240,
          damage: this.def.damage, color: this.def.accent, range: 360, size: 10, interceptable: true
        });
      }
      this.vx = -this.facing * 120;
      this.stateTimer = 0.34;
    } else if (b === 'elite_barrage') {
      for (const vy of [-90, 0, 90]) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx + this.facing * 20, y: cy,
          vx: this.facing * 270, vy, damage: this.def.damage,
          color: this.def.accent, range: 430, size: 11, interceptable: vy !== 0
        });
      }
      this.stateTimer = 0.42;
    } else if (b === 'elite_ring_cast') {
      for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(ang) * 210, vy: Math.sin(ang) * 210,
          damage: this.def.damage, color: this.def.accent, range: 380, size: 11, interceptable: true
        });
      }
      this.stateTimer = 0.46;
    } else if (b === 'elite_charge_shock') {
      this.vx = this.facing * (this.def.chargeSpeed || 350);
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx + this.facing * 22, y: this.y + this.h - 10,
        vx: this.facing * 265, vy: 0, damage: this.def.damage,
        color: this.def.accent, range: 320, size: 13
      });
      this.stateTimer = 0.44;
    } else if (b === 'ambient_wander' || b === 'ambient_flutter') {
      this.stateTimer = 0.2;
    } else {
      this.stateTimer = 0.25;
    }

    events?.emit('enemy:attack', { id: this.id, behavior: b });
  }
}
