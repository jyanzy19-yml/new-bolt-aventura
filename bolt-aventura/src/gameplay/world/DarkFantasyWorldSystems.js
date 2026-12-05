import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../../core/constants.js';
import { intersects } from '../physics/AABB.js';
import { getDarkFantasyBiomeSpec } from '../../worlds/dark_fantasy/DarkFantasyBiomeRegistry.js';
import { validatePropPlacement } from '../../worlds/dark_fantasy/DarkFantasyPropPlacer.js';

/**
 * 6 Eventos Especiais exclusivos do Universo 4 — Dark Fantasy.
 */
export const W4_SPECIAL_EVENTS = Object.freeze([
  { id: 'evt_w4_procissao',  stageId: 'W4-L1', title: 'Procissão das Lanternas', xFrac: 0.42, color: '#67e8f9', callout: 'Lanternas mágicas acendem pelas ruas de Eldoria revelando passagens nos telhados!' },
  { id: 'evt_w4_noite_bruxas', stageId: 'W4-L2', title: 'Despertar dos Cristais', xFrac: 0.48, color: '#38bdf8', callout: 'Os cristais ancestrais de Sylvandor ressoam iluminando santuários secretos!' },
  { id: 'evt_w4_ultimo_banquete', stageId: 'W4-L5', title: 'O Conclave Arcano', xFrac: 0.50, color: '#fde047', callout: 'Os grimórios de Valtherion despertam e abrem galerias ocultas na biblioteca!' },
  { id: 'evt_w4_torneio',    stageId: 'W4-L9', title: 'Torneio do Crepúsculo', xFrac: 0.36, color: '#f43f5e', callout: 'Arena imperial de Noctheria aberta! Resista às ondas corrompidas por cristais extras!' },
  { id: 'evt_w4_queda_castelo', stageId: 'W4-L8', title: 'Sobrecarga das Forjas', xFrac: 0.62, color: '#fb923c', callout: 'As fornalhas de Ignis entraram em potência máxima! Atravesse as pontes metálicas!' },
  { id: 'evt_w4_cacada_rei', stageId: 'W4-L11', title: 'A Marcha para Eclipsia', xFrac: 0.68, color: '#c084fc', callout: 'A corrupção de Malakor pulsa nas catedrais! Avance rumo ao Castelo de Eclipsia!' }
]);

export const W4_DAY_NIGHT_PHASES = Object.freeze([
  { id: 'crimson_dusk',   label: 'Crepúsculo Carmesim',  rgba: '82, 16, 44',  alpha: 0.10 },
  { id: 'violet_midnight', label: 'Meia-Noite Violeta',  rgba: '24, 10, 56',  alpha: 0.14 },
  { id: 'deep_eclipse',   label: 'Eclipse Profundo',     rgba: '12, 4, 28',   alpha: 0.18 },
  { id: 'ashen_dawn',     label: 'Alvorada das Cinzas',  rgba: '54, 42, 74',  alpha: 0.08 }
]);

export class DarkFantasyWorldSystems {
  constructor() {
    this.active = false;
    this.levelId = null;
    this.drawbridges = [];
    this.catapults = [];
    this.boulders = [];
    this.pulleyPlatforms = [];
    this.magicForges = [];
    this.medievalGates = [];
    this.tournament = null;
    this.events = [];
    this.dayNightTime = 0;
    this.activeEventBanner = null;
  }

