export class HealthComponent {
  constructor(maxHp = 100, invulnerabilitySec = 0) {
    this.maxHp = maxHp;
    this.hp = maxHp;
    this.invulnerabilitySec = invulnerabilitySec;
    this.invulnTimer = 0;
    this.hitFlashTimer = 0;
    this.dead = false;
  }

  reset(hp = this.maxHp) {
    this.hp = Math.min(this.maxHp, Math.max(0, hp));
    this.invulnTimer = 0;
    this.hitFlashTimer = 0;
    this.dead = this.hp <= 0;
  }

  update(dt) {
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.hitFlashTimer > 0) this.hitFlashTimer = Math.max(0, this.hitFlashTimer - dt);
  }

  takeDamage(amount, { ignoreInvuln = false } = {}) {
    if (this.dead || amount <= 0) return { applied: false, dealt: 0, killed: false };
    if (!ignoreInvuln && this.invulnTimer > 0) {
      return { applied: false, dealt: 0, killed: false };
    }
    const dealt = Math.min(this.hp, amount);
    this.hp = Math.max(0, this.hp - dealt);
    this.hitFlashTimer = 0.14;
    if (this.invulnerabilitySec > 0) {
      this.invulnTimer = this.invulnerabilitySec;
    }
    if (this.hp <= 0) {
      this.dead = true;
    }
    return { applied: true, dealt, killed: this.dead };
  }

  heal(amount) {
    if (this.dead || amount <= 0) return 0;
    const before = this.hp;
    this.hp = Math.min(this.maxHp, this.hp + amount);
    return this.hp - before;
  }

  get ratio() {
    return this.maxHp > 0 ? this.hp / this.maxHp : 0;
  }
}
