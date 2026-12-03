import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';

const ROOT = process.cwd();

test('Etapa 4.1: Todos os 5 tilesets exclusivos por bioma + 5 pontes + 4 folhas de props categorizados existem no manifest', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const allIds = new Set([
    ...manifest.worlds.W4.map((x) => x.id),
    ...Object.values(manifest.stageBundles).flat().map((x) => x.id)
  ]);
  for (const id of [
    'w4_tiles_village', 'w4_tiles_swamp', 'w4_tiles_dwarven', 'w4_tiles_aquaria', 'w4_tiles_valtherion', 'w4_tiles_aurelion', 'w4_tiles_ignis', 'w4_tiles_warfield', 'w4_tiles_monastery',
    'df_bridge_village', 'df_bridge_swamp', 'df_bridge_dwarven', 'df_bridge_aquaria', 'df_bridge_valtherion', 'df_bridge_aurelion', 'df_bridge_ignis', 'df_bridge_warfield', 'df_bridge_monastery',
    'w4_props_ceiling', 'w4_props_wall', 'w4_props_furniture', 'w4_props_ruins'
  ]) {
    assert.ok(allIds.has(id), `Asset obrigatório da Etapa 3/4 ausente no manifest: ${id}`);
  }
  assert.ok(Object.keys(DARK_FANTASY_PROP_RULES).length >= 34, 'Catálogo de regras de ancoragem deve cobrir todos os props W4');
});

test('Etapa 4.2: ZERO violações de ancoragem ou bioma em TODOS os props posicionados em world4.js (W4-L1..W4-L6)', () => {
  let checked = 0;
  for (const lvl of WORLD_4_LEVELS) {
    for (const pr of lvl.props || []) {
      if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
      checked++;
      const res = validatePropPlacement(pr, { levelId: lvl.level_id, solids: lvl.solids });
      assert.equal(res.ok, true, `${lvl.level_id} prop inválido (${pr.kind} em ${pr.x},${pr.y}): ${res.reason}`);
    }
  }
  assert.ok(checked >= 55, `Esperados >= 55 props gerenciados validados em W4, encontrados ${checked}`);
});
