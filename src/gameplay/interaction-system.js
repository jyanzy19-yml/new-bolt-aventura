import { intersectsAabb } from '../physics/aabb.js';

/** Proximity/overlap interaction dispatcher. Content callbacks belong to the owning game systems. */
export class InteractionSystem {
  constructor(interactables = []) {
    this.interactables = interactables;
    this.usedIds = new Set();
  }
  update(actor, input) {
    if (!input.wasPressed('interact')) return null;
    input.consumePressed('interact');
    for (const item of this.interactables) {
      if (this.usedIds.has(item.id) || !intersectsAabb(actor, item)) continue;
      if (item.once !== false) this.usedIds.add(item.id);
      return item;
    }
    return null;
  }
  reset() { this.usedIds.clear(); }
}
