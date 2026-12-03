import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { checkLevelReachability } from '../../src/levels/LevelReach.js';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';

const ROOT = process.cwd();

test('Etapa 2.1: Todas as 10 novas plataformas arquitetônicas estão registradas nos stageBundles do manifest', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const sbIds = new Set(Object.values(manifest.stageBundles).flat().map((x) => x.id));
  for (const id of [
    'df_arch_roof_balcony', 'df_arch_forest_branch', 'df_arch_library_shelf', 'df_arch_forge_catwalk',
    'df_arch_eclipse_float', 'df_arch_elevator', 'df_arch_aqueduct', 'df_arch_alpine_ledge',
    'df_arch_imperial_balcony', 'df_arch_hollow_trunk'
  ]) {
    assert.ok(sbIds.has(id), `Plataforma arquitetônica ausente no manifest: ${id}`);
  }
});

test('Etapa 2.2: Bloco 2 reconstruído (W4-L4 Aquária, W4-L5 Valtherion, W4-L6 Aurelion) é 100% alcançável sem Dash e com 0 violações de props', () => {
  const [l4, l5, l6] = [WORLD_4_LEVELS[3], WORLD_4_LEVELS[4], WORLD_4_LEVELS[5]];
  assert.ok(l4.moving.length >= 4 && l4.goalPortal.y <= 1140);
  assert.ok(l5.specialPlatforms.some((p) => p.kind === 'phasing') && l5.goalPortal.y <= 900);
  assert.equal(l6.bounds.height, 2480);
  assert.ok(l6.goalPortal.y <= 860);

  for (const lvl of [l4, l5, l6]) {
    const rep = checkLevelReachability(lvl);
    assert.deepEqual(rep.problems, [], `${lvl.level_id}: ${rep.problems.join('; ')}`);
    for (const pr of lvl.props || []) {
      if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
      const res = validatePropPlacement(pr, { levelId: lvl.level_id, solids: lvl.solids });
      assert.equal(res.ok, true, `${lvl.level_id} prop inválido (${pr.kind}): ${res.reason}`);
    }
  }
});
