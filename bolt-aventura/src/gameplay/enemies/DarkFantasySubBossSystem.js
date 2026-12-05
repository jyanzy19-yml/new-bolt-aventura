import { intersects } from '../physics/AABB.js';
import { HealthComponent } from '../combat/HealthComponent.js';
import { DarkFantasyAnimationController } from '../../worlds/dark_fantasy/DarkFantasyAnimationSystem.js';

/**
 * 4 Chefes Secundários exclusivos do Universo 4 — Dark Fantasy.
 * MALAKOR (boss_w4_guardian) permanece inalterado como chefe principal de W4-L6.
 */
export const W4_SECONDARY_BOSS_DEFS = Object.freeze({
  boss_w4_grimvold: {
    id: 'boss_w4_grimvold',
    name: 'GRIMVOLD — O Carrasco Real',
    stageId: 'W4-L11',
    spriteKey: 'boss_w4_grimvold',
    w: 76, h: 92, hp: 320, speed: 92, damage: 24,
    flying: false, color: '#dc2626', accent: '#fde047', crystalReward: 60,
    introLines: [
      'GRIMVOLD: “Nenhuma alma cruza os Campos da Guerra Eterna sem passar pela minha lâmina de execução.”',
      'NEXO: “Cuidado com a onda de choque do machado, BOLT! Salte quando ele erguer a lâmina carmesim!”'
    ],
    defeatLines: [
      'GRIMVOLD: “Um guerreiro de ferro... que não treme diante da sentença. Siga adiante pelo campo de cinzas.”',
      'NEXO: “Grimvold derrotado! +60 Cristais Crono e o selo de guerra registrado!”'
    ]
  },
  boss_w4_tharagon: {
    id: 'boss_w4_tharagon',
    name: 'THARAGON — A Serpente Ancestral',
    stageId: 'W4-L8',
    spriteKey: 'boss_w4_tharagon',
    w: 84, h: 86, hp: 350, speed: 128, damage: 24,
    flying: true, segmented: true, color: '#ea580c', accent: '#fbbf24', crystalReward: 70,
    introLines: [
      'THARAGON: “Quem ousa despertar o guardião das forjas anãs sob a montanha?”',
      'NEXO: “Ele possui corpo segmentado e rajadas de fogo de forja! Mire na cabeça quando mergulhar!”'
    ],
    defeatLines: [
      'THARAGON: “As forjas antigas finalmente podem repousar... Leve o brilho dos salões profundos consigo.”',
      'NEXO: “Tharagon vencido! +70 Cristais Crono e passagem das profundezas assegurada!”'
    ]
  },
  boss_w4_morgatha: {
    id: 'boss_w4_morgatha',
    name: 'MORGATHA — A Bruxa das Sete Luas',
    stageId: 'W4-L2',
    spriteKey: 'boss_w4_morgatha',
    w: 68, h: 88, hp: 290, speed: 108, damage: 22,
    flying: true, teleporter: true, color: '#9333ea', accent: '#38bdf8', crystalReward: 55,
    introLines: [
      'MORGATHA: “Sete luas espelham este pântano... e nenhuma delas prevê a sua saída daqui, criatura metálica!”',
      'NEXO: “Ela teleporta entre círculos rúnicos e conjura orbes lunares! Use o Dash para fechar distância!”'
    ],
    defeatLines: [
      'MORGATHA: “As águas do brejo se acalmam... Sua luz atravessou até meu véu lunar.”',
      'NEXO: “Morgatha derrotada! +55 Cristais Crono e a maldição do Pântano das Bruxas recuou!”'
    ]
  },
  boss_w4_valdrik: {
    id: 'boss_w4_valdrik',
    name: 'VALDRIK — O Rei Sepultado',
    stageId: 'W4-L5',
    spriteKey: 'boss_w4_valdrik',
    w: 72, h: 90, hp: 360, speed: 118, damage: 25,
    flying: false, twoPhaseTransform: true, color: '#0ea5e9', accent: '#facc15', crystalReward: 75,
    introLines: [
      'VALDRIK: “Ergo-me de meu túmulo real pela última vez. Mostre se merece enfrentar Malakor em meu altar!”',
      'NEXO: “Atenção, BOLT: Valdrik possui transformação sombria de 2ª fase com golpes de lâmina espectral!”'
    ],
    defeatLines: [
      'VALDRIK: “Honrado seja teu valor... Liberte meu reino das garras de Malakor no salão do trono.”',
      'NEXO: “O Rei Sepultado descansou em paz! +75 Cristais Crono registrados!”'
    ]
  },
  boss_w4_vespera: {
    id: 'boss_w4_vespera',
    name: 'VESPERA — Hidromante das Cachoeiras',
    stageId: 'W4-L4',
    spriteKey: 'boss_w4_vespera',
    w: 72, h: 92, hp: 310, speed: 112, damage: 22,
    flying: true, color: '#2dd4bf', accent: '#38bdf8', crystalReward: 65,
    introLines: [
      'VESPERA: “As águas da Fortaleza das Cachoeiras obedecem apenas a quem suporta a força da maré!”',
      'NEXO: “Apresentação cinematográfica detectada! Use as plataformas altas quando a onda turquesa subir, BOLT!”'
    ],
    defeatLines: [
      'VESPERA: “Sua determinação acalmou até a tempestade costeira... Que a água límpida guie seu caminho até Valtherion.”',
      'NEXO: “Vespera vencida! +65 Cristais Crono e o segredo da Fortaleza das Cachoeiras revelado!”'
    ]
  },
  boss_w4_auren: {
    id: 'boss_w4_auren',
    name: 'AUREN — Cavaleiro Grifo das Tormentas',
    stageId: 'W4-L7',
    spriteKey: 'boss_w4_auren',
    w: 82, h: 94, hp: 340, speed: 132, damage: 24,
    flying: true, color: '#e2e8f0', accent: '#38bdf8', crystalReward: 70,
    introLines: [
      'AUREN: “Pelos picos de Aurelion, apenas asas ou coragem inabalável cruzam esta tempestade!”',
      'NEXO: “Ele mergulha em rasante ciclônico! Observe o brilho dourado nas asas antes de usar o Dash!”'
    ],
    defeatLines: [
      'AUREN: “Um pequeno guerreiro sem asas que dominou os ventos alpinos... Você merece descer às Forjas de Ignis!”',
      'NEXO: “Auren saudou nossa vitória! +70 Cristais Crono e passagem dos picos aberta!”'
    ]
  }
});

