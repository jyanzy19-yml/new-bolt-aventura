import { ENEMY_ARCHETYPES } from './EnemyArchetypes.js';
import { EnemyEntity } from './EnemyBase.js';

const WORLD_EXPANSION_ROSTER = Object.freeze({
  W1: { specialist: 'w1_relay_welder', elite: 'w1_substation_colossus', neutral: 'w1_micro_janitor' },
  W2: { specialist: 'w2_solar_mirrorer', elite: 'w2_golden_anubis', neutral: 'w2_solar_ibis' },
  W3: { specialist: 'w3_alarm_whistler', elite: 'w3_artdeco_enforcer', neutral: 'w3_clockwork_cat' },
  W4: { specialist: 'w4_stone_mimic', elite: 'w4_eclipse_herald', neutral: 'w4_firefly_stag' },
  W5: { specialist: 'w5_banner_bearer', elite: 'w5_sunset_knight', neutral: 'w5_golden_hare' },
  W6: { specialist: 'w6_holo_projector', elite: 'w6_synth_dj', neutral: 'w6_holo_koi' },
  W7: { specialist: 'w7_cryo_engineer', elite: 'w7_nutcracker_titan', neutral: 'w7_snow_fox_bot' }
});

/**
 * Gera encontros temáticos complementares (Especialista, Elite Rara e Neutra Reativa)
 * seguindo a matriz progressiva L1..L5, sempre sobre plataformas sólidas amplas e longe de checkpoints.
 */
export function buildExpandedWorldEnemies(level, baseEnemies = []) {
  if (!level || level.boss || level.level_id === 'TUTORIAL') return [];
  const roster = WORLD_EXPANSION_ROSTER[level.world_id];
  if (!roster) return [];

  const m = /-L(\d)$/.exec(level.level_id || '');
  const stageNum = m ? Number(m[1]) : 1;
  const boundsW = level.bounds?.width || 4000;
  const checkpoints = level.checkpoints || [];

  const wideSolids = (level.solids || []).filter((s) => (
    s.y > 0 &&
    s.w >= 210 &&
    s.x >= 520 &&
    s.x + s.w <= boundsW - 720
  ));
  if (!wideSolids.length) return [];

  const isSafeX = (x) => (
    checkpoints.every((cp) => Math.abs(cp.x - x) > 135) &&
    baseEnemies.every((en) => Math.abs(en.x - x) > 120)
  );

  const pickPlatform = (frac) => {
    const targetIdx = Math.min(wideSolids.length - 1, Math.max(0, Math.floor(wideSolids.length * frac)));
    for (let offset = 0; offset < wideSolids.length; offset++) {
      const cand = wideSolids[(targetIdx + offset) % wideSolids.length];
      const cx = Math.round(cand.x + cand.w * 0.5);
      if (isSafeX(cx)) return { plat: cand, x: cx };
    }
    const fallback = wideSolids[targetIdx];
    return { plat: fallback, x: Math.round(fallback.x + fallback.w * 0.5) };
  };

  const spawned = [];
  const addByArchetype = (archetypeId, frac, suffix) => {
    const def = ENEMY_ARCHETYPES[archetypeId];
    if (!def) return;
    const spot = pickPlatform(frac);
    const y = def.flying ? Math.max(90, spot.plat.y - 115) : spot.plat.y - def.h;
    spawned.push(new EnemyEntity({
      id: `exp_${level.level_id}_${suffix}`,
      archetypeId,
      x: spot.x,
      y,
      patrolWidth: Math.min(180, Math.max(80, spot.plat.w - 80))
    }));
  };

  // Matriz progressiva:
  // L1, L2, L4: Criatura Neutra/Pacífica Reativa dando vida ao ecossistema
  if (stageNum === 1 || stageNum === 2 || stageNum === 4) {
    addByArchetype(roster.neutral, 0.22, 'neutral');
  }
  // L3, L4, L5: Especialista Tático (Suporte/Emboscada)
  if (stageNum >= 3 && stageNum <= 5) {
    addByArchetype(roster.specialist, 0.54, 'specialist');
  }
  // L4, L5: Unidade Elite Rara
  if (stageNum === 4 || stageNum === 5) {
    addByArchetype(roster.elite, 0.80, 'elite');
  }

  if (level.world_id === 'W4') {
    const stageRosters = {
      1: ['w4_headless_knight', 'w4_ancestral_werewolf', 'w4_briar_scarecrow'],
      2: ['w4_basilisk', 'w4_bridge_troll', 'w4_ancestral_werewolf'],
      3: ['w4_mountain_harpie', 'w4_royal_gargoyle', 'w4_cursed_skeleton'],
      4: ['w4_headless_knight', 'w4_bridge_troll', 'w4_glass_inquisitor'],
      5: ['w4_basilisk', 'w4_royal_gargoyle', 'w4_obsidian_golem']
    };
    const picks = stageRosters[stageNum] || stageRosters[1];
    addByArchetype(picks[0], 0.34, 'df_exp_a');
    addByArchetype(picks[1], 0.62, 'df_exp_b');
    addByArchetype(picks[2], 0.86, 'df_exp_c');
  }
  return spawned;
}
