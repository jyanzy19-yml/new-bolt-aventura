import { WORLD_IDS, WORLD_LEVEL_COUNTS } from '../../core/constants.js';
import { NARRATIVE_NPCS_34 } from '../../systems/NarrativeNpcCatalog.js';
import { SIDE_QUESTS_14 } from '../../systems/SideQuestCatalog.js';
import { RELICS_48 } from '../../systems/RelicAndMarketCatalog.js';
import { ECOS_HUB_SECTORS } from '../../config/EcosHubData.js';
import { computeHubState } from '../../systems/HubEvolution.js';

const PORTAL_DEFS_7 = Object.freeze([
  { worldId: 'W1', firstLevelId: 'W1-L1', col: 0, row: 0, x: 510,  y: 352, label: 'Portal Cybercore (Origem)' },
  { worldId: 'W2', firstLevelId: 'W2-L1', col: 1, row: 0, x: 645,  y: 352, label: 'Portal Egito Futurista (Memória)' },
  { worldId: 'W3', firstLevelId: 'W3-L1', col: 2, row: 0, x: 780,  y: 352, label: 'Portal Cidade dos Segredos (Verdade)' },
  { worldId: 'W4', firstLevelId: 'W4-L1', col: 3, row: 0, x: 915,  y: 352, label: 'Portal Dark Fantasy (Medo)' },
  { worldId: 'W5', firstLevelId: 'W5-L1', col: 0, row: 1, x: 1050, y: 352, label: 'Portal Reino Medieval (Luz)' },
  { worldId: 'W6', firstLevelId: 'W6-L1', col: 1, row: 1, x: 1185, y: 352, label: 'Portal Vaporwave (Ilusão)' },
  { worldId: 'W7', firstLevelId: 'W7-L1', col: 2, row: 1, x: 1320, y: 352, label: 'Portal Natal / Nova York (Equilíbrio)' }
]);

export class EcosHubController {
  constructor() {
    this.active = false;
    this.time = 0;
    this.hubStage = 0;
    this.currentSector = ECOS_HUB_SECTORS[0];
    this.portals = [];
    this.hubNpcs = [];
    this.workshopNotes = [];
    this.trainingTargets = [];
    this._prompt = null;
    this._announcedArrival = false;
  }

  load(level, progressState = null, { qaUnlockAll = false } = {}) {
    this.active = Boolean(level && level.isEcosHub);
    this.time = 0;
    this.portals.length = 0;
    this.hubNpcs.length = 0;
    this.workshopNotes.length = 0;
    this.trainingTargets.length = 0;
    this._prompt = null;
    this._announcedArrival = false;
    if (!this.active) return;

    const st = progressState || {};
    const frags = st.fragments || [];
    const unlockedLvls = new Set(st.unlocked_level_ids || ['W1-L1']);
    const completedLvls = new Set(st.completed_level_ids || []);
    this.hubStage = computeHubState(st).level || 0;

    PORTAL_DEFS_7.forEach((pd, idx) => {
      const wid = WORLD_IDS[idx] || pd.worldId;
      const lvlCount = WORLD_LEVEL_COUNTS[wid] || 6;
      const stageIds = Array.from({ length: lvlCount }, (_, k) => `${wid}-L${k + 1}`);
      const hasPrevCompleted = idx === 0 || stageIds.some((id) => unlockedLvls.has(id));
      const unlocked = Boolean(qaUnlockAll || idx === 0 || hasPrevCompleted || frags.length >= idx);
      const cleared = stageIds.every((id) => completedLvls.has(id));
      this.portals.push({ ...pd, w: 64, h: 118, unlocked, cleared });
    });

    let eligible = NARRATIVE_NPCS_34.filter((n) => (n.hubStageMin || 0) <= Math.min(7, frags.length + (this.hubStage >= 4 ? 7 : 0)));
    // Garante um Refúgio minimamente habitado mesmo em save novo (mín. 3 NPCs, os de menor estágio).
    if (eligible.length < 3) {
      eligible = [...NARRATIVE_NPCS_34].sort((a, b) => (a.hubStageMin || 0) - (b.hubStageMin || 0)).slice(0, 3);
    }
    const cap = Math.min(10, Math.max(3, 3 + frags.length));
    eligible.slice(0, cap).forEach((ndef, i) => {
      this.hubNpcs.push({
        id: `hub_npc_${ndef.id}`, def: ndef,
        x: 190 + i * 285, y: 378, w: 72, h: 92,
        facing: i % 2 === 0 ? 1 : -1, phase: i * 1.15
      });
    });

    this.workshopNotes.push(
      { id: 'ws_mini_b0', x: 1050, y: 418, title: 'Esboço do Mini-B0', text: 'Desenho original de dois pequenos robôs olhando as estrelas na bancada de Lira.' },
      { id: 'ws_scarf_note', x: 1160, y: 418, title: 'Retalho Vermelho', text: frags.length >= 2 ? 'Lira costurou este cachecol para BOLT carregar calor e coragem entre mundos.' : 'Um retalho vermelho preso à bancada. Ainda há memórias adormecidas para despertar.' }
    );

    [2990, 3075].forEach((tx, idx) => {
      this.trainingTargets.push({ id: `hub_target_${idx}`, x: tx, y: 422, w: 36, h: 48, hitFlash: 0 });
    });
  }