export class SecondaryBossEntity {
  constructor(def, x, y) {
    this.def = def;
    this.id = def.id;
    this.x = x;
    this.y = y;
    this.homeX = x;
    this.homeY = y;
    this.w = def.w;
    this.h = def.h;
    this.vx = 0;
    this.vy = 0;
    this.facing = -1;
    this.health = new HealthComponent(def.hp);
    this.dead = false;
    this.activated = false;
    this.introAnimTimer = 0;
    this.phase = 1;
    this.state = 'idle'; // idle | telegraph | attack | transform | hurt | dead
    this.stateTimer = 0;
    this.attackCooldown = 1.4;
    this.animTime = 0;
    this.telegraphing = false;
    this.segments = def.segmented ? Array.from({ length: 6 }, (_, i) => ({ x: x + i * 22, y: y + i * 6 })) : [];
    this.anim = new DarkFantasyAnimationController({
      defaultSheetKey: def.spriteKey,
      frameWidth: 192,
      frameHeight: 192,
      footInsetPx: 8,
      states: {
        idle:      { row: 0, startCol: 0,  frames: 4, fps: 7,  loop: true },
        move:      { row: 0, startCol: 4,  frames: 2, fps: 8,  loop: true },
        telegraph: { row: 0, startCol: 6,  frames: 2, fps: 9,  loop: true, events: { 0: ['subboss_telegraph'] } },
        attack:    { row: 0, startCol: 8,  frames: 3, fps: 12, loop: false, events: { 1: ['subboss_strike'] } },
        transform: { row: 0, startCol: 11, frames: 2, fps: 8,  loop: true, events: { 0: ['subboss_phase_aura'] } },
        hurt:      { row: 0, startCol: 14, frames: 1, fps: 10, loop: false },
        dead:      { row: 0, startCol: 15, frames: 1, fps: 6,  loop: false }
      }
    });
  }

  takeDamage(amount, opts = {}, events = null) {
    if (this.dead) return 0;
    const dealt = this.health.takeDamage(amount, { ignoreInvuln: true }).dealt;
    if (dealt <= 0) return 0;
    this.activated = true;
    events?.emit?.('boss:hurt', { id: this.id, x: this.x + this.w * 0.5, y: this.y + 18, dealt, critical: Boolean(opts.armorBreak) });
    if (this.phase === 1 && this.health.ratio <= 0.52) {
      this.phase = 2;
      this.state = 'transform';
      this.stateTimer = 0.85;
      this.telegraphing = false;
      events?.emit?.('w4:subbossPhase', { boss: this, phase: 2 });
    }
    if (this.health.dead) {
      this.dead = true;
      this.state = 'dead';
      events?.emit?.('w4:subbossDefeated', { boss: this, def: this.def });
    }
    return dealt;
  }

