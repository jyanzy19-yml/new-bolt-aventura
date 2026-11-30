// Coordenador leve de encontros multi-inimigo para leitura justa em mobile paisagem.
// Limita rajadas simultâneas de projéteis inimigos e aplica defasagem rítmica sem reduzir a IA individual.
export class EncounterCoordinator {
  constructor({ maxSimultaneous = 2, staggerSec = 0.32 } = {}) {
    this.maxSimultaneous = maxSimultaneous;
    this.staggerSec = staggerSec;
    this._activeTokens = new Map(); // enemyId -> remainingSec
    this._globalStagger = 0;
  }

  reset() {
    this._activeTokens.clear();
    this._globalStagger = 0;
  }

  update(dt) {
    if (this._globalStagger > 0) {
      this._globalStagger = Math.max(0, this._globalStagger - dt);
    }
    for (const [id, rem] of this._activeTokens.entries()) {
      const next = rem - dt;
      if (next <= 0) this._activeTokens.delete(id);
      else this._activeTokens.set(id, next);
    }
  }

  requestAttackSlot(enemyId, durationSec = 0.75) {
    if (!enemyId) return true;
    if (this._activeTokens.has(enemyId)) return true;
    if (this._globalStagger > 0) return false;
    if (this._activeTokens.size >= this.maxSimultaneous) return false;
    this._activeTokens.set(enemyId, Math.max(0.25, durationSec));
    this._globalStagger = this.staggerSec;
    return true;
  }

  releaseSlot(enemyId) {
    if (enemyId) this._activeTokens.delete(enemyId);
  }
}
