import { intersects, clamp } from './AABB.js';

export class PhysicsWorld {
  constructor(bounds = { width: 2400, height: 640 }) {
    this.bounds = { width: bounds.width, height: bounds.height };
    this.solids = [];
    this.oneWayPlatforms = [];
    this.movingPlatforms = [];
    this.energyGates = [];
    this.specialPlatforms = [];
    this.lockedDoors = [];
    this._activeSolids = [];
    this._solidsDirty = true;
  }

  loadGeometry({
    solids = [],
    oneWay = [],
    moving = [],
    energyGates = [],
    specialPlatforms = [],
    lockedDoors = [],
    bounds
  }) {
    if (bounds) {
      this.bounds = { width: bounds.width, height: bounds.height };
    }
    this.solids = solids.map((s) => ({ ...s, type: 'solid' }));
    this.oneWayPlatforms = oneWay.map((p) => ({ ...p, type: 'oneway' }));
    this.movingPlatforms = moving.map((m) => ({
      ...m,
      type: 'moving',
      startX: m.x,
      startY: m.y,
      dx: 0,
      dy: 0,
      phase: m.phase || 0,
      _initSpeed: m.speed || 1.6,
      _initPhase: m.phase || 0
    }));
    this.energyGates = energyGates.map((g) => ({
      ...g,
      type: 'gate',
      timer: g.offset || 0,
      period: g.period || 4.0,
      openDuration: g.openDuration || 1.8,
      isOpen: false,
      telegraphing: false
    }));
    this.specialPlatforms = specialPlatforms.map((sp, idx) => {
      const respawnDuration = sp.respawnDuration || 2.6;
      const period = sp.period || 3.8;
      const solidDuration = sp.solidDuration || 2.1;
      const offset = sp.offset || 0;
      return {
        id: sp.id || `sp_${idx}`,
        ...sp,
        kind: sp.kind || 'crumbling',
        state: 'solid',
        stateTimer: 0,
        shakeDuration: sp.shakeDuration || 0.55,
        respawnDuration,
        timer: offset,
        period,
        solidDuration,
        isSolid: true,
        telegraphing: false,
        bounceAnim: 0,
        _initSurfaceSpeed: sp.surfaceSpeed,
        _initRespawnDuration: respawnDuration,
        _initPeriod: period,
        _initSolidDuration: solidDuration,
        _initLaunchSpeed: sp.launchSpeed,
        _initFrictionScale: sp.frictionScale,
        _initOffset: offset
      };
    });
    this.lockedDoors = lockedDoors.map((d, idx) => ({
      id: d.id || `door_${idx}`,
      ...d,
      type: 'locked_door',
      unlocked: false
    }));
    this._solidsDirty = true;
    this._rebuildActiveSolids();
  }

  resetTransientGeometry() {
    for (const m of this.movingPlatforms) {
      m.x = m.startX;
      m.y = m.startY;
      m.dx = 0;
      m.dy = 0;
      m.phase = m._initPhase ?? 0;
      m.speed = m._initSpeed ?? (m.speed || 1.6);
    }
    for (const sp of this.specialPlatforms) {
      sp.state = 'solid';
      sp.stateTimer = 0;
      sp.isSolid = true;
      sp.telegraphing = false;
      sp.bounceAnim = 0;
      sp.timer = sp._initOffset ?? 0;
      sp.respawnDuration = sp._initRespawnDuration ?? sp.respawnDuration;
      sp.period = sp._initPeriod ?? sp.period;
      sp.solidDuration = sp._initSolidDuration ?? sp.solidDuration;
      if (sp._initSurfaceSpeed !== undefined) sp.surfaceSpeed = sp._initSurfaceSpeed;
      if (sp._initLaunchSpeed !== undefined) sp.launchSpeed = sp._initLaunchSpeed;
      if (sp._initFrictionScale !== undefined) sp.frictionScale = sp._initFrictionScale;
    }
  }

  unlockDoorsByKey(keyId, events = null) {
    let unlockedCount = 0;
    for (const door of this.lockedDoors) {
      if (!door.unlocked && door.keyId === keyId) {
        door.unlocked = true;
        unlockedCount++;
        this._solidsDirty = true;
        events?.emit('door:unlocked', { door });
      }
    }
    if (unlockedCount > 0) this._rebuildActiveSolids();
    return unlockedCount;
  }

