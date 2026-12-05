import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DARK_FANTASY_BIOME_CATALOG } from '../../src/worlds/dark_fantasy/DarkFantasyBiomeRegistry.js';
import { W4_BIOME_AMBIENT_VFX } from '../../src/worlds/dark_fantasy/DarkFantasyVfxSystem.js';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';

const ROOT = process.cwd();

test('RC81: W4-L10 Oníria 100% noturna astral sem rosa e W4-L7 Aurelion 100% noturna com vegetação alpina', () => {
  const oniria = DARK_FANTASY_BIOME_CATALOG['W4-L10'];
  const aurelion = DARK_FANTASY_BIOME_CATALOG['W4-L7'];
  assert.equal(oniria.palette.includes('#f472b6'), false, 'Oníria não pode conter rosa');
  assert.equal(W4_BIOME_AMBIENT_VFX['W4-L10'].color, '#38bdf8');
  assert.equal(ENEMY_ARCHETYPES.w4_astral_guardian.accent, '#22d3ee');

  assert.equal(aurelion.allowDayNight, false, 'Aurelion deve permanecer permanentemente à noite');
  assert.ok(DARK_FANTASY_PROP_RULES.df_alpine_pine_shrine);
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/props/ground/props_w4_aurelion_alpine.png')), true);

  const l7 = WORLD_4_LEVELS[6];
  assert.ok(l7.props.some((p) => p.kind === 'df_alpine_pine_shrine'));
  for (const pr of l7.props) {
    if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
    const res = validatePropPlacement(pr, { levelId: 'W4-L7', solids: l7.solids });
    assert.equal(res.ok, true, `W4-L7 prop inválido (${pr.kind}): ${res.reason}`);
  }
});