  load(level, progressState = null) {
    this.active = Boolean(level && level.world_id === 'W4');
    this.levelId = level?.level_id || null;
    this.drawbridges.length = 0;
    this.catapults.length = 0;
    this.boulders.length = 0;
    this.pulleyPlatforms.length = 0;
    this.magicForges.length = 0;
    this.medievalGates.length = 0;
    this.tournament = null;
    this.events.length = 0;
    this.activeEventBanner = null;
    if (!this.active || level.boss) return;

    const boundsW = level.bounds?.width || 8000;
    const solids = (level.solids || []).filter((s) => s.y > 0 && !s.isHighPlateau && s.w >= 200);
    const seenEvents = new Set(progressState?.w4_completed_events || []);

    // A. Ponte Levadiça acionada por alavanca
    if (solids.length >= 4) {
      const s = solids[Math.floor(solids.length * 0.25)];
      this.drawbridges.push({
        id: `drawbridge_${level.level_id}`,
        leverX: s.x + s.w - 48, leverY: s.y - 36, leverW: 28, leverH: 36,
        x: s.x + s.w, y: s.y, w: 140, h: 18,
        open: false, progress: 0 // 0=raised, 1=lowered walkable
      });
    }

    // B. Catapulta Medieval (Campos da Guerra Eterna W4-L4 & W4-L5)
    if (level.level_id === 'W4-L11') {
      const s = solids[Math.floor(solids.length * 0.62)] || solids[0];
      if (s) {
        this.catapults.push({
          id: `catapult_${level.level_id}`,
          x: s.x + Math.round(s.w * 0.5), y: s.y - 68, w: 88, h: 68,
          cooldown: 3.5, telegraph: 0
        });
      }
    }

    // C. Plataformas de Madeira Suspensas por Correntes e Polias
    if (solids.length >= 3) {
      const s = solids[Math.floor(solids.length * 0.40)];
      this.pulleyPlatforms.push({
        id: `pulley_${level.level_id}`,
        x: s.x + 80, baseY: s.y - 104, y: s.y - 104, w: 128, h: 16,
        anchorY: Math.max(80, s.y - 260), dipOffset: 0
      });
    }

    // D. Forja Mágica (Reino Subterrâneo W4-L5 & Vila da Peste W4-L1)
    if (level.level_id === 'W4-L1' || level.level_id === 'W4-L3' || level.level_id === 'W4-L8') {
      const s = solids[Math.floor(solids.length * 0.18)] || solids[0];
      if (s) {
        this.magicForges.push({
          id: `forge_${level.level_id}`,
          x: s.x + 70, y: s.y - 64, w: 72, h: 64, used: false
        });
      }
    }

    // E. Portão Medieval com Alavanca / Sino (Mosteiro W4-L3 & Palácio)
    if (level.level_id === 'W4-L4' || level.level_id === 'W4-L5' || level.level_id === 'W4-L6' || level.level_id === 'W4-L7') {
      const s = solids[Math.floor(solids.length * 0.52)] || solids[0];
      if (s) {
        this.medievalGates.push({
          id: `mgate_${level.level_id}`,
          bellX: s.x + 48, bellY: s.y - 136, bellW: 44, bellH: 48, floorY: s.y, hasOverheadSupport: true,
          x: s.x + s.w - 38, y: s.y - 92, w: 32, h: 92,
          unlocked: false, ringAnim: 0
        });
      }
    }

    // F. Torneio das Trevas (Arena Opcional em W4-L4)
    if (level.level_id === 'W4-L9') {
      const s = solids[Math.floor(solids.length * 0.36)] || solids[0];
      if (s) {
        this.tournament = {
          id: 'tournament_w4',
          x: s.x + 40, y: s.y - 120, w: Math.max(260, s.w - 80), h: 120,
          started: false, completed: seenEvents.has('evt_w4_torneio'), timer: 0, duration: 12.0, rewardCrystals: 45
        };
      }
    }

    // 6 Eventos Especiais vinculados às fases W4
    for (const ev of W4_SPECIAL_EVENTS) {
      if (ev.stageId !== level.level_id) continue;
      this.events.push({
        ...ev,
        triggerX: Math.round(boundsW * ev.xFrac),
        triggered: seenEvents.has(ev.id),
        activeTimer: 0
      });
    }
  }

  validateMechanismAnchors(solids = []) {
    return this.medievalGates.every((mg) => validatePropPlacement({ kind: 'df_bell', x: mg.bellX, y: mg.bellY, w: mg.bellW, h: mg.bellH, hasOverheadSupport: mg.hasOverheadSupport }, { levelId: this.levelId, solids, floorY: mg.floorY }).ok);
  }

  getDayNightPhase() {
    const idx = Math.floor((this.dayNightTime / 36.0) % W4_DAY_NIGHT_PHASES.length);
    return W4_DAY_NIGHT_PHASES[idx] || W4_DAY_NIGHT_PHASES[0];
  }

