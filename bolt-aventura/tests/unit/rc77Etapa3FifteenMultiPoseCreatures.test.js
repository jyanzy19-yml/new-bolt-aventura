import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { drawEnemyCharacter } from '../../src/rendering/CharacterArt.js';

const ROOT = process.cwd();

test('Etapa 3: 15 criaturas Dark Fantasy possuem folhas 8x8 multi-estado registradas em stageBundles', () => {
  const all = Object.values(ENEMY_ARCHETYPES);
  assert.equal(all.length, 79);
  assert.equal(all.filter((e) => e.world === 'W4').length, 31);

  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const sbIds = new Set(Object.values(manifest.stageBundles).flat().map((x) => x.id));
  for (const cid of [
    'w4_headless_knight', 'w4_bridge_troll', 'w4_basilisk', 'w4_mountain_harpie',
    'w4_ancestral_werewolf', 'w4_royal_gargoyle', 'w4_plague_doctor', 'w4_swamp_hag',
    'w4_bell_zealot', 'w4_dwarven_golem', 'w4_crystal_dryad', 'w4_tide_sentinel',
    'w4_arcane_scholar', 'w4_ember_forgemaster', 'w4_imperial_paladin'
  ]) {
    assert.ok(ENEMY_ARCHETYPES[cid], `Arquétipo ausente: ${cid}`);
    assert.ok(sbIds.has(`df_anim_${cid}`), `Folha 8x8 ausente nos stageBundles: df_anim_${cid}`);
  }

  const drawnRows = [];
  const fakeCtx = { save() {}, restore() {}, translate() {}, scale() {}, drawImage(_img, _sx, sy) { drawnRows.push(sy / 96); } };
  const fakeAssets = { get: (k) => (k === 'df_anim_w4_crystal_dryad' ? { width: 768, height: 768 } : null) };
  const en = new EnemyEntity({ id: 'cd1', archetypeId: 'w4_crystal_dryad', x: 100, y: 200 });
  en.state = 'attack';
  drawEnemyCharacter(fakeCtx, en, fakeAssets);
  en.takeDamage(999, { armorBreak: true, sourceX: 50 }, null);
  drawEnemyCharacter(fakeCtx, en, fakeAssets);
  assert.deepEqual(drawnRows, [5, 7]);
});
