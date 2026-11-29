import { createChronoProjectile } from './chrono-projectile.js';

/** Recovered prototype tuning from the historical combat handoff; all values remain provisional. */
export const CHRONO_PISTOL_TUNING = Object.freeze({
  attackCooldown: 0.30, attackBuffer: 0.16,
  projectileDamage: 1, projectileSpeed: 720, projectileLifetime: 1.4,
});
export function createChronoPistol() { return { cooldownRemaining: 0, bufferRemaining: 0 }; }
export function updateChronoPistol(weapon, deltaSeconds, input, player, projectiles) {
  weapon.cooldownRemaining = Math.max(0, weapon.cooldownRemaining - deltaSeconds);
  if (input.wasPressed('attack')) {
    weapon.bufferRemaining = CHRONO_PISTOL_TUNING.attackBuffer;
    input.consumePressed('attack');
  } else weapon.bufferRemaining = Math.max(0, weapon.bufferRemaining - deltaSeconds);
  if (player.defeated || weapon.bufferRemaining <= 0 || weapon.cooldownRemaining > 0) return false;
  const direction = player.facing < 0 ? -1 : 1;
  projectiles.push(createChronoProjectile({
    x: player.x + player.width / 2 + 26 * direction,
    y: player.y + player.height / 2 - 4,
    direction,
    speed: CHRONO_PISTOL_TUNING.projectileSpeed,
    damage: CHRONO_PISTOL_TUNING.projectileDamage,
    lifetime: CHRONO_PISTOL_TUNING.projectileLifetime,
  }));
  weapon.cooldownRemaining = CHRONO_PISTOL_TUNING.attackCooldown;
  weapon.bufferRemaining = 0;
  return true;
}
