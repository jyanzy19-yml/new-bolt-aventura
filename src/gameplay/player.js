import { HealthComponent } from '../combat/health.js';
import { moveAndCollide } from '../physics/aabb.js';

export const DEFAULT_TUNING = Object.freeze({
  runSpeed: 220, groundAcceleration: 1600, groundDeceleration: 2000,
  airControl: 0.85, airDeceleration: 900, gravity: 1400,
  fallGravityMultiplier: 1.5, maxFallSpeed: 720, jumpVelocity: -560,
  jumpCutMultiplier: 0.45, jumpBuffer: 0.12, coyoteTime: 0.1, airJumps: 1,
  dashSpeed: 520, dashDuration: 0.16, dashCooldown: 0.45, dashBuffer: 0.12,
  maxHealth: 3, damageInvulnerability: 0.9, damageKnockback: 300,
});

function moveToward(value, target, maxDelta) {
  if (Math.abs(target - value) <= maxDelta) return target;
  return value + Math.sign(target - value) * maxDelta;
}
function consumePlayerEdges(input) {
  input.consumePressed('jump');
  input.consumePressed('dash');
}

export function createPlayer(x = 80, y = 0) {
  return {
    x, y, width: 34, height: 46, vx: 0, vy: 0,
    grounded: false, facing: 1, state: 'FALLING',
    coyoteRemaining: 0, jumpBufferRemaining: 0, jumpCutApplied: false,
    dashRemaining: 0, dashBufferRemaining: 0, dashCooldownRemaining: 0,
    airDashAvailable: true, airJumpsRemaining: DEFAULT_TUNING.airJumps, invulnerabilityRemaining: 0,
    health: new HealthComponent(DEFAULT_TUNING.maxHealth), defeated: false,
  };
}

export function defeatPlayer(player) {
  if (player.defeated) return false;
  if (player.health.currentHealth > 0) player.health.applyDamage(player.health.currentHealth);
  player.defeated = true;
  player.state = 'DEAD';
  player.vx = 0;
  player.vy = 0;
  return true;
}

export function takePlayerDamage(player, amount, knockbackDirection = 0, tuning = DEFAULT_TUNING) {
  if (player.defeated || player.invulnerabilityRemaining > 0 || !player.health.applyDamage(amount)) return false;
  if (player.health.depleted) {
    player.defeated = true; player.state = 'DEAD'; player.vx = 0; player.vy = 0;
    return true;
  }
  const direction = Math.sign(knockbackDirection) || -player.facing;
  player.invulnerabilityRemaining = tuning.damageInvulnerability;
  player.vx = direction * tuning.damageKnockback;
  player.vy = -tuning.damageKnockback * 0.35;
  player.state = 'DAMAGED';
  return true;
}

export function updatePlayer(player, deltaSeconds, input, platforms, tuning = DEFAULT_TUNING) {
  if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0 || deltaSeconds > 0.1) {
    throw new RangeError('deltaSeconds must be in (0, 0.1].');
  }
  if (player.defeated) { consumePlayerEdges(input); return player; }

  player.invulnerabilityRemaining = Math.max(0, player.invulnerabilityRemaining - deltaSeconds);
  player.dashCooldownRemaining = Math.max(0, player.dashCooldownRemaining - deltaSeconds);
  if (player.grounded) {
    player.coyoteRemaining = tuning.coyoteTime;
    player.airDashAvailable = true;
    player.airJumpsRemaining = tuning.airJumps;
  } else player.coyoteRemaining = Math.max(0, player.coyoteRemaining - deltaSeconds);

  if (input.wasPressed('jump')) player.jumpBufferRemaining = tuning.jumpBuffer;
  else player.jumpBufferRemaining = Math.max(0, player.jumpBufferRemaining - deltaSeconds);
  if (input.wasPressed('dash')) player.dashBufferRemaining = tuning.dashBuffer;
  else player.dashBufferRemaining = Math.max(0, player.dashBufferRemaining - deltaSeconds);

  const direction = Number(input.isHeld('right')) - Number(input.isHeld('left'));
  if (direction !== 0) player.facing = Math.sign(direction);

  const canDash = player.dashCooldownRemaining <= 0 && (player.grounded || player.airDashAvailable);
  if (player.dashRemaining <= 0 && player.dashBufferRemaining > 0 && canDash) {
    player.facing = direction !== 0 ? Math.sign(direction) : player.facing;
    player.dashRemaining = tuning.dashDuration;
    player.dashCooldownRemaining = tuning.dashCooldown;
    player.dashBufferRemaining = 0;
    if (!player.grounded) player.airDashAvailable = false;
  }

  if (player.dashRemaining > 0) {
    player.dashRemaining = Math.max(0, player.dashRemaining - deltaSeconds);
    player.vx = player.facing * tuning.dashSpeed;
    player.vy = 0;
    const collision = moveAndCollide(player, player.vx * deltaSeconds, 0, platforms);
    if (collision.hitWall) { player.vx = 0; player.dashRemaining = 0; }
    player.grounded = collision.grounded;
    player.state = player.dashRemaining > 0 ? 'DASHING' : 'FALLING';
    consumePlayerEdges(input);
    return player;
  }

  const canGroundJump = player.coyoteRemaining > 0;
  const canAirJump = player.airJumpsRemaining > 0;
  if (player.jumpBufferRemaining > 0 && (canGroundJump || canAirJump)) {
    if (!canGroundJump) player.airJumpsRemaining -= 1;
    player.vy = tuning.jumpVelocity;
    player.grounded = false;
    player.coyoteRemaining = 0;
    player.jumpBufferRemaining = 0;
    player.jumpCutApplied = false;
  }

  const targetSpeed = direction * tuning.runSpeed;
  if (direction !== 0) {
    const acceleration = player.grounded ? tuning.groundAcceleration : tuning.groundAcceleration * tuning.airControl;
    player.vx = moveToward(player.vx, targetSpeed, acceleration * deltaSeconds);
  } else {
    const deceleration = player.grounded ? tuning.groundDeceleration : tuning.airDeceleration;
    player.vx = moveToward(player.vx, 0, deceleration * deltaSeconds);
  }

  if (player.vy < 0 && !player.jumpCutApplied && !input.isHeld('jump')) {
    player.vy *= tuning.jumpCutMultiplier;
    player.jumpCutApplied = true;
  }
  const gravity = tuning.gravity * (player.vy > 0 ? tuning.fallGravityMultiplier : 1);
  player.vy = Math.min(player.vy + gravity * deltaSeconds, tuning.maxFallSpeed);

  const collision = moveAndCollide(player, player.vx * deltaSeconds, player.vy * deltaSeconds, platforms);
  player.grounded = collision.grounded;
  if (collision.grounded || collision.hitCeiling) player.vy = 0;
  if (collision.hitWall) player.vx = 0;
  if (collision.grounded) player.jumpCutApplied = false;
  player.x = Math.max(0, player.x);
  player.state = player.grounded ? 'GROUNDED' : player.vy < 0 ? 'RISING' : 'FALLING';
  consumePlayerEdges(input);
  return player;
}