  tryInteract(player, { progress, combat, audio, particles, ui, events }) {
    if (!this.active || !player) return false;
    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;

    for (const db of this.drawbridges) {
      if (Math.hypot(px - (db.leverX + 14), py - (db.leverY + 18)) < 64) {
        db.open = !db.open;
        audio?.playSfx?.('w4_gate');
        particles?.burst?.(db.leverX + 14, db.leverY + 12, { count: 12, color: '#fbbf24', speed: 140 });
        ui?.showToast?.(db.open ? 'Ponte Levadiça baixada!' : 'Ponte Levadiça recolhida!', 1600);
        return true;
      }
    }

    for (const fg of this.magicForges) {
      if (!fg.used && Math.hypot(px - (fg.x + fg.w * 0.5), py - (fg.y + fg.h * 0.5)) < 76) {
        fg.used = true;
        if (combat) combat.temporaryDamageMultiplier = Math.max(combat.temporaryDamageMultiplier || 1, 1.25);
        player.grantOverchargeShield?.();
        if (progress?.state) progress.state.upgrade_components = (progress.state.upgrade_components || 0) + 1;
        audio?.playSfx?.('w4_forge');
        particles?.burst?.(fg.x + 36, fg.y + 24, { count: 22, color: '#fb923c', speed: 190 });
        ui?.showToast?.('Forja Mágica ativada! +25% dano arcano, Escudo e +1 Componente!', 2400);
        events?.emit?.('w4:forgeUsed', { id: fg.id });
        return true;
      }
    }

    for (const mg of this.medievalGates) {
      if (!mg.unlocked && Math.hypot(px - (mg.bellX + 18), py - (mg.bellY + 20)) < 88) {
        mg.unlocked = true;
        mg.ringAnim = 1.2;
        audio?.playSfx?.('w4_bell');
        particles?.burst?.(mg.bellX + 18, mg.bellY + 20, { count: 16, color: '#fde047', speed: 160 });
        ui?.showToast?.('Sino do Mosteiro tocado! Portão Medieval destravado!', 2000);
        return true;
      }
    }
    return false;
  }

  update(dt, player, { audio, particles, ui, progress, events }) {
    if (!this.active || !player) return;
    this.dayNightTime += dt;

    // A. Ponte Levadiça animação + suporte caminhável
    for (const db of this.drawbridges) {
      const target = db.open ? 1 : 0;
      db.progress += (target - db.progress) * Math.min(1, dt * 4.5);
      if (db.progress > 0.85 && player.vy >= 0) {
        const feet = player.y + player.h;
        if (player.x + player.w > db.x && player.x < db.x + db.w && feet >= db.y - 6 && feet <= db.y + 18) {
          player.y = db.y - player.h;
          player.vy = 0;
          player.onGround = true;
        }
      }
    }

    // B. Catapultas & projéteis de pedra
    for (const cat of this.catapults) {
      if (Math.abs(player.x - cat.x) > 780) continue;
      if (cat.telegraph > 0) {
        cat.telegraph -= dt;
        if (cat.telegraph <= 0) {
          this.boulders.push({ x: cat.x + 20, y: cat.y + 10, vx: -240, vy: -340, r: 10, life: 2.6 });
          audio?.playSfx?.('w4_chains');
        }
      } else {
        cat.cooldown -= dt;
        if (cat.cooldown <= 0) {
          cat.telegraph = 0.65;
          cat.cooldown = 4.2;
        }
      }
    }
    for (let i = this.boulders.length - 1; i >= 0; i--) {
      const b = this.boulders[i];
      b.life -= dt;
      b.vy += 580 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (intersects({ x: b.x - b.r, y: b.y - b.r, w: b.r * 2, h: b.r * 2 }, player)) {
        player.applyDamage(14, b.x, events);
        particles?.burst?.(b.x, b.y, { count: 14, color: '#fb923c', speed: 160 });
        this.boulders.splice(i, 1);
        continue;
      }
      if (b.life <= 0) this.boulders.splice(i, 1);
    }

    // C. Plataformas suspensas com polias (reagem ao peso de BOLT)
    for (const pp of this.pulleyPlatforms) {
      const feet = player.y + player.h;
      const standing = player.vy >= 0 && player.x + player.w > pp.x && player.x < pp.x + pp.w && feet >= pp.y - 6 && feet <= pp.y + 18;
      const targetDip = standing ? 22 : 0;
      pp.dipOffset += (targetDip - pp.dipOffset) * Math.min(1, dt * 6.0);
      pp.y = Math.round(pp.baseY + pp.dipOffset);
      if (standing) {
        player.y = pp.y - player.h;
        player.vy = 0;
        player.onGround = true;
      }
    }

    // E. Animação de sino
    for (const mg of this.medievalGates) {
      if (mg.ringAnim > 0) mg.ringAnim = Math.max(0, mg.ringAnim - dt);
    }

    // F. Torneio das Trevas
    if (this.tournament && !this.tournament.completed) {
      const tr = this.tournament;
      if (!tr.started && player.x >= tr.x && player.x <= tr.x + tr.w) {
        tr.started = true;
        ui?.showToast?.('TORNEIO DAS TREVAS INICIADO! Sobreviva por 12s na arena!', 2400);
        audio?.playSfx?.('w4_bell');
      } else if (tr.started) {
        tr.timer += dt;
        if (tr.timer >= tr.duration) {
          tr.completed = true;
          progress?.addCrystals?.(tr.rewardCrystals);
          if (progress?.state) {
            progress.state.w4_completed_events = [...new Set([...(progress.state.w4_completed_events || []), 'evt_w4_torneio'])];
          }
          audio?.playSfx?.('victory');
          ui?.showToast?.(`TORNEIO DAS TREVAS VENCIDO! +${tr.rewardCrystals} Cristais!`, 2800);
        }
      }
    }

    // 6 Eventos Especiais
    for (const ev of this.events) {
      if (!ev.triggered && Math.abs(player.x - ev.triggerX) < 120) {
        ev.triggered = true;
        ev.activeTimer = 5.0;
        this.activeEventBanner = { title: ev.title, callout: ev.callout, color: ev.color, timer: 4.5 };
        if (progress?.state) {
          progress.state.w4_completed_events = [...new Set([...(progress.state.w4_completed_events || []), ev.id])];
        }
        audio?.playSfx?.(ev.id === 'evt_w4_noite_bruxas' ? 'w4_swamp' : 'w4_bell');
        ui?.showToast?.(`EVENTO: ${ev.title} — ${ev.callout}`, 3200);
        events?.emit?.('w4:specialEvent', { event: ev });
      }
      if (ev.activeTimer > 0) ev.activeTimer = Math.max(0, ev.activeTimer - dt);
    }
    if (this.activeEventBanner) {
      this.activeEventBanner.timer -= dt;
      if (this.activeEventBanner.timer <= 0) this.activeEventBanner = null;
    }
  }