  getContextualPrompt() {
    return this.active ? this._prompt : null;
  }

  tryInteract(player, { progress, audio, particles, ui, dialogue, onEnterPortal, onOpenMarket, onOpenMuseum, onOpenGarden } = {}) {
    if (!this.active || !player) return false;
    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;

    for (const p of this.portals) {
      if (Math.hypot(px - (p.x + p.w * 0.5), py - (p.y + p.h * 0.5)) < 68) {
        if (!p.unlocked) {
          audio?.playSfx?.('shield_block');
          ui?.showToast?.(`${p.label} ainda está selado. Avance na campanha para abrir!`, 2400);
          return true;
        }
        player.animator?.triggerReaction?.('nexo_channel', 0.7);
        audio?.playSfx?.('dash');
        onEnterPortal?.(p.firstLevelId);
        return true;
      }
    }

    for (const npc of this.hubNpcs) {
      if (Math.hypot(px - (npc.x + npc.w * 0.5), py - (npc.y + npc.h * 0.5)) < 76) {
        npc.facing = px >= npc.x ? 1 : -1;
        player.animator?.triggerReaction?.('npc_greet', 0.85);
        progress?.recordNpcMet?.(npc.def.id);
        const extraLines = [...npc.def.lines];
        let questTurnedIn = false;
        if (npc.def.questId) {
          const q = SIDE_QUESTS_14.find((sq) => sq.id === npc.def.questId);
          if (q) {
            const st = progress?.state || {};
            const alreadyRecorded = (st.completed_quest_ids || []).includes(q.id);
            const criteriaMet = q.isCompleted(st);
            if (criteriaMet && !alreadyRecorded && progress?.completeSideQuest) {
              questTurnedIn = progress.completeSideQuest(q.id, q.reward);
              progress.persist?.().catch((err) => console.warn('[EcosHubController] Falha assíncrona:', err?.message || err));
              particles?.burst?.(npc.x + 26, npc.y + 12, { count: 24, color: '#2ee59d', speed: 180 });
              ui?.showToast?.(`★ Missão Concluída: ${q.title}! (+${q.reward.crystals} ◈ · ${q.reward.hubUnlock})`, 3600);
              extraLines.push(`★ MISSÃO CONCLUÍDA: ${q.title}! Recompensa recebida: +${q.reward.crystals} Cristais Crono · ${q.reward.hubUnlock}.`);
            } else if (alreadyRecorded || criteriaMet) {
              extraLines.push(`✓ Missão concluída: ${q.title} (${q.reward.hubUnlock}).`);
            } else {
              if (Array.isArray(st.active_quest_ids) && !st.active_quest_ids.includes(q.id)) {
                st.active_quest_ids.push(q.id);
              }
              extraLines.push(`📜 Missão Secundária: ${q.title} — ${q.objective}`);
            }
          }
        }
        audio?.playSfx?.(questTurnedIn ? 'victory' : 'ui');
        if (dialogue?.open) {
          dialogue.open({ speaker: npc.def.name, status: 'CANON', lines: extraLines });
        } else {
          ui?.showToast?.(`${npc.def.name}: ${extraLines[0]}`, 3400);
        }
        return true;
      }
    }

    for (const wn of this.workshopNotes) {
      if (Math.hypot(px - (wn.x + 18), py - (wn.y + 20)) < 72) {
        player.animator?.triggerReaction?.('curious_inspect', 0.95);
        audio?.playSfx?.('crystal');
        particles?.burst?.(wn.x + 18, wn.y + 12, { count: 12, color: '#fbbf24', speed: 120 });
        ui?.showToast?.(`🔧 ${wn.title}: ${wn.text}`, 3800);
        return true;
      }
    }

    if (Math.abs(px - 1560) < 90) { audio?.playSfx?.('ui'); onOpenMuseum?.(); return true; }
    if (Math.abs(px - 2000) < 95) { audio?.playSfx?.('ui'); onOpenMarket?.(); return true; }
    if (Math.abs(px - 2760) < 90) { audio?.playSfx?.('ui'); onOpenGarden?.(); return true; }
    return false;
  }

