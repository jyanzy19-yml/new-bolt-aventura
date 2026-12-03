import { intersects } from '../physics/AABB.js';
import { HealthComponent } from '../combat/HealthComponent.js';
import { BALANCE_CONFIG } from '../../config/BalanceConfig.js';
import { BossAnimator } from '../../animation/BossAnimator.js';

// Descriptive Guardian titles aligned with canon.
// Each of the 7 Guardians and O Arquiteto includes a unique signaturePattern tailored to its world.
export const BOSS_DEFS = Object.freeze({
  boss_w1_guardian: {
    id: 'boss_w1_guardian', world: 'W1', name: 'Guardião da Origem — Núcleo Cybercore',
    fragmentName: 'Fragmento da Origem',
    signaturePattern: 'cyber_grid_beams',
    w: 64, h: 72, hp: 380, color: '#00e5ff', accent: '#7c4dff',
    patterns: ['cyber_grid_beams', 'cyber_dash', 'shockwave_slam']
  },
  boss_w2_guardian: {
    id: 'boss_w2_guardian', world: 'W2', name: 'Guardião da Memória — Esfinge Temporal',
    fragmentName: 'Fragmento da Memória',
    signaturePattern: 'obelisk_sand_pillars',
    w: 68, h: 74, hp: 430, color: '#f59e0b', accent: '#22d3ee',
    patterns: ['obelisk_sand_pillars', 'solar_fan', 'cyber_dash']
  },
  boss_w3_guardian: {
    id: 'boss_w3_guardian', world: 'W3', name: 'Guardião da Verdade — Oráculo Cifrado',
    fragmentName: 'Fragmento da Verdade',
    signaturePattern: 'decoy_crossfire',
    w: 62, h: 72, hp: 470, color: '#94a3b8', accent: '#fbbf24',
    patterns: ['decoy_crossfire', 'plasma_volley', 'aerial_barrage']
  },
  boss_w4_guardian: {
    id: 'boss_w4_guardian', world: 'W4', name: 'Guardião do Medo — Soberano das Sombras',
    fragmentName: 'Fragmento do Medo',
    signaturePattern: 'umbral_ring_burst',
    w: 70, h: 78, hp: 520, color: '#7e22ce', accent: '#f472b6',
    patterns: ['umbral_ring_burst', 'shadow_leap', 'solar_fan']
  },
  boss_w5_guardian: {
    id: 'boss_w5_guardian', world: 'W5', name: 'Guardião da Luz — Sentinela do Crepúsculo',
    fragmentName: 'Fragmento da Luz',
    signaturePattern: 'sunset_lance_dive',
    w: 68, h: 76, hp: 560, color: '#fb923c', accent: '#fef08a',
    patterns: ['sunset_lance_dive', 'shockwave_slam', 'aerial_barrage']
  },
  boss_w6_guardian: {
    id: 'boss_w6_guardian', world: 'W6', name: 'Guardião da Ilusão — Prisma de Neon',
    fragmentName: 'Fragmento da Ilusão',
    signaturePattern: 'prism_mirage_wave',
    w: 66, h: 74, hp: 610, color: '#ec4899', accent: '#00f5ff',
    patterns: ['prism_mirage_wave', 'decoy_crossfire', 'solar_fan']
  },
  boss_w7_guardian: {
    id: 'boss_w7_guardian', world: 'W7', name: 'Guardião do Equilíbrio — Titã da Aurora',
    fragmentName: 'Fragmento do Equilíbrio',
    signaturePattern: 'aurora_blizzard_barrage',
    w: 72, h: 80, hp: 660, color: '#2dd4bf', accent: '#ef4444',
    patterns: ['aurora_blizzard_barrage', 'shockwave_slam', 'plasma_volley', 'cyber_dash']
  },
  boss_final_architect: {
    id: 'boss_final_architect', world: 'FINAL', name: 'O ARQUITETO — Núcleo da Eternidade',
    fragmentName: 'Equilíbrio dos Universos',
    signaturePattern: 'eternity_convergence',
    w: 74, h: 86, hp: 820, color: '#ffd700', accent: '#00e5ff',
    patterns: ['eternity_convergence', 'decoy_crossfire', 'architect_decree_barrage', 'sunset_lance_dive', 'prism_mirage_wave']
  }
});

