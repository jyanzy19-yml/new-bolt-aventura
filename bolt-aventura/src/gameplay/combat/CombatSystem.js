import { MAX_PROJECTILES } from '../../core/constants.js';
import { intersects, segmentIntersectsRect } from '../physics/AABB.js';
import { WEAPON_LIST, getWeaponByIndex } from './WeaponDefs.js';

export class CombatSystem {
  constructor() {
    this.weaponIndex = 0;
    this.cooldown = 0;
    this.autoFireEnabled = false;
    this.weaponModifiers = { pistol: { cooldownMult: 1, rangeBonus: 0 }, triple: { cooldownMult: 1, rangeBonus: 0 }, laser: { cooldownMult: 1, rangeBonus: 0 } };
    this.overchargeActive = false;
    this.temporaryDamageMultiplier = 1.0;
    this.projectiles = [];
    this.beams = [];
    this.muzzleFlashes = [];
    this._pool = Array.from({ length: MAX_PROJECTILES }, () => ({
      active: false,
      owner: 'player',
      x: 0,
      y: 0,
      w: 8,
      h: 8,
      vx: 0,
      vy: 0,
      damage: 10,
      color: '#00e5ff',
      rangeLeft: 300,
      piercing: false,
      gravity: 0,
      interceptable: false,
      canIntercept: false,
      hitIds: new Set()
    }));
  }

  get currentWeapon() {
    return getWeaponByIndex(this.weaponIndex);
  }

  setWeaponModifiers(mods) {
    if (mods && typeof mods === 'object') {
      this.weaponModifiers = { ...this.weaponModifiers, ...mods };
    }
  }

  setOverchargeActive(active) {
    this.overchargeActive = Boolean(active);
  }

  setAutoFire(enabled, events = null) {
    const next = Boolean(enabled);
    if (this.autoFireEnabled === next) return this.autoFireEnabled;
    this.autoFireEnabled = next;
    events?.emit('combat:autoFireChanged', { enabled: this.autoFireEnabled });
    return this.autoFireEnabled;
  }

  toggleAutoFire(events = null) {
    return this.setAutoFire(!this.autoFireEnabled, events);
  }

  selectWeapon(index, events) {
    const safe = ((index % WEAPON_LIST.length) + WEAPON_LIST.length) % WEAPON_LIST.length;
    if (this.weaponIndex === safe) return this.currentWeapon;
    this.weaponIndex = safe;
    events?.emit('combat:weaponChanged', { weapon: this.currentWeapon, index: safe });
    return this.currentWeapon;
  }

  cycleWeapon(events) {
    return this.selectWeapon(this.weaponIndex + 1, events);
  }

  reset(events = null) {
    this.cooldown = 0;
    this.setAutoFire(false, events);
    this.beams.length = 0;
    this.muzzleFlashes.length = 0;
    for (const p of this._pool) {
      p.active = false;
      p.hitIds.clear();
    }
    this.projectiles.length = 0;
  }

