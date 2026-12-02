// Registro Centralizado de Spritesheets Multi-Frame em PNG (RC53 -> RC62):
// Suporte dinâmico independente de resolução (1x/2x), proteção anti-vazamento entre quadros (inset),
// encaixe por linha para plataformas (sem cortar propulsores/estalactites) e mola centralizada sem esticar.

export const MULTI_FRAME_SPRITE_SHEETS = Object.freeze({
  interactables_anim: {
    sheetId: 'interactables_anim',
    atlasId: 'interactables_anim_atlas',
    fw: 64, fh: 64, cols: 6, rows: 6
  },
  entities_world_anim: {
    sheetId: 'entities_world_anim',
    atlasId: 'entities_world_anim_atlas',
    fw: 96, fh: 128, cols: 11, rows: 6
  },
  world_decor_anim: {
    sheetId: 'world_decor_anim',
    atlasId: 'world_decor_anim_atlas',
    fw: 40, fh: 48, cols: 28, rows: 4
  },
  world_props_anim: {
    sheetId: 'world_props_anim',
    atlasId: 'world_props_anim_atlas',
    fw: 64, fh: 80, cols: 21, rows: 4
  },
  special_platforms: {
    sheetId: 'special_platforms',
    atlasId: 'special_platforms_atlas',
    fw: 64, fh: 64, cols: 8, rows: 6
  },
  hazards_and_doors: {
    sheetId: 'hazards_and_doors',
    atlasId: 'hazards_doors_atlas',
    fw: 64, fh: 64, cols: 6, rows: 4
  },
  weapons_and_projectiles: {
    sheetId: 'weapons_and_projectiles',
    atlasId: 'weapons_projectiles_atlas',
    fw: 64, fh: 64, cols: 6, rows: 6
  },
  ambient_npcs_and_fauna: {
    sheetId: 'ambient_npcs_and_fauna',
    atlasId: 'ambient_npcs_atlas',
    fw: 64, fh: 64, cols: 6, rows: 6
  },
  particles_and_vfx: {
    sheetId: 'particles_and_vfx',
    atlasId: 'vfx_atlas',
    fw: 64, fh: 64, cols: 6, rows: 4
  }
});

// Faixas verticais normalizadas (0..1 da altura do quadro) para cada linha de special_platforms.png
// Garante que o topo sólido da plataforma coincida com a colisão física sem cortar propulsores nem gelo.
const PLATFORM_ROW_BANDS = Object.freeze({
  0: { topRatio: 0.20, heightRatio: 0.50, yPadTop: 3, extraH: 6 },  // one_way
  1: { topRatio: 0.14, heightRatio: 0.78, yPadTop: 2, extraH: 14 }, // moving (preserva propulsores inferiores)
  2: { topRatio: 0.16, heightRatio: 0.64, yPadTop: 3, extraH: 10 }, // crumbling
  3: { topRatio: 0.16, heightRatio: 0.64, yPadTop: 3, extraH: 10 }, // phasing
  4: { topRatio: 0.20, heightRatio: 0.54, yPadTop: 2, extraH: 6 },  // conveyor
  5: { topRatio: 0.16, heightRatio: 0.78, yPadTop: 2, extraH: 14 }  // ice (preserva estalactites inferiores)
});

export function resolveSheetFrameMetrics(img, spec) {
  const fw = img?.width > 0 ? img.width / spec.cols : spec.fw;
  const fh = img?.height > 0 ? img.height / spec.rows : spec.fh;
  const inset = fw >= 32 && fh >= 32 ? 0.5 : 0;
  return { fw, fh, inset };
}

export function drawSheetFrame(ctx, assets, specKey, col, row, dx, dy, dw, dh, flipX = false) {
  const spec = MULTI_FRAME_SPRITE_SHEETS[specKey];
  if (!spec || !assets?.get) return false;
  const img = assets.get(spec.sheetId);
  if (!img || (typeof img.width === 'number' && img.width <= 0)) return false;

  const c = Math.max(0, Math.min(spec.cols - 1, Math.floor(col)));
  const r = Math.max(0, Math.min(spec.rows - 1, Math.floor(row)));
  const { fw, fh, inset } = resolveSheetFrameMetrics(img, spec);
  const sx = c * fw + inset;
  const sy = r * fh + inset;
  const sw = Math.max(1, fw - inset * 2);
  const sh = Math.max(1, fh - inset * 2);
  const rx = Math.round(dx);
  const ry = Math.round(dy);
  const rw = Math.max(1, Math.round(dw));
  const rh = Math.max(1, Math.round(dh));

  if (flipX) {
    ctx.save();
    ctx.translate(rx + rw, ry);
    ctx.scale(-1, 1);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, rw, rh);
    ctx.restore();
  } else {
    ctx.drawImage(img, sx, sy, sw, sh, rx, ry, rw, rh);
  }
  return true;
}

export function drawTiledPlatformClip(ctx, assets, row, col, x, y, w, h) {
  const spec = MULTI_FRAME_SPRITE_SHEETS.special_platforms;
  const img = assets?.get?.(spec.sheetId);
  if (!img || (typeof img.width === 'number' && img.width <= 0)) return false;

  const c = Math.max(0, Math.min(spec.cols - 1, Math.floor(col)));
  const r = Math.max(0, Math.min(spec.rows - 1, Math.floor(row)));
  const { fw, fh, inset } = resolveSheetFrameMetrics(img, spec);

  // Molas impulsoras (row 5, cols 4..7): renderização centralizada proporcional (nunca estica em ladrilhos laterais)
  if (r === 5 && c >= 4) {
    const padSize = Math.max(36, Math.min(64, Math.round(Math.max(w, h * 2.6))));
    const padX = Math.round(x + (w - padSize) * 0.5);
    const padY = Math.round(y + h - padSize * 0.86);
    ctx.drawImage(
      img,
      c * fw + inset, r * fh + inset, Math.max(1, fw - inset * 2), Math.max(1, fh - inset * 2),
      padX, padY, padSize, padSize
    );
    return true;
  }

  const band = PLATFORM_ROW_BANDS[r] || PLATFORM_ROW_BANDS[0];
  const sx = c * fw + Math.max(1, fw * 0.03);
  const fullSrcW = Math.max(4, fw * 0.94);
  const sy = r * fh + fh * band.topRatio;
  const sh = Math.max(8, fh * band.heightRatio);
  const drawY = Math.round(y - band.yPadTop);
  const drawH = Math.max(14, Math.round(h + band.extraH));

  const tileStep = 48;
  for (let tx = x; tx < x + w; tx += tileStep) {
    const segW = Math.min(tileStep, x + w - tx);
    const srcW = Math.max(4, Math.round((segW / tileStep) * fullSrcW));
    ctx.drawImage(img, sx, sy, srcW, sh, Math.round(tx), drawY, Math.ceil(segW), drawH);
  }
  return true;
}
