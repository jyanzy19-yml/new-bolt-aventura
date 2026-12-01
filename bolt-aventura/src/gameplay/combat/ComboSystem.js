// Sistema de Combo & Bônus de Cristais (inspirado em Apple Knight 2):
// Eliminações encadeadas dentro de 4.2s elevam o multiplicador (x1 -> x3) e concedem cristais extras.
export class ComboSystem {
  constructor() {
    this.count = 0;
    this.maxCombo = 0;
    this.timer = 0;
    this.windowSec = 4.2;
  }

  reset() {
    this.count = 0;
    this.timer = 0;
  }

  resetLevel() {
    this.count = 0;
    this.maxCombo = 0;
    this.timer = 0;
  }

  get multiplier() {
    if (this.count >= 8) return 3.0;
    if (this.count >= 6) return 2.5;
    if (this.count >= 4) return 2.0;
    if (this.count >= 2) return 1.5;
    return 1.0;
  }

  registerKill(baseReward = 2) {
    this.count++;
    if (this.count > this.maxCombo) this.maxCombo = this.count;
    this.timer = this.windowSec;
    const mult = this.multiplier;
    const bonusCrystals = mult > 1 ? Math.max(1, Math.round(baseReward * (mult - 1))) : 0;
    return { count: this.count, multiplier: mult, bonusCrystals };
  }

  onPlayerHurt() {
    this.count = 0;
    this.timer = 0;
  }

  update(dt) {
    if (this.timer > 0) {
      this.timer = Math.max(0, this.timer - dt);
      if (this.timer <= 0) {
        this.count = 0;
      }
    }
  }
}
