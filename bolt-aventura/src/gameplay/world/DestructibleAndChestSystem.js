import { intersects, segmentIntersectsRect } from '../physics/AABB.js';

/**
 * Gerencia objetos interativos físicos na Camada 6/9:
 * - Baús Crono (1 por fase L1..L5, persistido por slot em CampaignProgress.opened_chests)
 * - Caixas Destrutíveis Temáticas (2-3 por fase, quebram por tiro ou ADR-001 Dash)
 * - Relés Diegéticos de Energia (nas fases L2/L4 perto do Terminal de Puzzle, acionáveis por tiro ou Pulso EMP)
 */
export class DestructibleAndChestSystem {
  constructor() {
    this.chests = [];
    this.crates = [];
    this.relays = [];
    this.worldId = 'W1';
  }

  load(level, progressState = null, puzzleTerminals = []) {
    this.chests.length = 0;
    this.crates.length = 0;
    this.relays.length = 0;
    this.worldId = level?.world_id || 'W1';
    if (!level || level.boss || level.level_id === 'TUTORIAL') return;

    const openedSet = new Set(progressState?.opened_chests || []);
    const energizedSet = new Set(progressState?.energized_relays || []);
    const boundsW = level.bounds?.width || 4000;
    const wideSolids = (level.solids || []).filter((s) => s.y > 0 && s.w >= 170 && s.x >= 500 && s.x + s.w <= boundsW - 650);
    const highOneWays = (level.oneWay || []).filter((o) => o.w >= 110 && o.x >= 550 && o.x + o.w <= boundsW - 650);

    const wIdx = Math.max(1, Number((this.worldId || 'W1').slice(1)) || 1);
    const chestAnchors = [];
    if (this.worldId === 'W4') {
      const highSpots = [...highOneWays, ...wideSolids.filter((s) => s.isHighPlateau)].sort((a, b) => a.y - b.y);
      for (const cand of highSpots) {
        if (chestAnchors.every((p) => Math.abs(p.x - cand.x) > 950)) { chestAnchors.push(cand); if (chestAnchors.length >= 3) break; }
      }
    }
    if (!chestAnchors.length) {
      const fallback = highOneWays.length ? highOneWays[Math.floor(highOneWays.length * 0.55)] : (wideSolids[Math.floor(wideSolids.length * 0.65)] || null);
      if (fallback) chestAnchors.push(fallback);
    }
    chestAnchors.forEach((anchor, cIdx) => {
      const chestId = cIdx === 0 ? `CHEST_${level.level_id}` : `CHEST_${level.level_id}_TOWER_${cIdx}`;
      this.chests.push({ id: chestId, x: Math.round(anchor.x + anchor.w * 0.5 - 18), y: Math.round(anchor.y - 34), w: 36, h: 34, opened: openedSet.has(chestId), rewardCrystals: (cIdx === 0 ? 15 : 22) + Math.min(10, wIdx * 2), openAnim: openedSet.has(chestId) ? 1 : 0, isGothicRelic: this.worldId === 'W4' });
    });

    // 2. Caixas Destrutíveis Temáticas (2-3 distribuídas sobre pisos sólidos)
    const crateSlots = [0.24, 0.52, 0.78];
    for (let i = 0; i < crateSlots.length && i < wideSolids.length; i++) {
      const s = wideSolids[Math.min(wideSolids.length - 1, Math.floor(wideSolids.length * crateSlots[i]))];
      if (!s) continue;
      this.crates.push({
        id: `CRATE_${level.level_id}_${i + 1}`,
        x: Math.round(s.x + Math.min(s.w - 44, Math.max(24, s.w * 0.3))),
        y: Math.round(s.y - 32),
        w: 32,
        h: 32,
        hp: 20,
        maxHp: 20,
        broken: false,
        dropKind: i === 1 ? 'heal' : 'crystal',
        dropValue: i === 1 ? 15 : 4
      });
    }

    // 3. Relé Diegético de Energia nas fases L2 e L4 conectado ao Terminal de Puzzle
    if (level.level_id.endsWith('-L2') || level.level_id.endsWith('-L4')) {
      const term = (puzzleTerminals || []).find((n) => n.isPuzzleTerminal);
      const anchor = wideSolids[Math.min(wideSolids.length - 1, 1)];
      if (term || anchor) {
        const rx = term ? Math.max(80, term.x - 92) : Math.round(anchor.x + 60);
        const ry = term ? term.y + term.h - 42 : Math.round(anchor.y - 42);
        const relayId = `RELAY_${level.level_id}`;
        this.relays.push({
          id: relayId,
          x: rx,
          y: ry,
          w: 32,
          h: 42,
          energized: energizedSet.has(relayId),
          linkedTerminalX: term ? term.x + term.w * 0.5 : rx + 80,
          linkedTerminalY: term ? term.y + term.h * 0.5 : ry + 20,
          rewardCrystals: 10
        });
      }
    }
  }

