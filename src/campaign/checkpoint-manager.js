import { intersectsAabb } from '../physics/aabb.js';

/** In-memory checkpoint state for a loaded phase; persistence belongs to SaveSystem. */
export class CheckpointManager {
  constructor(phase) {
    this.checkpoints = phase.checkpoints ?? [];
    this.defaultSpawn = { ...phase.playerSpawn };
    this.activeCheckpointId = null;
    this.respawnPoint = { ...this.defaultSpawn };
  }

  update(player) {
    for (const checkpoint of this.checkpoints) {
      if (!intersectsAabb(player, checkpoint)) continue;
      if (this.activeCheckpointId === checkpoint.id) return null;
      this.activeCheckpointId = checkpoint.id;
      this.respawnPoint = { ...checkpoint.respawn };
      return checkpoint;
    }
    return null;
  }

  restoreCheckpoint(checkpointId) {
    const checkpoint = this.checkpoints.find((item) => item.id === checkpointId);
    if (!checkpoint) return false;
    this.activeCheckpointId = checkpoint.id;
    this.respawnPoint = { ...checkpoint.respawn };
    return true;
  }

  getRespawnPoint() {
    return { ...this.respawnPoint };
  }

  reset() {
    this.activeCheckpointId = null;
    this.respawnPoint = { ...this.defaultSpawn };
  }
}
