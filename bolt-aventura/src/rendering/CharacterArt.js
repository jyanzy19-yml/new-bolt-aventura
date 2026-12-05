import { getCosmeticById } from '../gameplay/player/Cosmetics.js';
import { traceRoundedRect as roundRect } from './CanvasPrimitives.js';
import { drawSheetFrame } from './SpriteSheetRegistry.js';

export function drawBoltCharacter(ctx, player, cosmeticId, weapon, alpha = 1, assets = null, hasExternalNexo = false) {
  const skin = getCosmeticById(cosmeticId);
  const blink = player.health.invulnTimer > 0 && Math.floor(player.animTime * 18) % 2 === 0;
  if (blink && !player.health.dead) return;

  const pos = player.getRenderPosition ? player.getRenderPosition(alpha) : { x: player.x, y: player.y };
  const cx = Math.round(pos.x + player.w * 0.5);
  const bottomY = Math.round(pos.y + player.h);
  const w = player.w;
  const h = player.h;
  const anim = player.animator;

  const sheet = assets?.getSkinSpritesheet?.(cosmeticId)
    || assets?.get?.(`bolt_skin_${cosmeticId}`)
    || assets?.get?.('bolt_skin_bolt_original');
  const atlas = assets?.get?.('bolt_skins_atlas');
  const rect = (sheet && atlas)
    ? (anim?.getFrameRect
        ? anim.getFrameRect(atlas)
        : {
            sx: (player.state === 'death' || player.state === 'hurt' ? 2 : 0) * (atlas.frameWidth || 96),
            sy: (player.state === 'death' || player.state === 'hurt' ? 10 : 0) * (atlas.frameHeight || 128),
            sw: atlas.frameWidth || 96,
            sh: atlas.frameHeight || 128
          })
    : null;

  // Tamanho visual do sprite ligeiramente maior que a hitbox (34x48 -> sprite 62x76).
  // Compensa uniformemente a margem extra do braço estendido nas poses de disparo para que o corpo
  // de BOLT mantenha EXATAMENTE a mesma altura e proporção das animações de repouso/corrida.
  const isShootingAnim = rect && (rect.row === 2 || (rect.row === 10 && rect.col <= 1));
  const shootParityScale = isShootingAnim ? 1.14 : 1.0;
  const spriteDrawW = Math.round(w * 1.82 * shootParityScale);
  const spriteDrawH = Math.round(h * 1.58 * shootParityScale);

  // Efeito por código 1: Pós-imagens espectrais (afterimages) durante Dash / Wall Jump
  for (const ghost of player.dashAfterimages) {
    const a = Math.max(0, (ghost.life / ghost.maxLife) * 0.44);
    ctx.save();
    ctx.globalAlpha = a;
    if (sheet && rect) {
      const gcx = Math.round(ghost.x + w * 0.5);
      const gby = Math.round(ghost.y + h);
      ctx.translate(gcx, gby);
      if (player.facing < 0) ctx.scale(-1, 1);
      ctx.drawImage(sheet, rect.sx, rect.sy, rect.sw, rect.sh, -spriteDrawW * 0.5, -spriteDrawH + 4, spriteDrawW, spriteDrawH);
    } else {
      ctx.fillStyle = skin.trim;
      roundRect(ctx, Math.round(ghost.x + 2), Math.round(ghost.y + 2), w - 4, h - 4, 6);
      ctx.fill();
    }
    ctx.restore();
  }

  // Efeito por código 2: Sombra de contato dinâmica no solo
  if (player.onGround && !player.health.dead) {
    ctx.save();
    ctx.fillStyle = 'rgba(4, 8, 18, 0.34)';
    ctx.beginPath();
    ctx.ellipse(cx, bottomY + 1, w * 0.52, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  // Anchor squash & stretch + lean + bob cleanly to feet so hitbox matches ground contact
  const bobY = anim ? Math.round(anim.bobY) : 0;
  ctx.translate(cx, bottomY + bobY);
  if (anim?.tiltRad) ctx.rotate(anim.tiltRad);
  ctx.scale(player.scaleX, player.scaleY);
  const x = -w * 0.5;
  const y = -h;

  // Efeito por código 3: Linhas de velocidade e trilha de plasma no Dash
  if (player.isDashing || anim?.state === 'dash') {
    ctx.save();
    ctx.strokeStyle = skin.visor || '#00e5ff';
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.72;
    for (let i = 0; i < 3; i++) {
      const ly = -h * (0.25 + i * 0.25);
      const len = 18 + (i % 2) * 10;
      ctx.beginPath();
      ctx.moveTo(-player.facing * (w * 0.45), ly);
      ctx.lineTo(-player.facing * (w * 0.45 + len), ly);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Efeito por código 4: Propulsores de plasma nas botas (Pulo, Pulo Duplo, Wall Jump)
  if (!player.onGround && (anim?.state === 'jump_rise' || anim?.state === 'double_jump' || anim?.state === 'wall_jump')) {
    const flameH = 9 + Math.sin((anim?.thrusterPulse || 0)) * 3.5;
    ctx.save();
    ctx.fillStyle = anim.state === 'double_jump' ? '#ffca28' : (skin.visor || '#00e5ff');
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(-7, -2);
    ctx.lineTo(-3, flameH);
    ctx.lineTo(1, -2);
    ctx.moveTo(2, -2);
    ctx.lineTo(6, flameH * 0.9);
    ctx.lineTo(10, -2);
    ctx.fill();
    ctx.restore();
  }

  // Efeito por código 5: Faíscas de atrito no Wall Slide & onda de impacto na aterrissagem
  if (anim?.state === 'wall_slide') {
    const wallX = (player.wallSlideDir || player.facing) > 0 ? w * 0.48 : -w * 0.48;
    const sparkY = -h * 0.35 + Math.sin(player.animTime * 28) * 8;
    ctx.save();
    ctx.fillStyle = '#ffca28';
    ctx.fillRect(wallX - 2, sparkY - 2, 4, 4);
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(wallX - 1, sparkY - 7, 3, 3);
    ctx.restore();
  } else if (anim?.state === 'land' && player.landTimer > 0) {
    const spread = (1 - Math.min(1, player.landTimer / 0.14)) * 16 + 6;
    ctx.save();
    ctx.strokeStyle = 'rgba(224, 249, 255, 0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -1, w * 0.45 + spread, 4, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  if (sheet && atlas && rect) {
    if (anim?.state === 'double_jump') {
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.78)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, -6, 22, 7, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    if (anim?.spinRad && anim.state === 'double_jump') {
      ctx.translate(0, -h * 0.5);
      ctx.rotate(player.facing * Math.sin(anim.spinRad * 0.5) * 0.14);
      ctx.translate(0, h * 0.5);
    }
    if (player.facing < 0) ctx.scale(-1, 1);
    const activeReaction = anim?.getActiveReaction?.() || null;
    const reactSheet = activeReaction ? assets?.get?.('bolt_reactions_12f') : null;
    const REACTION_MAP = {
      wind_brace: [0, 0], sky_awe: [1, 0], curious_inspect: [2, 0], watch_creature: [3, 0],
      examine_relic: [0, 1], pull_lever: [1, 1], npc_greet: [2, 1], surprise_hop: [3, 1],
      pet_creature: [0, 2], nexo_channel: [1, 2], secret_triumph: [2, 2], hero_vista: [3, 2]
    };
    const rPos = activeReaction ? REACTION_MAP[activeReaction] : null;
    if (reactSheet && reactSheet.width >= 384 && rPos && (cosmeticId === 'bolt_original' || anim?.reactionTimer > 0)) {
      ctx.drawImage(reactSheet, rPos[0] * 96, rPos[1] * 128, 96, 128, -spriteDrawW * 0.5, -spriteDrawH + 4, spriteDrawW, spriteDrawH);
    } else {
      ctx.drawImage(sheet, rect.sx, rect.sy, rect.sw, rect.sh, -spriteDrawW * 0.5, -spriteDrawH + 4, spriteDrawW, spriteDrawH);
    }
    // Detalhes sutis exclusivos por skin durante movimento/repouso (estritamente visuais)
    if (!player.health.dead) {
      const t = player.animTime || 0;
      if (cosmeticId === 'skin_legendary_eternity') {
        ctx.fillStyle = 'rgba(253, 224, 71, 0.85)';
        ctx.fillRect(Math.round(Math.cos(t * 4) * 18), Math.round(-h - 8 + Math.sin(t * 5) * 3), 3, 3);
      } else if (cosmeticId === 'skin_w4_dark') {
        ctx.fillStyle = 'rgba(192, 132, 252, 0.72)';
        ctx.fillRect(Math.round(Math.sin(t * 3.5) * 16), Math.round(-h * 0.7 + Math.cos(t * 4) * 4), 2, 2);
      } else if (cosmeticId === 'skin_w7_natal') {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.80)';
        ctx.fillRect(Math.round(Math.cos(t * 3) * 16), Math.round(-h * 0.85 + Math.sin(t * 3) * 5), 2, 2);
      }
    }
    ctx.restore();

    // Overlay Overcharge Shield, Held Weapon, and NEXO companion cleanly on top
    if (player.hasOverchargeShield) {
      const shCol = 2 + (Math.floor((player.animTime || 0) * 8) % 2);
      if (!drawSheetFrame(ctx, assets, 'weapons_and_projectiles', shCol, 5, -30, -h * 0.5 - 30, 60, 60)) {
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -h * 0.5, 29, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
    _drawHeldWeapon(ctx, weapon, player.facing, x, y, w, player.recoilTimer, assets);
    if (!hasExternalNexo) {
      const orbX = player.facing > 0 ? x - 12 : x + w + 12;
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
    }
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
  _drawHeldWeapon(ctx, weapon, player.facing, x, y, w, player.recoilTimer, assets);

  if (!hasExternalNexo) {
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
  }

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
    // Festive winter helmet trim (no cape/scarf)
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x + 2, y - 2, w - 4, 3);
  } else if (cosmeticId === 'skin_legendary_eternity') {
    // Golden eternity halo
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, y - 12, 11, 3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function _drawHeldWeapon(ctx, weapon, facing, x, y, w, recoilTimer, assets = null) {
  if (!weapon) return;
  const baseCol = weapon.id === 'triple' ? 2 : (weapon.id === 'laser' ? 4 : 0);
  const isFiring = recoilTimer > 0;
  const col = baseCol + (isFiring ? 1 : 0);
  const kickX = isFiring ? -facing * Math.min(4, Math.round(recoilTimer * 28)) : 0;
  const kickY = isFiring ? -1 : 0;
  const drawX = (facing > 0 ? x + w - 10 : x - 22) + kickX;
  if (drawSheetFrame(ctx, assets, 'weapons_and_projectiles', col, 0, drawX, y + 13 + kickY, 32, 32, facing < 0)) {
    return;
  }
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

export function drawEnemyCharacter(ctx, enemy, assets = null, { highContrastTelegraphs = false } = {}) {
  const df8x8Top = enemy.def.world === 'W4' ? assets?.get?.(`df_anim_${enemy.archetypeId}`) : null;
  if (df8x8Top && df8x8Top.width >= 768 && df8x8Top.height >= 768) {
    const fw8 = 96, fh8 = 96;
    let row8 = 0, nFrames = 8, fps8 = 8;
    if (enemy.dead || enemy.state === 'dead') { row8 = 7; nFrames = 8; fps8 = 9; }
    else if ((enemy.health?.hitFlashTimer || 0) > 0 || (enemy.staggerTimer || 0) > 0) { row8 = 6; nFrames = 6; fps8 = 12; }
    else if (enemy.state === 'attack') { row8 = 5; nFrames = 8; fps8 = 12; }
    else if (enemy.telegraphing || enemy.state === 'telegraph') { row8 = 4; nFrames = 6; fps8 = 10; }
    else if (!enemy.def.flying && !enemy.onGround && (enemy.vy || 0) >= -40) { row8 = 3; nFrames = 6; fps8 = 10; }
    else if (!enemy.def.flying && !enemy.onGround && (enemy.vy || 0) < -40) { row8 = 2; nFrames = 6; fps8 = 10; }
    else if (Math.abs(enemy.vx || 0) > 12 || enemy.def.flying) { row8 = 1; nFrames = 8; fps8 = 11; }
    if (enemy._lastAnimRow !== row8) {
      enemy._lastAnimRow = row8;
      enemy.stateAnimTime = 0;
    }
    const nonLoop = (row8 === 2 || row8 === 5 || row8 === 6);
    const localT = Number.isFinite(enemy.stateAnimTime) ? enemy.stateAnimTime : (enemy.animTime || 0);
    const col8 = (enemy.dead && enemy.deathAnimDuration)
      ? Math.min(nFrames - 1, Math.floor((1 - Math.max(0, (enemy.deathAnimTimer || 0) / enemy.deathAnimDuration)) * nFrames))
      : (nonLoop ? Math.min(nFrames - 1, Math.floor(localT * fps8)) : (Math.floor(localT * fps8) % nFrames));
    const cx = Math.round(enemy.x + enemy.w * 0.5);
    const by = Math.round(enemy.y + enemy.h);
    const drawW = Math.round(Math.max(84, Math.max(enemy.w, enemy.h) * 1.92));
    ctx.save();
    ctx.translate(cx, by);
    ctx.scale(enemy.facing < 0 ? -1 : 1, 1);
    ctx.drawImage(df8x8Top, col8 * fw8, row8 * fh8, fw8, fh8, -drawW * 0.5, -drawW + 2, drawW, drawW);
    ctx.restore();
    return;
  }
  const wl = (enemy.def.world || 'W1').toLowerCase();
  let sheet = assets?.get?.(`enemies_${wl}`);
  let atlas = assets?.get?.('enemies_atlas');
  let worldIds = atlas?.worlds?.[enemy.def.world] || [];
  let rowIdx = worldIds.indexOf(enemy.archetypeId);
  if (rowIdx < 0) {
    const expSheet = assets?.get?.(`enemies_extra_${wl}`);
    const expAtlas = assets?.get?.('enemies_expanded_atlas');
    const expIds = expAtlas?.worlds?.[enemy.def.world] || [];
    const expRow = expIds.indexOf(enemy.archetypeId);
    if (expSheet && expAtlas && expRow >= 0) {
      sheet = expSheet; atlas = expAtlas; worldIds = expIds; rowIdx = expRow;
    } else if (enemy.def.world === 'W4') {
      for (const [sKey, aKey] of [['enemies_w4_expansion', 'enemies_w4_expansion_atlas'], ['enemies_w4_expansion2', 'enemies_w4_expansion2_atlas'], ['enemies_w4_medieval', 'enemies_w4_medieval_atlas'], ['enemies_w4_biome_extra', 'enemies_w4_biome_extra_atlas']]) {
        const bSheet = assets?.get?.(sKey); const bAtlas = assets?.get?.(aKey);
        const bIds = bAtlas?.worlds?.W4 || []; const bRow = bIds.indexOf(enemy.archetypeId);
        if (bSheet && bAtlas && bRow >= 0) { sheet = bSheet; atlas = bAtlas; worldIds = bIds; rowIdx = bRow; break; }
      }
    }
  }
  if (sheet && atlas) {
    if (rowIdx >= 0) {
      const df8x8 = enemy.def.world === 'W4' ? assets?.get?.(`df_anim_${enemy.archetypeId}`) : null;
      if (df8x8 && df8x8.width >= 768 && df8x8.height >= 768) {
        const fw8 = 96, fh8 = 96;
        let row8 = 0, nFrames = 8, fps8 = 8;
        if (enemy.dead || enemy.state === 'dead') { row8 = 7; nFrames = 8; fps8 = 9; }
        else if ((enemy.health?.hitFlashTimer || 0) > 0 || (enemy.staggerTimer || 0) > 0) { row8 = 6; nFrames = 6; fps8 = 12; }
        else if (enemy.state === 'attack') { row8 = 5; nFrames = 8; fps8 = 12; }
        else if (enemy.telegraphing || enemy.state === 'telegraph') { row8 = 4; nFrames = 6; fps8 = 10; }
        else if (!enemy.def.flying && !enemy.onGround && (enemy.vy || 0) >= -40) { row8 = 3; nFrames = 6; fps8 = 10; }
        else if (!enemy.def.flying && !enemy.onGround && (enemy.vy || 0) < -40) { row8 = 2; nFrames = 6; fps8 = 10; }
        else if (Math.abs(enemy.vx || 0) > 12 || enemy.def.flying) { row8 = 1; nFrames = 8; fps8 = 11; }
        const col8 = Math.floor((enemy.animTime || 0) * fps8) % nFrames;
        const cx = Math.round(enemy.x + enemy.w * 0.5);
        const by = Math.round(enemy.y + enemy.h);
        const drawW = Math.round(Math.max(82, Math.max(enemy.w, enemy.h) * 1.92));
        ctx.save();
        ctx.translate(cx, by);
        ctx.scale(enemy.facing < 0 ? -1 : 1, 1);
        ctx.drawImage(df8x8, col8 * fw8, row8 * fh8, fw8, fh8, -drawW * 0.5, -drawW + 2, drawW, drawW);
        ctx.restore();
        return;
      }

      const frames = atlas.frames || ['idle0', 'idle1', 'decel', 'run0', 'run1', 'run2', 'run3', 'run_shoot0', 'run_shoot1', 'jump', 'fall', 'land', 'dash', 'telegraph', 'attack', 'hurt'];
      const cols = frames.length || 16;
      const rows = worldIds.length || 5;
      const fw = Math.round((sheet.width || (atlas.frameWidth || 96) * cols) / cols);
      const fh = Math.round((sheet.height || (atlas.frameHeight || 96) * rows) / rows);
      let colIdx = 0;
      if (enemy.animator?.getFrameRect) {
        if ((enemy.health?.hitFlashTimer || 0) > 0 || (enemy.staggerTimer || 0) > 0) {
          colIdx = Math.max(0, frames.indexOf('hurt'));
        } else {
          colIdx = Math.min(cols - 1, enemy.animator.getFrameRect({ ...atlas, frameWidth: fw, frameHeight: fh }, rowIdx).col);
        }
      } else {
        colIdx = enemy.telegraphing ? Math.max(0, frames.indexOf('telegraph')) : (enemy.state === 'attack' ? Math.max(0, frames.indexOf('attack')) : 0);
      }
      const sx = colIdx * fw;
      const sy = rowIdx * fh;
      const cx = Math.round(enemy.x + enemy.w * 0.5);
      const by = Math.round(enemy.y + enemy.h);
      // Inimigos significativamente maiores com proporção 1:1 consistente ao quadro 96x96 e pés ancorados no solo
      const baseDim = Math.max(enemy.w, enemy.h);
      const drawW = Math.round(Math.max(76, baseDim * 1.86));
      const drawH = drawW;
      const strideBob = enemy.animator ? Math.round(enemy.animator.bobY) : 0;
      ctx.save();
      ctx.translate(cx, by + strideBob);
      if (enemy.tiltRad) ctx.rotate(enemy.tiltRad);
      ctx.scale((enemy.facing < 0 ? -1 : 1) * (enemy.scaleX || 1), enemy.scaleY || 1);
      ctx.drawImage(sheet, sx, sy, fw, fh, -drawW * 0.5, -drawH + 2, drawW, drawH);
      ctx.restore();

      const visualTopY = Math.round(by - drawH);
      if (enemy.telegraphing) {
        ctx.save();
        if (highContrastTelegraphs) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(cx, Math.round(by - drawH * 0.5), drawW * 0.48, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#000000';
          ctx.fillRect(cx - 11, visualTopY - 24, 22, 16);
          ctx.fillStyle = '#ffee00';
          ctx.font = 'bold 14px monospace';
          ctx.fillText('!!', cx - 8, visualTopY - 11);
        } else {
          ctx.fillStyle = 'rgba(6, 10, 22, 0.75)';
          ctx.fillRect(cx - 7, visualTopY - 22, 14, 14);
          ctx.fillStyle = '#ffca28';
          ctx.font = 'bold 13px monospace';
          ctx.fillText('!', cx - 3, visualTopY - 11);
        }
        ctx.restore();
      } else if (enemy.state === 'alert' || enemy.alertTimer > 0) {
        ctx.save();
        ctx.fillStyle = '#00e5ff';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('!', cx - 3, visualTopY - 11);
        ctx.restore();
      } else if (enemy.state === 'observe') {
        ctx.save();
        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('…', cx - 4, visualTopY - 11);
        ctx.restore();
      } else if (enemy.state === 'investigate') {
        ctx.save();
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('?', cx - 3, visualTopY - 11);
        ctx.restore();
      }
      if (enemy.state === 'defend') {
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, Math.round(by - drawH * 0.5), drawW * 0.48, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (enemy.health.hp < enemy.health.maxHp) {
        const barW = Math.round(drawW * 0.72);
        const barX = Math.round(cx - barW * 0.5);
        const barY = visualTopY - 8;
        ctx.fillStyle = 'rgba(5, 8, 20, 0.86)';
        ctx.fillRect(barX - 1, barY - 1, barW + 2, 6);
        const fillW = Math.max(2, Math.round(barW * Math.max(0, Math.min(1, enemy.health.ratio))));
        ctx.fillStyle = '#ff4d6d';
        ctx.fillRect(barX, barY, fillW, 4);
        ctx.fillStyle = 'rgba(255, 220, 230, 0.55)';
        ctx.fillRect(barX, barY, fillW, 1);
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

  if (role === 'neutral_ambient') {
    const hop = enemy.def.flying ? Math.sin(enemy.animTime * 8) * 4 : -Math.abs(Math.sin(enemy.animTime * 8)) * 2.5;
    roundRect(ctx, x + 2, y + 4 + hop, w - 4, h - 4, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(enemy.facing > 0 ? x + w - 9 : x + 5, y + 8 + hop, 3, 3);
    if (enemy.def.flying) {
      const wing = Math.sin(enemy.animTime * 15) * 5;
      ctx.strokeStyle = enemy.def.accent;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.5, y + h * 0.4 + hop);
      ctx.lineTo(x - 6, y + wing + hop);
      ctx.moveTo(x + w * 0.5, y + h * 0.4 + hop);
      ctx.lineTo(x + w + 6, y + wing + hop);
      ctx.stroke();
    }
    ctx.restore();
    return;
  } else if (role === 'elite_vanguard') {
    // Elite silhouette: heavy pauldrons, golden crown crest and pulsing aura ring
    ctx.strokeStyle = 'rgba(255, 202, 40, 0.42)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.62, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = flash ? '#ffffff' : enemy.def.color;
    ctx.strokeStyle = enemy.telegraphing ? '#ffca28' : '#fde047';
    ctx.lineWidth = 2.6;
    roundRect(ctx, x + 2, y + 6, w - 4, h - 8, 8);
    ctx.fill();
    ctx.stroke();
    // Golden crown crest
    ctx.fillStyle = '#ffca28';
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 6);
    ctx.lineTo(x + w * 0.5, y - 6);
    ctx.lineTo(x + w - 8, y + 6);
    ctx.closePath();
    ctx.fill();
    // Glowing elite visor
    ctx.fillStyle = '#091224';
    ctx.fillRect(x + 8, y + 16, w - 16, 9);
    ctx.fillStyle = enemy.def.accent;
    ctx.fillRect(enemy.facing > 0 ? x + w * 0.48 : x + 10, y + 18, 12, 5);
  } else if (role === 'specialist_support' || role === 'specialist_ambush') {
    const bob = enemy.def.flying ? Math.sin(enemy.animTime * 6) * 3.5 : 0;
    roundRect(ctx, x + 3, y + 6 + bob, w - 6, h - 8, 7);
    ctx.fill();
    ctx.stroke();
    // Specialist glowing beacon antenna
    ctx.strokeStyle = enemy.def.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.5, y + 6 + bob);
    ctx.lineTo(x + w * 0.5, y - 5 + bob);
    ctx.stroke();
    ctx.fillStyle = enemy.def.accent;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y - 6 + bob, 3.5, 0, Math.PI * 2);
    ctx.fill();
    // Central optic
    ctx.fillStyle = '#091224';
    ctx.beginPath();
    ctx.arc(x + w * 0.5 + enemy.facing * 3, y + h * 0.45 + bob, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = enemy.def.accent;
    ctx.fillRect(x + w * 0.5 + enemy.facing * 2, y + h * 0.42 + bob, 4, 4);
  } else if (role === 'aerial_strafe' || role === 'aerial_burst' || role === 'aerial_dive') {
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

  if (enemy.state === 'defend') {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.62, 0, Math.PI * 2);
    ctx.stroke();
  } else if (enemy.state === 'observe') {
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('…', x + w * 0.5 - 4, y - 6);
  }

  // Compact HP bar (golden border for Elite units)
  if (enemy.health.hp < enemy.health.maxHp) {
    ctx.fillStyle = 'rgba(0,0,0,0.68)';
    ctx.fillRect(x, y - 8, w, 4);
    ctx.fillStyle = '#ff4d6d';
    ctx.fillRect(x, y - 8, w * enemy.health.ratio, 4);
  }
  ctx.restore();
}

export function drawBossCharacter(ctx, boss, assets = null, { highContrastTelegraphs = false, reduceEffects = false } = {}) {
  const malakor32 = boss.id === 'boss_w4_guardian' ? assets?.get?.('df_boss_malakor_32') : null;
  const malakorAtlas = boss.id === 'boss_w4_guardian' ? assets?.get?.('df_boss_malakor_32_atlas') : null;
  const bKey = `boss_${(boss.def.world || 'W1').toLowerCase()}`;
  const bSheet = malakor32 || assets?.get?.(bKey);
  if (bSheet) {
    let bfw = 192, bfh = 192, sx = 0, sy = 0;
    if (malakor32 && malakorAtlas?.states) {
      bfw = malakorAtlas.frameWidth || 192;
      bfh = malakorAtlas.frameHeight || 192;
      const stName = boss.dead ? 'defeated' : (boss.animator?.state || (boss.vulnerable ? 'vulnerable' : (boss.telegraphing ? 'telegraph' : 'idle')));
      const clip = malakorAtlas.states[stName] || malakorAtlas.states.idle;
      const frames = clip?.frames || [[0, 0]];
      const tAnim = boss.animator?.stateTime ?? boss.animTime ?? 0;
      const rawIdx = Math.floor(tAnim * (clip?.fps || 8));
      const fIdx = clip?.loop === false ? Math.min(frames.length - 1, rawIdx) : (rawIdx % frames.length);
      const [col, row] = frames[fIdx] || [0, 0];
      sx = col * bfw;
      sy = row * bfh;
    } else {
      const bAtlas = assets?.get?.('bosses_atlas') || null;
      const totalCols = bAtlas?.frames?.length || 16;
      bfw = Math.round((bSheet.width || (bAtlas?.frameWidth || 192) * totalCols) / totalCols);
      bfh = bSheet.height || bAtlas?.frameHeight || 192;
      let colIdx = 0;
      if (boss.animator?.getFrameRect) {
        colIdx = Math.min(totalCols - 1, boss.animator.getFrameRect({ ...bAtlas, frameWidth: bfw, frameHeight: bfh }).col);
      } else {
        colIdx = boss.vulnerable ? 14 : (boss.telegraphing ? 9 : 0);
      }
      sx = colIdx * bfw;
    }
    const cx = Math.round(boss.x + boss.w * 0.5);
    const bobY = boss.animator ? Math.round(boss.animator.bobY) : 0;
    const footY = Math.round(boss.y + boss.h + bobY);
    // Presença visual monumental (~124x124 px) ancorada nos pés, preservando hitbox justo no torso
    const drawW = Math.max(124, boss.w + 54);
    const drawH = Math.max(124, boss.h + 48);
    const auraCy = footY - drawH * 0.48;

    ctx.save();
    // Aura pulsante de fase & anel de vulnerabilidade
    const auraColor = (highContrastTelegraphs && boss.telegraphing) ? '#ffee00' : (boss.vulnerable ? '#2ee59d' : (boss.phase === 3 ? '#ff4d6d' : (boss.phase === 2 ? boss.def.accent : boss.def.color)));
    ctx.strokeStyle = auraColor;
    ctx.globalAlpha = (highContrastTelegraphs && boss.telegraphing) ? 0.92 : (reduceEffects ? 0.22 : (boss.phase >= 2 || boss.vulnerable ? (0.36 + Math.sin(boss.animTime * 8) * 0.18) : 0.18));
    ctx.lineWidth = boss.vulnerable ? 4 : 3;
    ctx.beginPath();
    ctx.arc(cx, auraCy, drawW * 0.48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    const orbCount = boss.def.world === 'FINAL' ? 7 : boss.phase + 1;
    for (let i = 0; i < orbCount; i++) {
      const ang = boss.animTime * 2.4 + (i / orbCount) * Math.PI * 2;
      ctx.fillStyle = boss.def.world === 'FINAL' ? '#ffd700' : boss.def.accent;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * (drawW * 0.52), auraCy + Math.sin(ang) * (drawH * 0.34), 4.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(cx, footY);
    if (boss.animator?.tiltRad) ctx.rotate(boss.animator.tiltRad);
    const nativeDir = boss.def.world === 'W4' ? 1 : -1;
    const sxScale = (boss.facing !== nativeDir ? -1 : 1) * (boss.animator?.scaleX || 1);
    const syScale = boss.animator?.scaleY || 1;
    ctx.scale(sxScale, syScale);
    ctx.drawImage(bSheet, sx, sy, bfw, bfh, -drawW * 0.5, -drawH, drawW, drawH);
    if (boss.id === 'boss_w4_guardian' && !reduceEffects) {
      const malVfx = assets?.get?.('w4_spell_vfx_12x4');
      const bSt = boss.animator?.state || boss.state;
      if (malVfx && malVfx.width >= 1152 && (bSt === 'attack' || bSt === 'signature_cast' || bSt === 'phase_shift' || boss.telegraphing)) {
        const vRow = (bSt === 'phase_shift' || boss.telegraphing) ? 3 : 0;
        const vCol = Math.floor((boss.animTime || 0) * 14) % 12;
        ctx.save();
        ctx.globalAlpha = 0.82;
        ctx.drawImage(malVfx, vCol * 96, vRow * 96, 96, 96, -drawW * 0.42, -drawH * 0.92, drawW * 0.96, drawH * 0.96);
        ctx.restore();
      }
    }

    // Hit-flash nítido sem voltar ao sprite procedural
    if (boss.health.hitFlashTimer > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = '#ffffff';
      roundRect(ctx, -boss.w * 0.48, -boss.h, boss.w * 0.96, boss.h, 12);
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.textAlign = 'center';
    const bannerY = Math.max(24, footY - drawH - 10);
    if (boss.telegraphing) {
      ctx.fillStyle = 'rgba(6, 10, 24, 0.84)';
      ctx.fillRect(cx - 56, bannerY - 12, 112, 16);
      ctx.fillStyle = highContrastTelegraphs ? '#ffee00' : '#ffca28';
      ctx.font = '800 12px monospace';
      ctx.fillText('⚠ TELEGRAPH', cx, bannerY);
    } else if (boss.vulnerable) {
      ctx.fillStyle = 'rgba(6, 18, 24, 0.84)';
      ctx.fillRect(cx - 74, bannerY - 12, 148, 16);
      ctx.fillStyle = '#2ee59d';
      ctx.font = '800 12px monospace';
      ctx.fillText('★ VULNERÁVEL (+40%)', cx, bannerY);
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

export function drawNexoCompanion(ctx, nexo, assets = null) {
  if (!nexo) return;
  const pos = nexo.getRenderPosition ? nexo.getRenderPosition() : { x: nexo.x, y: nexo.y };
  const cx = Math.round(pos.x + nexo.w * 0.5);
  const cy = Math.round(pos.y + nexo.h * 0.5);

  ctx.save();

  if (nexo.pulseTimer > 0 && nexo.pulseRadius > 0) {
    const r = nexo.pulseRadius;
    const pCol = 4 + (Math.floor((1 - Math.min(1, nexo.pulseTimer / 0.65)) * 1.99));
    if (!drawSheetFrame(ctx, assets, 'weapons_and_projectiles', pCol, 5, cx - r, cy - r, r * 2, r * 2)) {
      const alpha = Math.max(0, Math.min(0.85, nexo.pulseTimer / 0.65));
      ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  ctx.fillStyle = 'rgba(0, 229, 255, 0.14)';
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.fill();

  const sheet = assets?.get?.('nexo_sheet');
  const atlas = assets?.get?.('nexo_atlas');
  if (sheet && atlas) {
    const frames = atlas.frames || [];
    const idx = Math.max(0, frames.indexOf(nexo.expression || 'idle'));
    const cols = atlas.cols || 4;
    const fw = atlas.frameWidth || 128;
    const fh = atlas.frameHeight || 128;
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const drawSize = 44;

    ctx.drawImage(
      sheet,
      col * fw, row * fh, fw, fh,
      cx - drawSize * 0.5, cy - drawSize * 0.5, drawSize, drawSize
    );
    ctx.restore();
    return;
  }

  ctx.fillStyle = '#0284c7';
  ctx.fillRect(cx - 5, cy + 12, 10, 6);
  ctx.fillStyle = '#f1f5f9';
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#00e5ff';
  ctx.beginPath();
  ctx.moveTo(cx - 7, cy - 11); ctx.lineTo(cx - 10, cy - 19);
  ctx.moveTo(cx + 7, cy - 11); ctx.lineTo(cx + 10, cy - 19);
  ctx.stroke();
  ctx.fillStyle = '#060e1f';
  roundRect(ctx, cx - 9, cy - 6, 18, 11, 5);
  ctx.fill();
  ctx.fillStyle = '#00e5ff';
  ctx.fillRect(cx - 6, cy - 3, 4, 5);
  ctx.fillRect(cx + 2, cy - 3, 4, 5);
  ctx.restore();
}