  update(dt, player, { combat = null, ui = null } = {}) {
    if (!this.active || !player) return;
    this.time += dt;
    this._prompt = null;

    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;
    const prevSectorId = this.currentSector?.id;
    this.currentSector = ECOS_HUB_SECTORS.find((s) => px >= s.xStart && px < s.xEnd) || ECOS_HUB_SECTORS[0];

    if (!this._announcedArrival && this.time > 0.5) {
      this._announcedArrival = true;
      ui?.showToast?.(`Hub Central · ${this.currentSector.name}`, 2400);
    } else if (prevSectorId && this.currentSector.id !== prevSectorId) {
      ui?.showToast?.(`${this.currentSector.name} — ${this.currentSector.desc}`, 2200);
    }

    for (const npc of this.hubNpcs) {
      npc.phase += dt * 2.4;
      if (Math.hypot(px - (npc.x + 26), py - (npc.y + 34)) < 76) {
        this._prompt = { icon: '💬', label: `INT · Falar com ${npc.def.name}` };
      }
    }
    for (const p of this.portals) {
      if (Math.hypot(px - (p.x + 32), py - (p.y + 59)) < 68) {
        this._prompt = { icon: p.unlocked ? '🌀' : '🔒', label: p.unlocked ? `INT · Entrar em ${p.label}` : `${p.label} (Bloqueado)` };
      }
    }
    for (const wn of this.workshopNotes) {
      if (Math.hypot(px - (wn.x + 18), py - (wn.y + 20)) < 72) {
        this._prompt = { icon: '🔧', label: `INT · Examinar ${wn.title}` };
      }
    }
    if (!this._prompt) {
      if (Math.abs(px - 1560) < 90) this._prompt = { icon: '🏛', label: 'INT · Abrir Museu dos Sete Universos' };
      else if (Math.abs(px - 2000) < 95) this._prompt = { icon: '🛍', label: 'INT · Abrir Mercado Dimensional' };
      else if (Math.abs(px - 2760) < 90) this._prompt = { icon: '🌿', label: 'INT · Abrir Jardim de Espécies' };
    }

    for (const t of this.trainingTargets) {
      if (t.hitFlash > 0) t.hitFlash = Math.max(0, t.hitFlash - dt);
      if (combat?.projectiles) {
        for (const pr of combat.projectiles) {
          if (pr.fromPlayer && !pr.dead && pr.x >= t.x && pr.x <= t.x + t.w && pr.y >= t.y && pr.y <= t.y + t.h) {
            pr.dead = true;
            t.hitFlash = 0.25;
          }
        }
      }
    }
  }

  renderBackground(ctx, camera, assets) {
    if (!this.active || !ctx || !camera) return false;
    const sky = assets?.get?.('ecos_hub_sky_bg');
    const sanc = assets?.get?.('ecos_hub_sanctuary_bg');
    if (!sky || !sanc) return false;
    const cx = camera.x || 0;
    const sSky = Math.floor(((cx * 0.25) % 960 + 960) % 960);
    ctx.drawImage(sky, -sSky, 0, 960, 470);
    ctx.drawImage(sky, 960 - sSky, 0, 960, 470);

    const sMid = Math.floor(((cx * 0.55) % 960 + 960) % 960);
    ctx.drawImage(sanc, -sMid, 170, 960, 300);
    ctx.drawImage(sanc, 960 - sMid, 170, 960, 300);

    const floorTiles = assets?.get?.('w4_tiles_valtherion') || assets?.get?.('w4_medieval_tileset');
    if (floorTiles && floorTiles.width >= 256) {
      const fShift = Math.floor(((cx % 64) + 64) % 64);
      for (let tx = -fShift; tx < 960 + 64; tx += 64) {
        const col = Math.abs(Math.floor((tx + cx) / 64)) % 4;
        ctx.drawImage(floorTiles, col * 64, 0, 64, 64, tx, 470, 64, 70);
      }
    }
    return true;
  }

