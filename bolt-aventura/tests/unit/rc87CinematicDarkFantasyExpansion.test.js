import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DarkFantasyColossalEvents, W4_COLOSSAL_EVENT_MAP } from '../../src/worlds/dark_fantasy/DarkFantasyColossalEvents.js';
import {
  DarkFantasyCinematicSystems,
  DF_NEUTRAL_SPECIES_CATALOG,
  DF_LIVING_NPCS,
  DF_ELITE_DEFS
} from '../../src/gameplay/world/DarkFantasyCinematicSystems.js';
import { W4_SECONDARY_BOSS_DEFS } from '../../src/gameplay/enemies/DarkFantasySubBossSystem.js';
import { BoltAnimator } from '../../src/animation/BoltAnimator.js';
import { buildEncyclopediaHtml } from '../../src/ui/HubScreens.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';

const ROOT = process.cwd();

test('RC87: Todos os 15 novos spritesheets/cutscenes cinematográficos de Dark Fantasy existem e estão no manifest', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  assert.equal(manifest.cutscenes.length, 96); // 88 + 8 cutscenes do Hub Ecos (rc89)
  const allEntries = [
    ...manifest.core,
    ...manifest.cutscenes,
    ...(manifest.worlds?.W4 || []),
    ...Object.values(manifest.stageBundles || {}).flat()
  ];
  const ids = new Set(allEntries.map((x) => x.id));
  for (const reqId of [
    'bolt_reactions_12f', 'df_silver_fox_12f', 'df_neutral_species_6x4',
    'df_colossal_events', 'df_elites_4x8', 'boss_w4_vespera', 'boss_w4_auren',
    'df_living_npcs_6x4', 'df_mechanics_structures', 'df_foreground_landmarks',
    'df_museum_garden_8', 'cutscene_df_cin_colossal_dragon_0', 'cutscene_df_cin_silver_fox_alcove_0'
  ]) {
    assert.ok(ids.has(reqId), `Asset RC87 ausente no manifest: ${reqId}`);
    const item = allEntries.find((x) => x.id === reqId);
    assert.equal(fs.existsSync(path.join(ROOT, item.src.replace(/^\.\//, ''))), true, `Arquivo ausente: ${item.src}`);
  }
});

test('RC87: Evento obrigatório do Dragão Colossal (W4-L11) voa pelas nuvens projetando sombra dinâmica e cobre todas as 12 fases', () => {
  assert.equal(Object.keys(W4_COLOSSAL_EVENT_MAP).length, 12);
  const col = new DarkFantasyColossalEvents();
  col.load('W4-L11');
  assert.equal(col.active, true);
  assert.equal(col.spec.kind, 'dragon_flyover');
  let sawDragon = false;
  let sawShadow = false;
  let roared = false;
  for (let i = 0; i < 600; i++) {
    col.update(1 / 30, { audio: { playSfx(k) { if (k === 'w4_roar') roared = true; } } });
    if (col.isEventVisible()) sawDragon = true;
    if (col.shadowAlpha > 0.1) sawShadow = true;
  }
  assert.equal(sawDragon, true);
  assert.equal(sawShadow, true);
  assert.equal(roared, true);
});

test('RC87: Raposa de Prata, 6 Espécies Neutras, 6 NPCs Vivos com reações a skins, 4 Elites, 6 Subchefes, Museu e Jardim funcionam', () => {
  assert.equal(DF_NEUTRAL_SPECIES_CATALOG.length, 7);
  assert.equal(DF_LIVING_NPCS.length, 6);
  assert.equal(Object.keys(DF_ELITE_DEFS).length, 4);
  assert.equal(Object.keys(W4_SECONDARY_BOSS_DEFS).length, 6);
  assert.ok(W4_SECONDARY_BOSS_DEFS.boss_w4_vespera && W4_SECONDARY_BOSS_DEFS.boss_w4_auren);

  const sys = new DarkFantasyCinematicSystems();
  const l2 = WORLD_4_LEVELS[1]; // W4-L2 Sylvandor
  sys.load(l2, { narrative_flags: {} });
  assert.ok(sys.mushrooms.length >= 2);
  assert.ok(sys.silverFox);
  assert.ok(sys.neutralFauna.length >= 2);
  assert.ok(sys.livingNpcs.length >= 1);
  assert.ok(sys.elites.length >= 1);

  const anim = new BoltAnimator();
  anim.triggerReaction('watch_creature', 0.8);
  assert.equal(anim.getActiveReaction(), 'watch_creature');

  const fakeProg = {
    activeSlotId: 1,
    state: {
      fragments: ['FRAG_ORIGEM', 'FRAG_MEDO'], unlocked_collections: [], discovered_enemies: [],
      discovered_bosses: [], met_npcs: ['df_npc_bram'], memory_archive: {}, discovered_stories: [],
      discovered_creatures: ['silver_fox', 'sylvan_star_stag']
    }
  };
  assert.ok(buildEncyclopediaHtml(fakeProg, 'museum').includes('Museu dos Sete Universos'));
  assert.ok(buildEncyclopediaHtml(fakeProg, 'garden').includes('Raposa de Prata'));
});
