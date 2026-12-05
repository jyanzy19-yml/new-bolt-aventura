import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../../core/constants.js';
import { getDarkFantasyBiomeSpec } from './DarkFantasyBiomeRegistry.js';

/**
 * Renderizador de Tiles Arquitetônicos Auto-Tiling Coeso do Universo 4 (Dark Fantasy).
 * - Usa 1 único material coerente por bioma (sem mistura de blocos desconexos).
 * - Recorte correto das bordas direitas em larguras não-múltiplas de 64 (`64 + (64 - drawW)`).
 * - Ritmo ponderado orgânico (tile base dominante + variações sutis + detalhes profundos raros em `rowDepth >= 2`).
 * - Acabamento estrutural inferior em lajes finas (`s.h <= 64`, como telhados, galerias e aquedutos).
 */
function pickWeightedVariant(gx, gy) {
  const h = Math.abs((gx * 73856093) ^ (gy * 19349663)) % 20;
  if (h < 11) return 0; // 55% base limpa
  if (h < 16) return 1; // 25% variação sutil 1
  if (h < 19) return 2; // 15% variação sutil 2
  return 3;             //  5% detalhe orgânico discreto
}

export function drawDarkFantasyAutoTiledSolid(ctx, s, assets, allSolids = null, camera = null, levelId = 'W4-L1') {
  const biome = getDarkFantasyBiomeSpec(levelId);
  const w4Tiles = assets?.get?.(biome.tilesetId) || assets?.get?.(biome.fallbackTilesetId);
  if (!w4Tiles || w4Tiles.width < 256 || w4Tiles.height < 256) return false;

  const visMinX = camera ? camera.x - 64 : s.x;
  const visMaxX = camera ? camera.x + (camera.width || LOGICAL_WIDTH) + 64 : s.x + s.w;
  const visMinY = camera ? camera.y - 64 : s.y;
  const visMaxY = camera ? camera.y + (camera.height || LOGICAL_HEIGHT) + 64 : s.y + s.h;
  const startTx = s.x + Math.max(0, Math.floor((visMinX - s.x) / 64) * 64);
  const endTx = Math.min(s.x + s.w, visMaxX);
  const topH = Math.min(64, s.h);

  let hasLeftTopNeighbor = false;
  let hasRightTopNeighbor = false;
  let hasLeftWallNeighbor = false;
  let hasRightWallNeighbor = false;
  if (Array.isArray(allSolids)) {
    for (let i = 0; i < allSolids.length; i++) {
      const o = allSolids[i];
      if (!o || o === s || o.y <= 0) continue;
      const touchesLeft = o.x + o.w >= s.x - 6 && o.x + o.w <= s.x + 6;
      const touchesRight = o.x >= s.x + s.w - 6 && o.x <= s.x + s.w + 6;
      if (touchesLeft) {
        if (o.y <= s.y + 16 && o.y + o.h >= s.y + 32) hasLeftTopNeighbor = true;
        if (o.y <= s.y + 64 && o.y + o.h >= s.y + Math.min(s.h, 128)) hasLeftWallNeighbor = true;
      }
      if (touchesRight) {
        if (o.y <= s.y + 16 && o.y + o.h >= s.y + 32) hasRightTopNeighbor = true;
        if (o.y <= s.y + 64 && o.y + o.h >= s.y + Math.min(s.h, 128)) hasRightWallNeighbor = true;
      }
    }
  }

  const gyTop = Math.floor(s.y / 64);

  // 1. Camada superior caminhável (Row 0 + quinas sólidas Row 1 col 0/1)
  if (s.y + topH >= visMinY && s.y <= visMaxY) {
    for (let tx = startTx; tx < endTx; tx += 64) {
      const drawW = Math.min(64, s.x + s.w - tx);
      const isThinLedge = s.h <= 48;
      const isLeftEdge = !isThinLedge && (tx === s.x) && !hasLeftTopNeighbor && s.w >= 96;
      const isRightEdge = !isThinLedge && (tx + 64 >= s.x + s.w) && !hasRightTopNeighbor && s.w >= 96;
      if (isLeftEdge) {
        ctx.drawImage(w4Tiles, 0, 64, drawW, topH, tx, s.y, drawW, topH);
      } else if (isRightEdge) {
        const srcX = 64 + Math.max(0, 64 - drawW);
        ctx.drawImage(w4Tiles, srcX, 64, drawW, topH, tx, s.y, drawW, topH);
      } else {
        const v = pickWeightedVariant(Math.floor(tx / 64), gyTop);
        ctx.drawImage(w4Tiles, v * 64, 0, drawW, topH, tx, s.y, drawW, topH);
      }
    }
    // Lajes arquitetônicas finas (telhados, aquedutos, galerias <= 64px): borda inferior sólida nítida
    if (s.h <= 64 && typeof ctx.fillRect === 'function') {
      ctx.fillStyle = 'rgba(10, 6, 20, 0.72)';
      ctx.fillRect(Math.max(s.x, startTx), s.y + s.h - 3, Math.max(0, endTx - Math.max(s.x, startTx)), 3);
    }
  }

  // 2. Preenchimento estrutural profundo (Row 2 + paredes laterais Row 1 col 2/3 + detalhes esparsos Row 3)
  if (s.h > 64) {
    const startTy = (s.y + 64) + Math.max(0, Math.floor((visMinY - (s.y + 64)) / 64) * 64);
    const endTy = Math.min(s.y + s.h, visMaxY);
    for (let ty = startTy; ty < endTy; ty += 64) {
      const drawH = Math.min(64, s.y + s.h - ty);
      const rowDepth = Math.floor((ty - s.y) / 64);
      const gy = Math.floor(ty / 64);
      for (let tx = startTx; tx < endTx; tx += 64) {
        const drawW = Math.min(64, s.x + s.w - tx);
        const isLeftWall = (tx === s.x) && !hasLeftWallNeighbor;
        const isRightWall = (tx + 64 >= s.x + s.w) && !hasRightWallNeighbor;
        if (isLeftWall) {
          ctx.drawImage(w4Tiles, 128, 64, drawW, drawH, tx, ty, drawW, drawH);
        } else if (isRightWall) {
          const srcX = 192 + (64 - drawW);
          ctx.drawImage(w4Tiles, srcX, 64, drawW, drawH, tx, ty, drawW, drawH);
        } else {
          const gx = Math.floor(tx / 64);
          const deepHash = Math.abs((gx * 83492791) ^ (gy * 2971215073)) % 16;
          const allowAccent = rowDepth >= 2 && tx >= s.x + 64 && (tx + 128) <= (s.x + s.w) && deepHash === 0;
          if (allowAccent) {
            const accCol = Math.abs(gx + gy) % 4;
            ctx.drawImage(w4Tiles, accCol * 64, 192, drawW, drawH, tx, ty, drawW, drawH);
          } else {
            const v = pickWeightedVariant(gx, gy);
            ctx.drawImage(w4Tiles, v * 64, 128, drawW, drawH, tx, ty, drawW, drawH);
          }
        }
      }
    }
  }
  return true;
}
