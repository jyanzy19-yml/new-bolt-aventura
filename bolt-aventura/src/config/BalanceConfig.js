// Centralized balance & tuning configuration for BOLT · AVENTURA.
// All gameplay numbers live here so balancing never drifts across modules.
// NOTE: Dash parameters are protected under ADR-001-DASH; do not alter without regression tests.
export const BALANCE_CONFIG = Object.freeze({
  player: Object.freeze({
    width: 34,
    height: 48,
    maxHp: 100,
    maxRunSpeed: 285,
    groundAccel: 2200,
    groundDecel: 2600,
    airAccel: 1450,
    airDecel: 720,
    gravity: 1480,
    maxFallSpeed: 760,
    jumpSpeed: 540,
    doubleJumpSpeed: 495,
    variableJumpCutMultiplier: 0.48,
    coyoteTimeSec: 0.11,
    jumpBufferSec: 0.12,
    // ADR-001 Approved Dash
    dashSpeed: 640,
    dashDurationSec: 0.17,
    dashCooldownSec: 0.62,
    dashBufferSec: 0.12,
    // Recovery
    invulnerabilitySec: 1.0,
    hurtKnockbackX: 210,
    hurtKnockbackY: -260,
    hurtStunSec: 0.22
  }),

  weapons: Object.freeze({
    pistol: Object.freeze({
      cooldown: 0.21,
      damage: 20,
      speed: 620,
      range: 460,
      radius: 5
    }),
    triple: Object.freeze({
      cooldown: 0.44,
      damage: 13,
      speed: 520,
      range: 280,
      spreadDeg: [-14, 0, 14],
      radius: 4.5
    }),
    laser: Object.freeze({
      cooldown: 0.68,
      damage: 34,
      range: 540,
      beamDuration: 0.14
    })
  }),

  combat: Object.freeze({
    shieldFrontDamageScale: 0.35,
    shieldFrontMinDamage: 3,
    bossVulnerableMultiplier: 1.4,
    bossArmorBreakMultiplier: 1.05,
    bossNormalMultiplier: 0.85,
    bossContactDamage: 20,
    bossPhase2Threshold: 0.62,
    bossPhase3Threshold: 0.30,
    hitStopKillSec: 0.04,
    hitStopBossPhaseSec: 0.065
  }),

  ranks: Object.freeze({
    sScoreMin: 4,
    aScoreMin: 2,
    parTimeGraceRatio: 1.4,
    lowDamageThreshold: 20,
    midDamageThreshold: 55
  }),

  pickups: Object.freeze({
    checkpointHeal: 35,
    defaultHeal: 35
  })
});
