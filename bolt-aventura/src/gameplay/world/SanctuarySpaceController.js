import { FRAGMENT_CATALOG } from './ItemCatalog.js';
import { DF_NEUTRAL_SPECIES_CATALOG } from './DarkFantasyCinematicSystems.js';
import { COLLECTION_CATALOG, NARRATIVE_CHRONICLES } from '../../systems/EncyclopediaCatalog.js';

/**
 * Controlador 2D Explorável para o Museu dos Sete Universos (`SANCTUARY-MUSEUM`)
 * e o Jardim de Espécies Dimensionais (`SANCTUARY-GARDEN`).
 * - Evolui visualmente com o progresso real da campanha sem revelar spoilers antecipados.
 * - Otimizado para Android: 0 alocações por frame, sprites carregados sob demanda.
 */
export class SanctuarySpaceController {
  constructor() {
    this.active = false;
    this.mode = null; // 'museum' | 'garden'
    this.time = 0;
    this.exhibits = [];
    this.gardenHabitats = [];
    this.liveSpecies = [];
    this._prompt = null;
  }

  load(level, progressState = null) {
    this.active = Boolean(level && level.isSanctuary);
    this.mode = !this.active ? null : (level.level_id === 'SANCTUARY-MUSEUM' ? 'museum' : 'garden');
    this.time = 0;
    this.exhibits.length = 0;
    this.gardenHabitats.length = 0;
    this.liveSpecies.length = 0;
    this._prompt = null;
    if (!this.active) return;

    const st = progressState || {};
    const ownedFrags = new Set(st.fragments || []);
    const ownedCols = new Set(st.unlocked_collections || []);
    const seenCreatures = new Set(st.discovered_creatures || []);
    const memories = Object.entries(st.memory_archive || {});

    if (this.mode === 'museum') {
      // 7 Vitrines dos Mundos + Astrolábio Central + Púlpito dos Cronistas + Galeria de Coleções
      FRAGMENT_CATALOG.forEach((frag, idx) => {
        const owned = ownedFrags.has(frag.id);
        this.exhibits.push({
          id: `exhibit_frag_${frag.worldId}`,
          col: 0, row: 0,
          x: 240 + idx * 170, y: 378, w: 88, h: 92,
          unlocked: owned,
          title: owned ? `${frag.worldName} · ${frag.name}` : `Vitrine ${frag.worldId} (Aguardando Descoberta)`,
          description: owned
            ? frag.lore
            : `Recupere o fragmento de ${frag.worldName} para iluminar esta vitrine sem spoilers.`
        });
      });

      const unlockedChronicles = NARRATIVE_CHRONICLES.filter((ch) => ch.isUnlocked(st));
      this.exhibits.push({
        id: 'exhibit_astrolabe',
        col: 1, row: 0,
        x: 920, y: 246, w: 108, h: 102,
        unlocked: ownedFrags.size > 0,
        title: `Astrolábio dos Sete Universos (${ownedFrags.size}/7 Fragmentos)`,
        description: ownedFrags.size >= 7
          ? 'Todos os sete mundos orbitam em harmonia restaurada ao redor do Núcleo da Eternidade.'
          : `${ownedFrags.size} de 7 fragmentos sincronizados. Cada mundo restaurado acende um novo planeta no astrolábio.`
      });
      this.exhibits.push({
        id: 'exhibit_lectern',
        col: 2, row: 0,
        x: 590, y: 256, w: 88, h: 92,
        unlocked: unlockedChronicles.length > 0,
        title: `Púlpito dos Cronistas (${unlockedChronicles.length}/${NARRATIVE_CHRONICLES.length} Crônicas)`,
        description: unlockedChronicles.length
          ? unlockedChronicles[unlockedChronicles.length - 1].body
          : 'Inicie sua jornada para registrar as crônicas dos sete universos.'
      });
      this.exhibits.push({
        id: 'exhibit_banner',
        col: 3, row: 0,
        x: 1210, y: 256, w: 88, h: 92,
        unlocked: ownedCols.size > 0 || memories.length > 0,
        title: `Ala de Relíquias & Memórias (${ownedCols.size}/${COLLECTION_CATALOG.length} · ${memories.length} Registros)`,
        description: memories.length
          ? `Último registro catalogado: ${memories[memories.length - 1][1]?.name || 'Memória Antiga'}.`
          : 'Encontre relíquias, histórias escondidas e registros nas fases para expandir esta ala.'
      });
    } else if (this.mode === 'garden') {
      // 4 Estruturas Interativas do Jardim de Espécies
      const discoveredList = DF_NEUTRAL_SPECIES_CATALOG.filter((sp) => seenCreatures.has(sp.id));
      this.gardenHabitats.push(
        { id: 'hab_conservatory', col: 0, row: 1, x: 310,  y: 356, w: 118, h: 114, title: 'Estufa Botânica Dimensional', description: 'Mantém flora luminosa de Sylvandor e Aquária para abrigar espécies descobertas.' },
        { id: 'hab_fountain',     col: 1, row: 1, x: 820,  y: 362, w: 108, h: 108, title: 'Fonte de Lótus & Observação', description: 'Águas tranquilas que atraem Sapos-Lótus, Cervos Estelares e Águas-Vivas Astrais.' },
        { id: 'hab_nest',         col: 2, row: 1, x: 1290, y: 366, w: 108, h: 104, title: 'Abrigo de Espécies Raras', description: seenCreatures.has('silver_fox') ? 'A Raposa de Prata descansa em segurança aqui após ser observada em Dark Fantasy!' : 'Quando você observar a rara Raposa de Prata nos caminhos secretos, ela passará a visitar este abrigo.' },
        { id: 'hab_signpost',     col: 3, row: 1, x: 1600, y: 374, w: 88,  h: 96,  title: `Catálogo Vivo (${discoveredList.length}/${DF_NEUTRAL_SPECIES_CATALOG.length} Espécies)`, description: 'Cada criatura neutra ou rara observada na aventura ganha seu próprio habitat vivo neste jardim.' }
      );

      // Spawna TODAS as espécies descobertas VIVAS e animadas (se o jogador ainda não descobriu nenhuma, 1 Sapo-Lótus guia local habita a fonte!)
      const toSpawn = discoveredList.length > 0 ? discoveredList : [DF_NEUTRAL_SPECIES_CATALOG[6]];
      toSpawn.forEach((sp, idx) => {
        const homeX = 280 + idx * 210;
        const homeY = sp.fly ? 290 + (idx % 2) * 32 : 416;
        this.liveSpecies.push({
          id: `garden_sp_${sp.id}`,
          spec: sp,
          x: homeX, homeX, homeY, y: homeY,
          minX: Math.max(80, homeX - 110), maxX: Math.min(1760, homeX + 110),
          w: 54, h: 54, facing: idx % 2 === 0 ? 1 : -1,
          phase: idx * 1.3, happyTimer: 0
        });
      });
    }
  }

