import { getDarkFantasyBiomeSpec } from './DarkFantasyBiomeRegistry.js';

/**
 * Catálogo rígido de ancoragem e biomas permitidos para cada prop/mecanismo do Universo 4.
 * Impede fisicamente erros como sinos no chão, tumbas dentro da forja anã ou props flutuando em precipícios.
 */
export const DARK_FANTASY_PROP_RULES = Object.freeze({
  // Ground destructibles & furniture
  df_barrel:        { anchorType: 'ground', allowedBiomes: ['plague_village', 'witch_swamp', 'eternal_war_fields', 'subterranean_kingdom'], minClearanceX: 18 },
  df_crate:         { anchorType: 'ground', allowedBiomes: ['plague_village', 'eternal_war_fields', 'subterranean_kingdom'], minClearanceX: 18 },
  df_cart:          { anchorType: 'ground', allowedBiomes: ['plague_village', 'eternal_war_fields'], minClearanceX: 28 },
  df_banquet_table: { anchorType: 'ground', allowedBiomes: ['monastery_of_the_end', 'forgotten_king_palace', 'drakoria'], minClearanceX: 28 },
  df_armor_stand:   { anchorType: 'ground', allowedBiomes: ['monastery_of_the_end', 'eternal_war_fields', 'subterranean_kingdom', 'forgotten_king_palace', 'drakoria'], minClearanceX: 16 },
  df_stone_tomb:    { anchorType: 'ground', allowedBiomes: ['plague_village', 'witch_swamp', 'monastery_of_the_end', 'eternal_war_fields', 'forgotten_king_palace'], minClearanceX: 24 },
  df_candelabra:    { anchorType: 'ground', allowedBiomes: ['monastery_of_the_end', 'forgotten_king_palace'], minClearanceX: 14 },
  df_brazier:       { anchorType: 'ground', allowedBiomes: ['plague_village', 'monastery_of_the_end', 'eternal_war_fields', 'subterranean_kingdom', 'forgotten_king_palace', 'drakoria'], minClearanceX: 14 },
  df_lantern:       { anchorType: 'ground', allowedBiomes: ['plague_village', 'witch_swamp', 'monastery_of_the_end'], minClearanceX: 14 },
  df_gargoyle:      { anchorType: 'ground', allowedBiomes: ['monastery_of_the_end', 'eternal_war_fields', 'forgotten_king_palace', 'drakoria'], minClearanceX: 16 },
  df_obelisk:       { anchorType: 'ground', allowedBiomes: ['witch_swamp', 'monastery_of_the_end', 'subterranean_kingdom'], minClearanceX: 16 },
  df_cauldron:      { anchorType: 'ground', allowedBiomes: ['witch_swamp', 'plague_village'], minClearanceX: 18 },
  df_magic_forge:   { anchorType: 'ground', allowedBiomes: ['plague_village', 'subterranean_kingdom'], minClearanceX: 24 },
  df_catapult:      { anchorType: 'ground', allowedBiomes: ['eternal_war_fields'], minClearanceX: 30 },
  df_lever:         { anchorType: 'ground', allowedBiomes: ['plague_village', 'witch_swamp', 'monastery_of_the_end', 'eternal_war_fields', 'subterranean_kingdom', 'forgotten_king_palace'], minClearanceX: 14 },

  // Ceiling / Overhead Arch ONLY — PROIBIDO no chão!
  df_bell:          { anchorType: 'ceiling', allowedBiomes: ['monastery_of_the_end', 'forgotten_king_palace'], requiresOverheadArch: true },
  df_chandelier:    { anchorType: 'ceiling', allowedBiomes: ['monastery_of_the_end', 'forgotten_king_palace'], requiresOverheadArch: true },
  df_cage:          { anchorType: 'ceiling', allowedBiomes: ['plague_village', 'monastery_of_the_end', 'subterranean_kingdom', 'forgotten_king_palace'], requiresOverheadArch: true },
  df_pulley:        { anchorType: 'ceiling', allowedBiomes: ['plague_village', 'witch_swamp', 'monastery_of_the_end', 'eternal_war_fields', 'subterranean_kingdom'], requiresOverheadArch: true },

  // Wall-mounted
  df_banner:        { anchorType: 'wall', allowedBiomes: ['plague_village', 'monastery_of_the_end', 'eternal_war_fields', 'forgotten_king_palace'] },

  // Etapa 4 — Ground Furniture & Ruins
  df_plague_bed:      { anchorType: 'ground', allowedBiomes: ['plague_village'], minClearanceX: 20 },
  df_oak_chairs:      { anchorType: 'ground', allowedBiomes: ['plague_village', 'monastery_of_the_end', 'forgotten_king_palace'], minClearanceX: 16 },
  df_village_well:    { anchorType: 'ground', allowedBiomes: ['plague_village'], minClearanceX: 22 },
  df_dwarven_anvil:   { anchorType: 'ground', allowedBiomes: ['plague_village', 'subterranean_kingdom'], minClearanceX: 20 },
  df_treasure_hoard:  { anchorType: 'ground', allowedBiomes: ['subterranean_kingdom', 'forgotten_king_palace'], minClearanceX: 20 },
  df_saint_statue:    { anchorType: 'ground', allowedBiomes: ['monastery_of_the_end', 'forgotten_king_palace', 'alberia'], minClearanceX: 16 },
  df_giant_mushrooms: { anchorType: 'ground', allowedBiomes: ['witch_swamp'], minClearanceX: 16 },
  df_goblin_mushrooms:   { anchorType: 'ground', allowedBiomes: ['eldoria', 'sylvandor'], minClearanceX: 16 },
  df_goblin_garden:      { anchorType: 'ground', allowedBiomes: ['eldoria'], minClearanceX: 20 },
  df_canal_boat:         { anchorType: 'ground', allowedBiomes: ['aquaria'], minClearanceX: 20 },
  df_dragon_statue:      { anchorType: 'ground', allowedBiomes: ['drakoria', 'eclipsia'], minClearanceX: 18 },
  df_coastal_lighthouse: { anchorType: 'ground', allowedBiomes: ['aquaria'], minClearanceX: 18 },
  df_sunset_fountain:    { anchorType: 'ground', allowedBiomes: ['alberia'], minClearanceX: 20 },
  df_dream_mirror:       { anchorType: 'ground', allowedBiomes: ['oniria', 'valtherion'], minClearanceX: 16 },
  df_runic_lever: { anchorType: 'ground', allowedBiomes: ['eldoria', 'arvand', 'aurelion', 'drakoria'], minClearanceX: 16 },
  df_forge_cogwheel: { anchorType: 'ground', allowedBiomes: ['ignis', 'drakoria', 'arvand'], minClearanceX: 18 },
  df_arcane_beacon: { anchorType: 'ground', allowedBiomes: ['valtherion', 'alberia', 'noctheria', 'eclipsia'], minClearanceX: 16 },
  df_astral_portal: { anchorType: 'ground', allowedBiomes: ['noctheria', 'oniria', 'eclipsia'], minClearanceX: 18 },
  df_cascading_waterfall: { anchorType: 'ground', allowedBiomes: ['arvand', 'aquaria', 'aurelion'], minClearanceX: 18 },
  df_luminous_flora: { anchorType: 'ground', allowedBiomes: ['sylvandor', 'eldoria'], minClearanceX: 14 },
  df_village_fountain: { anchorType: 'ground', allowedBiomes: ['eldoria', 'alberia'], minClearanceX: 18 },
  df_astral_pillar: { anchorType: 'ground', allowedBiomes: ['oniria', 'valtherion'], minClearanceX: 16 },
  df_alpine_pine_shrine: { anchorType: 'ground', allowedBiomes: ['aurelion', 'sylvandor'], minClearanceX: 16 },
  df_dragon_banner:      { anchorType: 'ground', allowedBiomes: ['drakoria', 'noctheria', 'eclipsia'], minClearanceX: 14 },
  df_lantern_stump:   { anchorType: 'ground', allowedBiomes: ['plague_village', 'witch_swamp'], minClearanceX: 18 },

  // Etapa 4 — Ceiling / Overhead Arch ONLY
  df_belfry_bell:     { anchorType: 'ceiling', allowedBiomes: ['monastery_of_the_end', 'forgotten_king_palace'], requiresOverheadArch: true },
  df_hanging_cage:    { anchorType: 'ceiling', allowedBiomes: ['plague_village', 'monastery_of_the_end', 'subterranean_kingdom', 'forgotten_king_palace'], requiresOverheadArch: true },
  df_pulley_weight:   { anchorType: 'ceiling', allowedBiomes: ['eternal_war_fields', 'subterranean_kingdom'], requiresOverheadArch: true },

  // Etapa 4 — Wall-Mounted
  df_wall_tapestry:   { anchorType: 'wall', allowedBiomes: ['monastery_of_the_end', 'forgotten_king_palace'] },
  df_wall_banner:     { anchorType: 'wall', allowedBiomes: ['plague_village', 'eternal_war_fields', 'forgotten_king_palace'] },
  df_wall_torch:      { anchorType: 'wall', allowedBiomes: ['plague_village', 'monastery_of_the_end', 'eternal_war_fields', 'subterranean_kingdom', 'forgotten_king_palace'] },
  df_wall_signpost:   { anchorType: 'wall', allowedBiomes: ['plague_village', 'witch_swamp', 'eternal_war_fields'] },
  df_stained_window:  { anchorType: 'wall', allowedBiomes: ['monastery_of_the_end', 'forgotten_king_palace'] },
  df_weapon_trophy:   { anchorType: 'wall', allowedBiomes: ['eternal_war_fields', 'subterranean_kingdom', 'forgotten_king_palace'] },

  df_lm_windmill:    { anchorType: 'ground', allowedBiomes: ['eldoria'], minClearanceX: 22 },
  df_lm_fountain:    { anchorType: 'ground', allowedBiomes: ['eldoria', 'aquaria', 'aurelion', 'alberia', 'oniria'], minClearanceX: 20 },
  df_lm_crystals:    { anchorType: 'ground', allowedBiomes: ['sylvandor', 'arvand', 'oniria'], minClearanceX: 18 },
  df_lm_waterwheel:  { anchorType: 'ground', allowedBiomes: ['aquaria', 'eldoria'], minClearanceX: 20 },
  df_lm_spellbook:   { anchorType: 'ground', allowedBiomes: ['valtherion', 'eclipsia'], minClearanceX: 16 },
  df_lm_portal:      { anchorType: 'ground', allowedBiomes: ['valtherion', 'noctheria', 'eclipsia', 'oniria'], minClearanceX: 22 },
  df_lm_ignis_gear:  { anchorType: 'ground', allowedBiomes: ['ignis', 'arvand'], minClearanceX: 22 },
  df_lm_corrupt_pil: { anchorType: 'ground', allowedBiomes: ['noctheria', 'eclipsia'], minClearanceX: 16 },

  // Bridge gaps
  df_drawbridge:    { anchorType: 'bridge_gap', allowedBiomes: ['plague_village', 'witch_swamp', 'monastery_of_the_end', 'eternal_war_fields', 'subterranean_kingdom'] }
});

