// 10 personalidades comportamentais distintas cobrindo todas as 56 famílias de inimigos.
export const ENEMY_AI_PERSONALITIES = Object.freeze({
  aggressive: {
    id: 'aggressive',
    label: 'Agressivo',
    alertSec: 0.16,
    investigateSec: 1.6,
    retreatRange: 0,
    pursueSpeedScale: 1.15,
    recoverScale: 0.9,
    canObserve: false,
    canDefend: false
  },
  defensive: {
    id: 'defensive',
    label: 'Defensivo / Blindado',
    alertSec: 0.24,
    investigateSec: 1.1,
    retreatRange: 0,
    pursueSpeedScale: 0.88,
    recoverScale: 1.15,
    canObserve: true,
    canDefend: true
  },
  evasive: {
    id: 'evasive',
    label: 'Rápido e Evasivo',
    alertSec: 0.14,
    investigateSec: 1.4,
    retreatRange: 115,
    pursueSpeedScale: 1.12,
    recoverScale: 0.85,
    canObserve: false,
    canDefend: false
  },
  ranged_kiter: {
    id: 'ranged_kiter',
    label: 'Especialista à Distância',
    alertSec: 0.22,
    investigateSec: 1.8,
    retreatRange: 135,
    pursueSpeedScale: 0.95,
    recoverScale: 1.0,
    canObserve: true,
    canDefend: false
  },
  space_controller: {
    id: 'space_controller',
    label: 'Controle de Espaço',
    alertSec: 0.25,
    investigateSec: 0.9,
    retreatRange: 0,
    pursueSpeedScale: 0.0,
    recoverScale: 1.05,
    canObserve: false,
    canDefend: false
  },
  heavy_juggernaut: {
    id: 'heavy_juggernaut',
    label: 'Lento e Resistente',
    alertSec: 0.28,
    investigateSec: 1.0,
    retreatRange: 0,
    pursueSpeedScale: 0.82,
    recoverScale: 1.2,
    canObserve: true,
    canDefend: true
  },
  scout_investigator: {
    id: 'scout_investigator',
    label: 'Explorador / Vigia',
    alertSec: 0.18,
    investigateSec: 2.3,
    retreatRange: 95,
    pursueSpeedScale: 1.08,
    recoverScale: 0.95,
    canObserve: false,
    canDefend: false
  },
  support_specialist: {
    id: 'support_specialist',
    label: 'Especialista Tático / Suporte',
    alertSec: 0.20,
    investigateSec: 1.5,
    retreatRange: 130,
    pursueSpeedScale: 0.92,
    recoverScale: 0.95,
    canObserve: true,
    canDefend: false
  },
  elite_commander: {
    id: 'elite_commander',
    label: 'Elite Territorial',
    alertSec: 0.26,
    investigateSec: 2.0,
    retreatRange: 0,
    pursueSpeedScale: 1.04,
    recoverScale: 1.1,
    canObserve: true,
    canDefend: true
  },
  neutral_reactive: {
    id: 'neutral_reactive',
    label: 'Neutra / Pacífica Reativa',
    alertSec: 0.12,
    investigateSec: 0.6,
    retreatRange: 165,
    pursueSpeedScale: 0.0,
    recoverScale: 1.0,
    canObserve: true,
    canDefend: false
  }
});

export function getEnemyPersonality(def) {
  if (!def) return ENEMY_AI_PERSONALITIES.scout_investigator;
  if (def.passive || def.role === 'neutral_ambient') return ENEMY_AI_PERSONALITIES.neutral_reactive;
  if (def.role === 'elite_vanguard' || def.tier === 'elite') return ENEMY_AI_PERSONALITIES.elite_commander;
  if (def.role === 'specialist_support') return ENEMY_AI_PERSONALITIES.support_specialist;
  if (def.role === 'specialist_ambush') return ENEMY_AI_PERSONALITIES.aggressive;
  if (def.role === 'shield_guard') return def.hp >= 100 ? ENEMY_AI_PERSONALITIES.heavy_juggernaut : ENEMY_AI_PERSONALITIES.defensive;
  if (def.role === 'mortar_turret') return ENEMY_AI_PERSONALITIES.space_controller;
  if (def.role === 'charger' || def.role === 'leaper') return ENEMY_AI_PERSONALITIES.aggressive;
  if (def.role === 'blink_caster') return ENEMY_AI_PERSONALITIES.evasive;
  if (def.role === 'aerial_burst' || def.role === 'aerial_strafe') return ENEMY_AI_PERSONALITIES.ranged_kiter;
  if (def.role === 'aerial_dive') return ENEMY_AI_PERSONALITIES.aggressive;
  return ENEMY_AI_PERSONALITIES.scout_investigator;
}
