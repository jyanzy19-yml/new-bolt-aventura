import { MAX_PARTICLES, MAX_FLOATING_TEXTS } from '../core/constants.js';

export class ParticleSystem {
  constructor() {
    this._pool = Array.from({ length: MAX_PARTICLES }, () => ({
      active: false, x: 0, y: 0, vx: 0, vy: 0, size: 3, color: '#00e5ff', life: 0, maxLife: 0.3, gravity: 0
    }));
    this._texts = Array.from({ length: MAX_FLOATING_TEXTS }, () => ({
      active: false, x: 0, y: 0, vy: -38, text: '', color: '#ffffff', life: 0, maxLife: 0.65, scale: 1
    }));
    this.activeCount = 0;
  }

  clear() {
    for (const p of this._pool) p.active = false;
    for (const t of this._texts) t.active = false;
    this.activeCount = 0;
  }

  burst(x, y, { count = 8, color = '#00e5ff', speed = 150, life = 0.28, size = 3.5, gravity = 260 } = {}) {
    let spawned = 0;
    for (let i = 0; i < this._pool.length && spawned < count; i++) {
      const p = this._pool[i];
      if (p.active) continue;
      const angle = Math.random() * Math.PI * 2;
      const mag = speed * (0.35 + Math.random() * 0.75);
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = Math.cos(angle) * mag;
      p.vy = Math.sin(angle) * mag - 40;
      p.size = size * (0.7 + Math.random() * 0.6);
      p.color = color;
      p.life = life * (0.7 + Math.random() * 0.5);
      p.maxLife = p.life;
      p.gravity = gravity;
      spawned++;
    }
  }

  spawnText(x, y, text, color = '#ffffff', { life = 0.7, scale = 1 } = {}) {
    const slot = this._texts.find((t) => !t.active);
    if (!slot) return;
    slot.active = true;
    slot.x = x + (Math.random() * 14 - 7);
    slot.y = y;
    slot.vy = -42;
    slot.text = String(text);
    slot.color = color;
    slot.life = life;
    slot.maxLife = life;
    slot.scale = scale;
  }

  update(dt) {
    let count = 0;
    for (let i = 0; i < this._pool.length; i++) {
      const p = this._pool[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      count++;
    }
    for (let i = 0; i < this._texts.length; i++) {
      const t = this._texts[i];
      if (!t.active) continue;
      t.life -= dt;
      if (t.life <= 0) {
        t.active = false;
        continue;
      }
      t.y += t.vy * dt;
      t.vy *= 0.94;
    }
    this.activeCount = count;
  }

  render(ctx, assets = null) {
    const vfxImg = assets?.get?.('particles_and_vfx');
    for (let i = 0; i < this._pool.length; i++) {
      const p = this._pool[i];
      if (!p.active) continue;
      const ratio = Math.max(0, p.life / p.maxLife);
      if (vfxImg && vfxImg.width > 0) {
        const fw = vfxImg.width / 6;
        const fh = vfxImg.height / 4;
        const inset = fw >= 32 ? 0.5 : 0;
        const col = Math.min(5, Math.floor((1 - ratio) * 6));
        const row = p.color === '#2ee59d' ? 3 : (p.color === '#cbd5e1' ? 2 : (p.size >= 4.5 ? 1 : 0));
        const sz = Math.max(10, Math.round(p.size * 3.4));
        ctx.drawImage(
          vfxImg,
          col * fw + inset, row * fh + inset, Math.max(1, fw - inset * 2), Math.max(1, fh - inset * 2),
          Math.round(p.x - sz * 0.5), Math.round(p.y - sz * 0.5), sz, sz
        );
      } else {
        ctx.globalAlpha = ratio;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }
    }
    ctx.globalAlpha = 1;

    // Floating combat & reward callouts
    ctx.save();
    ctx.textAlign = 'center';
    for (let i = 0; i < this._texts.length; i++) {
      const t = this._texts[i];
      if (!t.active) continue;
      const alpha = Math.min(1, (t.life / t.maxLife) * 1.4);
      ctx.globalAlpha = alpha;
      ctx.font = `800 ${Math.round(12 * t.scale)}px ui-monospace, monospace`;
      ctx.fillStyle = 'rgba(0,0,0,0.75)';
      ctx.fillText(t.text, Math.round(t.x) + 1, Math.round(t.y) + 1);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, Math.round(t.x), Math.round(t.y));
    }
    ctx.restore();
  }
}
