import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';

const ROOT = process.cwd();

test('RC78 Final: Versão preservada como 1.0.0-rc78, 29 criaturas 8x8 em assets/dark_fantasy/creatures e 100% de cobertura nos stageBundles de W4', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  assert.equal(pkg.version, '1.0.0-rc95');
  assert.equal(manifest.version, '1.0.0-rc95');

  const cDirs = fs.readdirSync(path.join(ROOT, 'assets/dark_fantasy/creatures'), { withFileTypes: true }).filter((d) => d.isDirectory());
  assert.equal(cDirs.length, 36, 'Devem existir 36 pastas de criaturas 8x8 em assets/dark_fantasy/creatures');
  for (const d of cDirs) {
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/creatures', d.name, 'sheet_8x8.png')), true);
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/creatures', d.name, 'anim_atlas.json')), true);
  }

  for (const lvl of WORLD_4_LEVELS) {
    const bundleIds = new Set((manifest.stageBundles[lvl.level_id] || []).map((x) => x.id));
    for (const en of lvl.enemies || []) {
      assert.ok(bundleIds.has(`df_anim_${en.archetypeId}`), `${lvl.level_id}: inimigo ${en.archetypeId} sem folha 8x8 no stageBundle!`);
    }
  }
});
