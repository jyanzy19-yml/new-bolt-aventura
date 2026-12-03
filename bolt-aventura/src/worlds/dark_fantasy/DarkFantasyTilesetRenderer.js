import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../../core/constants.js';
import { getDarkFantasyBiomeSpec } from './DarkFantasyBiomeRegistry.js';

/**
 * Renderizador de Tiles Arquitetônicos Auto-Tiling do Universo 4 (Dark Fantasy).
 * Seleciona automaticamente o tileset exclusivo do bioma (quando carregado) ou o tileset modular 4x4,
 * aplicando quinas externas apenas em bordas expostas, 4 topos variados, preenchimento anti-repetição
 * e culling espacial rigoroso por câmera para manter 60 FPS em paredes/platôs muito altos.
 */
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
  const _biomeCol = biome.biomeSubtileCol ?? 0;

  let hasLeftNeighbor = false;
  let hasRightNeighbor = false;
  if (Array.isArray(allSolids)) {
    for (let i = 0; i < allSolids.length; i++) {
      const o = allSolids[i];
      if (!o || o === s || o.y <= 0) continue;
      if (o.x + o.w >= s.x - 2 && o.x + o.w <= s.x + 4 && Math.abs(o.y - s.y) < 32) hasLeftNeighbor = true;
      if (o.x >= s.x + s.w - 4 && o.x <= s.x + s.w + 2 && Math.abs(o.y - s.y) < 32) hasRightNeighbor = true;
    }
  }

  if (s.y + topH >= visMinY && s.y <= visMaxY) {
    for (let tx = startTx; tx < endTx; tx += 64) {
      const drawW = Math.min(64, s.x + s.w - tx);
      const isLeftEdge = (tx === s.x) && !hasLeftNeighbor && s.w >= 128;
      const isRightEdge = (tx + 64 >= s.x + s.w) && !hasRightNeighbor && s.w >= 128;
      if (isLeftEdge) ctx.drawImage(w4Tiles, 0, 64, drawW, topH, tx, s.y, drawW, topH);
      else if (isRightEdge) ctx.drawImage(w4Tiles, 64, 64, drawW, topH, tx, s.y, drawW, topH);
      else {
        const hIdx = Math.abs((Math.floor(tx / 64) * 7 + Math.floor(s.y / 64) * 13)) % 4;
        ctx.drawImage(w4Tiles, hIdx * 64, 0, drawW, topH, tx, s.y, drawW, topH);
      }
    }
  }

  if (s.h > 64) {
    const startTy = (s.y + 64) + Math.max(0, Math.floor((visMinY - (s.y + 64)) / 64) * 64);
    const endTy = Math.min(s.y + s.h, visMaxY);
    for (let ty = startTy; ty < endTy; ty += 64) {
      const drawH = Math.min(64, s.y + s.h - ty);
      const rowDepth = Math.floor((ty - s.y) / 64);
      for (let tx = startTx; tx < endTx; tx += 64) {
        const drawW = Math.min(64, s.x + s.w - tx);
        const isLeftWall = (tx === s.x) && !hasLeftNeighbor;
        const isRightWall = (tx + 64 >= s.x + s.w) && !hasRightNeighbor;
        if (isLeftWall) ctx.drawImage(w4Tiles, 128, 64, drawW, drawH, tx, ty, drawW, drawH);
        else if (isRightWall) ctx.drawImage(w4Tiles, 192, 64, drawW, drawH, tx, ty, drawW, drawH);
        else {
          const hash = Math.abs((Math.floor(tx / 64) * 11 + rowDepth * 17)) % 4;
          ctx.drawImage(w4Tiles, hash * 64, 128, drawW, drawH, tx, ty, drawW, drawH);
        }
      }
    }
  }
  return true;
}
