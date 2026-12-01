import { intersects } from '../physics/AABB.js';
import { BALANCE_CONFIG } from '../../config/BalanceConfig.js';

export class CheckpointSystem {
  constructor() {
    this.checkpoints = [];
    this.activeCheckpointId = null;
    this.respawnPoint = { x: 64, y: 360 };
  }

  load(list = [], defaultSpawn = { x: 64, y: 360 }, restoredCheckpointId = null) {
    this.checkpoints = list.map((cp) => ({
      ...cp,
      w: cp.w || 34,
      h: cp.h || 54,
      activated: cp.id === restoredCheckpointId
    }));
    this.activeCheckpointId = null;
    this.respawnPoint = { x: defaultSpawn.x, y: defaultSpawn.y };

    if (restoredCheckpointId) {
      const found = this.checkpoints.find((c) => c.id === restoredCheckpointId);
      if (found) {
        this.activeCheckpointId = found.id;
        this.respawnPoint = { x: found.x, y: found.y + found.h - BALANCE_CONFIG.player.height };
      }
    }
  }

  update(player, events) {
    for (const cp of this.checkpoints) {
      if (!cp.activated && intersects(player, cp)) {
        cp.activated = true;
        this.activeCheckpointId = cp.id;
        this.respawnPoint = { x: cp.x, y: cp.y + cp.h - BALANCE_CONFIG.player.height };
        player.health.heal(BALANCE_CONFIG.pickups.checkpointHeal);
        events?.emit('checkpoint:activated', { id: cp.id, x: cp.x, y: cp.y });
      }
    }
  }
}
