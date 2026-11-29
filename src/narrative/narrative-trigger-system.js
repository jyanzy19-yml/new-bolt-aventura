import { intersectsAabb } from '../physics/aabb.js';

/** One-shot event triggers; dialogue/cutscene content is handled by a separate narrative layer. */
export class NarrativeTriggerSystem {
  constructor(triggers = []) {
    this.triggers = triggers;
    this.firedIds = new Set();
  }
  update(actor) {
    for (const trigger of this.triggers) {
      if (this.firedIds.has(trigger.id) || !intersectsAabb(actor, trigger)) continue;
      this.firedIds.add(trigger.id);
      return trigger;
    }
    return null;
  }
  markFired(id) { if (this.triggers.some((trigger) => trigger.id === id)) this.firedIds.add(id); }
  reset() { this.firedIds.clear(); }
}