  onGroundSlam(cx, cy, radius = 140, events = null) {
    let brokenCount = 0;
    for (const crate of this.crates) {
      if (crate.broken) continue;
      if (Math.hypot((crate.x + crate.w * 0.5) - cx, (crate.y + crate.h * 0.5) - cy) <= radius) {
        this._damageCrate(crate, 99, events);
        if (crate.broken) brokenCount++;
      }
    }
    return brokenCount;
  }

  onNexoEmp(cx, cy, radius = 175, events = null) {
    let triggered = 0;
    for (const relay of this.relays) {
      if (relay.energized) continue;
      if (Math.hypot((relay.x + relay.w * 0.5) - cx, (relay.y + relay.h * 0.5) - cy) <= radius + 24) {
        relay.energized = true;
        triggered++;
        events?.emit('relay:energized', { relay, source: 'emp' });
      }
    }
    return triggered;
  }

  hitWithBeam(x1, y1, x2, y2, damage = 34, events = null) {
    for (const crate of this.crates) {
      if (crate.broken) continue;
      if (segmentIntersectsRect(x1, y1, x2, y2, crate)) {
        this._damageCrate(crate, damage, events);
      }
    }
    for (const relay of this.relays) {
      if (relay.energized) continue;
      if (segmentIntersectsRect(x1, y1, x2, y2, relay)) {
        relay.energized = true;
        events?.emit('relay:energized', { relay, source: 'laser' });
      }
    }
  }

  update(dt, player, combatSystem, events = null) {
    if (!player) return;

    // 1. Baús Crono: abrem ao contato com BOLT
    for (const chest of this.chests) {
      if (chest.opened) {
        chest.openAnim = Math.min(1, chest.openAnim + dt * 4);
        continue;
      }
      if (!player.health.dead && intersects(player, chest)) {
        chest.opened = true;
        events?.emit('chest:opened', { chest });
      }
    }

    // 2. Caixas Destrutíveis: quebram com Dash de BOLT ou projéteis do jogador
    for (const crate of this.crates) {
      if (crate.broken) continue;
      if (player.isDashing && intersects(player, crate)) {
        this._damageCrate(crate, 99, events);
        continue;
      }
      for (const p of combatSystem?.projectiles || []) {
        if (!p.active || p.owner !== 'player') continue;
        if (intersects(p, crate)) {
          this._damageCrate(crate, p.damage || 15, events);
          if (!p.piercing) p.active = false;
          if (crate.broken) break;
        }
      }
    }

    // 3. Relés Diegéticos: energizam com tiro do jogador
    for (const relay of this.relays) {
      if (relay.energized) continue;
      for (const p of combatSystem?.projectiles || []) {
        if (!p.active || p.owner !== 'player') continue;
        if (intersects(p, relay)) {
          relay.energized = true;
          if (!p.piercing) p.active = false;
          events?.emit('relay:energized', { relay, source: 'weapon' });
          break;
        }
      }
    }
  }

  _damageCrate(crate, dmg, events) {
    crate.hp -= dmg;
    if (crate.hp <= 0) {
      crate.broken = true;
      events?.emit('crate:broken', { crate });
    } else {
      events?.emit('combat:impact', { x: crate.x + crate.w * 0.5, y: crate.y + crate.h * 0.5, color: '#ffca28' });
    }
  }

