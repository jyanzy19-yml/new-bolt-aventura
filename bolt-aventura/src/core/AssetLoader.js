export const FALLBACK_MANIFEST = Object.freeze({
  version: '1.0.0-rc95',
  core: [
    { id: 'icon_192', type: 'image', src: './icons/icon-192.png' },
    { id: 'bolt_skins_atlas', type: 'json', src: './assets/sprites/bolt-skins-atlas.json' },
    { id: 'enemies_atlas', type: 'json', src: './assets/sprites/enemies-atlas.json' },
    { id: 'world_tiles', type: 'image', src: './assets/tiles/world-tiles.png' },
    { id: 'entities_world', type: 'image', src: './assets/sprites/entities-world.png' },
    { id: 'entities_world_atlas', type: 'json', src: './assets/sprites/entities-world-atlas.json' },
    { id: 'world_props', type: 'image', src: './assets/sprites/world-props.png' },
    { id: 'world_props_atlas', type: 'json', src: './assets/sprites/world-props-atlas.json' },
    { id: 'menu_backdrop', type: 'image', src: './assets/ui/menu-backdrop.png' },
    { id: 'nexo_sheet', type: 'image', src: './assets/sprites/nexo-sheet.png' },
    { id: 'nexo_atlas', type: 'json', src: './assets/sprites/nexo-atlas.json' },
    { id: 'enemies_expanded_atlas', type: 'json', src: './assets/sprites/enemies-expanded-atlas.json' },
    { id: 'bosses_atlas', type: 'json', src: './assets/sprites/bosses-atlas.json' },
    { id: 'interactables_anim', type: 'image', src: './assets/sprites/objects/interactables_anim.png' },
    { id: 'interactables_anim_atlas', type: 'json', src: './assets/sprites/objects/interactables-anim-atlas.json' },
    { id: 'entities_world_anim', type: 'image', src: './assets/sprites/objects/entities_world_anim.png' },
    { id: 'entities_world_anim_atlas', type: 'json', src: './assets/sprites/objects/entities-world-anim-atlas.json' },
    { id: 'world_decor_anim', type: 'image', src: './assets/sprites/objects/world_decor_anim.png' },
    { id: 'world_decor_anim_atlas', type: 'json', src: './assets/sprites/objects/world-decor-anim-atlas.json' },
    { id: 'world_props_anim', type: 'image', src: './assets/sprites/objects/world_props_anim.png' },
    { id: 'world_props_anim_atlas', type: 'json', src: './assets/sprites/objects/world-props-anim-atlas.json' },
    { id: 'special_platforms', type: 'image', src: './assets/sprites/platforms/special_platforms.png' },
    { id: 'special_platforms_atlas', type: 'json', src: './assets/sprites/platforms/special-platforms-atlas.json' },
    { id: 'hazards_and_doors', type: 'image', src: './assets/sprites/hazards/hazards_and_doors.png' },
    { id: 'hazards_doors_atlas', type: 'json', src: './assets/sprites/hazards/hazards-doors-atlas.json' },
    { id: 'weapons_and_projectiles', type: 'image', src: './assets/sprites/weapons/weapons_and_projectiles.png' },
    { id: 'weapons_projectiles_atlas', type: 'json', src: './assets/sprites/weapons/weapons-projectiles-atlas.json' },
    { id: 'ambient_npcs_and_fauna', type: 'image', src: './assets/sprites/npcs/ambient_npcs_and_fauna.png' },
    { id: 'ambient_npcs_atlas', type: 'json', src: './assets/sprites/npcs/ambient-npcs-atlas.json' },
    { id: 'particles_and_vfx', type: 'image', src: './assets/sprites/vfx/particles_and_vfx.png' },
    { id: 'vfx_atlas', type: 'json', src: './assets/sprites/vfx/vfx-atlas.json' },
    { id: 'interactables_sheet', type: 'image', src: './assets/sprites/interactables-sheet.png' },
    { id: 'interactables_atlas', type: 'json', src: './assets/sprites/interactables-atlas.json' },
    { id: 'world_decor_sheet', type: 'image', src: './assets/sprites/world-decor-sheet.png' },
    { id: 'world_decor_atlas', type: 'json', src: './assets/sprites/world-decor-atlas.json' },
    { id: 'world_select_bg', type: 'image', src: './assets/ui/world-select-bg.png' },
    { id: 'world_select_cards', type: 'image', src: './assets/ui/world-select-cards.png' },
    { id: 'ui_joy_base', type: 'image', src: './assets/ui/controls/joy_base.png' },
    { id: 'ui_joy_knob', type: 'image', src: './assets/ui/controls/joy_knob.png' },
    { id: 'ui_btn_arma', type: 'image', src: './assets/ui/controls/btn_arma.png' },
    { id: 'ui_btn_nexo', type: 'image', src: './assets/ui/controls/btn_nexo.png' },
    { id: 'ui_btn_int', type: 'image', src: './assets/ui/controls/btn_int.png' },
    { id: 'ui_btn_dash', type: 'image', src: './assets/ui/controls/btn_dash.png' },
    { id: 'ui_btn_tiro', type: 'image', src: './assets/ui/controls/btn_tiro.png' },
    { id: 'ui_btn_pulo', type: 'image', src: './assets/ui/controls/btn_pulo.png' },
    { id: 'ui_menu_logo', type: 'image', src: './assets/ui/menu/menu_logo.png' },
    { id: 'ui_menu_btn_conquistas', type: 'image', src: './assets/ui/menu/btn_conquistas.png' },
    { id: 'ui_menu_btn_historia', type: 'image', src: './assets/ui/menu/btn_historia.png' },
    { id: 'ui_menu_btn_progresso', type: 'image', src: './assets/ui/menu/btn_progresso.png' },
    { id: 'ui_menu_btn_configuracoes', type: 'image', src: './assets/ui/menu/btn_configuracoes.png' },
    { id: 'ui_menu_btn_continue', type: 'image', src: './assets/ui/menu/btn_continue.png' },
    { id: 'ui_menu_btn_novo_jogo', type: 'image', src: './assets/ui/menu/btn_novo_jogo.png' },
    { id: 'ui_menu_btn_skins', type: 'image', src: './assets/ui/menu/btn_skins.png' },
    { id: 'ui_menu_btn_loja', type: 'image', src: './assets/ui/menu/btn_loja.png' },
    { id: 'ui_settings_unlock_banner', type: 'image', src: './assets/ui/settings-unlock-banner.png' },
    { id: 'ui_stage_w4_l1', type: 'image', src: './assets/ui/stages/w4_l1.png' },
    { id: 'ui_stage_w4_l2', type: 'image', src: './assets/ui/stages/w4_l2.png' },
    { id: 'ui_stage_w4_l3', type: 'image', src: './assets/ui/stages/w4_l3.png' },
    { id: 'ui_stage_w4_l4', type: 'image', src: './assets/ui/stages/w4_l4.png' },
    { id: 'ui_stage_w4_l5', type: 'image', src: './assets/ui/stages/w4_l5.png' },
    { id: 'ui_stage_w4_l6', type: 'image', src: './assets/ui/stages/w4_l6.png' },
    { id: 'ui_stage_w4_l7', type: 'image', src: './assets/ui/stages/w4_l7.png' },
    { id: 'ui_stage_w4_l8', type: 'image', src: './assets/ui/stages/w4_l8.png' },
    { id: 'ui_stage_w4_l9', type: 'image', src: './assets/ui/stages/w4_l9.png' },
    { id: 'ui_stage_w4_l10', type: 'image', src: './assets/ui/stages/w4_l10.png' },
    { id: 'ui_stage_w4_l11', type: 'image', src: './assets/ui/stages/w4_l11.png' },
    { id: 'ui_stage_w4_l12', type: 'image', src: './assets/ui/stages/w4_l12.png' },
    { id: 'ui_menus_cosmic_bg', type: 'image', src: './assets/ui/menus-cosmic-bg.png' },
    { id: 'ui_skin_pedestal_stage', type: 'image', src: './assets/ui/skin-pedestal-stage.png' },
    { id: 'ui_skin_legendary_bg', type: 'image', src: './assets/ui/skin-legendary-bg.png' },
    { id: 'world_fragments_anim', type: 'image', src: './assets/sprites/objects/world_fragments_anim.png' },
    { id: 'ui_shop_item_crimson_elixir', type: 'image', src: './assets/ui/shop/item_crimson_elixir.png' },
    { id: 'ui_shop_item_obsidian_aegis', type: 'image', src: './assets/ui/shop/item_obsidian_aegis.png' },
    { id: 'ui_shop_item_umbral_tonic', type: 'image', src: './assets/ui/shop/item_umbral_tonic.png' },
    { id: 'ui_shop_item_rune_core', type: 'image', src: './assets/ui/shop/item_rune_core.png' },
    { id: 'ui_shop_item_raven_amulet', type: 'image', src: './assets/ui/shop/item_raven_amulet.png' },
    { id: 'ui_shop_item_overcharge_prism', type: 'image', src: './assets/ui/shop/item_overcharge_prism.png' },
    { id: 'ui_hud_portraits', type: 'image', src: './assets/ui/hud/bolt_hud_portraits_4x4.png' },
    { id: 'ui_hud_icons', type: 'image', src: './assets/ui/hud/hud_menu_icons_4x4.png' },
    { id: 'ui_hud_atlas', type: 'json', src: './assets/ui/hud/hud_atlas.json' },
    { id: 'ui_hud_hp_bar', type: 'image', src: './assets/ui/hud/hud_hp_bar_frame.png' },
    { id: 'ui_hud_energy_bar', type: 'image', src: './assets/ui/hud/hud_energy_bar_frame.png' },
    { id: 'ui_hud_boss_bar', type: 'image', src: './assets/ui/hud/hud_boss_bar_frame.png' },
    { id: 'ui_hud_progress_track', type: 'image', src: './assets/ui/hud/hud_progress_track.png' },
    { id: 'ui_hud_banner_frame', type: 'image', src: './assets/ui/hud/hud_banner_frame.png' },
    { id: 'ui_hud_hex_badge', type: 'image', src: './assets/ui/hud/hud_hex_badge.png' },
    { id: 'ui_world_emblems', type: 'image', src: './assets/ui/menus/world_emblems_4x2.png' },
    { id: 'ui_btn_normal', type: 'image', src: './assets/ui/menus/btn_frame_normal.png' },
    { id: 'ui_btn_hover', type: 'image', src: './assets/ui/menus/btn_frame_hover.png' },
    { id: 'ui_btn_pressed', type: 'image', src: './assets/ui/menus/btn_frame_pressed.png' },
    { id: 'ui_card_ornate', type: 'image', src: './assets/ui/menus/card_frame_ornate.png' },
    { id: 'ui_victory_crest', type: 'image', src: './assets/ui/menus/victory_crest.png' },
    { id: 'ui_defeat_crest', type: 'image', src: './assets/ui/menus/defeat_crest.png' },
    { id: 'ui_menu_nav_icons', type: 'image', src: './assets/ui/menus/menu_nav_icons_4x1.png' },
    { id: 'ui_world_eternity_card', type: 'image', src: './assets/ui/menus/world_eternity_card.png' },
    { id: 'vfx_weather_rain_snow', type: 'image', src: './assets/sprites/vfx/weather_rain_snow_16f.png' },
    { id: 'vfx_weather_atlas', type: 'json', src: './assets/sprites/vfx/weather-vfx-atlas.json' },
    { id: 'world_market_stalls', type: 'image', src: './assets/sprites/objects/world_market_stalls.png' },
    { id: 'world_market_stalls_atlas', type: 'json', src: './assets/sprites/objects/world-market-stalls-atlas.json' },
    { id: 'world_trade_goods', type: 'image', src: './assets/sprites/objects/world_trade_goods.png' },
    { id: 'world_trade_goods_atlas', type: 'json', src: './assets/sprites/objects/world-trade-goods-atlas.json' },
    { id: 'bolt_reactions_12f', type: 'image', src: './assets/sprites/skins/bolt_reactions_12f.png' },
    { id: 'df_neutral_species_6x4', type: 'image', src: './assets/dark_fantasy/fauna/df_neutral_species_6x4.png' },
    { id: 'df_museum_garden_8', type: 'image', src: './assets/dark_fantasy/museum_garden/df_museum_garden_8.png' },
    { id: 'ecos_hub_landmarks', type: 'image', src: './assets/hub/ecos_hub_landmarks.png' },
    { id: 'ecos_hub_portals', type: 'image', src: './assets/hub/ecos_hub_portals.png' },
    { id: 'ecos_hub_sky_bg', type: 'image', src: './assets/hub/ecos_hub_sky_bg.png' },
    { id: 'ecos_hub_sanctuary_bg', type: 'image', src: './assets/hub/ecos_hub_sanctuary_bg.png' },
    { id: 'ecos_named_npcs_4x34', type: 'image', src: './assets/sprites/narrative_npcs/ecos_named_npcs_4x34.png' },
    { id: 'ecos_relics_4x48', type: 'image', src: './assets/sprites/relics/ecos_relics_4x48.png' },
    { id: 'ecos_ui_vfx', type: 'image', src: './assets/ui/expansion/ecos_ui_vfx.png' },
    { id: 'ui_icons_32bit_sheet', type: 'image', src: './assets/ui/menus/ui_icons_32bit_sheet.png' },
    { id: 'ui_fragment_gems_7x2', type: 'image', src: './assets/ui/menu/fragment_gems_7x2.png' },
    { id: 'ui_diorama_sky', type: 'image', src: './assets/ui/menu/diorama_sky.png' },
    { id: 'ui_diorama_horizon', type: 'image', src: './assets/ui/menu/diorama_horizon.png' },
    { id: 'ui_diorama_foreground', type: 'image', src: './assets/ui/menu/diorama_foreground.png' },
    { id: 'ui_theme_crystal_citadel', type: 'image', src: './assets/ui/menu/theme_crystal_citadel.png' },
    { id: 'ui_rank_medals_4x1', type: 'image', src: './assets/ui/menus/rank_medals_4x1.png' },
    { id: 'ui_trophy_badges_sheet', type: 'image', src: './assets/ui/menus/trophy_badges_sheet.png' },
    { id: 'ui_nexo_portraits_4x2', type: 'image', src: './assets/ui/menus/nexo_menu_portraits_4x2.png' },
    { id: 'ui_arsenal_cards_sheet', type: 'image', src: './assets/ui/menus/arsenal_cards_sheet.png' },
    { id: 'ui_panel_header_bar', type: 'image', src: './assets/ui/menus/panel_header_bar.png' },
    { id: 'ui_toast_frame_32bit', type: 'image', src: './assets/ui/menus/toast_frame_32bit.png' },
    { id: 'ui_modal_frame_holo', type: 'image', src: './assets/ui/menus/modal_frame_holo.png' },
    { id: 'ui_slider_track', type: 'image', src: './assets/ui/menus/slider_track.png' },
    { id: 'ui_slider_knob_crystal', type: 'image', src: './assets/ui/menus/slider_knob_crystal.png' },
    { id: 'ui_toggle_on', type: 'image', src: './assets/ui/menus/toggle_on.png' },
    { id: 'ui_toggle_off', type: 'image', src: './assets/ui/menus/toggle_off.png' },
    { id: 'ui_portal_anim_8f', type: 'image', src: './assets/ui/menus/portal_anim_8f.png' },
    { id: 'ui_tutorial_bot_8f', type: 'image', src: './assets/ui/menus/tutorial_bot_8f.png' },
    { id: 'ui_universe_clear_crest', type: 'image', src: './assets/ui/menus/universe_clear_crest.png' },
    { id: 'ui_photo_frame_overlay', type: 'image', src: './assets/ui/menus/photo_frame_overlay.png' },
    { id: 'ui_load_w1', type: 'image', src: './assets/ui/loading/load_w1.png' },
    { id: 'ui_load_w2', type: 'image', src: './assets/ui/loading/load_w2.png' },
    { id: 'ui_load_w3', type: 'image', src: './assets/ui/loading/load_w3.png' },
    { id: 'ui_load_w4', type: 'image', src: './assets/ui/loading/load_w4.png' },
    { id: 'ui_load_w5', type: 'image', src: './assets/ui/loading/load_w5.png' },
    { id: 'ui_load_w6', type: 'image', src: './assets/ui/loading/load_w6.png' },
    { id: 'ui_load_w7', type: 'image', src: './assets/ui/loading/load_w7.png' },
    { id: 'ui_load_final', type: 'image', src: './assets/ui/loading/load_final.png' }
  ],
  worlds: {},
  skins: {},
  cutscenes: [],
  audio: []
});