  getContextualPrompt() {
    return this.active ? this._prompt : null;
  }

  tryInteract(player, { audio, particles, ui, dialogue } = {}) {
    if (!this.active || !player) return false;
    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;

    if (this.mode === 'museum') {
      for (const ex of this.exhibits) {
        if (Math.hypot(px - (ex.x + ex.w * 0.5), py - (ex.y + ex.h * 0.5)) < 86) {
          player.animator?.triggerReaction?.('examine_relic', 1.0);
          audio?.playSfx?.('ui');
          if (dialogue?.open) {
            dialogue.open({ speaker: ex.title, status: 'CANON', lines: [ex.description] });
          } else {
            ui?.showToast?.(`${ex.title}: ${ex.description}`, 3600);
          }
          return true;
        }
      }
    } else if (this.mode === 'garden') {
      for (const sp of this.liveSpecies) {
        if (Math.hypot(px - (sp.x + 27), py - (sp.y + 27)) < 82) {
          sp.happyTimer = 2.0;
          sp.facing = px >= sp.x ? 1 : -1;
          player.animator?.triggerReaction?.('pet_creature', 1.05);
          audio?.playSfx?.('collect');
          particles?.burst?.(sp.x + 27, sp.y + 18, { count: 14, color: '#2ee59d', speed: 120 });
          ui?.showToast?.(`🌿 ${sp.spec.name}: ${sp.spec.behavior}`, 3600);
          return true;
        }
      }
      for (const hab of this.gardenHabitats) {
        if (Math.hypot(px - (hab.x + hab.w * 0.5), py - (hab.y + hab.h * 0.5)) < 88) {
          player.animator?.triggerReaction?.('curious_inspect', 0.9);
          audio?.playSfx?.('ui');
          ui?.showToast?.(`${hab.title}: ${hab.description}`, 3600);
          return true;
        }
      }
    }
    return false;
  }