  renderWorld(ctx, camera, time, assets) {
    if (!this.active) return;
    const mechSheet = assets?.get?.('w4_mechanisms_sheet');
    const mechAnim12 = assets?.get?.('w4_mechanisms_anim_12x4');
    const spellVfx12 = assets?.get?.('w4_spell_vfx_12x4');
    const hasMech = Boolean(mechSheet && mechSheet.width >= 256);
    const drawMechCell = (col, row, dx, dy, dw, dh) => {
      if (!hasMech) return false;
      const cw = mechSheet.width / 4, ch = mechSheet.height / 2;
      ctx.drawImage(mechSheet, col * cw, row * ch, cw, ch, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
      return true;
    };

    // Drawbridges & levers
    for (const db of this.drawbridges) {
      if (!camera.isVisible(db.leverX - 40, db.y - 160, db.w + 120, 200)) continue;
      if (mechAnim12 && mechAnim12.width >= 1152) {
        const lCol = (db.open ? 6 : 0) + (Math.floor((time || 0) * 8) % 6);
        ctx.drawImage(mechAnim12, lCol * 96, 0, 96, 96, Math.round(db.leverX - 10), Math.round(db.leverY - 12), 48, 48);
      } else if (!drawMechCell(1, 1, db.leverX, db.leverY, 32, 38)) {
        ctx.fillStyle = db.open ? '#2ee59d' : '#f59e0b';
        ctx.fillRect(db.leverX + 8, db.leverY, 10, 34);
      }
      ctx.save();
      ctx.translate(db.x, db.y);
      ctx.rotate(-(1 - db.progress) * (Math.PI * 0.48));
      if (!drawMechCell(0, 0, 0, -14, db.w, 34)) {
        ctx.fillStyle = '#5c3a21';
        ctx.fillRect(0, 0, db.w, db.h);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.strokeRect(0, 0, db.w, db.h);
      }
      ctx.restore();
    }

    // Catapults & flying boulders
    for (const cat of this.catapults) {
      if (!camera.isVisible(cat.x - 40, cat.y - 40, cat.w + 80, cat.h + 80)) continue;
      if (!drawMechCell(1, 0, cat.x, cat.y, cat.w, cat.h)) {
        ctx.fillStyle = '#5c3a21';
        ctx.fillRect(cat.x, cat.y + 30, cat.w, 38);
      }
    }
    for (const b of this.boulders) {
      if (spellVfx12 && spellVfx12.width >= 1152) {
        const bCol = Math.floor((time || 0) * 14) % 12;
        const sz = Math.max(24, b.r * 2.6);
        ctx.drawImage(spellVfx12, bCol * 96, 96, 96, 96, Math.round(b.x - sz * 0.5), Math.round(b.y - sz * 0.5), sz, sz);
      }
    }

    // Suspended pulley platforms
    for (const pp of this.pulleyPlatforms) {
      if (!camera.isVisible(pp.x - 20, pp.anchorY, pp.w + 40, pp.y - pp.anchorY + 40)) continue;
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pp.x + 14, pp.anchorY); ctx.lineTo(pp.x + 14, pp.y);
      ctx.moveTo(pp.x + pp.w - 14, pp.anchorY); ctx.lineTo(pp.x + pp.w - 14, pp.y);
      ctx.stroke();
      if (!drawMechCell(2, 0, pp.x, pp.y - 18, pp.w, 42)) {
        ctx.fillStyle = '#6b4423';
        ctx.fillRect(pp.x, pp.y, pp.w, pp.h);
      }
    }

    // Magic forges
    for (const fg of this.magicForges) {
      if (!camera.isVisible(fg.x - 20, fg.y - 20, fg.w + 40, fg.h + 40)) continue;
      if (!drawMechCell(3, 0, fg.x, fg.y, fg.w, fg.h)) {
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(fg.x, fg.y, fg.w, fg.h);
      }
      if (!fg.used) {
        if (spellVfx12 && spellVfx12.width >= 1152) {
          const vCol = Math.floor((time || 0) * 10) % 12;
          ctx.save(); ctx.globalAlpha = 0.72;
          ctx.drawImage(spellVfx12, vCol * 96, 96, 96, 96, Math.round(fg.x + 8), Math.round(fg.y - 26), 56, 56);
          ctx.restore();
        }
        const bob = Math.sin((time || 0) * 4.5) * 3;
        ctx.fillStyle = '#fde047'; ctx.font = '800 10px monospace'; ctx.textAlign = 'center';
        ctx.fillText('FORJA [INT]', fg.x + fg.w * 0.5, fg.y - 8 + bob);
      }
    }

    // Medieval gates & monastery bells
    for (const mg of this.medievalGates) {
      if (!camera.isVisible(mg.bellX - 40, mg.bellY - 40, (mg.x - mg.bellX) + 120, 220)) continue;
      // Campanário gótico de pedra esculpida sustentando o sino no alto (NUNCA sino no chão!)
      const ceilSheet = assets?.get?.('w4_props_ceiling');
      if (ceilSheet && ceilSheet.width >= 512) {
        ctx.drawImage(ceilSheet, 0, 0, 128, 128, Math.round(mg.bellX - 24), Math.round(mg.bellY - 14), 96, 108);
      } else {
        const fy = mg.floorY || (mg.y + mg.h);
        ctx.save();
        ctx.fillStyle = '#2c2940';
        ctx.fillRect(mg.bellX - 10, mg.bellY - 8, 8, Math.max(40, fy - (mg.bellY - 8)));
        ctx.fillRect(mg.bellX + 48, mg.bellY - 8, 8, Math.max(40, fy - (mg.bellY - 8)));
        ctx.fillStyle = '#474363';
        ctx.fillRect(mg.bellX - 14, mg.bellY - 12, 74, 10);
        ctx.restore();
        drawMechCell(2, 1, mg.bellX, mg.bellY - 4, 46, 50);
      }
      if (!mg.unlocked) {
        if (!drawMechCell(0, 1, mg.x - 10, mg.y, 52, mg.h)) {
          ctx.fillStyle = '#334155';
          ctx.fillRect(mg.x, mg.y, mg.w, mg.h);
        }
      }
    }
  }

  renderDayNightOverlay(ctx, reduceEffects = false) {
    if (!this.active || reduceEffects) return;
    const biome = getDarkFantasyBiomeSpec(this.levelId || 'W4-L1');
    if (!biome.allowDayNight) return;
    const ph = this.getDayNightPhase();
    ctx.save();
    ctx.fillStyle = `rgba(${ph.rgba}, ${ph.alpha})`;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.restore();
  }
}
