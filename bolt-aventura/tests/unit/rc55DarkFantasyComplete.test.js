import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { WORLD_ENVIRONMENT_SPECS } from '../../src/worlds/WorldEnvironments.js';

const ROOT = process.cwd();

test('Mundo 04 Dark Fantasy possui todas as spritesheets atualizadas, 7 props góticos e fundo limpo sem sobreposição procedural', () => {
  const propsAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/world-props-atlas.json'), 'utf8'));
  const requiredW4Props = ['W4_arch', 'W4_brazier', 'W4_statue', 'W4_banner', 'W4_tree', 'W4_gate', 'W4_crystals'];
  for (const p of requiredW4Props) {
    assert.ok(propsAtlas.frames.includes(p), `Prop W4 ausente no atlas: ${p}`);
  }

  const usedInW4 = new Set();
  for (const lvl of WORLD_4_LEVELS) {
    for (const pr of lvl.props || []) usedInW4.add(pr.kind);
  }
  // rc78: os 9 níveis usam o catálogo `df_*` (Dark Fantasy); o atlas legado W4_* continua disponível (acima) e W4_gate segue em uso.
  assert.ok(usedInW4.has('W4_gate'), 'Prop W4_gate não utilizado nas fases de world4.js');
  const dfKinds = [...usedInW4].filter((k) => String(k).startsWith('df_'));
  assert.ok(dfKinds.length >= 20, `Esperados >= 20 tipos de props df_* em world4.js, encontrados ${dfKinds.length}`);

  assert.equal(WORLD_ENVIRONMENT_SPECS.W4.celestial, 'bg_baked');
  assert.equal(WORLD_ENVIRONMENT_SPECS.W4.architecture, 'bg_baked');

  for (const rel of [
    'assets/sprites/enemies_w4.png',
    'assets/sprites/enemies_extra_w4.png',
    'assets/sprites/boss_w4.png',
    'assets/backgrounds/bg_w4.png',
    'assets/backgrounds/mid_w4.png'
  ]) {
    const full = path.join(ROOT, rel);
    assert.equal(fs.existsSync(full), true, `Asset W4 ausente: ${rel}`);
    assert.ok(fs.statSync(full).size > 50000, `Asset W4 muito pequeno: ${rel}`);
  }
});
