import { getCosmeticById } from '../gameplay/player/Cosmetics.js';

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function drawBoltCharacter(ctx, player, cosmeticId, weapon, alpha = 1, assets = null) {
  const skin = getCosmeticById(cosmeticId);
  const blink = player.health.invulnTimer > 0 && Math.floor(player.animTime * 18) % 2 === 0;
  if (blink && !player.health.dead) return;

  // Dash afterimage ghosts (ADR-001 visual clarity)
  for (const ghost of player.dashAfterimages) {
    const a = Math.max(0, (ghost.life / ghost.maxLife) * 0.42);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = skin.trim;
    roundRect(ctx, Math.round(ghost.x + 2), Math.round(ghost.y + 2), player.w - 4, player.h - 4, 6);
    ctx.fill();
    ctx.restore();
  }

  const pos = player.getRenderPosition ? player.getRenderPosition(alpha) : { x: player.x, y: player.y };
  const cx = Math.round(pos.x + player.w * 0.5);
  const bottomY = Math.round(pos.y + player.h);
  const w = player.w;
  const h = player.h;

  ctx.save();
  // Anchor squash & stretch cleanly to feet so hitbox visually matches ground contact
  ctx.translate(cx, bottomY);
  ctx.scale(player.scaleX, player.scaleY);
  const x = -w * 0.5;
  const y = -h;

  // Fast raster spritesheet rendering (assets/sprites/bolt-sheet.png) when loaded
  const sheet = assets?.get?.('bolt_sheet');
  const atlas = assets?.get?.('bolt_atlas');
  if (sheet && atlas && !player.health.hitFlashTimer) {
    const skinIdx = Math.max(0, atlas.skins.indexOf(cosmeticId));
    let frameName = 'idle0';
    if (player.state === 'death' || player.state === 'hurt') frameName = 'hurt';
    else if (player.state === 'dash') frameName = 'dash';
    else if (player.state === 'double_jump') frameName = 'double_jump';
    else if (player.state === 'jump') frameName = 'jump';
    else if (player.state === 'fall') frameName = 'fall';
    else if (player.recoilTimer > 0 && atlas.frames.includes('shoot')) frameName = 'shoot';
    else if (player.state === 'run') frameName = Math.floor(player.animTime * 10) % 2 === 0 ? 'run0' : 'run1';
    else frameName = Math.floor(player.animTime * 2.5) % 2 === 0 ? 'idle0' : 'idle1';
    const colIdx = Math.max(0, atlas.frames.indexOf(frameName));
    const sx = colIdx * atlas.frameWidth;
    const sy = skinIdx * atlas.frameHeight;

    ctx.save();
    if (player.facing < 0) ctx.scale(-1, 1);
    ctx.drawImage(sheet, sx, sy, atlas.frameWidth, atlas.frameHeight, -24, -56, 48, 60);
    ctx.restore();

    // Overlay Overcharge Shield, Held Weapon, and NEXO companion cleanly on top
    if (player.hasOverchargeShield) {
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.65 + Math.sin(player.animTime * 8) * 0.25;
      ctx.beginPath();
      ctx.arc(0, -h * 0.5, 25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    _drawHeldWeapon(ctx, weapon, player.facing, x, y, w, player.recoilTimer);
    const orbX = player.facing > 0 ? x - 11 : x + w + 11;
    const orbY = y + 4 + Math.sin(player.animTime * 5.5) * 3.5;
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.65)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(orbX, orbY, 8.5, 3.5, Math.sin(player.animTime * 3) * 0.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#7c4dff';
    ctx.beginPath();
    ctx.arc(orbX, orbY, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#00e5ff';
    ctx.beginPath();
    ctx.arc(orbX, orbY, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  // Overcharge Shield energy ring
  if (player.hasOverchargeShield) {
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.65 + Math.sin(player.animTime * 8) * 0.25;
    ctx.beginPath();
    ctx.arc(0, -h * 0.5, 25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Jetpack thruster glow on jump / double_jump / dash
  if (player.state === 'double_jump' || player.state === 'dash') {
    const flameLen = 8 + Math.sin(player.animTime * 40) * 3;
    ctx.fillStyle = player.state === 'dash' ? '#ffca28' : '#00e5ff';
    ctx.beginPath();
    ctx.moveTo(x + 7, y + h - 4);
    ctx.lineTo(x + 14, y + h + flameLen);
    ctx.lineTo(x + 21, y + h - 4);
    ctx.closePath();
    ctx.fill();
  }

  // Articulated legs with stride cycle
  const stride = player.state === 'run' ? Math.sin(player.animTime * 17) * 5 : 0;
  const airTuck = !player.onGround ? -2 : 0;
  ctx.fillStyle = skin.trim;
  roundRect(ctx, x + 5, y + 31 + airTuck, 6, 9 + stride * 0.45, 2);
  ctx.fill();
  roundRect(ctx, x + w - 11, y + 31 + airTuck, 6, 9 - stride * 0.45, 2);
  ctx.fill();

  // Torso chassis
  const hitFlash = player.health.hitFlashTimer > 0;
  ctx.fillStyle = hitFlash ? '#ffffff' : skin.body;
  roundRect(ctx, x + 4, y + 19, w - 8, 14, 4);
  ctx.fill();
  ctx.fillStyle = skin.accent;
  ctx.fillRect(x + 10, y + 23, 8, 4); // chest core LED

  // Head chassis
  ctx.fillStyle = hitFlash ? '#ffffff' : skin.body;
  roundRect(ctx, x + 1, y, w - 2, 19, 6);
  ctx.fill();
  ctx.strokeStyle = skin.trim;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Antenna + tip orb
  ctx.strokeStyle = skin.trim;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(0, y - 8);
  ctx.stroke();
  ctx.fillStyle = skin.accent;
  ctx.beginPath();
  ctx.arc(0, y - 9, 3, 0, Math.PI * 2);
  ctx.fill();

  // Distinct Cosmetic Visual Accessories (purely visual — hitbox invariant!)
  _drawCosmeticAccessory(ctx, cosmeticId, x, y, w, skin, player.facing);

  // Visor & Expressive Eyes
  const visorX = player.facing > 0 ? x + 7 : x + 3;
  ctx.fillStyle = '#091224';
  roundRect(ctx, visorX, y + 4, 18, 10, 4);
  ctx.fill();

  ctx.fillStyle = skin.visor;
  const eyeOffset = player.facing > 0 ? 3 : -1;
  const eyeBlink = player.expression === 'normal' && (player.animTime % 4.2) > 4.08;
  if (player.expression === 'hurt') {
    // X-shaped hurt eyes
    ctx.strokeStyle = '#ff4d6d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(visorX + 3 + eyeOffset, y + 7);
    ctx.lineTo(visorX + 7 + eyeOffset, y + 11);
    ctx.moveTo(visorX + 7 + eyeOffset, y + 7);
    ctx.lineTo(visorX + 3 + eyeOffset, y + 11);
    ctx.moveTo(visorX + 10 + eyeOffset, y + 7);
    ctx.lineTo(visorX + 14 + eyeOffset, y + 11);
    ctx.moveTo(visorX + 14 + eyeOffset, y + 7);
    ctx.lineTo(visorX + 10 + eyeOffset, y + 11);
    ctx.stroke();
  } else if (eyeBlink) {
    ctx.fillRect(visorX + 3 + eyeOffset, y + 9, 4, 1.5);
    ctx.fillRect(visorX + 10 + eyeOffset, y + 9, 4, 1.5);
  } else if (player.expression === 'focused') {
    // Determined narrowed eyes
    ctx.fillRect(visorX + 3 + eyeOffset, y + 8, 4.5, 2.5);
    ctx.fillRect(visorX + 10 + eyeOffset, y + 8, 4.5, 2.5);
  } else {
    ctx.fillRect(visorX + 3 + eyeOffset, y + 7, 4, 4);
    ctx.fillRect(visorX + 10 + eyeOffset, y + 7, 4, 4);
  }

  // Distinct Held Weapon Silhouette
  _drawHeldWeapon(ctx, weapon, player.facing, x, y, w, player.recoilTimer);

  // NEXO floating temporal companion with rotating ring
  const orbX = player.facing > 0 ? x - 11 : x + w + 11;
  const orbY = y + 4 + Math.sin(player.animTime * 5.5) * 3.5;
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.65)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(orbX, orbY, 8.5, 3.5, Math.sin(player.animTime * 3) * 0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#7c4dff';
  ctx.beginPath();
  ctx.arc(orbX, orbY, 4.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#00e5ff';
  ctx.beginPath();
  ctx.arc(orbX, orbY, 2.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function _drawCosmeticAccessory(ctx, cosmeticId, x, y, w, skin, facing) {
  if (cosmeticId === 'skin_w2_egito') {
    // Golden pharaoh crest bars
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x - 2, y + 2, 3, 14);
    ctx.fillRect(x + w - 1, y + 2, 3, 14);
  } else if (cosmeticId === 'skin_w3_segredos') {
    // Noir detective brim hat
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x - 4, y - 2, w + 8, 3);
    ctx.fillRect(x + 3, y - 7, w - 6, 5);
  } else if (cosmeticId === 'skin_w4_dark') {
    // Arcane twin horns
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.moveTo(x + 4, y);
    ctx.lineTo(x - 1, y - 7);
    ctx.lineTo(x + 8, y);
    ctx.moveTo(x + w - 4, y);
    ctx.lineTo(x + w + 1, y - 7);
    ctx.lineTo(x + w - 8, y);
    ctx.fill();
  } else if (cosmeticId === 'skin_w5_medieval') {
    // Sunset knight plume
    ctx.fillStyle = '#fb7185';
    ctx.fillRect(x + w * 0.5 - 3, y - 7, 10 * -facing, 5);
  } else if (cosmeticId === 'skin_w6_vaporwave') {
    // Neon star crest
    ctx.fillStyle = '#fffb00';
    ctx.fillRect(x + 4, y - 3, w - 8, 2.5);
  } else if (cosmeticId === 'skin_w7_natal') {
    // Festive winter scarf tail
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x + 3, y + 18, w - 6, 3.5);
    ctx.fillStyle = '#e63946';
    ctx.fillRect(facing > 0 ? x - 3 : x + w - 2, y + 19, 5, 8);
  } else if (cosmeticId === 'skin_legendary_eternity') {
    // Golden eternity halo
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, y - 12, 11, 3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function _drawHeldWeapon(ctx, weapon, facing, x, y, w, recoilTimer) {
  if (!weapon) return;
  const kick = recoilTimer > 0 ? -facing * 3 : 0;
  const wx = (facing > 0 ? x + w - 2 : x - 10) + kick;
  const wy = y + 21;
  ctx.fillStyle = '#1e293b';
  if (weapon.id === 'pistol') {
    ctx.fillRect(wx, wy, 12, 5);
    ctx.fillStyle = weapon.color;
    ctx.fillRect(facing > 0 ? wx + 9 : wx, wy + 1, 3, 3);
  } else if (weapon.id === 'triple') {
    ctx.fillRect(wx, wy - 2, 13, 8);
    ctx.fillStyle = weapon.color;
    ctx.fillRect(facing > 0 ? wx + 10 : wx, wy - 2, 3, 2);
    ctx.fillRect(facing > 0 ? wx + 10 : wx, wy + 1, 3, 2);
    ctx.fillRect(facing > 0 ? wx + 10 : wx, wy + 4, 3, 2);
  } else {
    // Laser Nexo long rail barrel
    ctx.fillRect(facing > 0 ? wx : wx - 5, wy - 1, 17, 6);
    ctx.fillStyle = weapon.color;
    ctx.fillRect(facing > 0 ? wx + 4 : wx - 3, wy + 1, 11, 2);
  }
}

export function drawEnemyCharacter(ctx, enemy, assets = null) {
  const worldKey = `enemies_${(enemy.def.world || 'W1').toLowerCase()}`;
  const sheet = assets?.get?.(worldKey);
  const atlas = assets?.get?.('enemies_atlas');
  if (sheet && atlas && !enemy.health.hitFlashTimer) {
    const worldIds = atlas.worlds?.[enemy.def.world] || [];
    const rowIdx = worldIds.indexOf(enemy.archetypeId);
    if (rowIdx >= 0) {
      const colIdx = enemy.telegraphing ? 1 : (enemy.state === 'attack' ? 2 : 0);
      const cols = atlas.frames?.length || 3;
      const rows = worldIds.length || 5;
      const fw = Math.round((sheet.width || atlas.frameWidth * cols) / cols);
      const fh = Math.round((sheet.height || atlas.frameHeight * rows) / rows);
      const sx = colIdx * fw;
      const sy = rowIdx * fh;
      const cx = Math.round(enemy.x + enemy.w * 0.5);
      const by = Math.round(enemy.y + enemy.h);
      const drawW = Math.max(42, enemy.w + 12);
      const drawH = Math.max(42, enemy.h + 10);
      ctx.save();
      ctx.translate(cx, by);
      if (enemy.facing < 0) ctx.scale(-1, 1);
      ctx.drawImage(sheet, sx, sy, fw, fh, -drawW * 0.5, -drawH, drawW, drawH);
      ctx.restore();

      if (enemy.telegraphing) {
        ctx.save();
        ctx.fillStyle = '#ffca28';
        ctx.font = 'bold 13px monospace';
        ctx.fillText('!', cx - 3, Math.round(enemy.y) - 6);
        ctx.restore();
      }
      if (enemy.health.hp < enemy.health.maxHp) {
        ctx.fillStyle = 'rgba(0,0,0,0.68)';
        ctx.fillRect(Math.round(enemy.x), Math.round(enemy.y) - 8, enemy.w, 4);
        ctx.fillStyle = '#ff4d6d';
        ctx.fillRect(Math.round(enemy.x), Math.round(enemy.y) - 8, enemy.w * enemy.health.ratio, 4);
      }
      return;
    }
  }
  const x = Math.round(enemy.x);
  const y = Math.round(enemy.y);
  const w = enemy.w;
  const h = enemy.h;
  const role = enemy.def.role;
  const flash = enemy.health.hitFlashTimer > 0;

  ctx.save();
  ctx.fillStyle = flash ? '#ffffff' : enemy.def.color;
  ctx.strokeStyle = enemy.telegraphing ? '#ffca28' : enemy.def.accent;
  ctx.lineWidth = enemy.telegraphing ? 3 : 2;

  if (role === 'aerial_strafe' || role === 'aerial_burst' || role === 'aerial_dive') {
    // Winged / rotor drone silhouette
    const wingBeat = Math.sin(enemy.animTime * 14) * 5;
    ctx.beginPath();
    ctx.moveTo(x - 6, y + h * 0.4 + wingBeat);
    ctx.lineTo(x + w * 0.5, y);
    ctx.lineTo(x + w + 6, y + h * 0.4 + wingBeat);
    ctx.lineTo(x + w * 0.5, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Central scanner eye
    ctx.fillStyle = enemy.telegraphing ? '#ffca28' : '#091224';
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.48, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = enemy.def.accent;
    ctx.beginPath();
    ctx.arc(x + w * 0.5 + enemy.facing * 2, y + h * 0.48, 2.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (role === 'mortar_turret') {
    // Heavy tripod turret with angled cannon barrel
    roundRect(ctx, x + 2, y + h * 0.45, w - 4, h * 0.55, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x + w * 0.5 - 5, y - 4, 10, h * 0.55);
    ctx.fillStyle = enemy.def.accent;
    ctx.fillRect(x + w * 0.5 - 3, y - 4, 6, 5);
  } else if (role === 'leaper') {
    // Low aggressive quadruped/scarab chassis
    roundRect(ctx, x, y + 4, w, h - 6, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = enemy.def.accent;
    ctx.fillRect(enemy.facing > 0 ? x + w - 9 : x + 3, y + 8, 6, 5);
  } else if (role === 'blink_caster') {
    // Hovering hooded arcane/holo silhouette
    const bob = Math.sin(enemy.animTime * 6) * 3;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.5, y + bob);
    ctx.lineTo(x + w, y + h * 0.8 + bob);
    ctx.lineTo(x, y + h * 0.8 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = enemy.def.accent;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + 14 + bob, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Ground patrol / charger / heavy shielded guard
    roundRect(ctx, x + 2, y + 2, w - 4, h - 6, 6);
    ctx.fill();
    ctx.stroke();
    // Visor
    ctx.fillStyle = '#091224';
    ctx.fillRect(enemy.facing > 0 ? x + w * 0.35 : x + 5, y + 8, w * 0.5, 7);
    ctx.fillStyle = enemy.telegraphing ? '#ffca28' : enemy.def.accent;
    ctx.fillRect(enemy.facing > 0 ? x + w * 0.55 : x + 7, y + 10, 6, 3);
    // Charger horns
    if (role === 'charger') {
      ctx.fillStyle = '#ffca28';
      const hx = enemy.facing > 0 ? x + w : x;
      ctx.beginPath();
      ctx.moveTo(hx, y + 10);
      ctx.lineTo(hx + enemy.facing * 9, y + 14);
      ctx.lineTo(hx, y + 18);
      ctx.fill();
    }
  }

  // Front Energy Shield visual
  if (enemy.def.shieldedFront) {
    const sx = enemy.facing > 0 ? x + w + 1 : x - 7;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.78)';
    roundRect(ctx, sx, y + 4, 6, h - 8, 3);
    ctx.fill();
  }

  // Telegraph ring + exclamation
  if (enemy.telegraphing) {
    ctx.strokeStyle = '#ffca28';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y - 10, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffca28';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('!', x + w * 0.5 - 3, y - 6);
  }

  // Compact HP bar
  if (enemy.health.hp < enemy.health.maxHp) {
    ctx.fillStyle = 'rgba(0,0,0,0.68)';
    ctx.fillRect(x, y - 8, w, 4);
    ctx.fillStyle = '#ff4d6d';
    ctx.fillRect(x, y - 8, w * enemy.health.ratio, 4);
  }
  ctx.restore();
}

export function drawBossCharacter(ctx, boss, assets = null) {
  const bKey = `boss_${(boss.def.world || 'W1').toLowerCase()}`;
  const bSheet = assets?.get?.(bKey);
  if (bSheet && !boss.health.hitFlashTimer) {
    const colIdx = boss.vulnerable ? 2 : (boss.telegraphing ? 1 : 0);
    const bfw = Math.round((bSheet.width || 288) / 3);
    const bfh = bSheet.height || 96;
    const sx = colIdx * bfw;
    const cx = Math.round(boss.x + boss.w * 0.5);
    const cy = Math.round(boss.y + boss.h * 0.5);
    const drawW = Math.max(88, boss.w + 22);
    const drawH = Math.max(88, boss.h + 18);

    ctx.save();
    // Phase aura & orbiting shards around raster boss sprite
    if (boss.phase >= 2) {
      ctx.strokeStyle = boss.phase === 3 ? '#ff4d6d' : boss.def.accent;
      ctx.globalAlpha = 0.34 + Math.sin(boss.animTime * 8) * 0.16;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(boss.w, boss.h) * 0.68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    const orbCount = boss.def.world === 'FINAL' ? 7 : boss.phase + 1;
    for (let i = 0; i < orbCount; i++) {
      const ang = boss.animTime * 2.4 + (i / orbCount) * Math.PI * 2;
      ctx.fillStyle = boss.def.world === 'FINAL' ? '#ffd700' : boss.def.accent;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * (boss.w * 0.74), cy + Math.sin(ang) * (boss.h * 0.44), 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.translate(cx, Math.round(boss.y + boss.h));
    if (boss.facing < 0) ctx.scale(-1, 1);
    ctx.drawImage(bSheet, sx, 0, bfw, bfh, -drawW * 0.5, -drawH, drawW, drawH);
    ctx.restore();

    ctx.save();
    ctx.textAlign = 'center';
    if (boss.telegraphing) {
      ctx.fillStyle = '#ffca28';
      ctx.font = '800 13px monospace';
      ctx.fillText('⚠ TELEGRAPH', cx, Math.round(boss.y) - 14);
    } else if (boss.vulnerable) {
      ctx.fillStyle = '#2ee59d';
      ctx.font = '800 13px monospace';
      ctx.fillText('★ VULNERÁVEL (+40%)', cx, Math.round(boss.y) - 14);
    }
    ctx.restore();
    return;
  }
  const x = Math.round(boss.x);
  const y = Math.round(boss.y);
  const w = boss.w;
  const h = boss.h;
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  const flash = boss.health.hitFlashTimer > 0;

  ctx.save();
  // Phase aura rings (escalates visually in Phase 2 & 3)
  if (boss.phase >= 2) {
    ctx.strokeStyle = boss.phase === 3 ? '#ff4d6d' : boss.def.accent;
    ctx.globalAlpha = 0.32 + Math.sin(boss.animTime * 8) * 0.16;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(w, h) * 0.65, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Orbiting sentinel shards (Architect gets 7 fragments orbiting!)
  const orbCount = boss.def.world === 'FINAL' ? 7 : boss.phase + 1;
  for (let i = 0; i < orbCount; i++) {
    const ang = boss.animTime * 2.4 + (i / orbCount) * Math.PI * 2;
    const ox = cx + Math.cos(ang) * (w * 0.72);
    const oy = cy + Math.sin(ang) * (h * 0.42);
    ctx.fillStyle = boss.def.world === 'FINAL' ? '#ffd700' : boss.def.accent;
    ctx.beginPath();
    ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Multi-part armored boss body
  ctx.fillStyle = flash ? '#ffffff' : boss.def.color;
  ctx.strokeStyle = boss.telegraphing ? '#ffca28' : (boss.vulnerable ? '#2ee59d' : boss.def.accent);
  ctx.lineWidth = 4;
  roundRect(ctx, x, y + 10, w, h - 10, 12);
  ctx.fill();
  ctx.stroke();

  // Crown / shoulder pauldrons
  ctx.fillStyle = boss.def.accent;
  ctx.fillRect(x - 6, y + 18, 8, 22);
  ctx.fillRect(x + w - 2, y + 18, 8, 22);
  ctx.beginPath();
  ctx.moveTo(x + 12, y + 10);
  ctx.lineTo(cx, y - 8);
  ctx.lineTo(x + w - 12, y + 10);
  ctx.closePath();
  ctx.fill();

  // Exposed core visor (turns glowing green when VULNERABLE)
  ctx.fillStyle = '#091224';
  roundRect(ctx, x + 12, y + 24, w - 24, 20, 6);
  ctx.fill();
  ctx.fillStyle = boss.vulnerable ? '#2ee59d' : (boss.telegraphing ? '#ffca28' : boss.def.accent);
  const corePulse = boss.vulnerable ? 4 : 0;
  ctx.fillRect(cx - 10 - corePulse * 0.5, y + 29, 20 + corePulse, 10);

  // Clear state banner above boss
  ctx.textAlign = 'center';
  if (boss.telegraphing) {
    ctx.fillStyle = '#ffca28';
    ctx.font = '800 13px monospace';
    ctx.fillText('⚠ TELEGRAPH', cx, y - 14);
  } else if (boss.vulnerable) {
    ctx.fillStyle = '#2ee59d';
    ctx.font = '800 13px monospace';
    ctx.fillText('★ VULNERÁVEL (+40%)', cx, y - 14);
  }
  ctx.restore();
}