  update(dt, events = null) {
    for (const m of this.movingPlatforms) {
      const prevX = m.x;
      const prevY = m.y;
      m.phase += dt * (m.speed || 1.6);
      const t = (Math.sin(m.phase) + 1) * 0.5;
      m.x = m.startX + (m.rangeX || 0) * t;
      m.y = m.startY + (m.rangeY || 0) * t;
      m.dx = m.x - prevX;
      m.dy = m.y - prevY;
    }

    for (const g of this.energyGates) {
      const prevOpen = g.isOpen;
      g.timer = (g.timer + dt) % g.period;
      const closeStart = g.openDuration;
      g.isOpen = g.timer < closeStart;
      g.telegraphing =
        (!g.isOpen && g.timer > g.period - 0.5) ||
        (g.isOpen && g.timer > closeStart - 0.45);
      if (g.isOpen !== prevOpen) this._solidsDirty = true;
    }

    for (const sp of this.specialPlatforms) {
      if (sp.bounceAnim > 0) sp.bounceAnim = Math.max(0, sp.bounceAnim - dt * 5);

      if (sp.kind === 'crumbling') {
        if (sp.state === 'shaking') {
          sp.stateTimer -= dt;
          if (sp.stateTimer <= 0) {
            sp.state = 'broken';
            sp.isSolid = false;
            sp.stateTimer = sp.respawnDuration;
            events?.emit('platform:crumble', { x: sp.x + sp.w * 0.5, y: sp.y + sp.h * 0.5 });
          }
        } else if (sp.state === 'broken') {
          sp.stateTimer -= dt;
          if (sp.stateTimer <= 0) {
            sp.state = 'solid';
            sp.isSolid = true;
          }
        } else {
          sp.isSolid = true;
        }
      } else if (sp.kind === 'phasing') {
        sp.timer = (sp.timer + dt) % sp.period;
        sp.isSolid = sp.timer < sp.solidDuration;
        sp.telegraphing =
          (sp.isSolid && sp.timer > sp.solidDuration - 0.6) ||
          (!sp.isSolid && sp.timer > sp.period - 0.55);
      } else {
        sp.isSolid = true;
      }
    }

    if (this._solidsDirty) {
      this._rebuildActiveSolids();
    }
  }

  _rebuildActiveSolids() {
    this._activeSolids.length = 0;
    for (let i = 0; i < this.solids.length; i++) {
      this._activeSolids.push(this.solids[i]);
    }
    for (let i = 0; i < this.energyGates.length; i++) {
      if (!this.energyGates[i].isOpen) this._activeSolids.push(this.energyGates[i]);
    }
    for (let i = 0; i < this.lockedDoors.length; i++) {
      if (!this.lockedDoors[i].unlocked) this._activeSolids.push(this.lockedDoors[i]);
    }
    this._solidsDirty = false;
  }

  getActiveSolids() {
    if (this._solidsDirty) this._rebuildActiveSolids();
    return this._activeSolids;
  }