export function getPropRule(kind) {
  return DARK_FANTASY_PROP_RULES[kind] || null;
}

/**
 * Valida se um prop/mecanismo respeita estritamente sua ancoragem e bioma permitido.
 */
export function validatePropPlacement(prop, { levelId = 'W4-L1', solids = [], floorY = null } = {}) {
  const rule = getPropRule(prop?.kind);
  if (!rule) return { ok: true, reason: 'unmanaged_prop' };

  const biome = getDarkFantasyBiomeSpec(levelId);
  const biomeAliases = { eldoria: 'plague_village', sylvandor: 'witch_swamp', arvand: 'subterranean_kingdom', aquaria: 'monastery_of_the_end', valtherion: 'monastery_of_the_end', aurelion: 'monastery_of_the_end', ignis: 'subterranean_kingdom', noctheria: 'eternal_war_fields', eclipsia: 'forgotten_king_palace' };
  const resolvedBiomeId = biomeAliases[biome.id] || biome.id;
  if (Array.isArray(rule.allowedBiomes) && !rule.allowedBiomes.includes(biome.id) && !rule.allowedBiomes.includes(resolvedBiomeId)) {
    return { ok: false, reason: `Prop ${prop.kind} proibido no bioma ${biome.id} (${levelId})` };
  }

  if (rule.anchorType === 'ceiling') {
    // Sinos, lustres e gaiolas NUNCA podem ficar apoiados no chão (precisam estar elevados >= 72px acima do piso)
    const groundUnder = findSolidUnder(prop.x + (prop.w || 40) * 0.5, prop.y, solids);
    const refFloor = floorY ?? groundUnder?.y ?? null;
    if (refFloor !== null && (refFloor - (prop.y + (prop.h || 40))) < 42) {
      return { ok: false, reason: `Prop de teto ${prop.kind} posicionado perto demais/sobre o chão (y=${prop.y}, piso=${refFloor})` };
    }
    if (!prop.hasOverheadSupport && !prop.anchorY) {
      return { ok: false, reason: `Prop de teto ${prop.kind} sem suporte superior (arco/viga/teto)` };
    }
    // Em biomas externos, lustres/gaiolas/polias não podem flutuar no céu aberto (precisam de bioma fechado ou teto sólido acima)
    if (biome.environmentType === 'exterior' && prop.kind !== 'df_belfry_bell' && prop.kind !== 'df_bell') {
      const hasCeilingAbove = (solids || []).some((s) => s && s.y > 0 && (s.y + s.h) <= prop.y + 12 && (prop.x + (prop.w || 40) * 0.5) >= s.x && (prop.x + (prop.w || 40) * 0.5) <= s.x + s.w);
      if (!hasCeilingAbove) {
        return { ok: false, reason: `Prop de teto ${prop.kind} em bioma exterior (${biome.id}) sem teto/platô sólido acima` };
      }
    }
    return { ok: true, reason: 'ceiling_anchored' };
  }

  if (rule.anchorType === 'ground') {
    const pw = prop.w || 48;
    const solid = findSupportingSolid(prop.x, prop.y, pw, solids);
    if (!solid) {
      return { ok: false, reason: `Prop terrestre ${prop.kind} sem chão sólido firme em (${prop.x}, ${prop.y})` };
    }
    const margin = rule.minClearanceX || 12;
    if (prop.x < solid.x + margin - 10 || (prop.x + pw) > solid.x + solid.w - margin + 10) {
      return { ok: false, reason: `Prop terrestre ${prop.kind} ultrapassa a borda do precipício em x=${prop.x}` };
    }
    return { ok: true, reason: 'ground_anchored', solid };
  }

  return { ok: true, reason: rule.anchorType };
}

function findSupportingSolid(x, y, w, solids) {
  for (let i = 0; i < solids.length; i++) {
    const s = solids[i];
    if (!s || s.y <= 0) continue;
    if (Math.abs(s.y - y) <= 10 && x + w * 0.25 >= s.x && x + w * 0.75 <= s.x + s.w) {
      return s;
    }
  }
  return null;
}

function findSolidUnder(cx, y, solids) {
  let best = null;
  for (let i = 0; i < solids.length; i++) {
    const s = solids[i];
    if (!s || s.y <= 0) continue;
    if (cx >= s.x && cx <= s.x + s.w && s.y >= y) {
      if (!best || s.y < best.y) best = s;
    }
  }
  return best;
}
