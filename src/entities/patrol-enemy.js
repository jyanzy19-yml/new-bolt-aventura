import { HealthComponent } from '../combat/health.js';

/** Generic patrol implementation used only as a provisional enemy placeholder. */
export function createPatrolEnemy(x, y, {
  id = 'patrol-prototype',
  speed = 70,
  patrolDistance = 120,
  contactDamage = 1,
  maxHealth = 3,
} = {}) {
  return {
    id, x, y, width: 32, height: 40, originX: x, direction: 1,
    speed, patrolDistance, contactDamage,
    health: new HealthComponent(maxHealth),
    active: true,
  };
}

export function updatePatrolEnemy(enemy, deltaSeconds) {
  if (!enemy.active) return;
  enemy.x += enemy.direction * enemy.speed * deltaSeconds;
  const left = enemy.originX - enemy.patrolDistance;
  const right = enemy.originX + enemy.patrolDistance;
  if (enemy.x >= right) { enemy.x = right; enemy.direction = -1; }
  else if (enemy.x <= left) { enemy.x = left; enemy.direction = 1; }
}

export function damagePatrolEnemy(enemy, amount) {
  if (!enemy.active || !enemy.health.applyDamage(amount)) return false;
  if (enemy.health.depleted) enemy.active = false;
  return true;
}
