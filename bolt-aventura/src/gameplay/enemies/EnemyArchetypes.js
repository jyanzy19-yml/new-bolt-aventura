// 56 distinct enemy families (8 per world x 7 worlds: 35 base + 7 specialists + 7 rare elites + 7 reactive neutrals) using 14 unique tactical AI behaviors.
// Zero recolors: every world features 5 distinct combat roles & behavioral patterns.
export const ENEMY_ARCHETYPES = Object.freeze({
  // ===== W1: CYBERCORE — ORIGEM =====
  w1_patrol_bot: {
    id: 'w1_patrol_bot', world: 'W1', name: 'Sentinela de Ronda', role: 'patrol_shooter',
    w: 30, h: 34, hp: 45, speed: 95, damage: 12, detectRange: 300, attackRange: 250,
    telegraphSec: 0.45, attackCooldown: 1.7, behavior: 'patrol_burst',
    color: '#38bdf8', accent: '#00f5d4', flying: false, shieldedFront: false
  },
  w1_arc_rusher: {
    id: 'w1_arc_rusher', world: 'W1', name: 'Investidor Voltaico', role: 'charger',
    w: 32, h: 32, hp: 50, speed: 120, chargeSpeed: 340, damage: 18, detectRange: 320, attackRange: 240,
    telegraphSec: 0.55, attackCooldown: 2.0, behavior: 'ground_charge',
    color: '#fb7185', accent: '#ffca28', flying: false, shieldedFront: false
  },
  w1_hover_drone: {
    id: 'w1_hover_drone', world: 'W1', name: 'Drone Interceptor', role: 'aerial_strafe',
    w: 30, h: 24, hp: 35, speed: 115, damage: 12, detectRange: 360, attackRange: 280,
    telegraphSec: 0.4, attackCooldown: 1.9, behavior: 'hover_aimed_shot',
    color: '#a78bfa', accent: '#00e5ff', flying: true, shieldedFront: false
  },
  w1_aegis_unit: {
    id: 'w1_aegis_unit', world: 'W1', name: 'Unidade Égide', role: 'shield_guard',
    w: 36, h: 42, hp: 75, speed: 62, damage: 16, detectRange: 280, attackRange: 190,
    telegraphSec: 0.6, attackCooldown: 2.2, behavior: 'shield_advance_shock',
    color: '#64748b', accent: '#38bdf8', flying: false, shieldedFront: true
  },
  w1_pulse_turret: {
    id: 'w1_pulse_turret', world: 'W1', name: 'Torre de Pulso', role: 'mortar_turret',
    w: 32, h: 30, hp: 55, speed: 0, damage: 15, detectRange: 400, attackRange: 380,
    telegraphSec: 0.62, attackCooldown: 2.3, behavior: 'tri_laser_sweep',
    color: '#0ea5e9', accent: '#f43f5e', flying: false, shieldedFront: false
  },

  // ===== W2: EGITO FUTURISTA — MEMÓRIA =====
  w2_scarab_skitter: {
    id: 'w2_scarab_skitter', world: 'W2', name: 'Escaravelho Crono', role: 'leaper',
    w: 28, h: 24, hp: 40, speed: 135, damage: 14, detectRange: 290, attackRange: 185,
    telegraphSec: 0.42, attackCooldown: 1.6, behavior: 'leap_pounce',
    color: '#eab308', accent: '#22d3ee', flying: false, shieldedFront: false
  },
  w2_anubis_lancer: {
    id: 'w2_anubis_lancer', world: 'W2', name: 'Lanceiro Solar', role: 'charger',
    w: 32, h: 44, hp: 70, speed: 105, chargeSpeed: 370, damage: 18, detectRange: 330, attackRange: 250,
    telegraphSec: 0.52, attackCooldown: 2.0, behavior: 'dash_feint_striker',
    color: '#d97706', accent: '#fef08a', flying: false, shieldedFront: false
  },
  w2_obelisk_eye: {
    id: 'w2_obelisk_eye', world: 'W2', name: 'Olho de Obelisco', role: 'aerial_burst',
    w: 30, h: 30, hp: 50, speed: 85, damage: 14, detectRange: 370, attackRange: 320,
    telegraphSec: 0.55, attackCooldown: 2.2, behavior: 'hover_spread',
    color: '#f59e0b', accent: '#38ef7d', flying: true, shieldedFront: false
  },
  w2_sand_golem: {
    id: 'w2_sand_golem', world: 'W2', name: 'Colosso de Areia', role: 'shield_guard',
    w: 40, h: 46, hp: 95, speed: 55, damage: 20, detectRange: 290, attackRange: 210,
    telegraphSec: 0.7, attackCooldown: 2.5, behavior: 'shield_advance_shock',
    color: '#b45309', accent: '#fde047', flying: false, shieldedFront: true
  },
  w2_hieroglyph_caster: {
    id: 'w2_hieroglyph_caster', world: 'W2', name: 'Sacerdote de Memória', role: 'blink_caster',
    w: 30, h: 40, hp: 60, speed: 70, damage: 16, detectRange: 380, attackRange: 340,
    telegraphSec: 0.6, attackCooldown: 2.4, behavior: 'blink_and_cast',
    color: '#06b6d4', accent: '#facc15', flying: false, shieldedFront: false
  },

  // ===== W3: CIDADE DOS SEGREDOS — VERDADE =====
  w3_clockwork_scout: {
    id: 'w3_clockwork_scout', world: 'W3', name: 'Informante Mecânico', role: 'patrol_shooter',
    w: 28, h: 36, hp: 55, speed: 120, damage: 14, detectRange: 320, attackRange: 270,
    telegraphSec: 0.42, attackCooldown: 1.6, behavior: 'patrol_burst',
    color: '#94a3b8', accent: '#f59e0b', flying: false, shieldedFront: false
  },
  w3_phantom_courier: {
    id: 'w3_phantom_courier', world: 'W3', name: 'Mensageiro Oculto', role: 'blink_caster',
    w: 30, h: 38, hp: 58, speed: 95, damage: 16, detectRange: 360, attackRange: 300,
    telegraphSec: 0.5, attackCooldown: 2.1, behavior: 'blink_and_cast',
    color: '#475569', accent: '#fbbf24', flying: false, shieldedFront: false
  },
  w3_searchlight_drone: {
    id: 'w3_searchlight_drone', world: 'W3', name: 'Holofote de Vigilância', role: 'aerial_dive',
    w: 32, h: 24, hp: 48, speed: 125, damage: 16, detectRange: 380, attackRange: 260,
    telegraphSec: 0.48, attackCooldown: 2.0, behavior: 'mine_dropper',
    color: '#cbd5e1', accent: '#ef4444', flying: true, shieldedFront: false
  },
  w3_vault_enforcer: {
    id: 'w3_vault_enforcer', world: 'W3', name: 'Guarda do Cofre', role: 'shield_guard',
    w: 38, h: 44, hp: 100, speed: 65, damage: 19, detectRange: 300, attackRange: 210,
    telegraphSec: 0.65, attackCooldown: 2.3, behavior: 'shield_advance_shock',
    color: '#334155', accent: '#f97316', flying: false, shieldedFront: true
  },
  w3_cipher_mortar: {
    id: 'w3_cipher_mortar', world: 'W3', name: 'Morteiro Cifrado', role: 'mortar_turret',
    w: 34, h: 32, hp: 65, speed: 0, damage: 18, detectRange: 420, attackRange: 400,
    telegraphSec: 0.6, attackCooldown: 2.2, behavior: 'arc_mortar',
    color: '#64748b', accent: '#eab308', flying: false, shieldedFront: false
  },

  // ===== W4: DARK FANTASY — MEDO =====
  w4_gloom_hound: {
    id: 'w4_gloom_hound', world: 'W4', name: 'Cão de Bruma', role: 'leaper',
    w: 34, h: 26, hp: 60, speed: 145, damage: 17, detectRange: 320, attackRange: 200,
    telegraphSec: 0.42, attackCooldown: 1.55, behavior: 'leap_pounce',
    color: '#334155', accent: '#22d3ee', flying: false, shieldedFront: false
  },
  w4_wraith_lantern: {
    id: 'w4_wraith_lantern', world: 'W4', name: 'Lanterna Espectral', role: 'aerial_burst',
    w: 30, h: 34, hp: 58, speed: 95, damage: 16, detectRange: 380, attackRange: 320,
    telegraphSec: 0.55, attackCooldown: 2.1, behavior: 'homing_orb_caster',
    color: '#7e22ce', accent: '#38bdf8', flying: true, shieldedFront: false
  },
  w4_thorn_knight: {
    id: 'w4_thorn_knight', world: 'W4', name: 'Cavaleiro de Espinhos', role: 'shield_guard',
    w: 38, h: 46, hp: 115, speed: 68, damage: 20, detectRange: 300, attackRange: 220,
    telegraphSec: 0.65, attackCooldown: 2.2, behavior: 'frost_nova_guard',
    color: '#3b0764', accent: '#c084fc', flying: false, shieldedFront: true
  },
  w4_gargoyle_diver: {
    id: 'w4_gargoyle_diver', world: 'W4', name: 'Gárgula de Obsidiana', role: 'aerial_dive',
    w: 36, h: 30, hp: 70, speed: 130, damage: 19, detectRange: 380, attackRange: 280,
    telegraphSec: 0.48, attackCooldown: 1.9, behavior: 'swoop_dive',
    color: '#4c1d95', accent: '#f472b6', flying: true, shieldedFront: false
  },
  w4_hex_weaver: {
    id: 'w4_hex_weaver', world: 'W4', name: 'Tecelão de Sombras', role: 'blink_caster',
    w: 30, h: 42, hp: 72, speed: 80, damage: 18, detectRange: 400, attackRange: 350,
    telegraphSec: 0.55, attackCooldown: 2.2, behavior: 'blink_and_cast',
    color: '#581c87', accent: '#a855f7', flying: false, shieldedFront: false
  },

  // ===== W5: REINO MEDIEVAL DO PÔR DO SOL — LUZ =====
  w5_sun_halberd: {
    id: 'w5_sun_halberd', world: 'W5', name: 'Alabardeiro Solar', role: 'charger',
    w: 34, h: 44, hp: 85, speed: 115, chargeSpeed: 390, damage: 20, detectRange: 340, attackRange: 260,
    telegraphSec: 0.52, attackCooldown: 1.9, behavior: 'dash_feint_striker',
    color: '#f59e0b', accent: '#fffbeb', flying: false, shieldedFront: false
  },
  w5_griffin_automaton: {
    id: 'w5_griffin_automaton', world: 'W5', name: 'Grifo Autômato', role: 'aerial_dive',
    w: 36, h: 28, hp: 75, speed: 138, damage: 19, detectRange: 390, attackRange: 280,
    telegraphSec: 0.46, attackCooldown: 1.85, behavior: 'swoop_dive',
    color: '#fb923c', accent: '#fef08a', flying: true, shieldedFront: false
  },
  w5_bastion_paladin: {
    id: 'w5_bastion_paladin', world: 'W5', name: 'Paladino do Bastião', role: 'shield_guard',
    w: 40, h: 46, hp: 125, speed: 70, damage: 22, detectRange: 310, attackRange: 220,
    telegraphSec: 0.62, attackCooldown: 2.2, behavior: 'shield_advance_shock',
    color: '#ea580c', accent: '#fde68a', flying: false, shieldedFront: true
  },
  w5_catapult_prism: {
    id: 'w5_catapult_prism', world: 'W5', name: 'Balista de Prisma', role: 'mortar_turret',
    w: 36, h: 34, hp: 80, speed: 0, damage: 19, detectRange: 440, attackRange: 420,
    telegraphSec: 0.58, attackCooldown: 2.1, behavior: 'arc_mortar',
    color: '#dc2626', accent: '#fde047', flying: false, shieldedFront: false
  },
  w5_dawn_acolyte: {
    id: 'w5_dawn_acolyte', world: 'W5', name: 'Acólito do Crepúsculo', role: 'aerial_burst',
    w: 30, h: 36, hp: 68, speed: 98, damage: 17, detectRange: 390, attackRange: 340,
    telegraphSec: 0.5, attackCooldown: 2.0, behavior: 'hover_spread',
    color: '#fb7185', accent: '#fef9c3', flying: true, shieldedFront: false
  },

  // ===== W6: VAPORWAVE / LAS VEGAS — ILUSÃO =====
  w6_neon_roller: {
    id: 'w6_neon_roller', world: 'W6', name: 'Patrulheiro Neon', role: 'charger',
    w: 32, h: 36, hp: 82, speed: 140, chargeSpeed: 420, damage: 20, detectRange: 350, attackRange: 270,
    telegraphSec: 0.48, attackCooldown: 1.8, behavior: 'ground_charge',
    color: '#ec4899', accent: '#00f5ff', flying: false, shieldedFront: false
  },
  w6_holo_dealer: {
    id: 'w6_holo_dealer', world: 'W6', name: 'Crupiê Holográfico', role: 'blink_caster',
    w: 30, h: 40, hp: 78, speed: 100, damage: 18, detectRange: 400, attackRange: 350,
    telegraphSec: 0.5, attackCooldown: 1.95, behavior: 'blink_and_cast',
    color: '#a855f7', accent: '#fffb00', flying: false, shieldedFront: false
  },
  w6_synth_disc: {
    id: 'w6_synth_disc', world: 'W6', name: 'Disco Sintetizador', role: 'aerial_strafe',
    w: 34, h: 22, hp: 70, speed: 145, damage: 18, detectRange: 400, attackRange: 340,
    telegraphSec: 0.42, attackCooldown: 1.7, behavior: 'mine_dropper',
    color: '#06b6d4', accent: '#ff4ecd', flying: true, shieldedFront: false
  },
  w6_jackpot_bouncer: {
    id: 'w6_jackpot_bouncer', world: 'W6', name: 'Segurança de Cassino', role: 'shield_guard',
    w: 40, h: 46, hp: 130, speed: 75, damage: 22, detectRange: 320, attackRange: 220,
    telegraphSec: 0.6, attackCooldown: 2.1, behavior: 'tri_laser_sweep',
    color: '#9333ea', accent: '#fde047', flying: false, shieldedFront: true
  },
  w6_mirage_hopper: {
    id: 'w6_mirage_hopper', world: 'W6', name: 'Saltador de Miragem', role: 'leaper',
    w: 30, h: 32, hp: 74, speed: 150, damage: 19, detectRange: 340, attackRange: 220,
    telegraphSec: 0.4, attackCooldown: 1.5, behavior: 'leap_pounce',
    color: '#f43f5e', accent: '#22d3ee', flying: false, shieldedFront: false
  },

  // ===== W7: NATAL / NOVA YORK FUTURISTA — EQUILÍBRIO =====
  w7_cryo_trooper: {
    id: 'w7_cryo_trooper', world: 'W7', name: 'Soldado Criogênico', role: 'patrol_shooter',
    w: 32, h: 40, hp: 95, speed: 125, damage: 20, detectRange: 360, attackRange: 310,
    telegraphSec: 0.42, attackCooldown: 1.6, behavior: 'patrol_burst',
    color: '#38bdf8', accent: '#f8fafc', flying: false, shieldedFront: false
  },
  w7_nutcracker_vanguard: {
    id: 'w7_nutcracker_vanguard', world: 'W7', name: 'Quebra-Nozes Vanguarda', role: 'shield_guard',
    w: 40, h: 48, hp: 145, speed: 76, damage: 23, detectRange: 320, attackRange: 230,
    telegraphSec: 0.58, attackCooldown: 2.0, behavior: 'frost_nova_guard',
    color: '#dc2626', accent: '#fde047', flying: false, shieldedFront: true
  },
  w7_aurora_drone: {
    id: 'w7_aurora_drone', world: 'W7', name: 'Drone Aurora', role: 'aerial_burst',
    w: 34, h: 26, hp: 85, speed: 135, damage: 19, detectRange: 410, attackRange: 350,
    telegraphSec: 0.48, attackCooldown: 1.85, behavior: 'hover_spread',
    color: '#2dd4bf', accent: '#f43f5e', flying: true, shieldedFront: false
  },
  w7_metro_striker: {
    id: 'w7_metro_striker', world: 'W7', name: 'Interceptor Metropolitano', role: 'aerial_dive',
    w: 36, h: 28, hp: 90, speed: 150, damage: 21, detectRange: 400, attackRange: 290,
    telegraphSec: 0.44, attackCooldown: 1.75, behavior: 'swoop_dive',
    color: '#0284c7', accent: '#fbbf24', flying: true, shieldedFront: false
  },
  w7_chrono_sentinel: {
    id: 'w7_chrono_sentinel', world: 'W7', name: 'Sentinela do Equilíbrio', role: 'blink_caster',
    w: 32, h: 42, hp: 105, speed: 105, damage: 22, detectRange: 420, attackRange: 360,
    telegraphSec: 0.48, attackCooldown: 1.9, behavior: 'homing_orb_caster',
    color: '#10b981', accent: '#fef08a', flying: false, shieldedFront: false
  },

  // ===== EXPANSÃO LOTE 2: 21 NOVAS FAMÍLIAS (ESPECIALISTAS, ELITES RARAS E NEUTRAS REATIVAS) =====
  // --- W1: CYBERCORE ---
  w1_relay_welder: {
    id: 'w1_relay_welder', world: 'W1', name: 'Soldador de Relés', role: 'specialist_support', tier: 'specialist',
    w: 30, h: 34, hp: 60, speed: 105, damage: 14, detectRange: 300, attackRange: 210,
    telegraphSec: 0.48, attackCooldown: 2.1, behavior: 'support_pulse',
    color: '#0284c7', accent: '#00f5d4', flying: true, shieldedFront: false, crystalReward: 7
  },
  w1_substation_colossus: {
    id: 'w1_substation_colossus', world: 'W1', name: 'Colosso Subestação', role: 'elite_vanguard', tier: 'elite',
    w: 44, h: 52, hp: 140, speed: 74, damage: 22, detectRange: 360, attackRange: 280,
    telegraphSec: 0.62, attackCooldown: 2.4, behavior: 'elite_barrage',
    color: '#1e3a8a', accent: '#ffca28', flying: false, shieldedFront: true, crystalReward: 14
  },
  w1_micro_janitor: {
    id: 'w1_micro_janitor', world: 'W1', name: 'Micro-Zelador', role: 'neutral_ambient', tier: 'neutral', passive: true,
    w: 24, h: 20, hp: 30, speed: 95, damage: 0, detectRange: 140, attackRange: 0,
    telegraphSec: 0.4, attackCooldown: 2.0, behavior: 'ambient_wander',
    color: '#38bdf8', accent: '#a5f3fc', flying: false, shieldedFront: false, crystalReward: 2
  },

  // --- W2: EGITO FUTURISTA ---
  w2_solar_mirrorer: {
    id: 'w2_solar_mirrorer', world: 'W2', name: 'Espelhador Solar', role: 'specialist_support', tier: 'specialist',
    w: 32, h: 40, hp: 72, speed: 88, damage: 16, detectRange: 320, attackRange: 250,
    telegraphSec: 0.52, attackCooldown: 2.1, behavior: 'deflect_guard',
    color: '#d97706', accent: '#fef08a', flying: false, shieldedFront: true, crystalReward: 8
  },
  w2_golden_anubis: {
    id: 'w2_golden_anubis', world: 'W2', name: 'Guarda Anúbis Dourado', role: 'elite_vanguard', tier: 'elite',
    w: 44, h: 54, hp: 155, speed: 86, chargeSpeed: 360, damage: 24, detectRange: 370, attackRange: 290,
    telegraphSec: 0.6, attackCooldown: 2.35, behavior: 'elite_barrage',
    color: '#b45309', accent: '#22d3ee', flying: false, shieldedFront: false, crystalReward: 15
  },
  w2_solar_ibis: {
    id: 'w2_solar_ibis', world: 'W2', name: 'Íbis Fotovoltaico', role: 'neutral_ambient', tier: 'neutral', passive: true,
    w: 24, h: 20, hp: 30, speed: 115, damage: 0, detectRange: 150, attackRange: 0,
    telegraphSec: 0.4, attackCooldown: 2.0, behavior: 'ambient_flutter',
    color: '#fbbf24', accent: '#fef08a', flying: true, shieldedFront: false, crystalReward: 2
  },

  // --- W3: SPEAKEASY / CIDADE DOS SEGREDOS ---
  w3_alarm_whistler: {
    id: 'w3_alarm_whistler', world: 'W3', name: 'Apito de Alarme', role: 'specialist_support', tier: 'specialist',
    w: 28, h: 36, hp: 65, speed: 112, damage: 15, detectRange: 350, attackRange: 260,
    telegraphSec: 0.5, attackCooldown: 2.3, behavior: 'alarm_call',
    color: '#475569', accent: '#fbbf24', flying: false, shieldedFront: false, crystalReward: 8
  },
  w3_artdeco_enforcer: {
    id: 'w3_artdeco_enforcer', world: 'W3', name: 'Executor Art Déco', role: 'elite_vanguard', tier: 'elite',
    w: 44, h: 52, hp: 165, speed: 76, damage: 24, detectRange: 360, attackRange: 290,
    telegraphSec: 0.62, attackCooldown: 2.3, behavior: 'elite_barrage',
    color: '#334155', accent: '#f59e0b', flying: false, shieldedFront: true, crystalReward: 15
  },
  w3_clockwork_cat: {
    id: 'w3_clockwork_cat', world: 'W3', name: 'Gato-Relógio', role: 'neutral_ambient', tier: 'neutral', passive: true,
    w: 24, h: 20, hp: 30, speed: 125, damage: 0, detectRange: 145, attackRange: 0,
    telegraphSec: 0.4, attackCooldown: 2.0, behavior: 'ambient_wander',
    color: '#64748b', accent: '#f59e0b', flying: false, shieldedFront: false, crystalReward: 2
  },

  // --- W4: DARK FANTASY ---
  w4_stone_mimic: {
    id: 'w4_stone_mimic', world: 'W4', name: 'Mímico de Pedra', role: 'specialist_ambush', tier: 'specialist',
    w: 34, h: 36, hp: 82, speed: 118, damage: 19, detectRange: 250, attackRange: 185,
    telegraphSec: 0.45, attackCooldown: 1.9, behavior: 'ambush_pounce',
    color: '#334155', accent: '#2dd4bf', flying: false, shieldedFront: false, crystalReward: 9
  },
  w4_eclipse_herald: {
    id: 'w4_eclipse_herald', world: 'W4', name: 'Arauto do Eclipse', role: 'elite_vanguard', tier: 'elite',
    w: 42, h: 52, hp: 170, speed: 92, damage: 24, detectRange: 380, attackRange: 320,
    telegraphSec: 0.62, attackCooldown: 2.4, behavior: 'elite_ring_cast',
    color: '#991b1b', accent: '#22d3ee', flying: true, shieldedFront: false, crystalReward: 16
  },
  w4_firefly_stag: {
    id: 'w4_firefly_stag', world: 'W4', name: 'Cervo de Vaga-Lumes', role: 'neutral_ambient', tier: 'neutral', passive: true,
    w: 28, h: 28, hp: 35, speed: 105, damage: 0, detectRange: 155, attackRange: 0,
    telegraphSec: 0.4, attackCooldown: 2.0, behavior: 'ambient_wander',
    color: '#b45309', accent: '#fde047', flying: false, shieldedFront: false, crystalReward: 2
  },

  w4_reaper_knight: { id: 'w4_reaper_knight', world: 'W4', name: 'Cavaleiro Ceifador', role: 'charger', tier: 'specialist', w: 40, h: 52, hp: 118, speed: 108, chargeSpeed: 360, damage: 22, detectRange: 360, attackRange: 250, telegraphSec: 0.50, attackCooldown: 1.85, behavior: 'dash_feint_striker', color: '#3b0764', accent: '#e879f9', flying: false, shieldedFront: false, crystalReward: 12 },
  w4_shadow_necromancer: { id: 'w4_shadow_necromancer', world: 'W4', name: 'Necromante das Sombras', role: 'blink_caster', tier: 'specialist', w: 36, h: 48, hp: 96, speed: 94, damage: 20, detectRange: 420, attackRange: 360, telegraphSec: 0.54, attackCooldown: 2.0, behavior: 'homing_orb_caster', color: '#4c1d95', accent: '#38bdf8', flying: true, shieldedFront: false, crystalReward: 12 },
  w4_obsidian_golem: { id: 'w4_obsidian_golem', world: 'W4', name: 'Golem de Obsidiana Rúnica', role: 'elite_vanguard', tier: 'elite', w: 48, h: 56, hp: 195, speed: 66, chargeSpeed: 310, damage: 26, detectRange: 350, attackRange: 240, telegraphSec: 0.62, attackCooldown: 2.35, behavior: 'elite_charge_shock', color: '#2e1065', accent: '#fb923c', flying: false, shieldedFront: true, crystalReward: 18 },
  w4_crimson_vampire: { id: 'w4_crimson_vampire', world: 'W4', name: 'Lorde Vampiro Carmesim', role: 'aerial_dive', tier: 'elite', w: 40, h: 50, hp: 138, speed: 132, damage: 23, detectRange: 410, attackRange: 300, telegraphSec: 0.48, attackCooldown: 1.80, behavior: 'swoop_dive', color: '#7f1d1d', accent: '#fb7185', flying: true, shieldedFront: false, crystalReward: 16 },
  w4_briar_scarecrow: { id: 'w4_briar_scarecrow', world: 'W4', name: 'Espantalho Espinhoso', role: 'specialist_ambush', tier: 'specialist', w: 38, h: 50, hp: 92, speed: 112, damage: 19, detectRange: 330, attackRange: 230, telegraphSec: 0.46, attackCooldown: 1.85, behavior: 'ambush_pounce', color: '#4d7c0f', accent: '#fbbf24', flying: false, shieldedFront: false, crystalReward: 10 },
  w4_bridge_halberdier: { id: 'w4_bridge_halberdier', world: 'W4', name: 'Alabardeiro da Ponte', role: 'shield_guard', tier: 'specialist', w: 42, h: 54, hp: 132, speed: 78, chargeSpeed: 330, damage: 22, detectRange: 340, attackRange: 240, telegraphSec: 0.54, attackCooldown: 2.0, behavior: 'dash_feint_striker', color: '#312e81', accent: '#fbbf24', flying: false, shieldedFront: true, crystalReward: 13 },
  w4_cursed_skeleton: { id: 'w4_cursed_skeleton', world: 'W4', name: 'Espadachim Amaldiçoado', role: 'leaper', tier: 'specialist', w: 36, h: 48, hp: 88, speed: 126, damage: 20, detectRange: 350, attackRange: 220, telegraphSec: 0.44, attackCooldown: 1.65, behavior: 'leap_pounce', color: '#4c1d95', accent: '#38bdf8', flying: false, shieldedFront: false, crystalReward: 11 },
  w4_glass_inquisitor: { id: 'w4_glass_inquisitor', world: 'W4', name: 'Inquisidor do Vitral', role: 'elite_vanguard', tier: 'elite', w: 46, h: 56, hp: 185, speed: 84, damage: 25, detectRange: 390, attackRange: 310, telegraphSec: 0.58, attackCooldown: 2.2, behavior: 'elite_ring_cast', color: '#6b21a8', accent: '#facc15', flying: false, shieldedFront: true, crystalReward: 18 },

  w4_headless_knight: { id: 'w4_headless_knight', world: 'W4', name: 'Cavaleiro Sem Cabeça', role: 'charger', tier: 'specialist', w: 42, h: 54, hp: 136, speed: 112, chargeSpeed: 370, damage: 23, detectRange: 380, attackRange: 260, telegraphSec: 0.50, attackCooldown: 1.85, behavior: 'dash_feint_striker', color: '#1e1b4b', accent: '#67e8f9', flying: false, shieldedFront: false, crystalReward: 14 },
  w4_bridge_troll: { id: 'w4_bridge_troll', world: 'W4', name: 'Troll das Pontes', role: 'elite_vanguard', tier: 'elite', w: 50, h: 58, hp: 215, speed: 62, chargeSpeed: 290, damage: 27, detectRange: 340, attackRange: 250, telegraphSec: 0.64, attackCooldown: 2.35, behavior: 'elite_charge_shock', color: '#3f6212', accent: '#fde047', flying: false, shieldedFront: true, crystalReward: 20 },
  w4_basilisk: { id: 'w4_basilisk', world: 'W4', name: 'Basilisco', role: 'leaper', tier: 'specialist', w: 46, h: 36, hp: 120, speed: 132, damage: 21, detectRange: 360, attackRange: 240, telegraphSec: 0.46, attackCooldown: 1.75, behavior: 'leap_pounce', color: '#14532d', accent: '#4ade80', flying: false, shieldedFront: false, crystalReward: 14 },
  w4_mountain_harpie: { id: 'w4_mountain_harpie', world: 'W4', name: 'Harpia das Montanhas', role: 'aerial_dive', tier: 'specialist', w: 42, h: 38, hp: 102, speed: 142, damage: 20, detectRange: 420, attackRange: 300, telegraphSec: 0.46, attackCooldown: 1.80, behavior: 'swoop_dive', color: '#312e81', accent: '#c084fc', flying: true, shieldedFront: false, crystalReward: 13 },
  w4_ancestral_werewolf: { id: 'w4_ancestral_werewolf', world: 'W4', name: 'Lobisomem Ancestral', role: 'charger', tier: 'elite', w: 46, h: 54, hp: 165, speed: 148, chargeSpeed: 400, damage: 24, detectRange: 400, attackRange: 250, telegraphSec: 0.46, attackCooldown: 1.70, behavior: 'ambush_pounce', color: '#450a0a', accent: '#f43f5e', flying: false, shieldedFront: false, crystalReward: 18 },
  w4_royal_gargoyle: { id: 'w4_royal_gargoyle', world: 'W4', name: 'Gárgula Real', role: 'aerial_burst', tier: 'elite', w: 44, h: 52, hp: 158, speed: 118, damage: 23, detectRange: 390, attackRange: 320, telegraphSec: 0.54, attackCooldown: 2.05, behavior: 'elite_ring_cast', color: '#4c1d95', accent: '#e879f9', flying: true, shieldedFront: true, crystalReward: 18 },

  w4_plague_doctor: { id: 'w4_plague_doctor', world: 'W4', name: 'Médico da Peste Espectral', role: 'ranged_kiter', tier: 'specialist', w: 38, h: 52, hp: 115, speed: 104, damage: 20, detectRange: 380, attackRange: 310, telegraphSec: 0.48, attackCooldown: 1.9, behavior: 'homing_orb_caster', color: '#0f766e', accent: '#4ade80', flying: false, shieldedFront: false, crystalReward: 14 },
  w4_swamp_hag: { id: 'w4_swamp_hag', world: 'W4', name: 'Espreitadora do Brejo', role: 'aerial_burst', tier: 'specialist', w: 38, h: 50, hp: 122, speed: 112, damage: 21, detectRange: 390, attackRange: 330, telegraphSec: 0.50, attackCooldown: 1.95, behavior: 'hover_spread', color: '#86198f', accent: '#a3e635', flying: true, shieldedFront: false, crystalReward: 15 },
  w4_bell_zealot: { id: 'w4_bell_zealot', world: 'W4', name: 'Zelote do Campanário', role: 'charger', tier: 'elite', w: 44, h: 54, hp: 175, speed: 98, chargeSpeed: 350, damage: 25, detectRange: 370, attackRange: 250, telegraphSec: 0.54, attackCooldown: 2.0, behavior: 'dash_feint_striker', color: '#991b1b', accent: '#fde047', flying: false, shieldedFront: true, crystalReward: 18 },
  w4_dwarven_golem: { id: 'w4_dwarven_golem', world: 'W4', name: 'Golem de Forja Anã', role: 'elite_vanguard', tier: 'elite', w: 50, h: 58, hp: 210, speed: 70, chargeSpeed: 320, damage: 28, detectRange: 360, attackRange: 240, telegraphSec: 0.60, attackCooldown: 2.25, behavior: 'elite_charge_shock', color: '#b45309', accent: '#22d3ee', flying: false, shieldedFront: true, crystalReward: 20 },

  w4_crystal_dryad: { id: 'w4_crystal_dryad', world: 'W4', name: 'Guardião de Cristal de Sylvandor', role: 'charger', tier: 'specialist', w: 40, h: 54, hp: 138, speed: 122, chargeSpeed: 365, damage: 22, detectRange: 380, attackRange: 260, telegraphSec: 0.48, attackCooldown: 1.85, behavior: 'dash_feint_striker', color: '#059669', accent: '#22d3ee', flying: false, shieldedFront: false, crystalReward: 15 },
  w4_tide_sentinel: { id: 'w4_tide_sentinel', world: 'W4', name: 'Sentinela das Marés de Aquária', role: 'leaper', tier: 'specialist', w: 42, h: 54, hp: 146, speed: 116, damage: 23, detectRange: 390, attackRange: 270, telegraphSec: 0.48, attackCooldown: 1.80, behavior: 'leap_pounce', color: '#0284c7', accent: '#fb7185', flying: false, shieldedFront: true, crystalReward: 16 },
  w4_arcane_scholar: { id: 'w4_arcane_scholar', world: 'W4', name: 'Arcanista de Valtherion', role: 'blink_caster', tier: 'specialist', w: 38, h: 52, hp: 128, speed: 108, damage: 22, detectRange: 420, attackRange: 360, telegraphSec: 0.52, attackCooldown: 1.95, behavior: 'homing_orb_caster', color: '#2563eb', accent: '#facc15', flying: true, shieldedFront: false, crystalReward: 17 },
  w4_ember_forgemaster: { id: 'w4_ember_forgemaster', world: 'W4', name: 'Mestre Forjador de Ignis', role: 'elite_vanguard', tier: 'elite', w: 50, h: 58, hp: 220, speed: 74, chargeSpeed: 330, damage: 28, detectRange: 370, attackRange: 250, telegraphSec: 0.58, attackCooldown: 2.20, behavior: 'elite_charge_shock', color: '#c2410c', accent: '#38bdf8', flying: false, shieldedFront: true, crystalReward: 22 },
  w4_imperial_paladin: { id: 'w4_imperial_paladin', world: 'W4', name: 'Paladino Imperial Corrompido', role: 'elite_vanguard', tier: 'elite', w: 46, h: 56, hp: 205, speed: 108, chargeSpeed: 380, damage: 26, detectRange: 400, attackRange: 290, telegraphSec: 0.52, attackCooldown: 1.95, behavior: 'dash_feint_striker', color: '#881337', accent: '#e879f9', flying: false, shieldedFront: true, crystalReward: 22 },

  w4_goblin_alchemist: { id: 'w4_goblin_alchemist', world: 'W4', name: 'Duende Alquimista de Eldoria', role: 'ranged_sniper', tier: 'specialist', w: 36, h: 48, hp: 112, speed: 128, damage: 19, detectRange: 390, attackRange: 320, telegraphSec: 0.46, attackCooldown: 1.85, behavior: 'lob_grenadier', color: '#15803d', accent: '#2dd4bf', flying: false, shieldedFront: false, crystalReward: 15 },
  w4_solar_sentinel: { id: 'w4_solar_sentinel', world: 'W4', name: 'Sentinela Solar de Albéria', role: 'elite_vanguard', tier: 'elite', w: 46, h: 56, hp: 196, speed: 102, chargeSpeed: 360, damage: 25, detectRange: 390, attackRange: 270, telegraphSec: 0.50, attackCooldown: 1.95, behavior: 'dash_feint_striker', color: '#f59e0b', accent: '#38bdf8', flying: false, shieldedFront: true, crystalReward: 21 },
  w4_astral_guardian: { id: 'w4_astral_guardian', world: 'W4', name: 'Guardião Onírico de Oníria', role: 'blink_caster', tier: 'specialist', w: 42, h: 54, hp: 152, speed: 114, damage: 24, detectRange: 430, attackRange: 360, telegraphSec: 0.50, attackCooldown: 1.90, behavior: 'homing_orb_caster', color: '#1e3a8a', accent: '#22d3ee', flying: true, shieldedFront: false, crystalReward: 20 },
  w4_drakorian_wyvern: { id: 'w4_drakorian_wyvern', world: 'W4', name: 'Dragão Wyvern de Drakoria', role: 'aerial_dive', tier: 'elite', w: 46, h: 44, hp: 168, speed: 128, damage: 25, detectRange: 440, attackRange: 340, telegraphSec: 0.52, attackCooldown: 1.95, behavior: 'swoop_dive', color: '#991b1b', accent: '#f59e0b', flying: true, shieldedFront: false, crystalReward: 18 },
  w4_drakorian_knight: { id: 'w4_drakorian_knight', world: 'W4', name: 'Cavaleiro Dracônico de Drakoria', role: 'elite_vanguard', tier: 'elite', w: 50, h: 58, hp: 235, speed: 118, chargeSpeed: 395, damage: 29, detectRange: 420, attackRange: 290, telegraphSec: 0.52, attackCooldown: 1.90, behavior: 'elite_charge_shock', color: '#991b1b', accent: '#10b981', flying: false, shieldedFront: true, crystalReward: 25 },

  // --- W5: REINO MEDIEVAL DO PÔR DO SOL ---
  w5_banner_bearer: {
    id: 'w5_banner_bearer', world: 'W5', name: 'Portador de Estandarte', role: 'specialist_support', tier: 'specialist',
    w: 32, h: 44, hp: 88, speed: 94, damage: 17, detectRange: 330, attackRange: 240,
    telegraphSec: 0.5, attackCooldown: 2.1, behavior: 'support_pulse',
    color: '#b45309', accent: '#fde047', flying: false, shieldedFront: false, crystalReward: 9
  },
  w5_sunset_knight: {
    id: 'w5_sunset_knight', world: 'W5', name: 'Cavaleiro do Sol Poente', role: 'elite_vanguard', tier: 'elite',
    w: 44, h: 54, hp: 180, speed: 88, chargeSpeed: 370, damage: 25, detectRange: 370, attackRange: 260,
    telegraphSec: 0.58, attackCooldown: 2.25, behavior: 'elite_charge_shock',
    color: '#9a3412', accent: '#fde68a', flying: false, shieldedFront: true, crystalReward: 16
  },
  w5_golden_hare: {
    id: 'w5_golden_hare', world: 'W5', name: 'Lebre Dourada', role: 'neutral_ambient', tier: 'neutral', passive: true,
    w: 22, h: 18, hp: 30, speed: 135, damage: 0, detectRange: 150, attackRange: 0,
    telegraphSec: 0.4, attackCooldown: 2.0, behavior: 'ambient_wander',
    color: '#f59e0b', accent: '#fffbeb', flying: false, shieldedFront: false, crystalReward: 2
  },

  // --- W6: VAPORWAVE / LAS VEGAS ---
  w6_holo_projector: {
    id: 'w6_holo_projector', world: 'W6', name: 'Projetor de Clone', role: 'specialist_support', tier: 'specialist',
    w: 32, h: 38, hp: 84, speed: 108, damage: 18, detectRange: 360, attackRange: 290,
    telegraphSec: 0.5, attackCooldown: 2.1, behavior: 'decoy_flash',
    color: '#9333ea', accent: '#00f5ff', flying: true, shieldedFront: false, crystalReward: 9
  },
  w6_synth_dj: {
    id: 'w6_synth_dj', world: 'W6', name: 'DJ Sintético', role: 'elite_vanguard', tier: 'elite',
    w: 44, h: 52, hp: 185, speed: 90, damage: 24, detectRange: 380, attackRange: 320,
    telegraphSec: 0.56, attackCooldown: 2.15, behavior: 'elite_barrage',
    color: '#db2777', accent: '#fffb00', flying: false, shieldedFront: false, crystalReward: 16
  },
  w6_holo_koi: {
    id: 'w6_holo_koi', world: 'W6', name: 'Carpa Holográfica', role: 'neutral_ambient', tier: 'neutral', passive: true,
    w: 26, h: 18, hp: 30, speed: 112, damage: 0, detectRange: 145, attackRange: 0,
    telegraphSec: 0.4, attackCooldown: 2.0, behavior: 'ambient_flutter',
    color: '#ff4ecd', accent: '#00f5ff', flying: true, shieldedFront: false, crystalReward: 2
  },

  // --- W7: NATAL / NOVA YORK FUTURISTA ---
  w7_cryo_engineer: {
    id: 'w7_cryo_engineer', world: 'W7', name: 'Engenheiro de Gelo', role: 'specialist_support', tier: 'specialist',
    w: 34, h: 42, hp: 96, speed: 95, damage: 19, detectRange: 350, attackRange: 260,
    telegraphSec: 0.52, attackCooldown: 2.1, behavior: 'frost_nova_guard',
    color: '#0284c7', accent: '#e0f2fe', flying: false, shieldedFront: false, crystalReward: 10
  },
  w7_nutcracker_titan: {
    id: 'w7_nutcracker_titan', world: 'W7', name: 'Titã Quebra-Nozes', role: 'elite_vanguard', tier: 'elite',
    w: 46, h: 56, hp: 205, speed: 82, chargeSpeed: 350, damage: 26, detectRange: 380, attackRange: 270,
    telegraphSec: 0.62, attackCooldown: 2.25, behavior: 'elite_charge_shock',
    color: '#b91c1c', accent: '#fde047', flying: false, shieldedFront: true, crystalReward: 18
  },
  w7_snow_fox_bot: {
    id: 'w7_snow_fox_bot', world: 'W7', name: 'Raposa-Robô de Neve', role: 'neutral_ambient', tier: 'neutral', passive: true,
    w: 26, h: 20, hp: 35, speed: 122, damage: 0, detectRange: 155, attackRange: 0,
    telegraphSec: 0.4, attackCooldown: 2.0, behavior: 'ambient_wander',
    color: '#f8fafc', accent: '#2dd4bf', flying: false, shieldedFront: false, crystalReward: 2
  }
});

export function getEnemyArchetype(id) {
  return ENEMY_ARCHETYPES[id] || ENEMY_ARCHETYPES.w1_patrol_bot;
}
