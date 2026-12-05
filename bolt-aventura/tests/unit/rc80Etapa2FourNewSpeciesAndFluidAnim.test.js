import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { drawEnemyCharacter } from '../../src/rendering/CharacterArt.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';

const ROOT = process.cwd();

test('RC80 Etapa 2.1: 4 novas espécies exclusivas registradas (84 total / 36 W4) com 19 folhas 8x8 multi-pose em stageBundles', () => {
  const all = Object.values(ENEMY_ARCHETYPES);
  assert.equal(all.length, 84);
  assert.equal(all.filter((e) => e.world === 'W4').length, 36);

  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const sbIds = new Set(Object.values(manifest.stageBundles).flat().map((x) => x.id));
  for (const [cid, folder] of [
    ['w4_goblin_alchemist', 'goblin_alchemist'],
    ['w4_solar_sentinel', 'solar_sentinel'],
    ['w4_astral_guardian', 'astral_guardian'],
    ['w4_drakorian_knight', 'drakorian_knight']
  ]) {
    assert.ok(ENEMY_ARCHETYPES[cid], `Arquétipo ausente: ${cid}`);
    assert.ok(sbIds.has(`df_anim_${cid}`), `Folha 8x8 ausente nos stageBundles: df_anim_${cid}`);
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/creatures', folder, 'sheet_8x8.png')), true);
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/creatures', folder, 'anim_atlas.json')), true);
  }
});

test('RC80 Etapa 2.2: Troca de estado reinicia stateAnimTime no quadro 0 e avança múltiplos quadros sem animação retida', () => {
  const frames = [];
  const fakeCtx = { save() {}, restore() {}, translate() {}, scale() {}, drawImage(_img, sx, sy) { frames.push([sx / 96, sy / 96]); } };
  const fakeAssets = { get: (k) => (k === 'df_anim_w4_drakorian_knight' ? { width: 768, height: 768 } : null) };
  const en = new EnemyEntity({ id: 'dk1', archetypeId: 'w4_drakorian_knight', x: 200, y: 300 });
  en.stateAnimTime = 2.4;
  en.state = 'attack';
  drawEnemyCharacter(fakeCtx, en, fakeAssets); // troca para row 5 -> deve resetar para col 0!
  en.stateAnimTime += 0.20;
  drawEnemyCharacter(fakeCtx, en, fakeAssets); // deve avançar para col 2!
  assert.deepEqual(frames[0], [0, 5]);
  assert.ok(frames[1][0] >= 2 && frames[1][1] === 5);
});

test('RC80 Etapa 2.3: Todos os 8 novos props em W4 respeitam estritamente as regras de ancoragem do DarkFantasyPropPlacer', () => {
  for (const kind of ['df_goblin_mushrooms', 'df_goblin_garden', 'df_canal_boat', 'df_dragon_statue', 'df_coastal_lighthouse', 'df_sunset_fountain', 'df_dream_mirror', 'df_dragon_banner']) {
    assert.ok(DARK_FANTASY_PROP_RULES[kind], `Regra de prop ausente: ${kind}`);
  }
  for (const lvl of WORLD_4_LEVELS) {
    for (const pr of lvl.props || []) {
      if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
      const res = validatePropPlacement(pr, { levelId: lvl.level_id, solids: lvl.solids });
      assert.equal(res.ok, true, `${lvl.level_id} prop inválido (${pr.kind}): ${res.reason}`);
    }
  }
});