  update(dt, player, combat, events) {
    if (this.dead || !player) return;
    this.animTime += dt;
    this.health.update(dt);
    this.anim?.setState(this.health.hitFlashTimer > 0 ? 'hurt' : (this.state || 'idle'));
    this.anim?.update(dt);

    const dx = (player.x + player.w * 0.5) - (this.x + this.w * 0.5);
    const dy = (player.y + player.h * 0.5) - (this.y + this.h * 0.5);
    const dist = Math.hypot(dx, dy);

    if (!this.activated) {
      if (dist < 440) {
        this.activated = true;
        this.introAnimTimer = 1.25;
        this.state = 'transform';
        events?.emit?.('w4:subbossAwaken', { boss: this, def: this.def });
      } else {
        return;
      }
    }
    if (this.introAnimTimer > 0) {
      this.introAnimTimer = Math.max(0, this.introAnimTimer - dt);
      if (this.introAnimTimer === 0) this.state = 'idle';
      return;
    }

    this.facing = dx >= 0 ? 1 : -1;
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);

    if (this.state === 'transform') {
      this.stateTimer -= dt;
      if (this.stateTimer <= 0) this.state = 'idle';
      return;
    }

    if (this.state === 'telegraph') {
      this.telegraphing = true;
      this.stateTimer -= dt;
      if (this.stateTimer <= 0) {
        this.telegraphing = false;
        this.state = 'attack';
        this.stateTimer = 0.45;
        this._executeAttack(player, combat, events);
      }
      return;
    }

    if (this.state === 'attack') {
      this.stateTimer -= dt;
      this.x += this.vx * dt;
      this.vx *= 0.88;
      if (this.stateTimer <= 0) {
        this.state = 'idle';
        this.attackCooldown = this.phase === 2 ? 1.35 : 1.9;
      }
    } else {
      // Patrol / hover around arena anchor
      const targetX = this.homeX + Math.max(-210, Math.min(210, dx * 0.55));
      this.x += Math.sign(targetX - this.x) * Math.min(Math.abs(targetX - this.x), this.def.speed * (this.phase === 2 ? 1.2 : 1.0) * dt);
      if (this.def.flying) {
        this.y = this.homeY + Math.sin(this.animTime * 2.6) * 28;
      }
      if (this.attackCooldown <= 0 && dist < 440) {
        this.state = 'telegraph';
        this.stateTimer = this.phase === 2 ? 0.52 : 0.68;
      }
    }

    // Update articulated serpent trail for Tharagon
    if (this.segments.length) {
      let lx = this.x + this.w * 0.5;
      let ly = this.y + this.h * 0.5;
      for (let i = 0; i < this.segments.length; i++) {
        const seg = this.segments[i];
        seg.x += (lx - this.facing * 24 - seg.x) * Math.min(1, dt * 8.5);
        seg.y += (ly + Math.sin(this.animTime * 5 + i * 0.9) * 14 - seg.y) * Math.min(1, dt * 8.5);
        lx = seg.x; ly = seg.y;
      }
    }

    // Contact damage with player
    if (!player.health.dead && intersects(this, player)) {
      player.applyDamage(this.def.damage, this.x + this.w * 0.5, events);
    }
  }

  _executeAttack(player, combat, events) {
    const cx = this.x + this.w * 0.5;
    const cy = this.y + this.h * 0.45;
    if (this.def.teleporter) {
      // Morgatha: rune-circle teleport + lunar orb fan
      this.x = this.homeX + (this.x > this.homeX ? -170 : 170);
      const count = this.phase === 2 ? 5 : 3;
      for (let i = 0; i < count; i++) {
        const ang = Math.atan2((player.y + 20) - cy, (player.x + 17) - cx) + (i - (count - 1) * 0.5) * 0.24;
        combat?.spawnProjectile?.({ owner: 'enemy', x: cx, y: cy, vx: Math.cos(ang) * 290, vy: Math.sin(ang) * 290, damage: 16, color: '#c084fc', range: 480, size: 10, interceptable: true });
      }
    } else if (this.def.segmented) {
      // Tharagon: fiery forge sweep volley
      for (let i = -1; i <= 1; i++) {
        const ang = Math.atan2((player.y + 20) - cy, (player.x + 17) - cx) + i * 0.20;
        combat?.spawnProjectile?.({ owner: 'enemy', x: cx, y: cy, vx: Math.cos(ang) * 320, vy: Math.sin(ang) * 320, damage: 18, color: '#fb923c', range: 520, size: 11, interceptable: true });
      }
    } else {
      // Grimvold / Valdrik: heavy melee dash lunge + shockwave slash projectile
      this.vx = this.facing * (this.phase === 2 ? 380 : 290);
      combat?.spawnProjectile?.({ owner: 'enemy', x: cx, y: this.y + this.h - 24, vx: this.facing * 310, vy: 0, damage: this.def.damage - 4, color: this.def.accent, range: 420, size: 12, interceptable: true });
      if (this.phase === 2) {
        combat?.spawnProjectile?.({ owner: 'enemy', x: cx, y: cy - 10, vx: this.facing * 350, vy: -30, damage: 18, color: this.def.color, range: 450, size: 10, interceptable: true });
      }
    }
    events?.emit?.('w4:subbossAttack', { boss: this });
  }
}

