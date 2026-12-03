import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from './constants.js';

const BASE_LOGICAL_ASPECT = LOGICAL_WIDTH / LOGICAL_HEIGHT;

export class Camera2D {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.width = LOGICAL_WIDTH;
    this.height = LOGICAL_HEIGHT;
    this.bounds = { width: 2400, height: 640 };
    this.lookAheadX = 0;
    this.lookAheadY = 0;
    this.deadZoneX = 38;
    this.deadZoneY = 18;
    this.bossArenaLock = null;
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.shakeOffsetX = 0;
    this.shakeOffsetY = 0;

    // Aproximação moderada estilo Referência (Image 2), compensada automaticamente em telas ultrawide Android (20:9)
    this.baseZoom = 1.12;
    this._viewportAspect = BASE_LOGICAL_ASPECT;
    this.zoom = this.baseZoom;
    this._targetZoom = this.baseZoom;
    this._focusTimer = 0;
  }

  setViewportAspect(aspect) {
    if (!Number.isFinite(aspect) || aspect <= 0) return;
    this._viewportAspect = aspect;
    // Em telas ultrawide (ex: 20:9 = 2.22), o preenchimento fullscreen (cover) já aproxima a altura naturalmente;
    // compensa o zoom para manter enquadramento equilibrado sem aproximação excessiva em nenhuma resolução.
    const coverFactor = Math.max(1.0, aspect / BASE_LOGICAL_ASPECT);
    this.baseZoom = Math.max(1.0, Math.min(1.16, 1.16 / coverFactor));
    if (this._focusTimer <= 0) {
      this._targetZoom = this.bossArenaLock ? 1.0 : this.baseZoom;
      this.zoom = this._targetZoom;
    }
  }

  setBounds(width, height) {
    this.bounds.width = Math.max(this.width, width);
    this.bounds.height = Math.max(this.height, height);
    this.bossArenaLock = null;
  }

  setBossArenaLock(arena) {
    this.bossArenaLock = arena ? { ...arena } : null;
    if (this._focusTimer <= 0) {
      this._targetZoom = this.bossArenaLock ? 1.0 : this.baseZoom;
    }
  }

  snapTo(target) {
    if (this.bossArenaLock) {
      const midX = (this.bossArenaLock.minX + this.bossArenaLock.maxX) * 0.5 - this.width * 0.5;
      this.x = this._clamp(midX, 0, Math.max(0, this.bounds.width - this.width));
      this.y = this._clamp(this.bounds.height - this.height, 0, Math.max(0, this.bounds.height - this.height));
      this._targetZoom = 1.0;
      this.zoom = 1.0;
      return;
    }
    const cx = target.x + target.w * 0.5 - this.width * 0.5;
    // Enquadramento ligeiramente mais elevado (BOLT e NEXO em destaque, plataformas e céu amplamente visíveis)
    const cy = target.y + target.h * 0.5 - this.height * 0.61;
    this.x = this._clamp(cx, 0, Math.max(0, this.bounds.width - this.width));
    this.y = this._clamp(cy, 0, Math.max(0, this.bounds.height - this.height));
    this._targetZoom = this.baseZoom;
    this.zoom = this.baseZoom;
  }

  triggerCinematicFocus({ duration = 1.4, zoom = 1.22 } = {}) {
    this._focusTimer = Math.max(this._focusTimer, duration);
    const restZoom = this.bossArenaLock ? 1.0 : this.baseZoom;
    this._targetZoom = Math.max(restZoom, Math.min(1.26, zoom));
  }

  shake(intensity = 6, duration = 0.18) {
    this.shakeIntensity = Math.min(14, Math.max(this.shakeIntensity, intensity));
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  update(target, dt) {
    let targetX;
    let targetY;

    if (this.bossArenaLock) {
      const arenaCenter = (this.bossArenaLock.minX + this.bossArenaLock.maxX) * 0.5;
      const playerCenter = target.x + target.w * 0.5;
      const focusX = arenaCenter * 0.65 + playerCenter * 0.35;
      targetX = focusX - this.width * 0.5;
      targetY = Number.isFinite(this.bossArenaLock.floorY) ? Math.max(0, this.bossArenaLock.floorY - this.height + 150) : Math.max(0, this.bounds.height - this.height);
    } else {
      const desiredLook = (target.facing || 1) * 76;
      this.lookAheadX += (desiredLook - this.lookAheadX) * Math.min(1, dt * 6.4);

      const desiredLookY = target.vy > 210 ? 78 : (target.vy < -145 ? -54 : 0);
      this.lookAheadY += (desiredLookY - this.lookAheadY) * Math.min(1, dt * 4.5);

      const desiredX = target.x + target.w * 0.5 + this.lookAheadX - this.width * 0.5;
      const desiredY = target.y + target.h * 0.5 + this.lookAheadY - this.height * 0.61;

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
    const lerpY = 1 - Math.exp(-8.2 * dt);

    this.x += (targetX - this.x) * lerpX;
    this.y += (targetY - this.y) * lerpY;

    this.x = this._clamp(this.x, 0, Math.max(0, this.bounds.width - this.width));
    this.y = this._clamp(this.y, 0, Math.max(0, this.bounds.height - this.height));

    const restZoom = this.bossArenaLock ? 1.0 : this.baseZoom;
    if (this._focusTimer > 0) {
      this._focusTimer = Math.max(0, this._focusTimer - dt);
      if (this._focusTimer === 0) this._targetZoom = restZoom;
    } else {
      this._targetZoom = restZoom;
    }
    this.zoom += (this._targetZoom - this.zoom) * Math.min(1, dt * 5.5);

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

  isVisible(x, y, w, h, margin = 120) {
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
