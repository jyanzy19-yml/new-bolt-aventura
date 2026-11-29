const DEFAULT_TUNING = Object.freeze({
  speed: 260, gravity: 1500, jumpVelocity: -560, dashSpeed: 620,
  dashDuration: 0.16, jumpBuffer: 0.12, coyoteTime: 0.1,
});
export function createPlayer(x = 80, y = 0) {
  return { x, y, width: 34, height: 46, vx: 0, vy: 0, grounded: false, facing: 1,
    coyoteRemaining: 0, jumpBufferRemaining: 0, dashRemaining: 0, dashAvailable: true };
}
function overlapsHorizontally(player, platform) {
  return player.x + player.width > platform.x && player.x < platform.x + platform.width;
}
/** Deterministic platform movement update. Platforms use top-left world coordinates. */
export function updatePlayer(player, deltaSeconds, input, platforms, tuning = DEFAULT_TUNING) {
  if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0 || deltaSeconds > 0.1) {
    throw new RangeError('deltaSeconds must be in (0, 0.1].');
  }
  if (player.grounded) {
    player.coyoteRemaining = tuning.coyoteTime; player.dashAvailable = true;
  } else player.coyoteRemaining = Math.max(0, player.coyoteRemaining - deltaSeconds);
  if (input.wasPressed('jump')) player.jumpBufferRemaining = tuning.jumpBuffer;
  else player.jumpBufferRemaining = Math.max(0, player.jumpBufferRemaining - deltaSeconds);
  const direction = Number(input.isHeld('right')) - Number(input.isHeld('left'));
  if (direction !== 0) player.facing = Math.sign(direction);
  if (input.wasPressed('dash') && player.dashAvailable) {
    player.dashRemaining = tuning.dashDuration; player.dashAvailable = false;
    player.vx = player.facing * tuning.dashSpeed; player.vy = 0;
  }
  if (player.jumpBufferRemaining > 0 && player.coyoteRemaining > 0) {
    player.vy = tuning.jumpVelocity; player.grounded = false;
    player.coyoteRemaining = 0; player.jumpBufferRemaining = 0;
  }
  if (player.dashRemaining > 0) {
    player.dashRemaining = Math.max(0, player.dashRemaining - deltaSeconds);
    player.vx = player.facing * tuning.dashSpeed;
  } else {
    player.vx = direction * tuning.speed; player.vy += tuning.gravity * deltaSeconds;
  }
  const previousBottom = player.y + player.height;
  player.x += player.vx * deltaSeconds; player.y += player.vy * deltaSeconds;
  player.x = Math.max(0, player.x); player.grounded = false;
  if (player.vy >= 0) {
    for (const platform of platforms) {
      const bottom = player.y + player.height;
      if (overlapsHorizontally(player, platform) && previousBottom <= platform.y && bottom >= platform.y) {
        player.y = platform.y - player.height; player.vy = 0; player.grounded = true; break;
      }
    }
  }
  input.consumePressed();
  return player;
}
export { DEFAULT_TUNING };
