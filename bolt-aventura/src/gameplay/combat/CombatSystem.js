import { MAX_PROJECTILES } from '../../core/constants.js';
import { intersects, segmentIntersectsRect } from '../physics/AABB.js';
import { WEAPON_LIST, getWeaponByIndex } from './WeaponDefs.js';

export class CombatSystem {
  constructor() {
    this.weaponIndex = 0;
    this.cooldown = 0;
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
      hitIds: new Set()
    }));
  }

  get currentWeapon() {
    return getWeaponByIndex(this.weaponIndex);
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

  reset() {
    this.cooldown = 0;
    this.beams.length = 0;
    this.muzzleFlashes.length = 0;
    for (const p of this._pool) {
      p.active = false;
      p.hitIds.clear();
    }
    this.projectiles.length = 0;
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

  spawnProjectile({ owner, x, y, vx, vy, damage, color, range = 420, size = 8, piercing = false, gravity = 0 }) {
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
    slot.hitIds.clear();
    this.projectiles.push(slot);
    return slot;
  }

  tryPlayerFire(player, enemies, boss, physicsWorld, events) {
    if (this.cooldown > 0 || player.health.dead || player.hurtTimer > 0) return false;
    const weapon = this.currentWeapon;
    this.cooldown = weapon.cooldown;
    player.triggerFireRecoil?.();

    const muzzleX = player.facing > 0 ? player.x + player.w + 5 : player.x - 5;
    const muzzleY = player.y + player.h * 0.46;
    this.muzzleFlashes.push({ x: muzzleX, y: muzzleY, color: weapon.color, life: 0.065, maxLife: 0.065, radius: weapon.id === 'laser' ? 12 : 8 });

    if (weapon.type === 'projectile') {
      for (const deg of weapon.spreadDeg) {
        const rad = (deg * Math.PI) / 180;
        const vx = Math.cos(rad) * weapon.speed * player.facing;
        const vy = Math.sin(rad) * weapon.speed;
        this.spawnProjectile({
          owner: 'player',
          x: muzzleX,
          y: muzzleY,
          vx,
          vy,
          damage: weapon.damage,
          color: weapon.color,
          range: weapon.range,
          size: weapon.radius * 2,
          piercing: weapon.piercing
        });
      }
      events?.emit('combat:fire', { weaponId: weapon.id, x: muzzleX, y: muzzleY });
      return true;
    }

    if (weapon.type === 'beam') {
      let endX = muzzleX + player.facing * weapon.range;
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
          enemy.takeDamage(weapon.damage, { armorBreak: true, sourceX: muzzleX }, events);
          events?.emit('combat:impact', { x: enemy.x + enemy.w * 0.5, y: muzzleY, color: weapon.color });
        }
      }
      if (boss && !boss.dead && segmentIntersectsRect(muzzleX, muzzleY, endX, muzzleY, boss)) {
        boss.takeDamage(weapon.damage, { armorBreak: true, sourceX: muzzleX }, events);
        events?.emit('combat:impact', { x: boss.x + boss.w * 0.5, y: muzzleY, color: weapon.color });
      }

      events?.emit('combat:fire', { weaponId: weapon.id, x: muzzleX, y: muzzleY });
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
      // Um handler de evento (ex.: boss:defeated → clearEnemyProjectiles) pode encurtar a lista durante o laço.
      // Sem esta guarda, p era undefined → TypeError → GameLoop parava de agendar frames (jogo congelava ao matar o chefe).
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
