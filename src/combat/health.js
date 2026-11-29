/** Reusable health domain; presentation and damage sources stay outside this component. */
export class HealthComponent {
  constructor(maxHealth = 1) {
    if (!Number.isInteger(maxHealth) || maxHealth < 1) throw new RangeError('maxHealth must be a positive integer.');
    this.maxHealth = maxHealth;
    this.currentHealth = maxHealth;
  }
  get depleted() { return this.currentHealth <= 0; }
  applyDamage(amount) {
    if (!Number.isInteger(amount) || amount <= 0 || this.depleted) return false;
    this.currentHealth = Math.max(0, this.currentHealth - amount);
    return true;
  }
  restoreFull() {
    this.currentHealth = this.maxHealth;
    return this.currentHealth;
  }
}