  moveAndCollide(entity, dt, events = null) {
    if (entity.ridingPlatform) {
      entity.x += entity.ridingPlatform.dx;
      entity.y += entity.ridingPlatform.dy;
    }

    const totalDx = entity.vx * dt;
    const totalDy = entity.vy * dt;
    const maxStep = 14;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(totalDx), Math.abs(totalDy)) / maxStep));
    const stepDx = totalDx / steps;
    const stepDy = totalDy / steps;

    entity.onGround = false;
    entity.onWallLeft = false;
    entity.onWallRight = false;
    entity.wallJumpableLeft = false;
    entity.wallJumpableRight = false;
    entity.hitCeiling = false;
    entity.ridingPlatform = null;
    entity.surfaceFriction = 1.0;
    entity.surfaceConveyorVx = 0;
    entity.triggeredBounce = 0;

    const solids = this.getActiveSolids();

    // Unstick guard: if a timed energy gate closes while entity overlaps it, push cleanly to nearest free side
    for (let i = 0; i < this.energyGates.length; i++) {
      const gate = this.energyGates[i];
      if (!gate.isOpen && intersects(entity, gate)) {
        const entityCenter = entity.x + entity.w * 0.5;
        const gateCenter = gate.x + gate.w * 0.5;
        if (entityCenter < gateCenter) {
          entity.x = gate.x - entity.w - 1;
        } else {
          entity.x = gate.x + gate.w + 1;
        }
        entity.vx = 0;
      }
    }

    for (let s = 0; s < steps; s++) {
      entity.x += stepDx;
      if (entity.x < 0) {
        entity.x = 0;
        entity.vx = 0;
        entity.onWallLeft = true;
      } else if (entity.x + entity.w > this.bounds.width) {
        entity.x = this.bounds.width - entity.w;
        entity.vx = 0;
        entity.onWallRight = true;
      }

      for (let i = 0; i < solids.length; i++) {
        const box = solids[i];
        if (intersects(entity, box)) {
          const isWallEligible = box.type === 'solid' && box.wallJumpable !== false && box.h >= 64;
          if (stepDx > 0) {
            entity.x = box.x - entity.w;
            entity.onWallRight = true;
            if (isWallEligible) entity.wallJumpableRight = true;
          } else if (stepDx < 0) {
            entity.x = box.x + box.w;
            entity.onWallLeft = true;
            if (isWallEligible) entity.wallJumpableLeft = true;
          }
          entity.vx = 0;
        }
      }

      const prevBottom = entity.y + entity.h;
      entity.y += stepDy;

      for (let i = 0; i < solids.length; i++) {
        const box = solids[i];
        if (intersects(entity, box)) {
          if (stepDy >= 0) {
            entity.y = box.y - entity.h;
            entity.vy = 0;
            entity.onGround = true;
          } else {
            // Ceiling corner nudge (<= 6px): preserva o impulso vertical ao raspar na quina de uma plataforma no touch
            const cornerTolerance = 6;
            const leftOverlap = (entity.x + entity.w) - box.x;
            const rightOverlap = (box.x + box.w) - entity.x;
            let nudged = false;
            if (leftOverlap > 0 && leftOverlap <= cornerTolerance && box.x - entity.w >= 0) {
              const probe = { x: box.x - entity.w - 0.5, y: entity.y, w: entity.w, h: entity.h };
              if (!this._overlapsAnySolid(probe, solids, box)) {
                entity.x = probe.x;
                nudged = true;
              }
            } else if (rightOverlap > 0 && rightOverlap <= cornerTolerance && box.x + box.w + entity.w <= this.bounds.width) {
              const probe = { x: box.x + box.w + 0.5, y: entity.y, w: entity.w, h: entity.h };
              if (!this._overlapsAnySolid(probe, solids, box)) {
                entity.x = probe.x;
                nudged = true;
              }
            }
            if (!nudged) {
              entity.y = box.y + box.h;
              entity.vy = 0;
              entity.hitCeiling = true;
            }
          }
        }
      }

      if (stepDy >= 0) {
        for (let i = 0; i < this.oneWayPlatforms.length; i++) {
          const p = this.oneWayPlatforms[i];
          if (
            prevBottom <= p.y + 7 &&
            entity.y + entity.h >= p.y &&
            entity.x + entity.w > p.x + 2 &&
            entity.x < p.x + p.w - 2
          ) {
            entity.y = p.y - entity.h;
            entity.vy = 0;
            entity.onGround = true;
          }
        }
      }

      if (stepDy >= 0) {
        for (let i = 0; i < this.specialPlatforms.length; i++) {
          const sp = this.specialPlatforms[i];
          if (!sp.isSolid) continue;
          if (
            prevBottom <= sp.y + 8 &&
            entity.y + entity.h >= sp.y &&
            entity.x + entity.w > sp.x + 2 &&
            entity.x < sp.x + sp.w - 2
          ) {
            entity.y = sp.y - entity.h;
            if (sp.kind === 'bounce') {
              const launch = sp.launchSpeed || 700;
              entity.vy = -launch;
              entity.onGround = false;
              entity.triggeredBounce = launch;
              sp.bounceAnim = 1;
              events?.emit('platform:bounce', { x: sp.x + sp.w * 0.5, y: sp.y });
              break;
            } else {
              entity.vy = 0;
              entity.onGround = true;
              if (sp.kind === 'crumbling' && sp.state === 'solid') {
                sp.state = 'shaking';
                sp.stateTimer = sp.shakeDuration;
                events?.emit('platform:crumbleStart', { x: sp.x + sp.w * 0.5, y: sp.y });
              } else if (sp.kind === 'conveyor') {
                entity.surfaceConveyorVx = sp.surfaceSpeed || 125;
              } else if (sp.kind === 'ice') {
                entity.surfaceFriction = sp.frictionScale || 0.22;
              }
            }
          }
        }
      }

      if (stepDy >= 0 && !entity.triggeredBounce) {
        for (let i = 0; i < this.movingPlatforms.length; i++) {
          const m = this.movingPlatforms[i];
          if (
            prevBottom <= m.y + 10 + Math.abs(m.dy) &&
            entity.y + entity.h >= m.y &&
            entity.x + entity.w > m.x + 2 &&
            entity.x < m.x + m.w - 2
          ) {
            entity.y = m.y - entity.h;
            entity.vy = 0;
            entity.onGround = true;
            entity.ridingPlatform = m;
          }
        }
      }
    }

    entity.x = clamp(entity.x, 0, Math.max(0, this.bounds.width - entity.w));

    // Probe de contato lateral (2px) para estabilidade do Wall Slide / Wall Jump sem ativações acidentais
    if (!entity.onGround) {
      const probeY = entity.y + 6;
      const probeH = Math.max(12, entity.h - 12);
      for (let i = 0; i < solids.length; i++) {
        const box = solids[i];
        if (box.type !== 'solid' || box.wallJumpable === false || box.h < 64) continue;
        if (probeY + probeH > box.y && probeY < box.y + box.h) {
          if (Math.abs((entity.x + entity.w) - box.x) <= 2.5) {
            entity.onWallRight = true;
            entity.wallJumpableRight = true;
          } else if (Math.abs(entity.x - (box.x + box.w)) <= 2.5) {
            entity.onWallLeft = true;
            entity.wallJumpableLeft = true;
          }
        }
      }
    }
  }

  _overlapsAnySolid(rect, solids, ignoreBox = null) {
    for (let i = 0; i < solids.length; i++) {
      const s = solids[i];
      if (s === ignoreBox) continue;
      if (intersects(rect, s)) return true;
    }
    return false;
  }
}
