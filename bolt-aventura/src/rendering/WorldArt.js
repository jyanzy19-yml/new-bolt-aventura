import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../core/constants.js';

const _bgGradCache = new Map();
const _skyGradCache = new Map();
const WORLD_TILE_INDEX = { W1: 0, W2: 1, W3: 2, W4: 3, W5: 4, W6: 5, W7: 6, FINAL: 7 };

function getCachedBottomGradient(ctx, theme) {
  const key = `${theme.id}:${theme.farLayer}:${theme.skyTop}`;
  let grad = _bgGradCache.get(key);
  if (!grad) {
    grad = ctx.createLinearGradient(0, 360, 0, LOGICAL_HEIGHT);
    grad.addColorStop(0, theme.farLayer);
    grad.addColorStop(1, theme.skyTop);
    _bgGradCache.set(key, grad);
  }
  return grad;
}

function getCachedSkyGradient(ctx, theme) {
  const key = `${theme.id}:${theme.skyTop}:${theme.skyBottom}`;
  let grad = _skyGradCache.get(key);
  if (!grad) {
    grad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    grad.addColorStop(0, theme.skyTop);
    grad.addColorStop(1, theme.skyBottom);
    _skyGradCache.set(key, grad);
  }
  return grad;
}

export function drawWorldParallaxAndAtmosphere(ctx, theme, camera, time, assets = null, lowParticleMode = false) {
  const wl = (theme.id || 'W1').toLowerCase();
  const bgImg = assets?.get?.(`bg_${wl}`);
  const midImg = assets?.get?.(`mid_${wl}`);

  if (bgImg) {
    // Layer 1: Far Sky & Horizon Parallax (0.14x)
    const farShift = Math.floor(((camera.x * 0.14) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH);
    ctx.drawImage(bgImg, -farShift, 0, LOGICAL_WIDTH, 390);
    ctx.drawImage(bgImg, LOGICAL_WIDTH - farShift, 0, LOGICAL_WIDTH, 390);

    // Lower atmospheric fade behind playfield
    ctx.fillStyle = getCachedBottomGradient(ctx, theme);
    ctx.fillRect(0, 388, LOGICAL_WIDTH, LOGICAL_HEIGHT - 388);

    // Layer 2: Dedicated Midground Architectural Parallax (0.40x)
    if (midImg) {
      const midShift = Math.floor(((camera.x * 0.40) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH);
      ctx.drawImage(midImg, -midShift, 225, LOGICAL_WIDTH, 240);
      ctx.drawImage(midImg, LOGICAL_WIDTH - midShift, 225, LOGICAL_WIDTH, 240);
    }

    // Layer 3: Living Ecosystem & Weather Atmosphere
    _drawWorldEcosystemAndWeather(ctx, theme, camera, time, lowParticleMode);
    return;
  }

  // Procedural fallback if raster assets are unavailable
  ctx.fillStyle = getCachedSkyGradient(ctx, theme);
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  _drawWorldEcosystemAndWeather(ctx, theme, camera, time, lowParticleMode);
}

function _drawWorldEcosystemAndWeather(ctx, theme, camera, time, lowParticleMode) {
  const wid = theme.id;
  const density = lowParticleMode ? 0.5 : 1.0;

  ctx.save();
  if (wid === 'W1') {
    // Cybercore: Passing distant civil transit drones + energy dust
    const nDrones = lowParticleMode ? 2 : 4;
    for (let i = 0; i < nDrones; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      const dx = ((i * 250 + time * 68 * dir - camera.x * 0.28) % (LOGICAL_WIDTH + 80) + (LOGICAL_WIDTH + 80)) % (LOGICAL_WIDTH + 80) - 40;
      const dy = 115 + i * 38 + Math.sin(time * 2.4 + i) * 5;
      ctx.fillStyle = '#0b1629';
      ctx.fillRect(dx, dy, 18, 6);
      ctx.fillStyle = i % 2 === 0 ? '#00e5ff' : '#ffca28';
      ctx.fillRect(dir > 0 ? dx + 14 : dx, dy + 2, 4, 2);
    }
  } else if (wid === 'W2') {
    // Egito Futurista: Drifting golden sand motes + soaring distant desert birds
    ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
    const n = Math.round(18 * density);
    for (let i = 0; i < n; i++) {
      const mx = ((i * 113 - time * 55) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH;
      const my = ((i * 67 + Math.sin(time + i) * 14) % LOGICAL_HEIGHT + LOGICAL_HEIGHT) % LOGICAL_HEIGHT;
      ctx.fillRect(mx, my, 3, 2);
    }
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.55)';
    ctx.lineWidth = 1.5;
    for (let b = 0; b < 3; b++) {
      const bx = ((b * 310 + time * 42 - camera.x * 0.18) % (LOGICAL_WIDTH + 60)) - 30;
      const by = 82 + b * 24 + Math.sin(time * 4 + b) * 4;
      const wing = Math.sin(time * 9 + b * 2) * 4;
      ctx.beginPath();
      ctx.moveTo(bx - 7, by + wing);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + 7, by + wing);
      ctx.stroke();
    }
  } else if (wid === 'W3') {
    // Cidade dos Segredos: Sweeping noir searchlights + diagonal rain streaks
    if (!lowParticleMode) {
      const sweep = Math.sin(time * 0.7) * 90;
      ctx.fillStyle = 'rgba(251, 191, 36, 0.06)';
      ctx.beginPath();
      ctx.moveTo(220, LOGICAL_HEIGHT);
      ctx.lineTo(140 + sweep, 0);
      ctx.lineTo(240 + sweep, 0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    const n = Math.round(28 * density);
    for (let i = 0; i < n; i++) {
      const rx = ((i * 83 - time * 145) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH;
      const ry = ((i * 61 + time * 430) % LOGICAL_HEIGHT);
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 5, ry + 15);
    }
    ctx.stroke();
  } else if (wid === 'W4') {
    // Dark Fantasy: Glowing spectral fireflies / spores rising slowly
    const n = Math.round(20 * density);
    for (let i = 0; i < n; i++) {
      const fx = ((i * 97 + Math.sin(time * 1.4 + i) * 24 - camera.x * 0.2) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH;
      const fy = ((i * 67 - time * 24) % LOGICAL_HEIGHT + LOGICAL_HEIGHT) % LOGICAL_HEIGHT;
      const pulse = 0.35 + Math.abs(Math.sin(time * 3 + i)) * 0.55;
      ctx.fillStyle = i % 2 === 0 ? `rgba(232, 121, 249, ${pulse})` : `rgba(56, 189, 248, ${pulse})`;
      ctx.fillRect(fx, fy, 3, 3);
    }
  } else if (wid === 'W5') {
    // Reino Medieval do Pôr do Sol: Golden floating light petals & swallows
    ctx.fillStyle = 'rgba(253, 224, 71, 0.52)';
    const n = Math.round(18 * density);
    for (let i = 0; i < n; i++) {
      const px = ((i * 107 + time * 30) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH;
      const py = ((i * 59 + Math.sin(time * 2 + i) * 16 - time * 10) % LOGICAL_HEIGHT + LOGICAL_HEIGHT) % LOGICAL_HEIGHT;
      ctx.fillRect(px, py, 3.5, 2.5);
    }
  } else if (wid === 'W6') {
    // Vaporwave / Las Vegas: Animated perspective synth grid + neon sparks
    ctx.strokeStyle = 'rgba(0, 245, 255, 0.20)';
    ctx.lineWidth = 1;
    const gridShift = (time * 18) % 24;
    for (let y = 394 + gridShift; y < LOGICAL_HEIGHT; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_WIDTH, y);
      ctx.stroke();
    }
  } else if (wid === 'W7') {
    // Natal / NY Futurista: Soft layered falling snow
    ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
    const n = Math.round(32 * density);
    for (let i = 0; i < n; i++) {
      const sx = ((i * 97 + time * (18 + (i % 4) * 7) + Math.sin(time * 1.8 + i) * 12 - camera.x * 0.25) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH;
      const sy = ((i * 53 + time * (42 + (i % 5) * 9)) % LOGICAL_HEIGHT);
      const sz = 2 + (i % 2.5);
      ctx.fillRect(sx, sy, sz, sz);
    }
  } else if (wid === 'FINAL') {
    // Eternity Core: Orbiting cosmic light motes
    const n = Math.round(22 * density);
    for (let i = 0; i < n; i++) {
      const ang = time * 0.45 + (i / n) * Math.PI * 2;
      const r = 140 + (i % 4) * 65;
      const cx = LOGICAL_WIDTH * 0.5 + Math.cos(ang) * r * 1.6;
      const cy = 200 + Math.sin(ang) * r * 0.5;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 215, 0, 0.55)' : 'rgba(0, 229, 255, 0.55)';
      ctx.fillRect(cx, cy, 3, 3);
    }
  }
  ctx.restore();
}

// Non-intrusive foreground parallax silhouettes along extreme bottom margin (1.22x speed)
export function drawForegroundDepthLayer(ctx, theme, camera, lowParticleMode = false) {
  if (lowParticleMode) return;
  const shift = Math.floor(((camera.x * 1.22) % 320 + 320) % 320);
  ctx.save();
  ctx.fillStyle = 'rgba(4, 7, 15, 0.55)';
  for (let x = -shift; x < LOGICAL_WIDTH + 320; x += 320) {
    // Low silhouette framing purely at bottom 16px — never obscures gameplay platforms/hazards
    ctx.beginPath();
    ctx.moveTo(x, LOGICAL_HEIGHT);
    ctx.lineTo(x + 28, LOGICAL_HEIGHT - 16);
    ctx.lineTo(x + 92, LOGICAL_HEIGHT - 12);
    ctx.lineTo(x + 124, LOGICAL_HEIGHT);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawTexturedSolid(ctx, s, theme, assets = null) {
  const tileAtlas = assets?.get?.('world_tiles');
  if (tileAtlas && s.w >= 40 && s.h >= 24) {
    const idx = WORLD_TILE_INDEX[theme.id] ?? 0;
    const sx = idx * 64;
    const hasMultiRow = tileAtlas.height >= 192;
    const topH = Math.min(64, s.h);

    // Row 0 / Row 1 alternating weathered/ornamental variation for top surface
    for (let tx = s.x; tx < s.x + s.w; tx += 64) {
      const drawW = Math.min(64, s.x + s.w - tx);
      const variantRow = hasMultiRow && ((Math.floor(tx / 64) + Math.floor(s.y / 64)) % 3 === 1) ? 1 : 0;
      ctx.drawImage(tileAtlas, sx, variantRow * 64, drawW, topH, tx, s.y, drawW, topH);
    }

    // Row 2 deep underground structural tile below 64px (zero flat empty blocks!)
    if (s.h > 64) {
      if (hasMultiRow) {
        for (let ty = s.y + 64; ty < s.y + s.h; ty += 64) {
          const drawH = Math.min(64, s.y + s.h - ty);
          for (let tx = s.x; tx < s.x + s.w; tx += 64) {
            const drawW = Math.min(64, s.x + s.w - tx);
            ctx.drawImage(tileAtlas, sx, 128, drawW, drawH, tx, ty, drawW, drawH);
          }
        }
      } else {
        ctx.fillStyle = theme.platformDark;
        ctx.fillRect(s.x, s.y + 64, s.w, s.h - 64);
      }
    }
    return;
  }

  ctx.fillStyle = theme.platformFill;
  ctx.fillRect(s.x, s.y, s.w, s.h);
  ctx.fillStyle = theme.platformTop;
  ctx.fillRect(s.x, s.y, s.w, Math.min(7, s.h));
  ctx.strokeStyle = theme.platformDark;
  ctx.lineWidth = 1;
  ctx.strokeRect(s.x + 0.5, s.y + 0.5, s.w - 1, s.h - 1);
}

export function drawSpecialPlatform(ctx, sp, time) {
  if (sp.kind === 'crumbling') {
    if (sp.state === 'broken') {
      ctx.save();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.32)';
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(sp.x, sp.y, sp.w, sp.h);
      ctx.restore();
      return;
    }
    const jitter = sp.state === 'shaking' ? Math.sin(time * 55) * 3 : 0;
    ctx.fillStyle = sp.state === 'shaking' ? '#f59e0b' : '#b45309';
    ctx.fillRect(sp.x + jitter, sp.y, sp.w, sp.h);
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(sp.x + jitter + 1, sp.y + 1, sp.w - 2, sp.h - 2);
    ctx.beginPath();
    ctx.moveTo(sp.x + jitter + sp.w * 0.35, sp.y);
    ctx.lineTo(sp.x + jitter + sp.w * 0.42, sp.y + sp.h);
    ctx.moveTo(sp.x + jitter + sp.w * 0.7, sp.y);
    ctx.lineTo(sp.x + jitter + sp.w * 0.64, sp.y + sp.h);
    ctx.stroke();
  } else if (sp.kind === 'phasing') {
    ctx.save();
    if (sp.isSolid) {
      ctx.globalAlpha = sp.telegraphing ? (Math.floor(time * 18) % 2 ? 0.45 : 0.9) : 0.92;
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(sp.x, sp.y, sp.w, sp.h);
      ctx.strokeStyle = '#00f5ff';
      ctx.lineWidth = 2;
      ctx.strokeRect(sp.x + 1, sp.y + 1, sp.w - 2, sp.h - 2);
    } else {
      ctx.globalAlpha = sp.telegraphing ? 0.55 : 0.2;
      ctx.strokeStyle = sp.telegraphing ? '#ffca28' : '#c084fc';
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(sp.x, sp.y, sp.w, sp.h);
    }
    ctx.restore();
  } else if (sp.kind === 'conveyor') {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(sp.x, sp.y, sp.w, sp.h);
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 2;
    ctx.strokeRect(sp.x + 1, sp.y + 1, sp.w - 2, sp.h - 2);
    const dir = (sp.surfaceSpeed || 120) >= 0 ? 1 : -1;
    const shift = ((time * 50 * dir) % 20 + 20) % 20;
    ctx.fillStyle = '#ffca28';
    for (let cx = sp.x + shift; cx < sp.x + sp.w - 6; cx += 20) {
      ctx.fillRect(cx, sp.y + 4, 8, sp.h - 8);
    }
  } else if (sp.kind === 'ice') {
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(sp.x, sp.y, sp.w, sp.h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(sp.x, sp.y, sp.w, 4);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(sp.x + 1, sp.y + 1, sp.w - 2, sp.h - 2);
  } else if (sp.kind === 'bounce') {
    const lift = sp.bounceAnim * 6;
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(sp.x + 4, sp.y + 6, sp.w - 8, sp.h - 6);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(sp.x, sp.y - lift, sp.w, 8);
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 2;
    ctx.strokeRect(sp.x, sp.y - lift, sp.w, 8);
  }
}

export function drawLockedDoor(ctx, door) {
  if (door.unlocked) return;
  ctx.fillStyle = '#334155';
  ctx.fillRect(door.x, door.y, door.w, door.h);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(door.x + 1, door.y + 1, door.w - 2, door.h - 2);
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(door.x + door.w * 0.5, door.y + door.h * 0.45, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(door.x + door.w * 0.5 - 2, door.y + door.h * 0.45, 4, 10);
}

let _cachedVignette = null;

export function drawForegroundVignette(ctx) {
  if (!_cachedVignette) {
    _cachedVignette = ctx.createRadialGradient(
      LOGICAL_WIDTH * 0.5, LOGICAL_HEIGHT * 0.5, LOGICAL_WIDTH * 0.36,
      LOGICAL_WIDTH * 0.5, LOGICAL_HEIGHT * 0.5, LOGICAL_WIDTH * 0.64
    );
    _cachedVignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    _cachedVignette.addColorStop(1, 'rgba(3, 6, 14, 0.34)');
  }
  ctx.fillStyle = _cachedVignette;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
}
