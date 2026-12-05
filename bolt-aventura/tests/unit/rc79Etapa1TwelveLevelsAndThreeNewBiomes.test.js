import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { checkLevelReachability } from '../../src/levels/LevelReach.js';
import { getWorldBossLevelId } from '../../src/core/constants.js';
import { DARK_FANTASY_BIOME_CATALOG, isSubterraneanBiome } from '../../src/worlds/dark_fantasy/DarkFantasyBiomeRegistry.js';
import { W4_BIOME_AMBIENT_VFX } from '../../src/worlds/dark_fantasy/DarkFantasyVfxSystem.js';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';

const ROOT = process.cwd();

test('RC79 Etapa 1.1: Universo 4 possui exatamente 12 níveis oficiais (Eldoria..Eclipsia), getWorldBossLevelId funcional e 12 biomas/VFX únicos', () => {
  assert.equal(WORLD_4_LEVELS.length, 12);
  assert.equal(getWorldBossLevelId('W4'), 'W4-L12');
  assert.equal(getWorldBossLevelId('W1'), 'W1-L6');
  assert.equal(WORLD_4_LEVELS[11].boss?.id, 'boss_w4_guardian');
  assert.equal(WORLD_4_LEVELS[11].granted_fragment, 'FRAG_MEDO');

  const expected = ['Eldoria', 'Sylvandor', 'Arvand', 'Aquária', 'Valtherion', 'Albéria', 'Aurelion', 'Ignis', 'Noctheria', 'Oníria', 'Drakoria', 'Eclipsia'];
  for (let i = 0; i < 12; i++) {
    assert.ok(WORLD_4_LEVELS[i].title.includes(expected[i]), `W4-L${i + 1} deveria ser ${expected[i]}`);
    assert.ok(DARK_FANTASY_BIOME_CATALOG[`W4-L${i + 1}`], `Bioma ausente para W4-L${i + 1}`);
    assert.ok(W4_BIOME_AMBIENT_VFX[`W4-L${i + 1}`], `VFX ausente para W4-L${i + 1}`);
  }
  assert.equal(isSubterraneanBiome('W4-L3'), true);
  assert.equal(isSubterraneanBiome('W4-L8'), true);
  assert.equal(isSubterraneanBiome('W4-L6'), false);
  assert.equal(isSubterraneanBiome('W4-L10'), false);
  assert.equal(isSubterraneanBiome('W4-L11'), false);
  assert.ok(fs.existsSync(path.join(ROOT, 'docs/DARK_FANTASY_12_PALETTES.md')));
});

test('RC79 Etapa 1.2: 3 novos níveis (W4-L6 Albéria, W4-L10 Oníria, W4-L11 Drakoria) são 100% alcançáveis sem Dash e sem violações de props', () => {
  for (const idx of [5, 9, 10]) {
    const lvl = WORLD_4_LEVELS[idx];
    const rep = checkLevelReachability(lvl);
    assert.deepEqual(rep.problems, [], `${lvl.level_id}: ${rep.problems.join('; ')}`);
    for (const pr of lvl.props || []) {
      if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
      const res = validatePropPlacement(pr, { levelId: lvl.level_id, solids: lvl.solids });
      assert.equal(res.ok, true, `${lvl.level_id} prop inválido (${pr.kind}): ${res.reason}`);
    }
  }
});
