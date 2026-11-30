import { LOGICAL_WIDTH, LOGICAL_HEIGHT, DEFAULT_MAX_DPR } from '../core/constants.js';
import { drawBoltCharacter, drawEnemyCharacter, drawBossCharacter } from './CharacterArt.js';
import { drawWorldParallaxAndAtmosphere, drawTexturedSolid, drawSpecialPlatform, drawLockedDoor, drawForegroundVignette, drawForegroundDepthLayer } from './WorldArt.js';

export class CanvasRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.maxDpr = DEFAULT_MAX_DPR;
    this.drawCalls = 0;
    this.ctx.imageSmoothingEnabled = false;
    this.resize();
  }

  setMaxDpr(maxDpr) {
    this.maxDpr = Math.max(1, Math.min(2.5, Number(maxDpr) || DEFAULT_MAX_DPR));
    this.resize();
  }

  resize() {
    if (!this.canvas || typeof window === 'undefined') return;
    const parent = this.canvas.parentElement;
    const availW = parent ? parent.clientWidth : window.innerWidth;
    const availH = parent ? parent.clientHeight : window.innerHeight;
    const targetAspect = LOGICAL_WIDTH / LOGICAL_HEIGHT;
    let cssW = availW;
    let cssH = availW / targetAspect;
    if (cssH > availH) {
      cssH = availH;
      cssW = availH * targetAspect;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    const backingW = Math.round(LOGICAL_WIDTH * dpr);
    const backingH = Math.round(LOGICAL_HEIGHT * dpr);

    this.canvas.style.width = `${Math.floor(cssW)}px`;
    this.canvas.style.height = `${Math.floor(cssH)}px`;
    if (this.canvas.width !== backingW || this.canvas.height !== backingH) {
      this.canvas.width = backingW;
      this.canvas.height = backingH;
    }
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
  }

  renderWorld(scene) {
    const ctx = this.ctx;
    if (!ctx) return;
    this.drawCalls = 0;
    ctx.imageSmoothingEnabled = false;
    const {
      theme, camera, physics, hazards, checkpoints, collectibles,
      interactions, props = [], player, enemies, boss, combat, particles,
      cosmeticId, time, alpha = 1, fadeAlpha = 0, assets = null, lowParticleMode = false
    } = scene;

    // 1. Multi-layer Parallax & World Weather
    drawWorldParallaxAndAtmosphere(ctx, theme, camera, time, assets, lowParticleMode);
    this.drawCalls += 10;

    ctx.save();
    ctx.translate(-Math.round(camera.x + camera.shakeOffsetX), -Math.round(camera.y + camera.shakeOffsetY));

    // 2. Grounded Environmental Props (rendered behind gameplay entities for crisp readability)
    const propSheet = assets?.get?.('world_props');
    const propAtlas = assets?.get?.('world_props_atlas');
    if (propSheet && propAtlas && props.length) {
      for (let i = 0; i < props.length; i++) {
        const pr = props[i];
        if (!camera.isVisible(pr.x, pr.y, propAtlas.frameWidth, propAtlas.frameHeight)) continue;
        const idx = propAtlas.frames.indexOf(pr.kind);
        if (idx >= 0) {
          ctx.drawImage(
            propSheet,
            idx * propAtlas.frameWidth, 0, propAtlas.frameWidth, propAtlas.frameHeight,
            pr.x, pr.y, propAtlas.frameWidth, propAtlas.frameHeight
          );
          this.drawCalls++;
        }
      }
    }

    // 3. Solid platforms (culled)
    for (const s of physics.solids) {
      if (!camera.isVisible(s.x, s.y, s.w, s.h)) continue;
      drawTexturedSolid(ctx, s, theme, assets);
      this.drawCalls += 3;
    }

    // 4. One-way platforms
    for (const p of physics.oneWayPlatforms) {
      if (!camera.isVisible(p.x, p.y, p.w, p.h)) continue;
      ctx.fillStyle = theme.accent;
      ctx.fillRect(p.x, p.y, p.w, 6);
      ctx.fillStyle = theme.platformDark;
      ctx.fillRect(p.x + 2, p.y + 6, p.w - 4, Math.max(4, p.h - 6));
      this.drawCalls += 2;
    }

    // 5. Special world platforms
    for (const sp of physics.specialPlatforms) {
      if (!camera.isVisible(sp.x, sp.y, sp.w, sp.h)) continue;
      drawSpecialPlatform(ctx, sp, time);
      this.drawCalls += 3;
    }

    // 6. Moving platforms
    for (const m of physics.movingPlatforms) {
      if (!camera.isVisible(m.x, m.y, m.w, m.h)) continue;
      ctx.fillStyle = theme.platformFill;
      ctx.fillRect(m.x, m.y, m.w, m.h);
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(m.x + 1, m.y + 1, m.w - 2, m.h - 2);
      ctx.fillStyle = '#ffca28';
      ctx.fillRect(m.x + 8, m.y + m.h - 3, 12, 3);
      ctx.fillRect(m.x + m.w - 20, m.y + m.h - 3, 12, 3);
      this.drawCalls += 3;
    }

    // 7. Locked Doors & Timed Energy Gates
    for (const door of physics.lockedDoors) {
      if (!camera.isVisible(door.x, door.y, door.w, door.h)) continue;
      drawLockedDoor(ctx, door);
      this.drawCalls += 2;
    }

    for (const g of physics.energyGates) {
      if (!camera.isVisible(g.x, g.y, g.w, g.h)) continue;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(g.x, g.y - 6, g.w, 6);
      ctx.fillRect(g.x, g.y + g.h, g.w, 6);
      if (!g.isOpen) {
        ctx.fillStyle = g.telegraphing ? 'rgba(255, 202, 40, 0.72)' : 'rgba(255, 77, 109, 0.78)';
        ctx.fillRect(g.x + 3, g.y, g.w - 6, g.h);
      } else if (g.telegraphing) {
        ctx.strokeStyle = '#ffca28';
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(g.x + 3, g.y, g.w - 6, g.h);
        ctx.setLineDash([]);
      }
      this.drawCalls += 2;
    }

    // 8. Hazards
    for (const h of hazards.hazards) {
      if (!camera.isVisible(h.x, h.y, h.w, h.h)) continue;
      if (h.kind === 'pulse_laser') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(h.x - 2, h.y, h.w + 4, 8);
        if (h.isActive) {
          ctx.fillStyle = '#ff2a5f';
          ctx.fillRect(h.x + 2, h.y + 8, Math.max(4, h.w - 4), h.h - 8);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(h.x + h.w * 0.42, h.y + 8, Math.max(2, h.w * 0.16), h.h - 8);
        } else if (h.telegraphing) {
          ctx.fillStyle = 'rgba(255, 202, 40, 0.5)';
          ctx.fillRect(h.x + h.w * 0.35, h.y + 8, Math.max(2, h.w * 0.3), h.h - 8);
        }
      } else {
        // Perigo de espinhos/abismo: corpo escuro com brilho pulsante + dentes com highlight (legível em qualquer mundo)
        const base = theme.hazardColor || '#ff4d6d';
        const pulse = 0.5 + 0.5 * Math.sin((time || 0) * 4 + h.x * 0.05);
        const bodyH = h.h - 6;
        ctx.fillStyle = 'rgba(10, 5, 16, 0.94)';
        ctx.fillRect(h.x, h.y + 6, h.w, bodyH);
        ctx.fillStyle = base;
        ctx.globalAlpha = 0.28 + 0.2 * pulse;
        ctx.fillRect(h.x, h.y + 6, h.w, Math.min(bodyH, 14));
        ctx.globalAlpha = 0.10 + 0.08 * pulse;
        ctx.fillRect(h.x, h.y + 20, h.w, Math.max(0, bodyH - 14));
        ctx.globalAlpha = 1;
        const step = 12;
        ctx.fillStyle = base;
        ctx.beginPath();
        for (let sx = h.x; sx < h.x + h.w; sx += step) {
          ctx.moveTo(sx, h.y + 6);
          ctx.lineTo(sx + step * 0.5, h.y);
          ctx.lineTo(Math.min(h.x + h.w, sx + step), h.y + 6);
        }
        ctx.fill();
        // highlight da aresta esquerda de cada dente + linha de brilho na base
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let sx = h.x; sx < h.x + h.w - 2; sx += step) {
          ctx.moveTo(sx + 1, h.y + 6);
          ctx.lineTo(sx + step * 0.5, h.y + 1);
        }
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.fillRect(h.x, h.y + 6, h.w, 1);
      }
      this.drawCalls += 2;
    }

    const entSheet = assets?.get?.('entities_world');
    const entAtlas = assets?.get?.('entities_world_atlas');
    const entFW = entSheet && entAtlas ? Math.round((entSheet.width || (entAtlas.frameWidth || 48) * (entAtlas.frames?.length || 11)) / (entAtlas.frames?.length || 11)) : 48;
    const entFH = entSheet?.height || entAtlas?.frameHeight || 64;

    // 9. Checkpoints (raster sprite with procedural fallback)
    for (const cp of checkpoints.checkpoints) {
      if (!camera.isVisible(cp.x, cp.y, cp.w, cp.h)) continue;
      if (entSheet && entAtlas) {
        const idx = entAtlas.frames.indexOf(cp.activated ? 'cp_on' : 'cp_off');
        ctx.drawImage(entSheet, idx * entFW, 0, entFW, entFH, cp.x - 7, cp.y - 8, 48, 64);
      } else {
        ctx.fillStyle = '#334155';
        ctx.fillRect(cp.x + cp.w * 0.5 - 3, cp.y + 12, 6, cp.h - 12);
        ctx.fillStyle = cp.activated ? '#2ee59d' : '#64748b';
        ctx.beginPath();
        ctx.arc(cp.x + cp.w * 0.5, cp.y + 10, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      this.drawCalls += 1;
    }

    // 10. Goal Portal (raster sprite with pulsing glow)
    if (interactions.goalPortal) {
      const gp = interactions.goalPortal;
      if (camera.isVisible(gp.x, gp.y, gp.w, gp.h)) {
        if (entSheet && entAtlas) {
          const idx = entAtlas.frames.indexOf(gp.unlocked ? 'portal_open' : 'portal_locked');
          ctx.drawImage(entSheet, idx * entFW, 0, entFW, entFH, gp.x - 3, gp.y - 2, gp.w + 6, gp.h + 4);
        } else {
          const pulse = 0.72 + Math.sin(time * 5) * 0.28;
          ctx.strokeStyle = gp.unlocked ? theme.accent : '#64748b';
          ctx.lineWidth = 4;
          ctx.strokeRect(gp.x, gp.y, gp.w, gp.h);
          ctx.fillStyle = gp.unlocked ? `rgba(0, 229, 255, ${0.28 * pulse})` : 'rgba(100, 116, 139, 0.2)';
          ctx.fillRect(gp.x + 4, gp.y + 4, gp.w - 8, gp.h - 8);
        }
        this.drawCalls += 1;
      }
    }

    // 11. NPCs (animated 2-frame raster sprite)
    for (const npc of interactions.npcs) {
      if (!camera.isVisible(npc.x, npc.y, npc.w, npc.h)) continue;
      if (entSheet && entAtlas) {
        const frame = Math.floor(time * 2.4) % 2 === 0 ? 'npc_idle0' : 'npc_idle1';
        const idx = entAtlas.frames.indexOf(frame);
        ctx.drawImage(entSheet, idx * entFW, 0, entFW, entFH, npc.x - 7, npc.y - 16, 48, 64);
      } else {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(npc.x + 2, npc.y + 14, npc.w - 4, npc.h - 14);
        ctx.fillStyle = '#ffca28';
        ctx.fillRect(npc.x + 4, npc.y, npc.w - 8, 16);
      }
      const bob = Math.sin(time * 4) * 3;
      ctx.fillStyle = npc.interacted ? '#2ee59d' : '#00e5ff';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(npc.interacted ? '✓' : '!', npc.x + npc.w * 0.5 - 4, npc.y - 12 + bob);
      this.drawCalls += 2;
    }

    // 12. Collectibles (raster sprites with bobbing motion)
    for (const item of collectibles.items) {
      if (item.collected || !camera.isVisible(item.x, item.y, item.w, item.h)) continue;
      this._drawCollectible(ctx, item, time, entSheet, entAtlas);
      this.drawCalls += 1;
    }

    // 13. Enemies
    for (const enemy of enemies) {
      if (enemy.dead || !camera.isVisible(enemy.x, enemy.y, enemy.w, enemy.h)) continue;
      drawEnemyCharacter(ctx, enemy, assets);
      this.drawCalls += 4;
    }

    // 14. Boss
    if (boss && !boss.dead) {
      drawBossCharacter(ctx, boss, assets);
      this.drawCalls += 6;
    }

    // 15. BOLT Player + NEXO + Held Weapon
    drawBoltCharacter(ctx, player, cosmeticId, combat.currentWeapon, alpha, assets);
    this.drawCalls += 8;

    // 16. Muzzle Flashes, Laser Beams & Projectiles with Motion Trails
    for (const mf of combat.muzzleFlashes || []) {
      const a = Math.max(0, mf.life / mf.maxLife);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = mf.color;
      ctx.beginPath();
      ctx.arc(mf.x, mf.y, mf.radius * (0.6 + a * 0.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(mf.x, mf.y, mf.radius * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      this.drawCalls += 2;
    }

    for (const beam of combat.beams) {
      const a = Math.max(0, beam.life / beam.maxLife);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.strokeStyle = beam.color;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(beam.x1, beam.y1);
      ctx.lineTo(beam.x2, beam.y2);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
      this.drawCalls += 2;
    }

    for (const p of combat.projectiles) {
      if (!p.active || !camera.isVisible(p.x, p.y, p.w, p.h)) continue;
      const pcx = p.x + p.w * 0.5;
      const pcy = p.y + p.h * 0.5;
      // Short motion trail for instant visual direction reading
      ctx.save();
      ctx.globalAlpha = 0.4;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(2, p.w * 0.48);
      ctx.beginPath();
      ctx.moveTo(pcx, pcy);
      ctx.lineTo(pcx - p.vx * 0.025, pcy - p.vy * 0.025);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(pcx, pcy, p.w * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(pcx, pcy, p.w * 0.24, 0, Math.PI * 2);
      ctx.fill();
      this.drawCalls += 3;
    }

    // 17. Particles & Floating Combat Text
    particles.render(ctx);

    ctx.restore();

    // 17b. Subtle Foreground Parallax Framing
    drawForegroundDepthLayer(ctx, theme, camera, lowParticleMode);

    // 18. Subtle Atmospheric Vignette (never obscures center gameplay)
    if (!lowParticleMode) {
      drawForegroundVignette(ctx);
      this.drawCalls++;
    }

    // 19. Smooth Scene / Respawn Fade Transition
    if (fadeAlpha > 0.01) {
      ctx.fillStyle = `rgba(5, 8, 16, ${Math.min(1, fadeAlpha)})`;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    }
  }

  _drawCollectible(ctx, item, time, entSheet, entAtlas) {
    const bob = Math.sin(time * 4.5 + item.x * 0.03) * 3.5;
    const cx = item.x + item.w * 0.5;
    const cy = item.y + item.h * 0.5 + bob;

    if (entSheet && entAtlas) {
      const spriteName =
        item.kind === 'crystal' ? 'item_crystal' :
        item.kind === 'shield' ? 'item_shield' :
        item.kind === 'key' ? 'item_key' :
        item.kind === 'secret' ? 'item_secret' : 'item_heal';
      const idx = entAtlas.frames.indexOf(spriteName);
      if (idx >= 0) {
        const size = item.kind === 'crystal' ? 28 : 34;
        const entFW = Math.round((entSheet.width || (entAtlas.frameWidth || 48) * (entAtlas.frames?.length || 11)) / (entAtlas.frames?.length || 11));
        const entFH = entSheet.height || entAtlas.frameHeight || 64;
        ctx.drawImage(entSheet, idx * entFW, 0, entFW, entFH, cx - size * 0.5, cy - size * 0.65, size, size * 1.33);
        return;
      }
    }

    if (item.kind === 'crystal') {
      ctx.fillStyle = '#00e5ff';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 7); ctx.lineTo(cx + 6, cy); ctx.lineTo(cx, cy + 7); ctx.lineTo(cx - 6, cy);
      ctx.closePath(); ctx.fill();
    } else if (item.kind === 'shield') {
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.stroke();
    } else if (item.kind === 'key') {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(cx - 4, cy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(cx, cy - 2, 10, 4);
    } else if (item.kind === 'secret') {
      ctx.fillStyle = '#ffd700';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 11); ctx.lineTo(cx + 10, cy); ctx.lineTo(cx, cy + 11); ctx.lineTo(cx - 10, cy);
      ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = '#2ee59d';
      ctx.fillRect(cx - 3, cy - 8, 6, 16);
      ctx.fillRect(cx - 8, cy - 3, 16, 6);
    }
  }
}