  interceptEnemyProjectilesInRadius(cx, cy, radius = 175, events = null) {
    let intercepted = 0;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      if (!p || !p.active || p.owner !== 'enemy' || !p.interceptable) continue;
      const px = p.x + p.w * 0.5;
      const py = p.y + p.h * 0.5;
      if (Math.hypot(px - cx, py - cy) <= radius) {
        p.active = false;
        p.hitIds.clear();
        this.projectiles.splice(i, 1);
        intercepted++;
        events?.emit('combat:intercept', { x: px, y: py, source: 'emp' });
      }
    }
    return intercepted;
  }

  clearEnemyProjectiles() {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      if (p.owner === 'enemy') {
        p.active = false;
        p.hitIds.clear();
        this.projectiles.splice(i, 1);
      }
    }
  }

  spawnProjectile({ owner, x, y, vx, vy, damage, color, range = 420, size = 8, piercing = false, gravity = 0, interceptable = false, canIntercept = false }) {
    const slot = this._pool.find((p) => !p.active);
    if (!slot) return null;
    slot.active = true;
    slot.owner = owner;
    slot.x = x - size * 0.5;
    slot.y = y - size * 0.5;
    slot.w = size;
    slot.h = size;
    slot.vx = vx;
    slot.vy = vy;
    slot.damage = damage;
    slot.color = color;
    slot.rangeLeft = range;
    slot.piercing = piercing;
    slot.gravity = gravity;
    slot.interceptable = Boolean(interceptable);
    slot.canIntercept = Boolean(canIntercept);
    slot.hitIds.clear();
    this.projectiles.push(slot);
    return slot;
  }

  tryPlayerFire(player, enemies, boss, physicsWorld, events, synergy = null, destructibles = null) {
    if (this.cooldown > 0 || player.health.dead || player.hurtTimer > 0) return false;
    const weapon = this.currentWeapon;
    const mod = this.weaponModifiers[weapon.id] || { cooldownMult: 1, rangeBonus: 0 };
    const overchargeMult = this.overchargeActive ? 0.78 : 1.0;
    this.cooldown = weapon.cooldown * mod.cooldownMult * overchargeMult;
    const effectiveRange = weapon.range + (mod.rangeBonus || 0);
    player.triggerFireRecoil?.(weapon.id);

    const muzzleX = player.facing > 0 ? player.x + player.w + 5 : player.x - 5;
    const muzzleY = player.y + player.h * 0.46;
    this.muzzleFlashes.push({
      x: muzzleX,
      y: muzzleY,
      color: weapon.color,
      life: 0.075,
      maxLife: 0.075,
      radius: weapon.id === 'laser' ? 13 : (weapon.id === 'triple' ? 10 : 8)
    });

    if (weapon.type === 'projectile') {
      const postDashImpulse = weapon.id === 'triple' && Boolean(synergy?.isPostDashImpulseReady);
      const spreadScale = postDashImpulse ? 0.62 : 1.0;
      const dmgMult = (postDashImpulse ? 1.15 : 1.0) * (this.temporaryDamageMultiplier || 1.0);
      if (postDashImpulse) {
        events?.emit('synergy:triggered', { kind: 'impulse', x: muzzleX, y: muzzleY });
      }
      for (const deg of weapon.spreadDeg) {
        const rad = (deg * spreadScale * Math.PI) / 180;
        const vx = Math.cos(rad) * weapon.speed * player.facing;
        const vy = Math.sin(rad) * weapon.speed;
        this.spawnProjectile({
          owner: 'player',
          x: muzzleX,
          y: muzzleY,
          vx,
          vy,
          damage: Math.round(weapon.damage * dmgMult),
          color: postDashImpulse ? '#fef08a' : weapon.color,
          range: effectiveRange,
          size: weapon.radius * 2,
          piercing: weapon.piercing,
          canIntercept: weapon.id === 'triple'
        });
      }
      events?.emit('combat:fire', { weaponId: weapon.id, x: muzzleX, y: muzzleY, auto: this.autoFireEnabled });
      return true;
    }

    if (weapon.type === 'beam') {
      let endX = muzzleX + player.facing * effectiveRange;
      let hitWall = false;
      const solids = physicsWorld.getActiveSolids();
      for (const s of solids) {
        if (muzzleY >= s.y && muzzleY <= s.y + s.h) {
          if (player.facing > 0 && s.x >= muzzleX && s.x < endX) {
            endX = s.x;
            hitWall = true;
          } else if (player.facing < 0 && s.x + s.w <= muzzleX && s.x + s.w > endX) {
            endX = s.x + s.w;
            hitWall = true;
          }
        }
      }

      this.beams.push({
        x1: muzzleX,
        y1: muzzleY,
        x2: endX,
        y2: muzzleY,
        color: weapon.color,
        life: weapon.beamDuration,
        maxLife: weapon.beamDuration
      });

      if (hitWall) {
        events?.emit('combat:impact', { x: endX, y: muzzleY, color: weapon.color });
      }

      for (const enemy of enemies) {
        if (enemy.dead) continue;
        if (segmentIntersectsRect(muzzleX, muzzleY, endX, muzzleY, enemy)) {
          const resonant = Boolean(synergy?.consumeEmpResonance?.(enemy.id));
          const finalDmg = Math.round((resonant ? weapon.damage * 1.25 : weapon.damage) * (this.temporaryDamageMultiplier || 1.0));
          enemy.takeDamage(finalDmg, { armorBreak: true, sourceX: muzzleX }, events);
          events?.emit('combat:impact', { x: enemy.x + enemy.w * 0.5, y: muzzleY, color: resonant ? '#00e5ff' : weapon.color });
          if (resonant) {
            events?.emit('synergy:triggered', { kind: 'resonance', x: enemy.x + enemy.w * 0.5, y: enemy.y });
          }
        }
      }
      destructibles?.hitWithBeam?.(muzzleX, muzzleY, endX, muzzleY, weapon.damage, events);
      if (boss && !boss.dead && segmentIntersectsRect(muzzleX, muzzleY, endX, muzzleY, boss)) {
        boss.takeDamage(Math.round(weapon.damage * (this.temporaryDamageMultiplier || 1.0)), { armorBreak: true, sourceX: muzzleX }, events);
        events?.emit('combat:impact', { x: boss.x + boss.w * 0.5, y: muzzleY, color: weapon.color });
      }

      events?.emit('combat:fire', { weaponId: weapon.id, x: muzzleX, y: muzzleY, auto: this.autoFireEnabled });
      return true;
    }
    return false;
  }

  update(dt, player, enemies, boss, physicsWorld, events) {
    if (this.cooldown > 0) this.cooldown = Math.max(0, this.cooldown - dt);

    for (let i = this.beams.length - 1; i >= 0; i--) {
      this.beams[i].life -= dt;
      if (this.beams[i].life <= 0) this.beams.splice(i, 1);
    }
    for (let i = this.muzzleFlashes.length - 1; i >= 0; i--) {
      this.muzzleFlashes[i].life -= dt;
      if (this.muzzleFlashes[i].life <= 0) this.muzzleFlashes.splice(i, 1);
    }

    const solids = physicsWorld.getActiveSolids();

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      if (!p) continue;
      if (!p.active) {
        const idx = this.projectiles.indexOf(p);
        if (idx >= 0) this.projectiles.splice(idx, 1);
        continue;
      }

      if (p.gravity) p.vy += p.gravity * dt;
      const dx = p.vx * dt;
      const dy = p.vy * dt;
      p.x += dx;
      p.y += dy;
      p.rangeLeft -= Math.hypot(dx, dy);

      let remove = p.rangeLeft <= 0 || p.x < -40 || p.x > physicsWorld.bounds.width + 40 || p.y > physicsWorld.bounds.height + 80;

      if (!remove) {
        for (const s of solids) {
          if (intersects(p, s)) {
            remove = true;
            events?.emit('combat:impact', { x: p.x, y: p.y, color: p.color });
            break;
          }
        }
      }

      if (!remove && p.owner === 'player') {
        if (p.canIntercept) {
          for (let j = this.projectiles.length - 1; j >= 0; j--) {
            const other = this.projectiles[j];
            if (!other || !other.active || other.owner !== 'enemy' || !other.interceptable) continue;
            if (intersects(p, other)) {
              other.active = false;
              other.hitIds.clear();
              events?.emit('combat:intercept', { x: other.x + other.w * 0.5, y: other.y + other.h * 0.5, source: 'triple' });
              if (!p.piercing) {
                remove = true;
                break;
              }
            }
          }
        }
        if (remove) {
          p.active = false;
          const idx = this.projectiles.indexOf(p);
          if (idx >= 0) this.projectiles.splice(idx, 1);
          continue;
        }
        for (const enemy of enemies) {
          if (enemy.dead || p.hitIds.has(enemy.id)) continue;
          if (intersects(p, enemy)) {
            enemy.takeDamage(p.damage, { armorBreak: false, sourceX: p.x }, events);
            p.hitIds.add(enemy.id);
            events?.emit('combat:impact', { x: p.x, y: p.y, color: p.color });
            if (!p.piercing) {
              remove = true;
              break;
            }
          }
        }
        if (!remove && boss && !boss.dead && !p.hitIds.has(boss.id) && intersects(p, boss)) {
          boss.takeDamage(p.damage, { armorBreak: false, sourceX: p.x }, events);
          p.hitIds.add(boss.id);
          events?.emit('combat:impact', { x: p.x, y: p.y, color: p.color });
          if (!p.piercing) remove = true;
        }
      } else if (!remove && p.owner === 'enemy') {
        if (!player.health.dead && intersects(p, player)) {
          player.applyDamage(p.damage, p.x, events);
          events?.emit('combat:impact', { x: p.x, y: p.y, color: p.color });
          remove = true;
        }
      }

      if (remove) {
        p.active = false;
        const idx = this.projectiles.indexOf(p);
        if (idx >= 0) this.projectiles.splice(idx, 1);
      }
    }
  }
}