export class BossEntity {
  constructor(bossId, spawnX, spawnY, arenaBounds, { delayedTrigger = false } = {}) {
    const def = BOSS_DEFS[bossId] || BOSS_DEFS.boss_w1_guardian;
    this.id = def.id;
    this.def = def;
    this.x = spawnX;
    this.y = spawnY;
    this.w = def.w;
    this.h = def.h;
    this.vx = 0;
    this.vy = 0;
    this.facing = -1;
    this.arena = arenaBounds || { minX: 80, maxX: 880, floorY: 440 };

    this.health = new HealthComponent(def.hp, 0);
    this.phase = 1;
    this.delayedTrigger = Boolean(delayedTrigger);
    this.dormant = this.delayedTrigger;
    this.state = this.dormant ? 'dormant' : 'intro';
    this.stateTimer = this.dormant ? 0 : 0.85;
    this.patternIndex = 0;
    this.activePattern = def.patterns[0];
    this.vulnerable = false;
    this.telegraphing = false;
    this.dead = false;
    this.animTime = 0;
    this.animator = new BossAnimator();
  }

  awaken() {
    if (!this.dormant || this.dead) return false;
    this.dormant = false;
    this.state = 'intro';
    this.stateTimer = 0.85;
    return true;
  }

  takeDamage(amount, { armorBreak = false } = {}, events) {
    if (this.dead || this.state === 'intro' || this.state === 'dormant') return { applied: false };
    const cfg = BALANCE_CONFIG.combat;
    const isCritical = this.vulnerable;
    const mult = isCritical ? cfg.bossVulnerableMultiplier : (armorBreak ? cfg.bossArmorBreakMultiplier : cfg.bossNormalMultiplier);
    const res = this.health.takeDamage(Math.round(amount * mult), { ignoreInvuln: true });
    if (res.applied) {
      this.animator?.triggerHurt();
      events?.emit('boss:hurt', {
        id: this.id,
        dealt: res.dealt,
        critical: isCritical,
        hp: this.health.hp,
        maxHp: this.health.maxHp,
        x: this.x + this.w * 0.5,
        y: this.y + this.h * 0.5
      });

      const ratio = this.health.ratio;
      const newPhase = ratio <= cfg.bossPhase3Threshold ? 3 : (ratio <= cfg.bossPhase2Threshold ? 2 : 1);
      if (newPhase > this.phase) {
        this.phase = newPhase;
        this.animator?.triggerPhaseShift();
        events?.emit('boss:phaseChange', { id: this.id, phase: this.phase });
      }

      if (res.killed) {
        this.dead = true;
        this.state = 'defeated';
        events?.emit('boss:defeated', {
          id: this.id, world: this.def.world, fragmentName: this.def.fragmentName
        });
      }
    }
    return res;
  }

  update(dt, player, physicsWorld, combatSystem, events) {
    if (this.dead) return;
    this.animTime += dt;
    this.health.update(dt);

    const cx = this.x + this.w * 0.5;
    const cy = this.y + this.h * 0.5;
    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;
    const dx = px - cx;
    const dy = py - cy;

    this.telegraphing = this.state === 'telegraph';
    this.vulnerable = this.state === 'vulnerable';

    const phaseSpeed = 1 + (this.phase - 1) * 0.22;

    switch (this.state) {
      case 'dormant': {
        this.vx = 0;
        this.facing = dx >= 0 ? 1 : -1;
        break;
      }
      case 'intro': {
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          this.state = 'reposition';
          this.stateTimer = 0.55;
        }
        break;
      }

      case 'reposition': {
        this.facing = dx >= 0 ? 1 : -1;
        this.vx = this.facing * 120 * phaseSpeed;
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          this.activePattern = this.def.patterns[this.patternIndex % this.def.patterns.length];
          this.patternIndex++;
          this.state = 'telegraph';
          this.stateTimer = Math.max(0.42, 0.72 - (this.phase - 1) * 0.1);
          this.vx = 0;
          events?.emit('boss:telegraph', { id: this.id, pattern: this.activePattern });
        }
        break;
      }

