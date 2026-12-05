import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { SANCTUARY_SPACE_IDS, getSanctuarySpaceById } from '../../src/levels/SanctuarySpaces.js';
import { SanctuarySpaceController } from '../../src/gameplay/world/SanctuarySpaceController.js';
import { DarkFantasyCinematicSystems } from '../../src/gameplay/world/DarkFantasyCinematicSystems.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { BoltAnimator } from '../../src/animation/BoltAnimator.js';
import { buildEncyclopediaHtml } from '../../src/ui/HubScreens.js';

const ROOT = process.cwd();

test('RC88: Todas as 12 fases W4 possuem dfCinematicAnchors autorais com microárea secreta, mirante e monumento de encerramento', () => {
  assert.equal(WORLD_4_LEVELS.length, 12);
  for (const lvl of WORLD_4_LEVELS) {
    const a = lvl.dfCinematicAnchors;
    assert.ok(a, `${lvl.level_id} sem dfCinematicAnchors`);
    assert.ok(a.microarea && a.microarea.title, `${lvl.level_id} sem microárea secreta autoral`);
    assert.ok(a.overlook && a.overlook.label, `${lvl.level_id} sem mirante panorâmico`);
    assert.ok(a.endingLandmark && a.endingLandmark.label, `${lvl.level_id} sem monumento de encerramento`);
  }
  const sys = new DarkFantasyCinematicSystems();
  sys.load(WORLD_4_LEVELS[3], { completed_level_ids: ['W4-L4'], narrative_flags: {} });
  assert.equal(sys.structures.length, 2);
  assert.ok(sys.npcPairs.length >= 1, 'Deve existir dupla de NPCs conversando');
  assert.ok(sys.livingNpcs[0].lines[0].includes('de volta'), 'Diálogo deve evoluir após conclusão da fase');
});

test('RC88: Museu dos Sete Universos e Jardim de Espécies 2D são jogáveis e possuem backdrops reais no manifest', () => {
  const mLvl = getSanctuarySpaceById(SANCTUARY_SPACE_IDS.MUSEUM);
  const gLvl = getSanctuarySpaceById(SANCTUARY_SPACE_IDS.GARDEN);
  assert.ok(mLvl && mLvl.isSanctuary && gLvl && gLvl.isSanctuary);
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/sanctuary/museum_hall_bg.png')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/sanctuary/species_garden_bg.png')), true);

  const ctrl = new SanctuarySpaceController();
  ctrl.load(mLvl, { fragments: ['FRAG_ORIGEM', 'FRAG_MEDO'], unlocked_collections: [], memory_archive: {} });
  assert.equal(ctrl.active, true);
  assert.ok(ctrl.exhibits.length >= 10);

  ctrl.load(gLvl, { discovered_creatures: ['silver_fox', 'sylvan_star_stag'] });
  assert.equal(ctrl.liveSpecies.length, 2);

  const fakeProg = { activeSlotId: 1, state: { fragments: [], unlocked_collections: [], discovered_enemies: [], discovered_bosses: [], met_npcs: [], memory_archive: {}, discovered_stories: [], discovered_creatures: [] } };
  assert.ok(buildEncyclopediaHtml(fakeProg, 'museum').includes('btn-enter-museum-2d'));
  assert.ok(buildEncyclopediaHtml(fakeProg, 'garden').includes('btn-enter-garden-2d'));
});

test('RC88: Inimigos possuem interação de esquadrão + adaptação justa e BoltAnimator suaviza transições', () => {
  const e1 = new EnemyEntity({ id: 'e1', archetypeId: 'w4_thorn_knight', x: 200, y: 300 });
  const e2 = new EnemyEntity({ id: 'e2', archetypeId: 'w4_briar_scarecrow', x: 280, y: 300 });
  e2.state = 'attack';
  e2.lastSeenX = 400;
  e1.socialTimer = 0;
  e1.updateSquadInteractions([e1, e2], 0.016);
  assert.equal(e1.state, 'alert');

  e1.playerJumpCount = 3.0;
  e1._enterTelegraph(350, 300);
  assert.ok(e1.stateTimer >= 0.34 && e1.adaptedGlintTimer > 0);

  const anim = new BoltAnimator();
  const fakeP = { x: 0, y: 0, w: 34, h: 48, vx: 180, vy: 0, facing: 1, onGround: true, health: { dead: false, invulnTimer: 0 }, animTime: 0 };
  anim.update(0.016, fakeP, 1);
  assert.ok(anim.transitionBlend < 1 && anim.transitionBlend >= 0);
});