export const SKIN_SPRITESHEET_MAP = Object.freeze({
  bolt_original:           { id: 'bolt_skin_bolt_original',           skinId: 'bolt_original',           type: 'image', src: './assets/sprites/skins/bolt_original.png',           width: 768, height: 1408 },
  skin_w1_cybercore:       { id: 'bolt_skin_skin_w1_cybercore',       skinId: 'skin_w1_cybercore',       type: 'image', src: './assets/sprites/skins/skin_w1_cybercore.png',       width: 768, height: 1408 },
  skin_w2_egito:           { id: 'bolt_skin_skin_w2_egito',           skinId: 'skin_w2_egito',           type: 'image', src: './assets/sprites/skins/skin_w2_egito.png',           width: 768, height: 1408 },
  skin_w3_segredos:        { id: 'bolt_skin_skin_w3_segredos',        skinId: 'skin_w3_segredos',        type: 'image', src: './assets/sprites/skins/skin_w3_segredos.png',        width: 768, height: 1408 },
  skin_w4_dark:            { id: 'bolt_skin_skin_w4_dark',            skinId: 'skin_w4_dark',            type: 'image', src: './assets/sprites/skins/skin_w4_dark.png',            width: 768, height: 1408 },
  skin_w5_medieval:        { id: 'bolt_skin_skin_w5_medieval',        skinId: 'skin_w5_medieval',        type: 'image', src: './assets/sprites/skins/skin_w5_medieval.png',        width: 768, height: 1408 },
  skin_w6_vaporwave:       { id: 'bolt_skin_skin_w6_vaporwave',       skinId: 'skin_w6_vaporwave',       type: 'image', src: './assets/sprites/skins/skin_w6_vaporwave.png',       width: 768, height: 1408 },
  skin_w7_natal:           { id: 'bolt_skin_skin_w7_natal',           skinId: 'skin_w7_natal',           type: 'image', src: './assets/sprites/skins/skin_w7_natal.png',           width: 768, height: 1408 },
  skin_legendary_eternity: { id: 'bolt_skin_skin_legendary_eternity', skinId: 'skin_legendary_eternity', type: 'image', src: './assets/sprites/skins/skin_legendary_eternity.png', width: 768, height: 1408 }
});

