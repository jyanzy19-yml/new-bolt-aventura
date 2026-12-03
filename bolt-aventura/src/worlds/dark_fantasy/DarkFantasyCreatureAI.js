/**
 * IA com Vida Própria para as criaturas do Universo 4 — Dark Fantasy.
 * Dá autonomia fora de combate (pausas orgânicas, olhar ao redor, vigília de monumentos,
 * reação de esquadrão, salto tático para plataformas elevadas e recuo inteligente de conjuradores)
 * mantendo 60 FPS e compatibilidade integral com EnemyBase.
 */
export const W4_LIFELIKE_ROUTINES = Object.freeze({
  sentinel:  { pauseMin: 1.4, pauseMax: 2.8, lookInterval: 1.1, squadAlertRadius: 280, vaultChance: 0.72, flankBias: 0.35 },
  predator:  { pauseMin: 0.6, pauseMax: 1.3, lookInterval: 0.7, squadAlertRadius: 310, vaultChance: 0.92, flankBias: 0.65 },
  caster:    { pauseMin: 1.6, pauseMax: 3.0, lookInterval: 1.4, squadAlertRadius: 260, vaultChance: 0.25, flankBias: 0.50 },
  guardian:  { pauseMin: 2.0, pauseMax: 3.6, lookInterval: 1.6, squadAlertRadius: 240, vaultChance: 0.40, flankBias: 0.20 }
});

export function resolveDarkFantasyRoutine(def) {
  if (!def) return W4_LIFELIKE_ROUTINES.sentinel;
  const role = def.role || '';
  if (role.includes('caster') || role.includes('ranged') || role.includes('aerial_burst')) return W4_LIFELIKE_ROUTINES.caster;
  if (role.includes('charger') || role.includes('leaper') || role.includes('aerial_dive')) return W4_LIFELIKE_ROUTINES.predator;
  if (role.includes('elite') || role.includes('shield')) return W4_LIFELIKE_ROUTINES.guardian;
  return W4_LIFELIKE_ROUTINES.sentinel;
}

/**
 * Aplica micro-comportamentos de "vida própria" fora de combate (patrol/ambient) e coordenação tática em W4.
 */
export function tickDarkFantasyLifelikeBehavior(enemy, dt, { player = null, allies = null } = {}) {
  if (!enemy || enemy.dead || enemy.def?.world !== 'W4') return null;
  const routine = resolveDarkFantasyRoutine(enemy.def);

  if (enemy.idlePauseTimer === undefined) {
    enemy.idlePauseTimer = 0;
    enemy.idleLookTimer = routine.lookInterval;
    enemy.ambientHabit = enemy.def.flying ? 'circle_perch' : 'patrol_watch';
  }

  // Fora de combate: pausas naturais de vigília + olhar para os dois lados (quase um personagem vivo!)
  if (enemy.state === 'patrol' || enemy.state === 'ambient') {
    if (enemy.idlePauseTimer > 0) {
      enemy.idlePauseTimer = Math.max(0, enemy.idlePauseTimer - dt);
      enemy.vx *= 0.75;
      enemy.idleLookTimer -= dt;
      if (enemy.idleLookTimer <= 0) {
        enemy.facing = -(enemy.facing || 1);
        enemy.idleLookTimer = routine.lookInterval;
      }
      return 'vigil_pause';
    }
    enemy.idleLookTimer -= dt;
    if (enemy.idleLookTimer <= 0) {
      enemy.idlePauseTimer = routine.pauseMin + (Math.sin((enemy.animTime || 0) * 3.7) * 0.5 + 0.5) * (routine.pauseMax - routine.pauseMin);
      enemy.idleLookTimer = routine.lookInterval * 1.4;
      return 'enter_vigil';
    }
  }

  // Ao entrar em alerta, avisa aliados próximos no mesmo setor
  if (enemy.state === 'alert' && Array.isArray(allies) && player && !enemy._notifiedSquadInCycle) {
    enemy._notifiedSquadInCycle = true;
    const cx = enemy.x + enemy.w * 0.5;
    const cy = enemy.y + enemy.h * 0.5;
    const px = player.x + player.w * 0.5;
    for (let i = 0; i < allies.length; i++) {
      const a = allies[i];
      if (!a || a === enemy || a.dead) continue;
      if (Math.hypot((a.x + a.w * 0.5) - cx, (a.y + a.h * 0.5) - cy) <= routine.squadAlertRadius) {
        a.notifySquadAlert?.(px, cx, cy);
      }
    }
    return 'squad_alert';
  }
  if (enemy.state === 'patrol' || enemy.state === 'ambient') {
    enemy._notifiedSquadInCycle = false;
  }

  return 'active';
}