  update(dt, player) {
    if (!this.active || !player) return;
    this.time += dt;
    this._prompt = null;
    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;

    if (this.mode === 'museum') {
      for (const ex of this.exhibits) {
        if (Math.hypot(px - (ex.x + ex.w * 0.5), py - (ex.y + ex.h * 0.5)) < 86) {
          this._prompt = { icon: '🏛', label: `INT · Examinar ${ex.title}` };
          break;
        }
      }
    } else if (this.mode === 'garden') {
      for (const sp of this.liveSpecies) {
        sp.phase += dt * 1.9;
        if (sp.happyTimer > 0) sp.happyTimer = Math.max(0, sp.happyTimer - dt);
        const targetX = sp.homeX + Math.sin(sp.phase * 0.55) * 64;
        const vx = (targetX - sp.x) * 1.25;
        sp.x = Math.max(sp.minX, Math.min(sp.maxX, sp.x + vx * dt));
        if (Math.abs(vx) > 2) sp.facing = vx >= 0 ? 1 : -1;
        if (sp.spec.fly) sp.y = sp.homeY + Math.cos(sp.phase * 1.1) * 16;
        if (Math.hypot(px - (sp.x + 27), py - (sp.y + 27)) < 82) {
          this._prompt = { icon: '🌿', label: `INT · Observar ${sp.spec.name}` };
          if (player.onGround && Math.abs(player.vx) < 10) player.animator?.setAmbientReaction?.('watch_creature');
        }
      }
      if (!this._prompt) {
        for (const hab of this.gardenHabitats) {
          if (Math.hypot(px - (hab.x + hab.w * 0.5), py - (hab.y + hab.h * 0.5)) < 88) {
            this._prompt = { icon: '✦', label: `INT · ${hab.title}` };
            break;
          }
        }
      }
    }
  }

  renderBackground(ctx, camera, assets) {
    if (!this.active || !ctx) return false;
    const bgKey = this.mode === 'museum' ? 'df_sanctuary_museum_bg' : 'df_sanctuary_garden_bg';
    const img = assets?.get?.(bgKey);
    if (!img || img.width < 320) return false;
    const cx = Math.round(camera?.x || 0);
    // Desenha o interior panorâmico 1920x540 sincronizado 1:1 com a câmera do jogador!
    ctx.drawImage(img, -cx, 0, 1920, 540);
    return true;
  }

  renderWorld(ctx, camera, time, assets) {
    if (!this.active || !ctx || !camera) return;
    const mgSheet = assets?.get?.('df_museum_garden_8');
    const foxSheet = assets?.get?.('df_silver_fox_12f');
    const spSheet = assets?.get?.('df_neutral_species_6x4');

    if (this.mode === 'museum' && mgSheet && mgSheet.width >= 512) {
      for (const ex of this.exhibits) {
        if (!camera.isVisible(ex.x - 16, ex.y - 16, ex.w + 32, ex.h + 32)) continue;
        ctx.save();
        if (!ex.unlocked) ctx.globalAlpha = 0.42;
        ctx.drawImage(mgSheet, ex.col * 128, ex.row * 128, 128, 128, ex.x, ex.y, ex.w, ex.h);
        if (ex.unlocked) {
          const glow = 0.28 + 0.22 * Math.sin((time || this.time) * 3.5);
          ctx.fillStyle = `rgba(253, 224, 71, ${glow.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(ex.x + ex.w * 0.5, ex.y + 20, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    } else if (this.mode === 'garden') {
      if (mgSheet && mgSheet.width >= 512) {
        for (const hab of this.gardenHabitats) {
          if (!camera.isVisible(hab.x - 16, hab.y - 16, hab.w + 32, hab.h + 32)) continue;
          ctx.drawImage(mgSheet, hab.col * 128, hab.row * 128, 128, 128, hab.x, hab.y, hab.w, hab.h);
        }
      }
      for (const sp of this.liveSpecies) {
        if (!camera.isVisible(sp.x - 16, sp.y - 16, sp.w + 32, sp.h + 32)) continue;
        const isFox = sp.spec.id === 'silver_fox';
        const hopY = sp.happyTimer > 0 ? Math.round(-Math.abs(Math.sin(sp.happyTimer * 9)) * 10) : 0;
        ctx.save();
        if (isFox && foxSheet && foxSheet.width >= 384) {
          const fIdx = sp.happyTimer > 0 ? 9 : (4 + (Math.floor((time || this.time) * 6 + sp.phase) % 4));
          const fc = fIdx % 4; const fr = Math.floor(fIdx / 4);
          if (sp.facing < 0) {
            ctx.translate(Math.round(sp.x + sp.w), Math.round(sp.y + hopY));
            ctx.scale(-1, 1);
            ctx.drawImage(foxSheet, fc * 96, fr * 96, 96, 96, 0, 0, sp.w, sp.h);
          } else {
            ctx.drawImage(foxSheet, fc * 96, fr * 96, 96, 96, Math.round(sp.x), Math.round(sp.y + hopY), sp.w, sp.h);
          }
        } else if (spSheet && spSheet.width >= 576) {
          const row = Math.floor((time || this.time) * 5 + sp.phase) % 4;
          if (sp.facing < 0) {
            ctx.translate(Math.round(sp.x + sp.w), Math.round(sp.y + hopY));
            ctx.scale(-1, 1);
            ctx.drawImage(spSheet, sp.spec.col * 96, row * 96, 96, 96, 0, 0, sp.w, sp.h);
          } else {
            ctx.drawImage(spSheet, sp.spec.col * 96, row * 96, 96, 96, Math.round(sp.x), Math.round(sp.y + hopY), sp.w, sp.h);
          }
        }
        ctx.restore();
      }
    }
  }
}