const noop = () => {};

export class AssetLoader {
  constructor() {
    this.cache = new Map();
    this.inFlight = new Map();
    this.worldOwnedKeys = new Map();
    this.stageOwnedKeys = new Map(); // worldId -> Set<assetId>
    this.coreKeys = new Set();
    this.cutsceneKeys = new Map(); // cutsceneId -> Set<assetId>
    this.loadedSkinKeys = new Map(); // skinId -> assetId
    this.activeSkinId = null;
    this.manifest = null;
    this.errors = [];
  }

  get(id) {
    return this.cache.get(id) ?? null;
  }

  has(id) {
    return this.cache.has(id);
  }

  getCacheStats() {
    return {
      totalCached: this.cache.size,
      coreCached: this.coreKeys.size,
      activeWorlds: [...this.worldOwnedKeys.keys()],
      activeCutscenes: [...this.cutsceneKeys.keys()],
      activeSkinId: this.activeSkinId,
      loadedSkins: [...this.loadedSkinKeys.keys()],
      errorCount: this.errors.length
    };
  }

  getMemoryFootprintSummary() {
    let worldKeys = 0;
    for (const set of this.worldOwnedKeys.values()) worldKeys += set.size;
    let cutsceneCount = 0;
    for (const set of this.cutsceneKeys.values()) cutsceneCount += set.size;
    return {
      totalEntries: this.cache.size,
      coreEntries: this.coreKeys.size,
      worldEntries: worldKeys,
      cutsceneEntries: cutsceneCount,
      skinEntries: this.loadedSkinKeys.size,
      inFlight: this.inFlight.size
    };
  }

