import { intersects } from '../physics/AABB.js';

export class HazardSystem {
  constructor() {
    this.hazards = [];
  }

  load(list = []) {
    this.hazards = list.map((h) => ({
      ...h,
      initialOffset: h.offset || 0,
      timer: h.offset || 0,
      period: h.period || 3.2,
      activeDuration: h.activeDuration || 1.4,
      isActive: h.kind !== 'pulse_laser',
      telegraphing: false
    }));
  }

  resetTimers() {
    for (const h of this.hazards) {
      h.timer = h.initialOffset || 0;
      h.isActive = h.kind !== 'pulse_laser';
      h.telegraphing = false;
    }
  }

  update(dt, player, events) {
    for (const h of this.hazards) {
      if (h.kind === 'pulse_laser') {
        h.timer = (h.timer + dt) % h.period;
        h.isActive = h.timer < h.activeDuration;
        h.telegraphing = !h.isActive && h.timer > h.period - 0.55;
      } else {
        h.isActive = true;
        h.telegraphing = false;
      }

      if (h.isActive && !player.health.dead && intersects(player, h)) {
        player.applyDamage(h.damage || 18, h.x + h.w * 0.5, events);
      }
    }
  }
}
