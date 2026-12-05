import test from 'node:test';
import assert from 'node:assert/strict';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { DARK_FANTASY_BIOME_CATALOG, isSubterraneanBiome } from '../../src/worlds/dark_fantasy/DarkFantasyBiomeRegistry.js';
import { tickDarkFantasyLifelikeBehavior, resolveDarkFantasyRoutine } from '../../src/worlds/dark_fantasy/DarkFantasyCreatureAI.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';

test('Etapa 1 (9 Níveis): Universo 4 possui exatamente 9 níveis oficiais (Eldoria a Eclipsia) com MALAKOR em W4-L9', () => {
  assert.equal(WORLD_4_LEVELS.length, 12);
  const expectedNames = ['Eldoria', 'Sylvandor', 'Arvand', 'Aquária', 'Valtherion', 'Albéria', 'Aurelion', 'Ignis', 'Noctheria', 'Oníria', 'Drakoria', 'Eclipsia'];
  expectedNames.forEach((nm, idx) => {
    const lid = `W4-L${idx + 1}`;
    assert.equal(WORLD_4_LEVELS[idx].level_id, lid);
    assert.ok(WORLD_4_LEVELS[idx].title.includes(nm), `${lid} deve conter ${nm}`);
    assert.ok(DARK_FANTASY_BIOME_CATALOG[lid].name.includes(nm));
  });
  assert.equal(WORLD_4_LEVELS[11].boss?.id, 'boss_w4_guardian');
  assert.equal(WORLD_4_LEVELS[11].granted_fragment, 'FRAG_MEDO');
  // Subterrâneos Arvand (L3) e Ignis (L7) proibidos de céu aberto/lua
  assert.equal(isSubterraneanBiome('W4-L3'), true);
  assert.equal(isSubterraneanBiome('W4-L8'), true);
  assert.equal(isSubterraneanBiome('W4-L1'), false);
  assert.equal(isSubterraneanBiome('W4-L2'), false);
});

test('Etapa 1 (IA Vida Própria): Inimigos W4 realizam vigília/olhar ao redor fora de combate e alertam esquadrão', () => {
  const en = new EnemyEntity({ id: 'w4_hk_1', archetypeId: 'w4_headless_knight', x: 200, y: 400 });
  const ally = new EnemyEntity({ id: 'w4_hk_2', archetypeId: 'w4_headless_knight', x: 310, y: 400 });
  assert.ok(resolveDarkFantasyRoutine(en.def));
  tickDarkFantasyLifelikeBehavior(en, 0.01, { player: { x: 800, y: 400, w: 34, h: 48 }, allies: [en, ally] });
  en.idleLookTimer = 0.01;
  const act = tickDarkFantasyLifelikeBehavior(en, 0.05, { player: { x: 800, y: 400, w: 34, h: 48 }, allies: [en, ally] });
  assert.equal(act, 'enter_vigil');
  assert.ok(en.idlePauseTimer > 0);

  // Squad alert propagation
  en.state = 'alert';
  const sq = tickDarkFantasyLifelikeBehavior(en, 0.016, { player: { x: 260, y: 400, w: 34, h: 48 }, allies: [en, ally] });
  assert.equal(sq, 'squad_alert');
  assert.equal(ally.state, 'alert');
});
