// Registro Centralizado de Spritesheets Multi-Frame em PNG (RC53):
// Converte objetos, plataformas, perigos, armas/projéteis, NPCs/fauna e VFX
// para folhas PNG editáveis (assets/sprites/<pasta>/*.png) com seleção de quadros por tempo/estado.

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

export function drawSheetFrame(ctx, assets, specKey, col, row, dx, dy, dw, dh, flipX = false) {
  const spec = MULTI_FRAME_SPRITE_SHEETS[specKey];
  if (!spec || !assets?.get) return false;
  const img = assets.get(spec.sheetId);
  if (!img) return false;
  const c = Math.max(0, Math.min(spec.cols - 1, Math.floor(col)));
  const r = Math.max(0, Math.min(spec.rows - 1, Math.floor(row)));
  const sx = c * spec.fw;
  const sy = r * spec.fh;
  if (flipX) {
    ctx.save();
    ctx.translate(dx + dw, dy);
    ctx.scale(-1, 1);
    ctx.drawImage(img, sx, sy, spec.fw, spec.fh, 0, 0, dw, dh);
    ctx.restore();
  } else {
    ctx.drawImage(img, sx, sy, spec.fw, spec.fh, dx, dy, dw, dh);
  }
  return true;
}

export function drawTiledPlatformClip(ctx, assets, row, col, x, y, w, h) {
  const spec = MULTI_FRAME_SPRITE_SHEETS.special_platforms;
  const img = assets?.get?.(spec.sheetId);
  if (!img) return false;
  const c = Math.max(0, Math.min(spec.cols - 1, Math.floor(col)));
  const r = Math.max(0, Math.min(spec.rows - 1, Math.floor(row)));
  const sx = c * spec.fw;
  const sy = r * spec.fh + 14;
  const sh = 30;
  for (let tx = x; tx < x + w; tx += 48) {
    const segW = Math.min(48, x + w - tx);
    ctx.drawImage(img, sx + 2, sy, Math.max(4, Math.round((segW / 48) * 60)), sh, tx, y - 3, segW, Math.max(12, h + 6));
  }
  return true;
}
