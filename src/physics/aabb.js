/** Strict AABB overlap; touching edges are not penetration. */
export function intersectsAabb(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x
    && a.y < b.y + b.height && a.y + a.height > b.y;
}

/**
 * Resolve axis-separated movement against solid and one-way platforms.
 * One-way platforms collide only while descending through their top face.
 */
export function moveAndCollide(body, deltaX, deltaY, platforms) {
  let hitWall = false;
  let hitCeiling = false;
  let grounded = false;

  body.x += deltaX;
  for (const platform of platforms) {
    if (platform.oneWay || !intersectsAabb(body, platform)) continue;
    if (deltaX > 0) body.x = platform.x - body.width;
    else if (deltaX < 0) body.x = platform.x + platform.width;
    hitWall = true;
  }

  const previousTop = body.y;
  const previousBottom = body.y + body.height;
  body.y += deltaY;

  for (const platform of platforms) {
    if (body.x + body.width <= platform.x || body.x >= platform.x + platform.width) continue;
    const platformBottom = platform.y + platform.height;
    const currentBottom = body.y + body.height;
    const currentTop = body.y;

    if (deltaY > 0 && previousBottom <= platform.y && currentBottom >= platform.y) {
      body.y = platform.y - body.height;
      grounded = true;
      break;
    }

    if (platform.oneWay) continue;

    if (deltaY < 0 && previousTop >= platformBottom && currentTop <= platformBottom) {
      body.y = platformBottom;
      hitCeiling = true;
      break;
    }
  }

  return { grounded, hitCeiling, hitWall };
}
