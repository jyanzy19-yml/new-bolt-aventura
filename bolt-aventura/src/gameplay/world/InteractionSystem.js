import { intersects } from '../physics/AABB.js';

export class InteractionSystem {
  constructor() {
    this.npcs = [];
    this.goalPortal = null;
    this.nearbyInteractable = null;
  }

  load(npcs = [], goalPortal = null) {
    this.npcs = npcs.map((n) => ({
      ...n,
      w: n.w || 34,
      h: n.h || 44,
      interacted: false
    }));
    this.goalPortal = goalPortal ? { ...goalPortal, w: goalPortal.w || 46, h: goalPortal.h || 68, unlocked: goalPortal.unlocked !== false } : null;
    this.nearbyInteractable = null;
  }

  unlockGoal() {
    if (this.goalPortal) this.goalPortal.unlocked = true;
  }

  update(player) {
    this.nearbyInteractable = null;
    const probe = { x: player.x - 16, y: player.y - 8, w: player.w + 32, h: player.h + 16 };
    for (const npc of this.npcs) {
      if (intersects(probe, npc)) {
        this.nearbyInteractable = npc;
        break;
      }
    }
  }

  isTouchingUnlockedGoal(player) {
    if (!this.goalPortal || !this.goalPortal.unlocked) return false;
    return intersects(player, this.goalPortal);
  }
}
