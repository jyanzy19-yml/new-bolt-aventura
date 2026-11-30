import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from './constants.js';

export class Camera2D {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.width = LOGICAL_WIDTH;
    this.height = LOGICAL_HEIGHT;
    this.bounds = { width: 2400, height: 640 };
    this.lookAheadX = 0;
    this.deadZoneX = 44;
    this.deadZoneY = 30;
    this.bossArenaLock = null;
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.shakeOffsetX = 0;
    this.shakeOffsetY = 0;
  }

  setBounds(width, height) {
    this.bounds.width = Math.max(this.width, width);
    this.bounds.height = Math.max(this.height, height);
    this.bossArenaLock = null;
  }

  setBossArenaLock(arena) {
    this.bossArenaLock = arena ? { ...arena } : null;
  }

  snapTo(target) {
    if (this.bossArenaLock) {
      const midX = (this.bossArenaLock.minX + this.bossArenaLock.maxX) * 0.5 - this.width * 0.5;
      this.x = this._clamp(midX, 0, Math.max(0, this.bounds.width - this.width));
      this.y = this._clamp(this.bounds.height - this.height, 0, Math.max(0, this.bounds.height - this.height));
      return;
    }
    const cx = target.x + target.w * 0.5 - this.width * 0.5;
    const cy = target.y + target.h * 0.5 - this.height * 0.55;
    this.x = this._clamp(cx, 0, Math.max(0, this.bounds.width - this.width));
    this.y = this._clamp(cy, 0, Math.max(0, this.bounds.height - this.height));
  }

  shake(intensity = 6, duration = 0.18) {
    this.shakeIntensity = Math.min(14, Math.max(this.shakeIntensity, intensity));
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  update(target, dt) {
    let targetX;
    let targetY;

    if (this.bossArenaLock) {
      // Frame the whole boss arena smoothly with subtle bias toward BOLT so attacks never hide offscreen
      const arenaCenter = (this.bossArenaLock.minX + this.bossArenaLock.maxX) * 0.5;
      const playerCenter = target.x + target.w * 0.5;
      const focusX = arenaCenter * 0.65 + playerCenter * 0.35;
      targetX = focusX - this.width * 0.5;
      targetY = Math.max(0, this.bounds.height - this.height);
    } else {
      const desiredLook = (target.facing || 1) * 82;
      this.lookAheadX += (desiredLook - this.lookAheadX) * Math.min(1, dt * 6.2);

      const desiredX = target.x + target.w * 0.5 + this.lookAheadX - this.width * 0.5;
      const desiredY = target.y + target.h * 0.5 - this.height * 0.56;

      // Dead zone avoids jitter on small micro-movements
      const deltaX = desiredX - this.x;
      const deltaY = desiredY - this.y;
      targetX = Math.abs(deltaX) > this.deadZoneX
        ? desiredX - Math.sign(deltaX) * this.deadZoneX
        : this.x;
      targetY = Math.abs(deltaY) > this.deadZoneY
        ? desiredY - Math.sign(deltaY) * this.deadZoneY
        : this.y;
    }

    const lerpX = 1 - Math.exp(-8.5 * dt);
    const lerpY = 1 - Math.exp(-6.5 * dt);

    this.x += (targetX - this.x) * lerpX;
    this.y += (targetY - this.y) * lerpY;

    this.x = this._clamp(this.x, 0, Math.max(0, this.bounds.width - this.width));
    this.y = this._clamp(this.y, 0, Math.max(0, this.bounds.height - this.height));

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
      const decay = this.shakeTime > 0 ? this.shakeIntensity : 0;
      this.shakeOffsetX = (Math.random() * 2 - 1) * decay;
      this.shakeOffsetY = (Math.random() * 2 - 1) * decay;
    } else {
      this.shakeIntensity = 0;
      this.shakeOffsetX = 0;
      this.shakeOffsetY = 0;
    }
  }

  isVisible(x, y, w, h, margin = 110) {
    return (
      x + w >= this.x - margin &&
      x <= this.x + this.width + margin &&
      y + h >= this.y - margin &&
      y <= this.y + this.height + margin
    );
  }

  _clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
}
