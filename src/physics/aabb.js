/** Strict AABB overlap; touching edges are not penetration. */
export function intersectsAabb(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x
    && a.y < b.y + b.height && a.y + a.height > b.y;
}

/** Axis-separated swept AABB resolution; prevents tunneling through thin static platforms. */
export function moveAndCollide(body, deltaX, deltaY, platforms) {
  let hitWall = false;
  let hitCeiling = false;
  let grounded = false;

  const startX = body.x;
  const startRight = startX + body.width;
  const nextX = startX + deltaX;
  let resolvedX = nextX;

  if (deltaX !== 0) {
    for (const platform of platforms) {
      if (platform.oneWay) continue;
      const verticalOverlap = body.y < platform.y + platform.height
        && body.y + body.height > platform.y;
      if (!verticalOverlap) continue;

      const overlapsAtDestination = intersectsAabb(
        { x: nextX, y: body.y, width: body.width, height: body.height },
        platform,
      );
      const crossedRightFace = deltaX > 0 && startRight <= platform.x
        && nextX + body.width > platform.x;
      const crossedLeftFace = deltaX < 0 && startX >= platform.x + platform.width
        && nextX < platform.x + platform.width;
      if (!overlapsAtDestination && !crossedRightFace && !crossedLeftFace) continue;

      const candidate = deltaX > 0 ? platform.x - body.width : platform.x + platform.width;
      if (deltaX > 0) resolvedX = Math.min(resolvedX, candidate);
      else resolvedX = Math.max(resolvedX, candidate);
      hitWall = true;
    }
  }
  body.x = resolvedX;

  const previousTop = body.y;
  const previousBottom = body.y + body.height;
  const nextY = previousTop + deltaY;

  if (deltaY > 0) {
    let landingY = Infinity;
    for (const platform of platforms) {
      const horizontalOverlap = body.x + body.width > platform.x
        && body.x < platform.x + platform.width;
      if (!horizontalOverlap) continue;
      if (previousBottom <= platform.y && nextY + body.height >= platform.y) {
        landingY = Math.min(landingY, platform.y - body.height);
      }
    }
    if (landingY !== Infinity) {
      body.y = landingY;
      grounded = true;
    } else body.y = nextY;
  } else if (deltaY < 0) {
    let ceilingY = -Infinity;
    for (const platform of platforms) {
      if (platform.oneWay) continue;
      const horizontalOverlap = body.x + body.width > platform.x
        && body.x < platform.x + platform.width;
      if (!horizontalOverlap) continue;
      const platformBottom = platform.y + platform.height;
      if (previousTop >= platformBottom && nextY <= platformBottom) {
        ceilingY = Math.max(ceilingY, platformBottom);
      }
    }
    if (ceilingY !== -Infinity) {
      body.y = ceilingY;
      hitCeiling = true;
    } else body.y = nextY;
  }

  return { grounded, hitCeiling, hitWall };
}
