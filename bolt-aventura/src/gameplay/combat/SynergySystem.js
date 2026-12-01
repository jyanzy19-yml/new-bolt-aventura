// Sinergias emergentes entre mecânicas oficiais (sem adicionar voo/parry)
// e Desafios Opcionais de Domínio (Anéis Crono aéreos/diagonais).
export class SynergySystem {
  constructor() {
    this.postDashTimer = 0;
    this.empMarked = new Map(); // enemyId -> remainingSec
    this.chronoRings = [];
    this.trialActive = false;
    this.trialCompleted = false;
    this.trialTimer = 0;
    this.ringsCollected = 0;
    this.levelId = '';
  }

  load(level, alreadyCompletedTrials = []) {
    this.postDashTimer = 0;
    this.empMarked.clear();
    this.chronoRings.length = 0;
    this.trialActive = false;
    this.trialTimer = 0;
    this.ringsCollected = 0;
    this.levelId = level?.level_id || '';
    this.trialCompleted = Boolean(alreadyCompletedTrials?.includes(this.levelId));

    // Coloca 3 Anéis Crono opcionais em arco aéreo expressivo nas fases L1, L3 e L5
    if (!level || level.boss || level.level_id === 'TUTORIAL') return;
    if (!(this.levelId.endsWith('-L1') || this.levelId.endsWith('-L3') || this.levelId.endsWith('-L5'))) return;

    const solids = (level.solids || []).filter((s) => s.y > 0 && s.w >= 200 && s.x >= 700);
    if (!solids.length) return;
    const anchor = solids[Math.min(solids.length - 1, Math.floor(solids.length * 0.42))];
    const baseX = anchor.x + 30;
    const baseY = anchor.y - 68;

    for (let i = 0; i < 3; i++) {
      this.chronoRings.push({
        idx: i,
        x: Math.round(baseX + i * 68),
        y: Math.round(baseY - (i === 1 ? 46 : 12)),
        r: 20,
        collected: this.trialCompleted,
        phase: i * 1.1
      });
    }
  }

  onPlayerDash() {
    this.postDashTimer = 0.48;
  }

  onNexoEmp(enemies = [], cx = 0, cy = 0, radius = 175) {
    for (const enemy of enemies) {
      if (enemy.dead) continue;
      const dist = Math.hypot((enemy.x + enemy.w * 0.5) - cx, (enemy.y + enemy.h * 0.5) - cy);
      if (dist <= radius + 24) {
        this.empMarked.set(enemy.id, 3.4);
      }
    }
  }

  consumeEmpResonance(enemyId) {
    if (!enemyId || !this.empMarked.has(enemyId)) return false;
    this.empMarked.delete(enemyId);
    return true;
  }

  get isPostDashImpulseReady() {
    return this.postDashTimer > 0;
  }

  update(dt, player, events = null) {
    if (this.postDashTimer > 0) this.postDashTimer = Math.max(0, this.postDashTimer - dt);

    for (const [id, rem] of this.empMarked.entries()) {
      const next = rem - dt;
      if (next <= 0) this.empMarked.delete(id);
      else this.empMarked.set(id, next);
    }

    if (!player || player.health.dead || this.trialCompleted || this.chronoRings.length === 0) return;

    if (this.trialActive) {
      this.trialTimer -= dt;
      if (this.trialTimer <= 0) {
        // Tempo expirou: reinicia suavemente os anéis para o jogador poder tentar novamente quando quiser
        this.trialActive = false;
        this.ringsCollected = 0;
        for (const ring of this.chronoRings) ring.collected = false;
      }
    }

    const px = player.x + player.w * 0.5;
    const py = player.y + player.h * 0.5;

    for (const ring of this.chronoRings) {
      ring.phase += dt * 3.5;
      if (ring.collected) continue;
      const dist = Math.hypot(px - ring.x, py - ring.y);
      if (dist <= ring.r + 18) {
        ring.collected = true;
        this.ringsCollected++;
        if (!this.trialActive) {
          this.trialActive = true;
          this.trialTimer = 5.5;
        }
        events?.emit('mastery:ring', {
          x: ring.x,
          y: ring.y,
          count: this.ringsCollected,
          total: this.chronoRings.length
        });

        if (this.ringsCollected >= this.chronoRings.length) {
          this.trialCompleted = true;
          this.trialActive = false;
          events?.emit('mastery:completed', {
            levelId: this.levelId,
            x: ring.x,
            y: ring.y,
            crystalsReward: 12
          });
        }
      }
    }
  }

  render(ctx, camera, time, assets = null) {
    if (!ctx || this.chronoRings.length === 0) return;
    const wpnImg = assets?.get?.('weapons_and_projectiles');
    ctx.save();
    for (const ring of this.chronoRings) {
      if (ring.collected || !camera.isVisible(ring.x - 28, ring.y - 28, 56, 56, 60)) continue;
      const ry = Math.round(ring.y + Math.sin(time * 3.2 + ring.phase) * 4);
      const rx = Math.round(ring.x);
      if (wpnImg) {
        const col = 4 + (Math.floor((time || 0) * 6 + ring.idx) % 2);
        const sz = ring.r * 2 + 8;
        ctx.drawImage(wpnImg, col * 64, 5 * 64, 64, 64, rx - sz * 0.5, ry - sz * 0.5, sz, sz);
        continue;
      }

      ctx.strokeStyle = this.trialActive ? '#ffca28' : '#00e5ff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(rx, ry, ring.r * 0.65, ring.r, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(rx, ry, ring.r * 0.45, ring.r * 0.75, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}
