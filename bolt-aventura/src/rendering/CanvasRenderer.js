import { LOGICAL_WIDTH, LOGICAL_HEIGHT, DEFAULT_MAX_DPR } from '../core/constants.js';
import { drawBoltCharacter, drawEnemyCharacter, drawBossCharacter, drawNexoCompanion } from './CharacterArt.js';
import { traceRoundedRect } from './CanvasPrimitives.js';
import { drawWorldParallaxAndAtmosphere, drawTexturedSolid, drawSpecialPlatform, drawLockedDoor, drawForegroundVignette } from './WorldArt.js';
import { drawSheetFrame, drawTiledPlatformClip } from './SpriteSheetRegistry.js';
import { drawDarkFantasyPlayableStructure } from './DarkFantasyParallax.js';
import { renderDarkFantasyAmbientVfx } from '../worlds/dark_fantasy/DarkFantasyVfxSystem.js';

export class CanvasRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.maxDpr = DEFAULT_MAX_DPR;
    this.renderScale = 1.0;
    this.drawCalls = 0;
    this.viewportAspect = LOGICAL_WIDTH / LOGICAL_HEIGHT;
    this._viewTransform = null;
    this._nexoBubbleCache = { key: '', lines: [], bw: 0, bh: 0, headerH: 0 };
    this.ctx.imageSmoothingEnabled = false;
    this.resize();
  }

  setMaxDpr(maxDpr) {
    this.maxDpr = Math.max(1, Math.min(2.5, Number(maxDpr) || DEFAULT_MAX_DPR));
    this.resize();
  }

  setRenderScale(scale) {
    const next = Math.max(0.75, Math.min(1.0, Number(scale) || 1.0));
    if (Math.abs(next - this.renderScale) < 0.01) return;
    this.renderScale = next;
    this.resize();
  }

  resize() {
    if (!this.canvas || typeof window === 'undefined') return;
    const parent = this.canvas.parentElement;
    const availW = Math.max(1, (parent && parent.clientWidth) || window.innerWidth || LOGICAL_WIDTH);
    const availH = Math.max(1, (parent && parent.clientHeight) || window.innerHeight || LOGICAL_HEIGHT);

    // Preenchimento 100% da tela sem bordas pretas (cover proporcional preservando pixel art nítida)
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr) * (this.renderScale || 1.0);
    const backingW = Math.max(1, Math.round(availW * dpr));
    const backingH = Math.max(1, Math.round(availH * dpr));
    const coverScale = Math.max(availW / LOGICAL_WIDTH, availH / LOGICAL_HEIGHT);
    const offsetX = (availW - LOGICAL_WIDTH * coverScale) * 0.5;
    const offsetY = (availH - LOGICAL_HEIGHT * coverScale) * 0.5;

    this.viewportAspect = availW / availH;
    this._viewTransform = {
      scale: coverScale * dpr,
      offsetX: Math.round(offsetX * dpr),
      offsetY: Math.round(offsetY * dpr)
    };

    this.canvas.style.width = `${Math.ceil(availW)}px`;
    this.canvas.style.height = `${Math.ceil(availH)}px`;
    if (this.canvas.width !== backingW || this.canvas.height !== backingH) {
      this.canvas.width = backingW;
      this.canvas.height = backingH;
    }
    this.ctx.setTransform(
      this._viewTransform.scale, 0, 0, this._viewTransform.scale,
      this._viewTransform.offsetX, this._viewTransform.offsetY
    );
    this.ctx.imageSmoothingEnabled = false;
  }

  validateFrameState(frameState) {
    if (!frameState || typeof frameState !== 'object') {
      throw new TypeError('CanvasRenderer.renderWorld: frameState inválido (esperado objeto).');
    }
    for (const reqKey of ['theme', 'camera', 'physics', 'player']) {
      if (!frameState[reqKey]) {
        throw new TypeError(`CanvasRenderer.renderWorld: frameState.${reqKey} ausente.`);
      }
    }
    return frameState;
  }

  renderWorld(frameState) {
    const ctx = this.ctx;
    if (!ctx) return;
    const state = this.validateFrameState(frameState);
    if (this._viewTransform) {
      ctx.setTransform(
        this._viewTransform.scale, 0, 0, this._viewTransform.scale,
        this._viewTransform.offsetX, this._viewTransform.offsetY
      );
    }
    this.drawCalls = 0;
    ctx.imageSmoothingEnabled = false;
    const {
      theme, camera, physics, hazards = null, checkpoints = null, collectibles = null,
      interactions = null, props = [], ecosystem = null, weather = null, microeconomy = null, destructibles = null,
      w4WorldSystems = null, w4SubBosses = null, w4Cinematic = null, w4Colossal = null, sanctuary = null, ecosHub = null, progressState = null, relicScanner = null,
      worldMoments = null, synergy = null, cinematic = null, player, nexo = null,
      enemies = [], boss = null, combat = null, particles = null,
      cosmeticId, time = 0, alpha = 1, fadeAlpha = 0, assets = null, lowParticleMode = false,
      reduceEffects = false, highContrastTelegraphs = false, levelId = null
    } = state;

    // 1. Multi-layer Parallax, World Weather & Spontaneous Phenomena
    const usedCustomBg = (ecosHub?.active && ecosHub.renderBackground(ctx, camera, assets))
      || (sanctuary?.active && sanctuary.renderBackground(ctx, camera, assets));
    if (!usedCustomBg) {
      drawWorldParallaxAndAtmosphere(ctx, theme, camera, time, assets, lowParticleMode, levelId);
    }
    if (w4Colossal) { w4Colossal.renderBackground(ctx, assets, time, { reduceEffects }); this.drawCalls++; }
    if (worldMoments) {
      worldMoments.renderBackgroundPhenomena(ctx, theme, time, lowParticleMode);
      this.drawCalls += 2;
    }
    if (cinematic) {
      cinematic.renderAtmosphereRays(ctx, theme, time, lowParticleMode);
    }
    this.drawCalls += 10;

    ctx.save();
    if (camera.zoom && Math.abs(camera.zoom - 1.0) > 0.002) {
      ctx.translate(LOGICAL_WIDTH * 0.5, LOGICAL_HEIGHT * 0.5);
      ctx.scale(camera.zoom, camera.zoom);
      ctx.translate(-LOGICAL_WIDTH * 0.5, -LOGICAL_HEIGHT * 0.5);
    }
    const sxOff = reduceEffects ? 0 : camera.shakeOffsetX;
    const syOff = reduceEffects ? 0 : camera.shakeOffsetY;
    ctx.translate(-Math.round(camera.x + sxOff), -Math.round(camera.y + syOff));

    // 2. Grounded Environmental Props (4-frame animated PNG sheet with static fallback)
    const propAnim = assets?.get?.('world_props_anim');
    const propSheet = propAnim || assets?.get?.('world_props');
    const propAtlas = assets?.get?.('world_props_atlas');
    if (propSheet && propAtlas && props.length) {
      const propRow = propAnim ? (Math.floor((time || 0) * 4) % 4) : 0;
      for (let i = 0; i < props.length; i++) {
        const pr = props[i];
        if (!camera.isVisible(pr.x, pr.y, propAtlas.frameWidth, propAtlas.frameHeight)) continue;
        const idx = propAtlas.frames.indexOf(pr.kind);
        if (idx >= 0) {
          ctx.drawImage(
            propSheet,
            idx * propAtlas.frameWidth, propRow * propAtlas.frameHeight, propAtlas.frameWidth, propAtlas.frameHeight,
            pr.x, pr.y, propAtlas.frameWidth, propAtlas.frameHeight
          );
          this.drawCalls++;
        }
      }
    }

    // 2b. Animated World Flora & Interactive Objects
    if (ecosystem?.renderFlora) {
      ecosystem.renderFlora(ctx, camera, time, assets);
      this.drawCalls += 2;
    }

    // 3. Solid platforms (culled; barreiras invisíveis nas bordas extremas do mapa não são desenhadas)
    const worldW = physics.bounds?.width || 99999;
    const worldH = physics.bounds?.height || 600;
    for (const s of physics.solids) {
      const isOuterBoundaryWall =
        s.y <= 0 &&
        s.w <= 24 &&
        s.h >= worldH - 40 &&
        (s.x <= 0 || s.x + s.w >= worldW - 24);
      if (isOuterBoundaryWall) continue;
      if (!camera.isVisible(s.x, s.y, s.w, s.h)) continue;
      drawTexturedSolid(ctx, s, theme, assets, physics.solids, camera, levelId);
      this.drawCalls += 3;
    }

    if (theme?.id === 'W4' && Array.isArray(props) && props.length) {
      const gPropSheet = assets?.get?.('w4_gothic_props_anim');
      if (gPropSheet && gPropSheet.width >= 512) {
        const gCol = Math.floor((time || 0) * 7) % 8;
        const propRowMap = { df_brazier: 0, df_lantern: 1, df_banner: 2, df_gargoyle: 3, df_cage: 4, df_obelisk: 5 };
        const medPropsImg = assets?.get?.('w4_medieval_props_sheet');
        const mechPropsImg = assets?.get?.('w4_mechanisms_sheet');
        const ceilPropsImg = assets?.get?.('w4_props_ceiling');
        const wallPropsImg = assets?.get?.('w4_props_wall');
        const furnPropsImg = assets?.get?.('w4_props_furniture');
        const ruinPropsImg = assets?.get?.('w4_props_ruins');
        const landmarksImg = assets?.get?.('w4_nine_landmarks_anim');
        const expGroundImg = assets?.get?.('w4_props_expansion_ground');
        const expAnimImg = assets?.get?.('w4_props_expansion_anim');
        const aurAlpineImg = assets?.get?.('w4_props_aurelion_alpine');
        const mechAnim12 = assets?.get?.('w4_mechanisms_anim_12x4');
        const envAnim12 = assets?.get?.('w4_env_scenery_anim_12x4');
        const mechAnimMap = { df_runic_lever: 0, df_forge_cogwheel: 1, df_arcane_beacon: 2, df_astral_portal: 3 };
        const envAnimMap = { df_cascading_waterfall: 0, df_luminous_flora: 1, df_village_fountain: 2, df_astral_pillar: 3 };
        const expGroundMap = { df_goblin_mushrooms: 0, df_goblin_garden: 1, df_canal_boat: 2, df_dragon_statue: 3 };
        const expAnimMap = { df_coastal_lighthouse: 0, df_sunset_fountain: 1, df_dream_mirror: 2, df_dragon_banner: 3 };
        const lmCol = Math.floor((time || 0) * 8) % 8;
        const lmMap = { df_lm_windmill: 0, df_lm_fountain: 1, df_lm_crystals: 2, df_lm_waterwheel: 3, df_lm_spellbook: 4, df_lm_portal: 5, df_lm_ignis_gear: 6, df_lm_corrupt_pil: 7 };
        const medPropMap = { df_barrel: [0, 0], df_crate: [2, 0], df_cart: [3, 0], df_banquet_table: [0, 1], df_armor_stand: [1, 1], df_stone_tomb: [2, 1], df_candelabra: [3, 1] };
        const ceilPropMap = { df_belfry_bell: 0, df_chandelier: 1, df_hanging_cage: 2, df_pulley_weight: 3 };
        const wallPropMap = { df_wall_tapestry: [0, 0], df_wall_banner: [1, 0], df_wall_torch: [2, 0], df_wall_signpost: [0, 1], df_stained_window: [1, 1], df_weapon_trophy: [2, 1] };
        const furnPropMap = { df_plague_bed: 0, df_oak_chairs: 1, df_village_well: 2, df_dwarven_anvil: 3 };
        const ruinPropMap = { df_treasure_hoard: 0, df_saint_statue: 1, df_giant_mushrooms: 2, df_lantern_stump: 3 };
        for (let i = 0; i < props.length; i++) {
          const pr = props[i];
          const pw = pr.w || 52, ph = pr.h || 56;
          const isCeil = ceilPropMap[pr.kind] !== undefined;
          const drawY = isCeil ? Math.round(pr.y) : Math.round(pr.y - ph);
          if (!camera.isVisible(pr.x, drawY, pw, ph + 16)) continue;
          const pRow = propRowMap[pr.kind];
          if (pRow !== undefined) {
            ctx.drawImage(gPropSheet, gCol * 64, pRow * 64, 64, 64, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (isCeil && ceilPropsImg && ceilPropsImg.width >= 512) {
            ctx.drawImage(ceilPropsImg, ceilPropMap[pr.kind] * 128, 0, 128, 128, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (wallPropMap[pr.kind] && wallPropsImg && wallPropsImg.width >= 384) {
            const [wc, wr] = wallPropMap[pr.kind];
            ctx.drawImage(wallPropsImg, wc * 128, wr * 128, 128, 128, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (furnPropMap[pr.kind] !== undefined && furnPropsImg && furnPropsImg.width >= 512) {
            ctx.drawImage(furnPropsImg, furnPropMap[pr.kind] * 128, 0, 128, 128, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (expGroundMap[pr.kind] !== undefined && expGroundImg && expGroundImg.width >= 512) {
            ctx.drawImage(expGroundImg, expGroundMap[pr.kind] * 128, 0, 128, 128, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (mechAnimMap[pr.kind] !== undefined && mechAnim12 && mechAnim12.width >= 1152) {
            const mCol = Math.floor((time || 0) * 9 + i * 2) % 12;
            ctx.drawImage(mechAnim12, mCol * 96, mechAnimMap[pr.kind] * 96, 96, 96, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (envAnimMap[pr.kind] !== undefined && envAnim12 && envAnim12.width >= 1152) {
            const eCol = Math.floor((time || 0) * 10 + i * 3) % 12;
            ctx.drawImage(envAnim12, eCol * 96, envAnimMap[pr.kind] * 96, 96, 96, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (pr.kind === 'df_alpine_pine_shrine' && aurAlpineImg && aurAlpineImg.width >= 128) {
            ctx.drawImage(aurAlpineImg, 0, 0, 128, 128, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (expAnimMap[pr.kind] !== undefined && expAnimImg && expAnimImg.width >= 768) {
            ctx.drawImage(expAnimImg, lmCol * 96, expAnimMap[pr.kind] * 96, 96, 96, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (lmMap[pr.kind] !== undefined && landmarksImg && landmarksImg.width >= 768) {
            ctx.drawImage(landmarksImg, lmCol * 96, lmMap[pr.kind] * 96, 96, 96, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (ruinPropMap[pr.kind] !== undefined && ruinPropsImg && ruinPropsImg.width >= 512) {
            ctx.drawImage(ruinPropsImg, ruinPropMap[pr.kind] * 128, 0, 128, 128, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (pr.kind === 'df_cauldron' && mechPropsImg && mechPropsImg.width >= 512) {
            ctx.drawImage(mechPropsImg, 3 * 128, 128, 128, 128, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          } else if (medPropMap[pr.kind] && medPropsImg && medPropsImg.width >= 512) {
            const [mc, mr] = medPropMap[pr.kind];
            ctx.drawImage(medPropsImg, mc * 128, mr * 128, 128, 128, Math.round(pr.x), drawY, pw, ph);
            this.drawCalls += 1;
          }
        }
      }
    }

    // 4. One-way platforms (PNG multi-frame sprite with fallback)
    const owCol = Math.floor((time || 0) * 8) % 8;
    for (const p of physics.oneWayPlatforms) {
      if (!camera.isVisible(p.x, p.y, p.w, p.h)) continue;
      if (theme?.id === 'W4' && drawDarkFantasyPlayableStructure(ctx, p, assets, levelId || 'W4-L1')) {
        this.drawCalls += 2;
        continue;
      }
      if (!drawTiledPlatformClip(ctx, assets, 0, owCol, p.x, p.y, p.w, p.h)) {
        ctx.fillStyle = theme.accent;
        ctx.fillRect(p.x, p.y, p.w, 6);
        ctx.fillStyle = theme.platformDark;
        ctx.fillRect(p.x + 2, p.y + 6, p.w - 4, Math.max(4, p.h - 6));
      }
      this.drawCalls += 2;
    }

    // 5. Special world platforms (PNG multi-frame sprites)
    for (const sp of physics.specialPlatforms) {
      if (!camera.isVisible(sp.x, sp.y, sp.w, sp.h)) continue;
      drawSpecialPlatform(ctx, sp, time, assets, { reduceEffects });
      this.drawCalls += 3;
    }

    // 6. Moving platforms (PNG thruster platform sprite with fallback)
    const mvCol = Math.floor((time || 0) * 10) % 8;
    for (const m of physics.movingPlatforms) {
      if (!camera.isVisible(m.x, m.y, m.w, m.h)) continue;
      if (theme?.id === 'W4' && drawDarkFantasyPlayableStructure(ctx, { ...m, playableStyle: m.playableStyle || 'df_elevator' }, assets, levelId || 'W4-L1')) {
        this.drawCalls += 2;
        continue;
      }
      if (!drawTiledPlatformClip(ctx, assets, 1, mvCol, m.x, m.y, m.w, m.h)) {
        ctx.fillStyle = theme.platformFill;
        ctx.fillRect(m.x, m.y, m.w, m.h);
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 2;
        ctx.strokeRect(m.x + 1, m.y + 1, m.w - 2, m.h - 2);
      }
      this.drawCalls += 3;
    }

    // 7. Locked Doors & Timed Energy Gates (PNG multi-frame sprites)
    for (const door of physics.lockedDoors) {
      if (!camera.isVisible(door.x, door.y, door.w, door.h)) continue;
      drawLockedDoor(ctx, door, assets, time);
      this.drawCalls += 2;
    }

    for (const g of physics.energyGates) {
      if (!camera.isVisible(g.x, g.y, g.w, g.h)) continue;
      const gCol = !g.isOpen
        ? (g.telegraphing ? 2 + (Math.floor((time || 0) * 14) % 2) : (Math.floor((time || 0) * 8) % 2))
        : (g.telegraphing ? 2 + (Math.floor((time || 0) * 14) % 2) : 4 + (Math.floor((time || 0) * 4) % 2));
      if (!drawSheetFrame(ctx, assets, 'hazards_and_doors', gCol, 3, g.x - 8, g.y - 6, g.w + 16, g.h + 12)) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(g.x, g.y - 6, g.w, 6);
        ctx.fillRect(g.x, g.y + g.h, g.w, 6);
        if (!g.isOpen) {
          ctx.fillStyle = g.telegraphing ? 'rgba(255, 202, 40, 0.72)' : 'rgba(255, 77, 109, 0.78)';
          ctx.fillRect(g.x + 3, g.y, g.w - 6, g.h);
        }
      }
      this.drawCalls += 2;
    }

    // 8. Hazards (PNG multi-frame sprites for pulse_laser & spikes)
    for (const h of hazards.hazards) {
      if (!camera.isVisible(h.x, h.y, h.w, h.h)) continue;
      if (h.kind === 'pulse_laser') {
        const lCol = h.isActive ? 4 + (Math.floor((time || 0) * 16) % 2)
          : (h.telegraphing ? 2 + (Math.floor((time || 0) * 14) % 2) : (Math.floor((time || 0) * 4) % 2));
        if (drawSheetFrame(ctx, assets, 'hazards_and_doors', lCol, 1, h.x - 10, h.y, h.w + 20, h.h)) {
          this.drawCalls += 1;
          continue;
        }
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
      } else if (h.kind === 'plasma') {
        // Poço de plasma/abismo: base escura energética + ondas animadas + crista de espinhos no topo (sem esticar sprite 64px)
        const base = theme.hazardColor || '#ff2a6d';
        const pulse = 0.5 + 0.5 * Math.sin((time || 0) * 5 + h.x * 0.04);
        ctx.save();
        ctx.fillStyle = 'rgba(12, 6, 22, 0.94)';
        ctx.fillRect(Math.round(h.x), Math.round(h.y + 8), Math.round(h.w), Math.max(8, Math.round(h.h - 8)));
        ctx.fillStyle = base;
        ctx.globalAlpha = 0.34 + 0.22 * pulse;
        ctx.fillRect(Math.round(h.x), Math.round(h.y + 8), Math.round(h.w), Math.min(20, Math.max(8, h.h - 8)));
        ctx.globalAlpha = 0.78;
        ctx.fillStyle = '#fff0f6';
        ctx.fillRect(Math.round(h.x), Math.round(h.y + 7), Math.round(h.w), 2);
        ctx.restore();
        const spkImg = assets?.get?.('hazards_and_doors');
        if (spkImg && spkImg.width > 0) {
          const fw = spkImg.width / 6;
          const fh = spkImg.height / 4;
          const sCol = Math.floor((time || 0) * 7) % 6;
          for (let sx = h.x; sx < h.x + h.w; sx += 32) {
            const segW = Math.min(32, h.x + h.w - sx);
            const srcW = Math.max(4, Math.round((segW / 32) * (fw * 0.94)));
            ctx.drawImage(spkImg, sCol * fw + fw * 0.03, fh * 0.20, srcW, fh * 0.72, Math.round(sx), Math.round(h.y - 6), Math.ceil(segW), 20);
          }
        }
        this.drawCalls += 2;
        continue;
      } else {
        const spkImg = assets?.get?.('hazards_and_doors');
        if (spkImg && spkImg.width > 0) {
          const fw = spkImg.width / 6;
          const fh = spkImg.height / 4;
          const sCol = Math.floor((time || 0) * 7) % 6;
          for (let sx = h.x; sx < h.x + h.w; sx += 32) {
            const segW = Math.min(32, h.x + h.w - sx);
            const srcW = Math.max(4, Math.round((segW / 32) * (fw * 0.94)));
            ctx.drawImage(spkImg, sCol * fw + fw * 0.03, fh * 0.20, srcW, fh * 0.74, Math.round(sx), Math.round(h.y - 6), Math.ceil(segW), Math.round(h.h + 6));
          }
          this.drawCalls += 1;
          continue;
        }
        // Fallback procedural de espinhos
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

    const entAnim = assets?.get?.('entities_world_anim');
    const entSheet = entAnim || assets?.get?.('entities_world');
    const entAtlas = assets?.get?.('entities_world_atlas');
    const entCols = entAtlas?.frames?.length || 11;
    const entRows = entAnim ? 6 : 1;
    const entFW = entSheet ? Math.round((entSheet.width || (entAtlas?.frameWidth || 96) * entCols) / entCols) : 96;
    const entFH = entSheet ? Math.round((entSheet.height || (entAtlas?.frameHeight || 128) * entRows) / entRows) : 128;
    const entRow = entAnim ? (Math.floor((time || 0) * 7) % 6) : 0;

    // 9. Checkpoints (6-frame animated PNG sprite + code-driven activation halo)
    for (const cp of checkpoints.checkpoints) {
      if (!camera.isVisible(cp.x, cp.y, cp.w, cp.h)) continue;
      if (cp.activated) {
        const pulse = 0.22 + Math.abs(Math.sin((time || 0) * 4)) * 0.22;
        ctx.save();
        ctx.strokeStyle = `rgba(46, 229, 157, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cp.x + cp.w * 0.5, cp.y + 18, 18 + Math.sin((time || 0) * 4) * 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (entSheet && entAtlas) {
        const idx = entAtlas.frames.indexOf(cp.activated ? 'cp_on' : 'cp_off');
        ctx.drawImage(entSheet, idx * entFW, entRow * entFH, entFW, entFH, cp.x - 7, cp.y - 8, 48, 64);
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

    // 10. Goal Portal (6-frame animated PNG sprite)
    if (interactions.goalPortal) {
      const gp = interactions.goalPortal;
      if (camera.isVisible(gp.x, gp.y, gp.w, gp.h)) {
        if (entSheet && entAtlas) {
          const idx = entAtlas.frames.indexOf(gp.unlocked ? 'portal_open' : 'portal_locked');
          ctx.drawImage(entSheet, idx * entFW, entRow * entFH, entFW, entFH, gp.x - 3, gp.y - 2, gp.w + 6, gp.h + 4);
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

    // 10b. Microeconomia Viva (barracas culturais, moradores negociando, carregando mercadorias e guarda-chuvas)
    if (microeconomy) {
      microeconomy.render(ctx, camera, time, assets);
      this.drawCalls += 3;
    }

    // 11. NPCs (população variada por universo com silhuetas, vestimentas e animações próprias)
    for (const npc of interactions.npcs) {
      if (!camera.isVisible(npc.x, npc.y, npc.w, npc.h)) continue;
      if (npc.isShopMerchant) {
        const nx = Math.round(npc.x); const ny = Math.round(npc.y); const fIdx = Math.floor((time || 0) * 6) % 8;
        const stallImg = assets?.get?.('w4_shop_stall_anim'); const merchImg = assets?.get?.('w4_merchant_anim');
        if (stallImg && stallImg.width >= 1280) ctx.drawImage(stallImg, fIdx * 160, 0, 160, 128, nx - 78, ny + npc.h - 102, 132, 106);
        if (merchImg && merchImg.width >= 512) ctx.drawImage(merchImg, fIdx * 64, 0, 64, 64, nx - 22, ny + npc.h - 84, 84, 84);
        const bob = Math.sin((time || 0) * 4.5) * 3;
        ctx.save(); ctx.fillStyle = 'rgba(18, 6, 38, 0.88)'; ctx.fillRect(nx - 26, ny - 26 + bob, 92, 16); ctx.strokeStyle = '#e879f9'; ctx.lineWidth = 1.4; ctx.strokeRect(nx - 26, ny - 26 + bob, 92, 16); ctx.fillStyle = '#fde047'; ctx.font = '800 10px monospace'; ctx.textAlign = 'center'; ctx.fillText('★ LOJA [INT]', nx + 20, ny - 15 + bob); ctx.restore();
        this.drawCalls += 3; continue;
      }
      if (typeof npc.kingdomNpcRow === 'number') {
        const kSheet = assets?.get?.('w4_kingdom_npcs_12x12');
        if (kSheet && kSheet.width >= 768) {
          const isTalking = Boolean(npc.interacted || npc.surprisedTimer > 0);
          const kCol = isTalking
            ? (8 + (Math.floor((time || 0) * 7 + (npc.animPhase || 0)) % 4))
            : (Math.floor((time || 0) * 6 + (npc.animPhase || 0)) % 8);
          ctx.drawImage(kSheet, kCol * 64, npc.kingdomNpcRow * 64, 64, 64, Math.round(npc.x - 24), Math.round(npc.y + npc.h - 84), 84, 84);
          const bob = Math.sin((time || 0) * 4.2) * 3;
          ctx.fillStyle = npc.interacted ? '#2ee59d' : '#fde047';
          ctx.font = 'bold 12px monospace';
          ctx.fillText(npc.interacted ? '✓' : '!', Math.round(npc.x + npc.w * 0.5 - 4), Math.round(npc.y - 12 + bob));
          this.drawCalls += 2;
          continue;
        }
      }
      if (typeof npc.medievalNpcRow === 'number') {
        const medSheet = assets?.get?.('w4_medieval_npcs_anim');
        if (medSheet && medSheet.width >= 512) {
          const mCol = npc.interacted ? (6 + (Math.floor((time || 0) * 5) % 2)) : (Math.floor((time || 0) * 5 + (npc.animPhase || 0)) % 4);
          ctx.drawImage(medSheet, mCol * 64, npc.medievalNpcRow * 64, 64, 64, Math.round(npc.x - 24), Math.round(npc.y + npc.h - 84), 84, 84);
          const bob = Math.sin((time || 0) * 4) * 3;
          ctx.fillStyle = npc.interacted ? '#2ee59d' : '#fde047';
          ctx.font = 'bold 12px monospace';
          ctx.fillText(npc.interacted ? '✓' : '!', Math.round(npc.x + npc.w * 0.5 - 4), Math.round(npc.y - 10 + bob));
          this.drawCalls += 2;
          continue;
        }
      }
      if (npc.isAmbientNpc) {
        const nx = Math.round(npc.x);
        const ny = Math.round(npc.y);
        const npcRow = npc.isPuzzleTerminal ? 2 : (npc.isHiddenStory ? 3 : (npc.headStyle === 'crown' || npc.headStyle === 'pharaoh' ? 1 : 0));
        const npcCol = Math.floor((time || 0) * 6 + (npc.animPhase || 0)) % 6;
        const ambW = Math.max(72, npc.w + 34);
        const ambH = Math.max(82, npc.h + 34);
        if (drawSheetFrame(ctx, assets, 'ambient_npcs_and_fauna', npcCol, npcRow, nx - Math.round((ambW - npc.w) * 0.5), ny + npc.h - ambH, ambW, ambH, npc.facing < 0)) {
          const bob = Math.sin(time * 4) * 3;
          ctx.fillStyle = npc.interacted ? '#2ee59d' : (npc.surprisedTimer > 0 ? '#ffca28' : '#00e5ff');
          ctx.font = 'bold 13px monospace';
          ctx.fillText(npc.interacted ? '✓' : '!', npc.x + npc.w * 0.5 - 4, npc.y - 12 + bob);
          this.drawCalls += 2;
          continue;
        }
        const bob = npc.role === 'work' ? Math.sin(time * 7 + (npc.animPhase || 0)) * 1.8 : Math.sin(time * 3 + (npc.animPhase || 0)) * 1.2;
        ctx.save();
        // Brilho pulsante discreto em objetos de Histórias Escondidas e Terminais de Puzzle pendentes
        if ((npc.isHiddenStory || npc.isPuzzleTerminal) && !npc.interacted) {
          const glowPulse = 0.22 + Math.abs(Math.sin(time * 4.2)) * 0.25;
          ctx.strokeStyle = npc.cloakColor || '#ffca28';
          ctx.globalAlpha = glowPulse;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(nx + npc.w * 0.5, ny + npc.h * 0.5, 22 + Math.sin(time * 4.2) * 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        // Manto/vestimenta exclusiva do universo
        ctx.fillStyle = npc.bodyColor || '#1e293b';
        ctx.fillRect(nx + 5, ny + 15 + bob, npc.w - 10, npc.h - 15 - bob);
        ctx.fillStyle = npc.cloakColor || '#00e5ff';
        ctx.fillRect(nx + 3, ny + 18 + bob, npc.w - 6, 8);
        // Cabeça + acessório temático
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(nx + 8, ny + 2 + bob, npc.w - 16, 13);
        ctx.fillStyle = '#070b14';
        ctx.fillRect(npc.facing > 0 ? nx + 14 : nx + 10, ny + 6 + bob, 9, 5);
        ctx.fillStyle = npc.cloakColor || '#00e5ff';
        ctx.fillRect(npc.facing > 0 ? nx + 17 : nx + 12, ny + 8 + bob, 4, 2);
        if (npc.headStyle === 'hat') {
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(nx + 4, ny + 1 + bob, npc.w - 8, 3);
          ctx.fillRect(nx + 9, ny - 4 + bob, npc.w - 18, 5);
        } else if (npc.headStyle === 'pharaoh' || npc.headStyle === 'crown') {
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(nx + 7, ny - 2 + bob, npc.w - 14, 4);
        } else if (npc.headStyle === 'antenna') {
          ctx.fillStyle = '#00e5ff';
          ctx.fillRect(nx + npc.w * 0.5 - 1, ny - 5 + bob, 2, 7);
        }
        ctx.restore();
      } else if (entSheet && entAtlas) {
        const frame = Math.floor(time * 2.4) % 2 === 0 ? 'npc_idle0' : 'npc_idle1';
        const idx = entAtlas.frames.indexOf(frame);
        ctx.drawImage(entSheet, idx * entFW, entRow * entFH, entFW, entFH, npc.x - 16, npc.y + npc.h - 84, 66, 84);
      } else {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(npc.x + 2, npc.y + 14, npc.w - 4, npc.h - 14);
        ctx.fillStyle = '#ffca28';
        ctx.fillRect(npc.x + 4, npc.y, npc.w - 8, 16);
      }
      const bob = Math.sin(time * 4) * 3;
      ctx.fillStyle = npc.interacted ? '#2ee59d' : (npc.surprisedTimer > 0 ? '#ffca28' : '#00e5ff');
      ctx.font = 'bold 13px monospace';
      ctx.fillText(npc.interacted ? '✓' : '!', npc.x + npc.w * 0.5 - 4, npc.y - 12 + bob);
      this.drawCalls += 2;
    }

    // 11b. Interactive Chrono Chests, Destructible Crates & Diegetic Relays
    if (w4WorldSystems) { w4WorldSystems.renderWorld(ctx, camera, time, assets); this.drawCalls += 4; }
    if (ecosHub?.active) { ecosHub.renderWorld(ctx, camera, time, assets, progressState); this.drawCalls += 4; }
    if (relicScanner?.active) { relicScanner.render(ctx, camera, time, assets); this.drawCalls += 2; }
    if (sanctuary?.active) { sanctuary.renderWorld(ctx, camera, time, assets); this.drawCalls += 3; }
    if (w4Cinematic) { w4Cinematic.render(ctx, camera, time, assets); this.drawCalls += 4; }
    if (w4SubBosses) { w4SubBosses.render(ctx, camera, time, assets); this.drawCalls += 3; }
    if (destructibles) {
      destructibles.render(ctx, camera, time, assets);
      this.drawCalls += 2;
    }

    // 12. Collectibles (raster sprites with bobbing motion)
    for (const item of collectibles.items) {
      if (item.collected || !camera.isVisible(item.x, item.y, item.w, item.h)) continue;
      this._drawCollectible(ctx, item, time, entSheet, entAtlas, entRow, entFH, reduceEffects);
      this.drawCalls += 1;
    }

    // 13. Enemies
    for (const enemy of enemies) {
      if ((enemy.dead && !(enemy.deathAnimTimer > 0)) || !camera.isVisible(enemy.x, enemy.y, enemy.w, enemy.h)) continue;
      drawEnemyCharacter(ctx, enemy, assets, { highContrastTelegraphs });
      this.drawCalls += 4;
    }

    // 14. Boss
    if (boss && !boss.dead) {
      drawBossCharacter(ctx, boss, assets, { highContrastTelegraphs, reduceEffects });
      this.drawCalls += 6;
    }

    // 15. BOLT Player + NEXO Companion + Held Weapon
    drawBoltCharacter(ctx, player, cosmeticId, combat.currentWeapon, alpha, assets, Boolean(nexo));
    if (nexo) {
      drawNexoCompanion(ctx, nexo, assets);
      this.drawCalls += 2;
    }
    this.drawCalls += 8;

    // 16. Muzzle Flashes, Laser Beams & Projectiles (PNG multi-frame sprites)
    for (const mf of combat.muzzleFlashes || []) {
      const a = Math.max(0, mf.life / mf.maxLife);
      const mfCol = a > 0.5 ? 0 : 1;
      const mfSz = Math.round(mf.radius * 2.8);
      if (drawSheetFrame(ctx, assets, 'weapons_and_projectiles', mfCol, 5, mf.x - mfSz * 0.5, mf.y - mfSz * 0.5, mfSz, mfSz)) {
        this.drawCalls += 1;
        continue;
      }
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
      const pRow = p.owner === 'enemy' ? 4 : (p.weaponId === 'triple' ? 2 : (p.weaponId === 'laser' ? 3 : 1));
      const pCol = p.owner === 'enemy'
        ? ((p.interceptable ? 3 : 0) + (Math.floor((time || 0) * 12) % 3))
        : (Math.floor((time || 0) * 16) % 6);
      const psz = Math.max(20, Math.round(p.w * 2.4));
      if (drawSheetFrame(ctx, assets, 'weapons_and_projectiles', pCol, pRow, pcx - psz * 0.5, pcy - psz * 0.5, psz, psz, (p.vx || 0) < 0)) {
        ctx.save();
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = p.color || '#00e5ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pcx, pcy);
        ctx.lineTo(pcx - (p.vx || 0) * 0.022, pcy - (p.vy || 0) * 0.022);
        ctx.stroke();
        ctx.restore();
        this.drawCalls += 1;
        continue;
      }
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
      if (p.owner === 'enemy' && p.interceptable) {
        ctx.strokeStyle = 'rgba(255, 235, 130, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(pcx, pcy, p.w * 0.78, 0, Math.PI * 2);
        ctx.stroke();
      }
      this.drawCalls += 3;
    }

    // 16b. Living World Ecosystem (fauna/autonomous motes) & Optional Chrono Rings
    if (ecosystem) {
      ecosystem.render(ctx, camera, time, assets);
      this.drawCalls += 2;
    }
    if (synergy) {
      synergy.render(ctx, camera, time, assets);
      this.drawCalls += 2;
    }

    // 16c. Dynamic Weather World Layer (chuva, respingos nas plataformas, poças e neve)
    if (weather) {
      weather.renderWorld(ctx, camera, assets, { reduceEffects });
      this.drawCalls += 3;
    }

    // 17. Particles & Floating Combat Text
    if (particles) particles.render(ctx, assets);

    // 17a. NEXO Holographic Speech Bubble (layout & measureText cacheados por texto; zero alocação por frame)
    if (nexo && nexo.speech && nexo.speech.text) {
      const npos = nexo.getRenderPosition ? nexo.getRenderPosition() : { x: nexo.x, y: nexo.y };
      const ncx = npos.x + nexo.w * 0.5;
      const ntop = npos.y - 14;
      const lineH = 14;
      ctx.save();
      const layout = this._getCachedNexoBubbleLayout(ctx, nexo.speech, 244, lineH);
      const { lines, bw, bh } = layout;

      let bx = ncx - bw * 0.5;
      let by = ntop - bh - 10;
      const minX = camera.x + 12;
      const maxX = camera.x + camera.width - bw - 12;
      const minY = camera.y + 84;
      const maxY = camera.y + camera.height - 150 - bh;
      bx = Math.max(minX, Math.min(maxX, bx));
      by = Math.max(minY, Math.min(maxY, by));

      ctx.fillStyle = 'rgba(7, 17, 36, 0.90)';
      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 1.6;
      traceRoundedRect(ctx, bx, by, bw, bh, 8);
      ctx.fill();
      ctx.stroke();

      let ty = by + 13;
      if (nexo.speech.stepLabel) {
        ctx.fillStyle = '#ffca28';
        ctx.font = '800 9.5px monospace';
        ctx.fillText(nexo.speech.stepLabel, bx + 9, ty);
        ty += 13;
      }
      ctx.fillStyle = '#eef8ff';
      ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
      for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], bx + 9, ty);
        ty += lineH;
      }
      ctx.restore();
      this.drawCalls += 2;
    }

    ctx.restore();

    if (theme?.id === 'W4') { renderDarkFantasyAmbientVfx(ctx, camera, time, levelId || 'W4-L1', reduceEffects); }
    if (w4Colossal) { w4Colossal.renderGroundShadowOverlay(ctx, { reduceEffects }); w4Colossal.renderForegroundDepth(ctx, camera, assets, { lowParticleMode, reduceEffects }); }
    if (w4WorldSystems) { w4WorldSystems.renderDayNightOverlay(ctx, reduceEffects); }
    if (weather) { weather.renderScreenOverlay(ctx, assets, { reduceEffects }); }
    // 18. Soft Multi-Edge Dark Gradient Vignette (Camada 7 removida para leitura limpa estilo Apple Knight 2)
    drawForegroundVignette(ctx, { reduceEffects });
    this.drawCalls++;

    // 18b. World Set-Piece Lighting Overlay & Cinematic Direction (Letterbox / Title Cards / Flourish)
    if (worldMoments) {
      worldMoments.renderWorldOverlay(ctx, player, nexo, camera);
    }
    if (cinematic) {
      cinematic.renderOverlay(ctx, time, assets);
      this.drawCalls += 2;
    }

    // 19. Smooth Scene / Respawn Fade Transition
    if (fadeAlpha > 0.01) {
      ctx.fillStyle = `rgba(5, 8, 16, ${Math.min(1, fadeAlpha)})`;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    }
  }

  _getCachedNexoBubbleLayout(ctx, speech, maxBubbleW = 244, lineH = 14) {
    const text = String(speech.text || '');
    const stepLabel = String(speech.stepLabel || '');
    const cacheKey = `${stepLabel}|${text}|${maxBubbleW}`;
    if (this._nexoBubbleCache.key === cacheKey) {
      return this._nexoBubbleCache;
    }

    ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
    const words = text.split(' ');
    const lines = [];
    let curLine = '';
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const test = curLine ? `${curLine} ${word}` : word;
      if (ctx.measureText(test).width > maxBubbleW - 18 && curLine) {
        lines.push(curLine);
        curLine = word;
      } else {
        curLine = test;
      }
    }
    if (curLine) lines.push(curLine);

    const headerH = stepLabel ? 14 : 0;
    let maxLineW = 96;
    for (let i = 0; i < lines.length; i++) {
      const lw = ctx.measureText(lines[i]).width;
      if (lw > maxLineW) maxLineW = lw;
    }
    const bw = Math.min(maxBubbleW, Math.max(116, maxLineW + 20));
    const bh = lines.length * lineH + headerH + 12;

    this._nexoBubbleCache.key = cacheKey;
    this._nexoBubbleCache.lines = lines;
    this._nexoBubbleCache.bw = bw;
    this._nexoBubbleCache.bh = bh;
    this._nexoBubbleCache.headerH = headerH;
    return this._nexoBubbleCache;
  }

  _drawCollectible(ctx, item, time, entSheet, entAtlas, entRow = 0, forcedEntFH = null, reduceEffects = false) {
    const bob = Math.sin(time * 4.5 + item.x * 0.03) * 3.5;
    const cx = item.x + item.w * 0.5;
    const cy = item.y + item.h * 0.5 + bob;

    if (!reduceEffects) {
      const glowCol =
        item.kind === 'crystal' ? '#00e5ff' :
        item.kind === 'shield' ? '#38bdf8' :
        item.kind === 'key' ? '#fbbf24' :
        item.kind === 'secret' ? '#ffd700' : '#2ee59d';
      const pulse = 0.14 + 0.10 * Math.sin(time * 5.2 + item.x * 0.04);
      const rad = item.kind === 'secret' || item.kind === 'key' ? 18 : 14;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = glowCol;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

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
        const entFH = forcedEntFH || entSheet.height || entAtlas.frameHeight || 64;
        ctx.drawImage(entSheet, idx * entFW, entRow * entFH, entFW, entFH, cx - size * 0.5, cy - size * 0.65, size, size * 1.33);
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
