import { intersectsAabb } from '../physics/aabb.js';
import { damagePatrolEnemy } from '../entities/patrol-enemy.js';

export function createChronoProjectile({ x, y, direction, speed = 720, damage = 1, lifetime = 1.4 }) {
  return { x, y, width: 12, height: 5, direction: direction < 0 ? -1 : 1,
    speed: Math.max(1, speed), damage: Math.max(1, Math.trunc(damage)),
    remainingLifetime: Math.max(0.05, lifetime), active: true };
}

export function updateChronoProjectile(projectile, deltaSeconds, enemies, worldWidth, platforms = []) {
  if (!projectile.active) return false;
  projectile.x += projectile.direction * projectile.speed * deltaSeconds;
  projectile.remainingLifetime -= deltaSeconds;
  if (projectile.remainingLifetime <= 0 || projectile.x + projectile.width < 0 || projectile.x > worldWidth) {
    projectile.active = false; return false;
  }
  for (const platform of platforms) {
    if (!platform.oneWay && intersectsAabb(projectile, platform)) {
      projectile.active = false; return false;
    }
  }
  for (const enemy of enemies) {
    if (!enemy.active || !intersectsAabb(projectile, enemy)) continue;
    damagePatrolEnemy(enemy, projectile.damage);
    projectile.active = false; return true;
  }
  return false;
}