export class DarkFantasySubBossManager {
  constructor() {
    this.bosses = [];
  }

  load(level, progressState = null) {
    this.bosses.length = 0;
    if (!level || level.world_id !== 'W4' || level.boss) return;
    const defeatedSet = new Set(progressState?.w4_defeated_subbosses || []);
    const wideSolids = (level.solids || []).filter((s) => s.y > 0 && s.w >= 260 && s.x >= 900 && s.x + s.w <= (level.bounds?.width || 8000) - 800);
    if (!wideSolids.length) return;

    for (const def of Object.values(W4_SECONDARY_BOSS_DEFS)) {
      if (def.stageId !== level.level_id) continue;
      if (defeatedSet.has(def.id)) continue;
      const anchor = wideSolids[Math.floor(wideSolids.length * 0.72)] || wideSolids[0];
      const bx = Math.round(anchor.x + anchor.w * 0.5 - def.w * 0.5);
      const by = def.flying ? Math.round(anchor.y - def.h - 70) : Math.round(anchor.y - def.h);
      this.bosses.push(new SecondaryBossEntity(def, bx, by));
    }
  }

  update(dt, player, combat, events) {
    for (const b of this.bosses) {
      b.update(dt, player, combat, events);
    }
  }

  hitWithProjectile(proj, events) {
    for (const b of this.bosses) {
      if (b.dead) continue;
      if (intersects(proj, b)) {
        b.takeDamage(proj.damage, { armorBreak: proj.piercing }, events);
        return b;
      }
    }
    return null;
  }

  hitWithBeam(x1, y1, x2, y2, damage, events) {
    const minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
    for (const b of this.bosses) {
      if (b.dead) continue;
      if (y1 >= b.y && y1 <= b.y + b.h && maxX >= b.x && minX <= b.x + b.w) {
        b.takeDamage(damage, { armorBreak: true }, events);
      }
    }
  }

  render(ctx, camera, time, assets) {
    for (const b of this.bosses) {
      if (b.dead || !camera.isVisible(b.x - 80, b.y - 80, b.w + 160, b.h + 160)) continue;
      // Draw articulated serpent body segments for Tharagon using real sprite segments (ZERO plain circles!)
      if (b.segments.length) {
        const thSheet = assets?.get?.(b.def.spriteKey);
        if (thSheet && thSheet.width >= 192) {
          ctx.save();
          for (let i = b.segments.length - 1; i >= 0; i--) {
            const seg = b.segments[i];
            const sz = Math.max(28, 54 - i * 4);
            ctx.globalAlpha = Math.max(0.55, 0.92 - i * 0.06);
            ctx.drawImage(thSheet, 68, 96, 68, 68, Math.round(seg.x - sz * 0.5), Math.round(seg.y - sz * 0.5), sz, sz);
          }
          ctx.restore();
        }
      }

      const drawW = 148, drawH = 148;
      const cx = Math.round(b.x + b.w * 0.5);
      const footY = Math.round(b.y + b.h);
      if (b.introAnimTimer > 0) {
        const u = 1 - Math.min(1, b.introAnimTimer / 1.25);
        ctx.save();
        ctx.strokeStyle = b.def.accent || '#38bdf8';
        ctx.lineWidth = 3;
        ctx.globalAlpha = (1 - u) * 0.85;
        ctx.beginPath();
        ctx.ellipse(cx, footY - 12, 30 + u * 72, 10 + u * 22, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.25 + u * 0.75;
        b.anim?.draw(ctx, assets, cx, footY - Math.round((1 - u) * 18), drawW, drawH, { flipX: b.facing > 0, anchorBottom: true });
        ctx.restore();
      } else {
        b.anim?.draw(ctx, assets, cx, footY, drawW, drawH, { flipX: b.facing > 0, anchorBottom: true });
      }

      // High-contrast sub-boss HP bar & name above head
      const barW = 128, barX = cx - 64, barY = footY - drawH - 12;
      ctx.save();
      ctx.fillStyle = 'rgba(8, 5, 18, 0.88)';
      ctx.fillRect(barX - 2, barY - 14, barW + 4, 22);
      ctx.fillStyle = b.def.accent;
      ctx.font = '800 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b.def.name.split('—')[0].trim(), cx, barY - 4);
      ctx.fillStyle = b.phase === 2 ? '#f43f5e' : b.def.color;
      ctx.fillRect(barX, barY, Math.max(2, Math.round(barW * b.health.ratio)), 5);
      ctx.restore();
    }
  }
}