  async loadCore(onProgress = noop) {
    this.errors = [];
    onProgress(0.02, 'Lendo manifesto de assets...');

    this.manifest = await this._loadManifest();
    const coreList = Array.isArray(this.manifest?.core) ? this.manifest.core : [];
    const total = coreList.length;
    let done = 0;
    let loaded = 0;

    await Promise.all(coreList.map(async (item) => {
      try {
        const value = await this._loadItem(item);
        if (value !== null) {
          this.coreKeys.add(item.id);
          loaded++;
        }
      } catch (err) {
        this.errors.push({ id: item.id, error: err?.message || String(err) });
      } finally {
        done++;
        onProgress(total ? 0.05 + (done / total) * 0.9 : 0.95,
          `Carregando recurso ${done}/${total}: ${item.id}`);
      }
    }));

    onProgress(1, this.errors.length
      ? `Carregamento concluído com ${this.errors.length} recurso(s) indisponível(is).`
      : 'Recursos essenciais prontos.');
    return { loaded, total, errors: this.errors.map((entry) => ({ ...entry })) };
  }

  async _loadManifest() {
    if (typeof fetch !== 'function') return FALLBACK_MANIFEST;
    try {
      const response = await fetch('./assets/manifest.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const manifest = await response.json();
      if (!manifest || !Array.isArray(manifest.core)) throw new Error('Manifesto sem lista core válida.');
      return manifest;
    } catch (err) {
      this.errors.push({ id: 'manifest', error: err?.message || String(err) });
      return FALLBACK_MANIFEST;
    }
  }

  async loadCutsceneArt(cutsceneId, explicitArtKeys = null) {
    const prefix = `cutscene_${cutsceneId}_`;
    const keySet = Array.isArray(explicitArtKeys) && explicitArtKeys.length ? new Set(explicitArtKeys) : null;
    const list = (this.manifest?.cutscenes || []).filter((item) => item.id?.startsWith(prefix) || (keySet && keySet.has(item.id)));
    const owned = this.cutsceneKeys.get(cutsceneId) || new Set();
    const results = await Promise.allSettled(list.map(async (item) => {
      const value = await this._loadItem(item);
      if (value !== null) owned.add(item.id);
      return value;
    }));
    if (owned.size > 0) this.cutsceneKeys.set(cutsceneId, owned);
    return {
      loaded: results.filter((result) => result.status === 'fulfilled' && result.value !== null).length,
      total: list.length,
      errors: results.filter((result) => result.status === 'rejected').map((result) => result.reason?.message || String(result.reason))
    };
  }

  releaseCutsceneArt(cutsceneId = null) {
    let evicted = 0;
    for (const [cid, keySet] of [...this.cutsceneKeys.entries()]) {
      if (cutsceneId && cid !== cutsceneId) continue;
      for (const key of keySet) {
        if (!this.coreKeys.has(key) && this.cache.delete(key)) {
          evicted++;
        }
      }
      this.cutsceneKeys.delete(cid);
    }
    return evicted;
  }

  /**
   * Carrega sob demanda apenas a spritesheet individual da skin solicitada (`assets/sprites/skins/<skinId>.png`)
   * e libera automaticamente da RAM/cache a skin anterior quando `evictOthers` é true.
   */
  async loadSkinSpritesheet(skinId = 'bolt_original', { evictOthers = true } = {}) {
    const resolvedId = SKIN_SPRITESHEET_MAP[skinId] ? skinId : 'bolt_original';
    const manifestEntry = this.manifest?.skins?.[resolvedId] || SKIN_SPRITESHEET_MAP[resolvedId];
    if (!manifestEntry) return null;

    let img = null;
    try {
      img = await this._loadItem(manifestEntry);
      if (img !== null) {
        this.loadedSkinKeys.set(resolvedId, manifestEntry.id);
        this.activeSkinId = resolvedId;
      }
    } catch (err) {
      this.errors.push({ id: manifestEntry.id, error: err?.message || String(err) });
    }

    if (evictOthers) {
      this.releaseUnusedSkins(resolvedId);
    }
    return img;
  }

  getSkinSpritesheet(skinId = null) {
    const target = skinId || this.activeSkinId || 'bolt_original';
    const exact = this.cache.get(`bolt_skin_${target}`);
    if (exact) return exact;
    if (this.activeSkinId) {
      const active = this.cache.get(`bolt_skin_${this.activeSkinId}`);
      if (active) return active;
    }
    return this.cache.get('bolt_skin_bolt_original') ?? null;
  }

  releaseUnusedSkins(keepSkinId = null) {
    let evicted = 0;
    for (const [sid, key] of [...this.loadedSkinKeys.entries()]) {
      if (keepSkinId && sid === keepSkinId) continue;
      if (!this.coreKeys.has(key) && this.cache.delete(key)) {
        evicted++;
      }
      this.loadedSkinKeys.delete(sid);
    }
    return evicted;
  }

  async loadAudioBuffers(audioContext) {
    if (!audioContext || typeof fetch !== 'function') return { sfx: new Map(), music: new Map() };
    const sfx = new Map();
    const music = new Map();
    const audioList = this.manifest?.audio || [];

    await Promise.allSettled(audioList.map(async (item) => {
      try {
        const buffer = await this._loadAudioBuffer(item, audioContext);
        if (!buffer) return;
        this.coreKeys.add(item.id);
        if (item.sfxKey) sfx.set(item.sfxKey, buffer);
        if (item.musicKey) music.set(item.musicKey, buffer);
      } catch (err) {
        this.errors.push({ id: item.id, error: err?.message || String(err) });
      }
    }));
    return { sfx, music };
  }

  async loadWorldAudioBuffer(worldId, audioContext) {
    if (!audioContext || !worldId) return null;
    const bundle = this.manifest?.worlds?.[worldId] || [];
    const musicItem = bundle.find((item) => item.type === 'audio' && item.musicKey === worldId);
    if (!musicItem) return null;
    try {
      const buf = await this._loadAudioBuffer(musicItem, audioContext);
      if (buf) {
        if (!this.worldOwnedKeys.has(worldId)) this.worldOwnedKeys.set(worldId, new Set());
        this.worldOwnedKeys.get(worldId).add(musicItem.id);
      }
      return buf;
    } catch (err) {
      this.errors.push({ id: musicItem.id, error: err?.message || String(err) });
      return null;
    }
  }

  async loadWorldAmbientBuffer(worldId, audioContext) {
    if (!audioContext || !worldId) return null;
    const bundle = this.manifest?.worlds?.[worldId] || [];
    const ambItem = bundle.find((item) => item.type === 'audio' && item.ambientKey === worldId);
    if (!ambItem) return null;
    try {
      const buf = await this._loadAudioBuffer(ambItem, audioContext);
      if (buf) {
        if (!this.worldOwnedKeys.has(worldId)) this.worldOwnedKeys.set(worldId, new Set());
        this.worldOwnedKeys.get(worldId).add(ambItem.id);
      }
      return buf;
    } catch (err) {
      this.errors.push({ id: ambItem.id, error: err?.message || String(err) });
      return null;
    }
  }

  async prepareLevelAssets(levelData, onProgress = noop, { audioContext = null, skinId = null } = {}) {
    if (!levelData?.level_id || levelData.world_id === undefined) {
      throw new TypeError('levelData precisa conter level_id e world_id válidos.');
    }
    const worldId = levelData.world_id;
    onProgress(0.1, `Preparando bundle de ${worldId} (${levelData.level_id})...`);

    const worldBundle = Array.isArray(this.manifest?.worlds?.[worldId]) ? this.manifest.worlds[worldId] : [];
    const stageBundle = Array.isArray(this.manifest?.stageBundles?.[levelData.level_id]) ? this.manifest.stageBundles[levelData.level_id] : [];
    const owned = this.worldOwnedKeys.get(worldId) || new Set();
    this.worldOwnedKeys.set(worldId, owned);
    const stageOwned = this.stageOwnedKeys.get(levelData.level_id) || new Set();
    this.stageOwnedKeys.set(levelData.level_id, stageOwned);
    const combinedBundle = [
      ...worldBundle.map((item) => ({ item, ownerSet: owned })),
      ...stageBundle.map((item) => ({ item, ownerSet: stageOwned }))
    ];

    const totalTasks = Math.max(1, combinedBundle.length);
    let done = 0;
    let loadedAssets = 0;

    await Promise.all(combinedBundle.map(async ({ item, ownerSet }) => {
      try {
        let value = null;
        if (item.type === 'audio') {
          if (audioContext) {
            value = await this._loadAudioBuffer(item, audioContext);
          }
        } else {
          value = await this._loadItem(item);
        }
        if (value !== null) {
          ownerSet.add(item.id);
          loadedAssets++;
        }
      } catch (err) {
        this.errors.push({ id: item.id, error: err?.message || String(err) });
      } finally {
        done++;
        onProgress(0.15 + (done / totalTasks) * 0.72, `Carregando ${levelData.level_id}: ${item.id} (${done}/${totalTasks})`);
      }
    }));
    this.disposeStageCache(levelData.level_id);

    // Ensure only the active BOLT skin spritesheet is loaded in RAM (evicts previous skin)
    const targetSkin = skinId || this.activeSkinId;
    if (targetSkin) {
      await this.loadSkinSpritesheet(targetSkin, { evictOthers: true });
    }

    const worldKey = `theme:${worldId}`;
    owned.add(worldKey);
    this.cache.set(worldKey, {
      ready: true,
      worldId,
      tileAtlasReady: this.cache.has('world_tiles'),
      bundleSize: worldBundle.length,
      loadedAssets,
      preparedAt: Date.now(),
      resourceScope: worldBundle.length > 0 ? 'world-bundle' : 'metadata-only'
    });

    onProgress(1, 'Pronto.');
    return { worldId, loadedAssets, bundleSize: worldBundle.length };
  }

  disposeStageCache(exceptLevelId = null) {
    let evicted = 0;
    for (const [lvlId, keySet] of [...this.stageOwnedKeys.entries()]) {
      if (lvlId === exceptLevelId) continue;
      for (const key of keySet) {
        if (!this.coreKeys.has(key) && this.cache.delete(key)) evicted++;
      }
      this.stageOwnedKeys.delete(lvlId);
    }
    return evicted;
  }

  disposeLevelCache(exceptWorldId = null) {
    let evicted = 0;
    for (const [worldId, keySet] of [...this.worldOwnedKeys.entries()]) {
      if (worldId === exceptWorldId) continue;
      for (const key of keySet) {
        if (!this.coreKeys.has(key) && this.cache.delete(key)) {
          evicted++;
        }
      }
      this.worldOwnedKeys.delete(worldId);
    }
    // Also clean any orphan theme:* keys
    for (const key of [...this.cache.keys()]) {
      if (key.startsWith('theme:') && key !== `theme:${exceptWorldId}`) {
        if (this.cache.delete(key)) evicted++;
      }
    }
    return evicted;
  }

  async _loadAudioBuffer(item, audioContext) {
    if (!item?.id || !item?.src) throw new TypeError('Definição de áudio inválida.');
    if (this.cache.has(item.id)) return this.cache.get(item.id);
    if (this.inFlight.has(item.id)) return this.inFlight.get(item.id);
    if (!audioContext || typeof fetch !== 'function') return null;

    const task = (async () => {
      const response = await fetch(item.src);
      if (!response.ok) throw new Error(`HTTP ${response.status} ao carregar ${item.src}`);
      const buffer = await audioContext.decodeAudioData(await response.arrayBuffer());
      this.cache.set(item.id, buffer);
      return buffer;
    })();

    this.inFlight.set(item.id, task);
    try {
      return await task;
    } finally {
      this.inFlight.delete(item.id);
    }
  }

  async _loadItem(item) {
    if (!item?.id || !item?.src) throw new TypeError('Definição de asset inválida: id/src obrigatórios.');
    if (this.cache.has(item.id)) return this.cache.get(item.id);
    if (this.inFlight.has(item.id)) return this.inFlight.get(item.id);

    const task = (async () => {
      let value = null;
      if (item.type === 'image') {
        if (typeof Image === 'undefined') return null;
        value = await this._loadImage(item.id, item.src);
      } else if (item.type === 'json') {
        if (typeof fetch !== 'function') return null;
        const response = await fetch(item.src);
        if (!response.ok) throw new Error(`HTTP ${response.status} ao carregar ${item.src}`);
        value = await response.json();
        this.cache.set(item.id, value);
      }
      return value;
    })();

    this.inFlight.set(item.id, task);
    try {
      return await task;
    } finally {
      this.inFlight.delete(item.id);
    }
  }

  _loadImage(id, src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        this.cache.set(id, image);
        resolve(image);
      };
      image.onerror = () => reject(new Error(`Falha ao carregar imagem: ${src}`));
      image.src = src;
    });
  }
}
