import { drawCelestialAndArchitectureLayers } from '../worlds/WorldEnvironments.js';
import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../core/constants.js';
import { drawTiledPlatformClip, drawSheetFrame } from './SpriteSheetRegistry.js';
import { drawDarkFantasyBackgroundLayers } from './DarkFantasyParallax.js';
import { drawDarkFantasyAutoTiledSolid } from '../worlds/dark_fantasy/DarkFantasyTilesetRenderer.js';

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

export function drawWorldParallaxAndAtmosphere(ctx, theme, camera, time, assets = null, lowParticleMode = false, levelId = null) {
  if (theme?.id === 'W4' && drawDarkFantasyBackgroundLayers(ctx, camera, time, assets, levelId || 'W4-L1', lowParticleMode)) {
    return;
  }
  const wl = (theme.id || 'W1').toLowerCase();
  const bgImg = assets?.get?.(`bg_${wl}`);
  const midImg = assets?.get?.(`mid_${wl}`);

  if (bgImg) {
    // Fill upper sky backdrop cleanly when camera scrolls into deep subterranean chambers
    ctx.fillStyle = getCachedSkyGradient(ctx, theme);
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Layer 1: Far Sky & Horizon Parallax (0.14x horizontal, 0.12x vertical)
    const farShift = Math.floor(((camera.x * 0.14) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH);
    const farY = -Math.min(52, Math.round((camera.y || 0) * 0.12));
    ctx.drawImage(bgImg, -farShift, farY, LOGICAL_WIDTH, 410);
    ctx.drawImage(bgImg, LOGICAL_WIDTH - farShift, farY, LOGICAL_WIDTH, 410);

    // Lower atmospheric fade behind playfield
    const horizonY = 398 + farY;
    ctx.fillStyle = getCachedBottomGradient(ctx, theme);
    ctx.fillRect(0, horizonY, LOGICAL_WIDTH, LOGICAL_HEIGHT - horizonY);

    // Layer 2: Dedicated Midground Architectural Parallax (0.40x horizontal, 0.24x vertical)
    if (midImg) {
      const midShift = Math.floor(((camera.x * 0.40) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH);
      const midY = 235 - Math.min(92, Math.round((camera.y || 0) * 0.24));
      ctx.drawImage(midImg, -midShift, midY, LOGICAL_WIDTH, 240);
      ctx.drawImage(midImg, LOGICAL_WIDTH - midShift, midY, LOGICAL_WIDTH, 240);
    }

    // Layer 2-4: Celestial & Distant Architecture Depth
    drawCelestialAndArchitectureLayers(ctx, theme, camera, time, lowParticleMode);

    // Layer 8: Living Ecosystem & Weather Atmosphere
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

// Camada 7 removida intencionalmente (design limpo estilo Apple Knight 2 — substituída por vinheta degradê nas bordas)
export function drawForegroundDepthLayer() {
  return false;
}

export function drawTexturedSolid(ctx, s, theme, assets = null, allSolids = null, camera = null, levelId = null) {
  if (theme?.id === 'W4' && drawDarkFantasyAutoTiledSolid(ctx, s, assets, allSolids, camera, levelId || 'W4-L1')) {
    _drawWallJumpEdgeMarkers(ctx, s, theme, allSolids);
    return;
  }
  const tileAtlas = assets?.get?.('world_tiles');
  if (tileAtlas && s.w >= 40 && s.h >= 24) {
    const idx = WORLD_TILE_INDEX[theme.id] ?? 0;
    const sx = idx * 64;
    const hasMultiRow = tileAtlas.height >= 192;
    const topH = Math.min(64, s.h);

    // Base estrutural opaca abaixo da borda superior (impede qualquer vazamento do fundo por frestas de subpixel/musgo)
    if (s.h > 10) {
      ctx.fillStyle = theme.platformDark || '#141222';
      ctx.fillRect(s.x, s.y + 7, s.w, s.h - 7);
    }

    const visMinX = camera ? camera.x - 64 : s.x, visMaxX = camera ? camera.x + (camera.width || LOGICAL_WIDTH) + 64 : s.x + s.w;
    const visMinY = camera ? camera.y - 64 : s.y, visMaxY = camera ? camera.y + (camera.height || LOGICAL_HEIGHT) + 64 : s.y + s.h;
    const startTx = s.x + Math.max(0, Math.floor((visMinX - s.x) / 64) * 64), endTx = Math.min(s.x + s.w, visMaxX);
    if (s.y + topH >= visMinY && s.y <= visMaxY) {
      for (let tx = startTx; tx < endTx; tx += 64) {
        const drawW = Math.min(64, s.x + s.w - tx);
        const variantRow = hasMultiRow && ((Math.floor(tx / 64) + Math.floor(s.y / 64)) % 3 === 1) ? 1 : 0;
        ctx.drawImage(tileAtlas, sx, variantRow * 64, drawW, topH, tx, s.y, drawW, topH);
      }
    }
    if (s.h > 64) {
      if (hasMultiRow) {
        const startTy = (s.y + 64) + Math.max(0, Math.floor((visMinY - (s.y + 64)) / 64) * 64), endTy = Math.min(s.y + s.h, visMaxY);
        for (let ty = startTy; ty < endTy; ty += 64) {
          const drawH = Math.min(64, s.y + s.h - ty);
          for (let tx = startTx; tx < endTx; tx += 64) {
            const drawW = Math.min(64, s.x + s.w - tx);
            ctx.drawImage(tileAtlas, sx, 128, drawW, drawH, tx, ty, drawW, drawH);
          }
        }
      } else { ctx.fillStyle = theme.platformDark; ctx.fillRect(s.x, s.y + 64, s.w, s.h - 64); }
    }
    _drawWallJumpEdgeMarkers(ctx, s, theme, allSolids);
    return;
  }

  ctx.fillStyle = theme.platformFill;
  ctx.fillRect(s.x, s.y, s.w, s.h);
  ctx.fillStyle = theme.platformTop;
  ctx.fillRect(s.x, s.y, s.w, Math.min(7, s.h));
  ctx.strokeStyle = theme.platformDark;
  ctx.lineWidth = 1;
  ctx.strokeRect(s.x + 0.5, s.y + 0.5, s.w - 1, s.h - 1);
  _drawWallJumpEdgeMarkers(ctx, s, theme, allSolids);
}

// Marcadores luminosos sutis apenas em faces verticais EXPOSTAS elegíveis para Wall Jump (nunca dentro de emendas subterrâneas)
function _drawWallJumpEdgeMarkers(ctx, s, theme, allSolids = null) {
  if (!s || s.y <= 0 || s.h < 64 || s.w < 28 || s.wallJumpable === false) return;
  let leftExposedBottom = s.y + s.h;
  let rightExposedBottom = s.y + s.h;

  if (Array.isArray(allSolids)) {
    for (let i = 0; i < allSolids.length; i++) {
      const o = allSolids[i];
      if (!o || o === s || o.y <= 0) continue;
      // Vizinho encostado à esquerda de s
      if (o.x + o.w >= s.x - 2 && o.x + o.w <= s.x + 4 && o.y < leftExposedBottom && o.y + o.h > s.y) {
        leftExposedBottom = Math.min(leftExposedBottom, o.y);
      }
      // Vizinho encostado à direita de s
      if (o.x >= s.x + s.w - 4 && o.x <= s.x + s.w + 2 && o.y < rightExposedBottom && o.y + o.h > s.y) {
        rightExposedBottom = Math.min(rightExposedBottom, o.y);
      }
    }
  }

  const drawLeft = (leftExposedBottom - s.y) >= 64 && s.x > 24;
  const drawRight = (rightExposedBottom - s.y) >= 64;
  if (!drawLeft && !drawRight) return;

  ctx.save();
  ctx.fillStyle = theme?.accent || '#00e5ff';
  ctx.globalAlpha = 0.36;
  if (drawLeft) {
    const maxY = Math.min(leftExposedBottom - 10, s.y + 200);
    for (let my = s.y + 14; my < maxY; my += 24) {
      ctx.fillRect(s.x + 1, my, 2.5, 10);
    }
  }
  if (drawRight) {
    const maxY = Math.min(rightExposedBottom - 10, s.y + 200);
    for (let my = s.y + 14; my < maxY; my += 24) {
      ctx.fillRect(s.x + s.w - 3.5, my, 2.5, 10);
    }
  }
  ctx.restore();
}

export function drawSpecialPlatform(ctx, sp, time, assets = null, { reduceEffects = false } = {}) {
  const t = time || 0;
  if (sp.kind === 'crumbling') {
    const col = sp.state === 'broken' ? 6 + (Math.floor(t * 4) % 2)
      : (sp.state === 'shaking' ? 3 + (Math.floor(t * 18) % 3) : (Math.floor(t * 4) % 3));
    if (drawTiledPlatformClip(ctx, assets, 2, col, sp.x, sp.y, sp.w, sp.h)) return;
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
    const col = sp.isSolid
      ? (sp.telegraphing ? 4 + (Math.floor(t * 16) % 2) : (Math.floor(t * 6) % 4))
      : (sp.telegraphing ? 4 + (Math.floor(t * 14) % 2) : 6 + (Math.floor(t * 4) % 2));
    if (drawTiledPlatformClip(ctx, assets, 3, col, sp.x, sp.y, sp.w, sp.h)) return;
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
    const dir = (sp.surfaceSpeed || 120) >= 0 ? 1 : -1;
    const raw = Math.floor(t * 14) % 8;
    const col = dir >= 0 ? raw : (7 - raw);
    if (drawTiledPlatformClip(ctx, assets, 4, col, sp.x, sp.y, sp.w, sp.h)) return;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(sp.x, sp.y, sp.w, sp.h);
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 2;
    ctx.strokeRect(sp.x + 1, sp.y + 1, sp.w - 2, sp.h - 2);
    const shift = ((time * 50 * dir) % 20 + 20) % 20;
    ctx.fillStyle = '#ffca28';
    for (let cx = sp.x + shift; cx < sp.x + sp.w - 6; cx += 20) {
      ctx.fillRect(cx, sp.y + 4, 8, sp.h - 8);
    }
  } else if (sp.kind === 'ice') {
    const col = Math.floor(t * 5) % 4;
    if (drawTiledPlatformClip(ctx, assets, 5, col, sp.x, sp.y, sp.w, sp.h)) return;
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(sp.x, sp.y, sp.w, sp.h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(sp.x, sp.y, sp.w, 4);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(sp.x + 1, sp.y + 1, sp.w - 2, sp.h - 2);
  } else if (sp.kind === 'bounce') {
    const col = 4 + Math.min(3, Math.floor((sp.bounceAnim || 0) * 3.9));
    const drewSprite = drawTiledPlatformClip(ctx, assets, 5, col, sp.x, sp.y, sp.w, sp.h);
    if (!reduceEffects) {
      const floatUp = ((t * 22) % 14);
      const chevronAlpha = Math.max(0, 0.55 * (1 - floatUp / 14));
      const midX = Math.round(sp.x + sp.w * 0.5);
      const chy = Math.round(sp.y - 4 - floatUp);
      ctx.save();
      ctx.strokeStyle = '#fde047';
      ctx.globalAlpha = chevronAlpha;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(midX - 6, chy + 4);
      ctx.lineTo(midX, chy);
      ctx.lineTo(midX + 6, chy + 4);
      ctx.stroke();
      ctx.restore();
    }
    if (drewSprite) return;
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

export function drawLockedDoor(ctx, door, assets = null, time = 0) {
  if (door.unlocked) return;
  const col = Math.floor((time || 0) * 6) % 6;
  if (drawSheetFrame(ctx, assets, 'hazards_and_doors', col, 2, door.x - 4, door.y - 2, door.w + 8, door.h + 4)) return;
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

const _vignetteCache = new WeakMap();

function _buildVignetteSet(ctx) {
  const top = ctx.createLinearGradient(0, 0, 0, 68);
  top.addColorStop(0, 'rgba(3, 5, 14, 0.20)');
  top.addColorStop(0.55, 'rgba(3, 5, 14, 0.06)');
  top.addColorStop(1, 'rgba(3, 5, 14, 0)');

  const bottom = ctx.createLinearGradient(0, LOGICAL_HEIGHT, 0, LOGICAL_HEIGHT - 74);
  bottom.addColorStop(0, 'rgba(3, 5, 14, 0.22)');
  bottom.addColorStop(0.55, 'rgba(3, 5, 14, 0.07)');
  bottom.addColorStop(1, 'rgba(3, 5, 14, 0)');

  const left = ctx.createLinearGradient(0, 0, 72, 0);
  left.addColorStop(0, 'rgba(3, 5, 14, 0.17)');
  left.addColorStop(0.55, 'rgba(3, 5, 14, 0.05)');
  left.addColorStop(1, 'rgba(3, 5, 14, 0)');

  const right = ctx.createLinearGradient(LOGICAL_WIDTH, 0, LOGICAL_WIDTH - 72, 0);
  right.addColorStop(0, 'rgba(3, 5, 14, 0.17)');
  right.addColorStop(0.55, 'rgba(3, 5, 14, 0.05)');
  right.addColorStop(1, 'rgba(3, 5, 14, 0)');

  const radial = ctx.createRadialGradient(
    LOGICAL_WIDTH * 0.5, LOGICAL_HEIGHT * 0.5, LOGICAL_WIDTH * 0.38,
    LOGICAL_WIDTH * 0.5, LOGICAL_HEIGHT * 0.5, LOGICAL_WIDTH * 0.70
  );
  radial.addColorStop(0, 'rgba(2, 4, 12, 0)');
  radial.addColorStop(0.65, 'rgba(2, 4, 12, 0.04)');
  radial.addColorStop(1, 'rgba(2, 4, 12, 0.16)');

  return { top, bottom, left, right, radial };
}

/**
 * Vinheta escura fraca com degradê suave nas 4 bordas e cantos (estilo Apple Knight 2).
 * Calibrada para preservar a nitidez do HUD e dos controles touch; cacheada por contexto (zero alocação por frame).
 */
export function drawForegroundVignette(ctx, { reduceEffects = false } = {}) {
  if (!ctx || typeof ctx.createLinearGradient !== 'function' || typeof ctx.createRadialGradient !== 'function') {
    return false;
  }
  let set = _vignetteCache.get(ctx);
  if (!set) {
    set = _buildVignetteSet(ctx);
    _vignetteCache.set(ctx, set);
  }
  const prevAlpha = ctx.globalAlpha;
  if (reduceEffects) ctx.globalAlpha = 0.55;
  ctx.fillStyle = set.top;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, 68);
  ctx.fillStyle = set.bottom;
  ctx.fillRect(0, LOGICAL_HEIGHT - 74, LOGICAL_WIDTH, 74);
  ctx.fillStyle = set.left;
  ctx.fillRect(0, 0, 72, LOGICAL_HEIGHT);
  ctx.fillStyle = set.right;
  ctx.fillRect(LOGICAL_WIDTH - 72, 0, 72, LOGICAL_HEIGHT);
  ctx.fillStyle = set.radial;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  if (reduceEffects) ctx.globalAlpha = prevAlpha;
  return true;
}