  render(ctx, camera, time, assets = null) {
    if (!ctx) return;
    const animSheet = assets?.get?.('interactables_anim');
    const animAtlas = assets?.get?.('interactables_anim_atlas');
    const sheet = assets?.get?.('interactables_sheet');
    const atlas = assets?.get?.('interactables_atlas');
    const t = time || 0;
    const drawSprite = (frameName, x, y, w, h, progress = null) => {
      if (animSheet && animAtlas) {
        const clips = animAtlas.clips || ['chest_closed', 'chest_open', 'crate_intact', 'crate_damaged', 'relay_off', 'relay_on'];
        const row = clips.indexOf(frameName);
        if (row >= 0) {
          const cols = animAtlas.cols || 6;
          const col = progress !== null
            ? Math.min(cols - 1, Math.max(0, Math.floor(progress * (cols - 0.01))))
            : (Math.floor(t * 7) % cols);
          const fw = animSheet.width > 0 ? animSheet.width / cols : 64;
          const fh = animSheet.height > 0 ? animSheet.height / (animAtlas.rows || 6) : 64;
          const inset = fw >= 32 ? 0.5 : 0;
          ctx.drawImage(animSheet, col * fw + inset, row * fh + inset, Math.max(1, fw - inset * 2), Math.max(1, fh - inset * 2), Math.round(x), Math.round(y), Math.round(w), Math.round(h));
          return true;
        }
      }
      if (sheet && atlas) {
        const idx = atlas.frames.indexOf(frameName);
        if (idx >= 0) {
          ctx.drawImage(sheet, idx * atlas.frameWidth, 0, atlas.frameWidth, atlas.frameHeight, x, y, w, h);
          return true;
        }
      }
      return false;
    };

    ctx.save();
    // Relés Diegéticos + feixe de energia até o Terminal de Puzzle quando energizado
    for (const relay of this.relays) {
      if (!camera.isVisible(relay.x - 20, relay.y - 20, relay.w + 40, relay.h + 40, 80)) continue;
      if (relay.energized) {
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.72)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(relay.x + relay.w * 0.5, relay.y + 12);
        ctx.lineTo(relay.linkedTerminalX, relay.linkedTerminalY);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if (!drawSprite(relay.energized ? 'relay_on' : 'relay_off', relay.x - 10, relay.y - 10, 52, 52)) {
        ctx.fillStyle = relay.energized ? '#00e5ff' : '#475569';
        ctx.fillRect(relay.x, relay.y, relay.w, relay.h);
      }
    }

    // Caixas Destrutíveis
    for (const crate of this.crates) {
      if (crate.broken || !camera.isVisible(crate.x, crate.y, crate.w, crate.h)) continue;
      const frame = crate.hp < crate.maxHp ? 'crate_damaged' : 'crate_intact';
      const w4PropImg = this.worldId === 'W4' ? assets?.get?.('w4_medieval_props_sheet') : null;
      if (w4PropImg && w4PropImg.width >= 512) {
        const isBarrel = (crate.id || '').endsWith('_1') || (crate.id || '').endsWith('_3');
        const col = crate.hp < crate.maxHp ? 1 : (isBarrel ? 0 : 2);
        ctx.drawImage(w4PropImg, col * 128, 0, 128, 128, Math.round(crate.x - 10), Math.round(crate.y - 14), 52, 52);
      } else if (!drawSprite(frame, crate.x - 8, crate.y - 12, 48, 48)) {
        ctx.fillStyle = crate.hp < crate.maxHp ? '#f59e0b' : '#475569';
        ctx.fillRect(crate.x, crate.y, crate.w, crate.h);
      }
    }

    // Baús Crono
    for (const chest of this.chests) {
      if (!camera.isVisible(chest.x - 10, chest.y - 10, chest.w + 20, chest.h + 20)) continue;
      if (!chest.opened) {
        const pulse = 0.25 + Math.abs(Math.sin(time * 4.5)) * 0.25;
        ctx.strokeStyle = `rgba(255, 202, 40, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(chest.x + chest.w * 0.5, chest.y + chest.h * 0.5, 24, 0, Math.PI * 2);
        ctx.stroke();
      }
      const relicSheet = chest.isGothicRelic ? assets?.get?.('w4_relic_chest_anim') : null;
      if (relicSheet && relicSheet.width >= 512) {
        const col = chest.opened ? 4 + Math.min(3, Math.floor((chest.openAnim || 0) * 3.9)) : (Math.floor((time || 0) * 6) % 4);
        ctx.drawImage(relicSheet, col * 64, 0, 64, 64, Math.round(chest.x - 12), Math.round(chest.y - 22), 60, 60);
      } else if (!drawSprite(chest.opened ? 'chest_open' : 'chest_closed', chest.x - 10, chest.y - 16, 56, 56, chest.opened ? chest.openAnim : null)) {
        ctx.fillStyle = chest.opened ? '#ffca28' : '#1d4ed8';
        ctx.fillRect(chest.x, chest.y, chest.w, chest.h);
      }
    }
    ctx.restore();
  }
}