  renderWorld(ctx, camera, time, assets, progressState = null) {
    if (!this.active || !ctx || !camera) return;
    const t = time || this.time;
    const landSheet = assets?.get?.('ecos_hub_landmarks');
    const portalSheet = assets?.get?.('ecos_hub_portals');
    const npcSheet = assets?.get?.('ecos_named_npcs_4x34');
    const relicSheet = assets?.get?.('ecos_relics_4x48');
    const fragsCount = (progressState?.fragments || []).length;

    if (landSheet && landSheet.width >= 512) {
      for (const sec of ECOS_HUB_SECTORS) {
        const lx = sec.xStart + 140;
        if (!camera.isVisible(lx - 40, 340, 180, 140)) continue;
        ctx.drawImage(landSheet, sec.landmarkCol * 128, sec.landmarkRow * 128, 128, 128, lx, 354, 116, 116);
      }
    }

    if (portalSheet && portalSheet.width >= 512) {
      for (const p of this.portals) {
        if (!camera.isVisible(p.x - 24, p.y - 24, p.w + 48, p.h + 48)) continue;
        ctx.save();
        ctx.globalAlpha = p.unlocked ? 1.0 : 0.36;
        const bob = p.unlocked ? Math.round(Math.sin(t * 3.2 + p.col) * 3) : 0;
        ctx.drawImage(portalSheet, p.col * 128, p.row * 160, 128, 160, p.x, p.y + bob, p.w, p.h);
        ctx.restore();
      }
      if (camera.isVisible(2420, 320, 120, 160)) {
        ctx.save();
        ctx.globalAlpha = Math.min(1.0, 0.35 + fragsCount * 0.10);
        ctx.drawImage(portalSheet, 3 * 128, 160, 128, 160, 2440, 336, 76, 134);
        ctx.restore();
      }
    }

    // 3A. Decorações compradas no Mercado Dimensional renderizadas fisicamente nos setores do Hub!
    const ownedDecors = new Set(progressState?.hub_decorations || []);
    if (relicSheet && relicSheet.width >= 256) {
      if (ownedDecors.has('dec_amber_lamp') && camera.isVisible(970, 380, 70, 90)) {
        const fc = Math.floor(t * 4) % 4;
        ctx.drawImage(relicSheet, fc * 64, 2 * 64, 64, 64, 982, 412, 46, 46);
      }
      if (ownedDecors.has('dec_lotus_fountain') && camera.isVisible(2640, 380, 70, 90)) {
        const fc = Math.floor(t * 4 + 1) % 4;
        ctx.drawImage(relicSheet, fc * 64, 45 * 64, 64, 64, 2652, 412, 48, 48);
      }
      if (ownedDecors.has('dec_aurora_tree') && camera.isVisible(260, 380, 70, 90)) {
        const fc = Math.floor(t * 4 + 2) % 4;
        ctx.drawImage(relicSheet, fc * 64, 38 * 64, 64, 64, 272, 410, 48, 48);
      }

      // 3B. Relíquias descobertas expostas no Museu (x = 1420..1760)
      const ownedRelics = RELICS_48.filter((r) => (progressState?.unlocked_relics || []).includes(r.id)).slice(0, 6);
      ownedRelics.forEach((rel, idx) => {
        const rx = 1430 + idx * 54;
        const ry = 414 + Math.round(Math.sin(t * 3 + idx) * 3);
        if (camera.isVisible(rx - 16, ry - 16, 60, 60)) {
          const fc = Math.floor(t * 5 + idx) % 4;
          ctx.drawImage(relicSheet, fc * 64, rel.row * 64, 64, 64, rx, ry, 42, 42);
        }
      });
    }

    if (npcSheet && npcSheet.width >= 384) {
      for (const npc of this.hubNpcs) {
        if (!camera.isVisible(npc.x - 16, npc.y - 16, npc.w + 32, npc.h + 32)) continue;
        const fc = Math.floor(t * 4.5 + npc.phase) % 4;
        ctx.save();
        if (npc.facing < 0) {
          ctx.translate(Math.round(npc.x + npc.w), Math.round(npc.y));
          ctx.scale(-1, 1);
          ctx.drawImage(npcSheet, fc * 96, npc.def.row * 96, 96, 96, 0, 0, npc.w, npc.h);
        } else {
          ctx.drawImage(npcSheet, fc * 96, npc.def.row * 96, 96, 96, Math.round(npc.x), Math.round(npc.y), npc.w, npc.h);
        }
        ctx.restore();
      }
    }

    for (const trg of this.trainingTargets) {
      if (!camera.isVisible(trg.x - 24, trg.y - 24, trg.w + 48, trg.h + 48)) continue;
      if (landSheet && landSheet.width >= 512) {
        ctx.save();
        if (trg.hitFlash > 0) ctx.filter = 'brightness(1.85)';
        ctx.drawImage(landSheet, 2 * 128, 128, 128, 128, trg.x - 18, trg.y - 26, 74, 76);
        ctx.restore();
      }
    }
  }
}