      case 'telegraph': {
        this.facing = dx >= 0 ? 1 : -1;
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          this._runPattern(dx, dy, combatSystem, phaseSpeed);
          this.state = 'attack';
        }
        break;
      }

      case 'attack': {
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          this.vx *= 0.25;
          this.state = 'vulnerable';
          this.stateTimer = Math.max(0.92, 1.35 - (this.phase - 1) * 0.16);
        }
        break;
      }

      case 'vulnerable': {
        this.vx *= 0.85;
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          this.state = 'reposition';
          this.stateTimer = 0.55;
        }
        break;
      }
    }

    this.vy = Math.min(720, this.vy + 1400 * dt);
    physicsWorld.moveAndCollide(this, dt);
    this.x = Math.max(this.arena.minX, Math.min(this.arena.maxX - this.w, this.x));

    this.animator?.update(dt, this);
    if (!player.health.dead && intersects(this, player)) {
      player.applyDamage(BALANCE_CONFIG.combat.bossContactDamage, cx, events);
    }
  }

  _runPattern(dx, dy, combatSystem, phaseSpeed) {
    const cx = this.x + this.w * 0.5;
    const cy = this.y + this.h * 0.5;
    const p = this.activePattern;

    // ===== 8 BESPOKE SIGNATURE BOSS PATTERNS =====
    if (p === 'cyber_grid_beams') {
      // W1 Signature: staggered high/low plasma volley leaving clear jump/dash windows
      const lanes = this.phase >= 2 ? [-36, -6, 24] : [-24, 14];
      for (const oy of lanes) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx + this.facing * 30, y: cy + oy,
          vx: this.facing * (310 * phaseSpeed), vy: 0,
          damage: 16, color: '#00e5ff', range: 760, size: 12
        });
      }
      this.stateTimer = 0.48;
    } else if (p === 'obelisk_sand_pillars') {
      // W2 Signature: arching solar sand mortars across the arena floor
      const shots = 3 + this.phase;
      for (let i = 0; i < shots; i++) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: this.y,
          vx: this.facing * (105 + i * 78), vy: -470 - i * 24,
          damage: 16, color: '#f59e0b', range: 820, size: 12, gravity: 780
        });
      }
      this.stateTimer = 0.56;
    } else if (p === 'decoy_crossfire') {
      // W3 Signature: blinks to opposite side of arena and fires 3-lane truth bolts
      const mid = (this.arena.minX + this.arena.maxX) * 0.5;
      this.x = cx < mid ? this.arena.maxX - this.w - 40 : this.arena.minX + 40;
      const newDir = cx < mid ? -1 : 1;
      this.facing = newDir;
      for (const vy of [-80, 0, 80]) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: this.x + this.w * 0.5, y: this.y + this.h * 0.5,
          vx: newDir * 335, vy, damage: 17, color: this.def.accent, range: 720, size: 11
        });
      }
      this.stateTimer = 0.46;
    } else if (p === 'umbral_ring_burst') {
      // W4 Signature: radial shadow ring with readable Dash-through corridors
      const count = 6 + this.phase * 2;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(ang) * 235, vy: Math.sin(ang) * 235,
          damage: 16, color: '#e879f9', range: 520, size: 11
        });
      }
      this.stateTimer = 0.55;
    } else if (p === 'sunset_lance_dive') {
      // W5 Signature: leaps high and dives toward BOLT releasing ground shockwaves
      this.vy = -520;
      this.vx = Math.max(-390, Math.min(390, dx * 1.35));
      for (const dir of [-1, 1]) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: this.y + this.h - 10,
          vx: dir * 305 * phaseSpeed, vy: 0,
          damage: 18, color: '#fde047', range: 560, size: 14
        });
      }
      this.stateTimer = 0.62;
    } else if (p === 'prism_mirage_wave') {
      // W6 Signature: dual counter-angled synthwave beams testing aerial positioning
      const base = this.facing > 0 ? 0 : Math.PI;
      const spreads = this.phase >= 2 ? [-0.34, -0.12, 0.12, 0.34] : [-0.25, 0, 0.25];
      for (const a of spreads) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(base + a) * 320, vy: Math.sin(base + a) * 320,
          damage: 16, color: '#00f5ff', range: 680, size: 10
        });
      }
      this.stateTimer = 0.52;
    } else if (p === 'aurora_blizzard_barrage') {
      // W7 Signature: leaps and sweeps frost crystals across the arena
      this.vy = -370;
      const count = 4 + this.phase;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 0.14) + (i / (count - 1)) * (Math.PI * 0.72);
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(ang) * 265 * (dx >= 0 ? 1 : -1), vy: Math.sin(ang) * 265,
          damage: 17, color: '#2dd4bf', range: 580, size: 11
        });
      }
      this.stateTimer = 0.58;
    } else if (p === 'eternity_convergence') {
      // FINAL ARCHITECT Signature: 7-Fragment radial convergence + direct central lance
      const fragColors = ['#00e5ff', '#f59e0b', '#fbbf24', '#c084fc', '#fb923c', '#ff4ecd', '#2dd4bf'];
      for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2 + this.animTime;
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(ang) * (245 + this.phase * 22), vy: Math.sin(ang) * (245 + this.phase * 22),
          damage: 18, color: fragColors[i], range: 680, size: 12
        });
      }
      this.stateTimer = 0.6;
    } else if (p === 'architect_decree_barrage') {
      // FINAL ARCHITECT Phase Escalation: twin ground waves + targeted high arc
      for (const dir of [-1, 1]) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: this.y + this.h - 10,
          vx: dir * 315 * phaseSpeed, vy: 0,
          damage: 19, color: '#ffd700', range: 640, size: 14
        });
      }
      const dist = Math.hypot(dx, dy) || 1;
      combatSystem.spawnProjectile({
        owner: 'enemy', x: cx, y: cy - 16,
        vx: (dx / dist) * 340, vy: (dy / dist) * 340,
        damage: 18, color: '#00e5ff', range: 720, size: 12
      });
      this.stateTimer = 0.56;
    // ===== SHARED COMPLEMENTARY PATTERNS =====
    } else if (p === 'plasma_volley') {
      const count = 2 + this.phase;
      for (let i = 0; i < count; i++) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx + this.facing * 28, y: cy - 16 + i * 16,
          vx: this.facing * (300 + i * 35), vy: (i - (count - 1) * 0.5) * 32,
          damage: 16, color: this.def.accent, range: 640, size: 11
        });
      }
      this.stateTimer = 0.45;
    } else if (p === 'cyber_dash') {
      this.vx = this.facing * 430 * phaseSpeed;
      this.stateTimer = 0.55;
    } else if (p === 'shockwave_slam') {
      this.vy = -460;
      this.vx = this.facing * 180;
      for (const dir of [-1, 1]) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: this.y + this.h - 10,
          vx: dir * 290 * phaseSpeed, vy: 0,
          damage: 18, color: this.def.color, range: 520, size: 14
        });
      }
      this.stateTimer = 0.6;
    } else if (p === 'solar_fan') {
      const base = Math.atan2(dy, dx);
      const angles = this.phase >= 2 ? [-0.4, -0.2, 0, 0.2, 0.4] : [-0.3, 0, 0.3];
      for (const a of angles) {
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(base + a) * 295, vy: Math.sin(base + a) * 295,
          damage: 15, color: this.def.accent, range: 580, size: 10
        });
      }
      this.stateTimer = 0.5;
    } else if (p === 'shadow_leap') {
      this.vx = Math.max(-360, Math.min(360, dx * 1.4));
      this.vy = -510;
      this.stateTimer = 0.65;
    } else if (p === 'aerial_barrage') {
      this.vy = -340;
      const count = 4 + this.phase;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 0.15) + (i / (count - 1)) * (Math.PI * 0.7);
        combatSystem.spawnProjectile({
          owner: 'enemy', x: cx, y: cy,
          vx: Math.cos(angle) * 260 * (dx >= 0 ? 1 : -1), vy: Math.sin(angle) * 260,
          damage: 16, color: this.def.accent, range: 540, size: 10
        });
      }
      this.stateTimer = 0.6;
    }
  }
}
