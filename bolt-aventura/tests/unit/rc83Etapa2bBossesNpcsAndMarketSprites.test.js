import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { FALLBACK_MANIFEST } from '../../src/core/AssetLoader.js';

const ROOT = process.cwd();

test('RC83 Etapa 2B: Todos os 7 chefes remasterizados, ambient_npcs_and_fauna e os 4 assets da microeconomia existem com paridade', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const fbIds = new Set(FALLBACK_MANIFEST.core.map((x) => x.id));
  for (const id of ['world_market_stalls', 'world_market_stalls_atlas', 'world_trade_goods', 'world_trade_goods_atlas']) {
    assert.ok(manifest.core.some((x) => x.id === id), `Ausente em manifest.core: ${id}`);
    assert.ok(fbIds.has(id), `Ausente em FALLBACK_MANIFEST.core: ${id}`);
  }

  const expected = [
    'assets/sprites/boss_w1.png', 'assets/sprites/boss_w2.png', 'assets/sprites/boss_w3.png',
    'assets/sprites/boss_w5.png', 'assets/sprites/boss_w6.png', 'assets/sprites/boss_w7.png',
    'assets/sprites/boss_final.png',
    'assets/sprites/npcs/ambient_npcs_and_fauna.png',
    'assets/sprites/objects/world_market_stalls.png',
    'assets/sprites/objects/world-market-stalls-atlas.json',
    'assets/sprites/objects/world_trade_goods.png',
    'assets/sprites/objects/world-trade-goods-atlas.json'
  ];
  for (const rel of expected) {
    const full = path.join(ROOT, rel);
    assert.equal(fs.existsSync(full), true, `Ausente: ${rel}`);
    assert.ok(fs.statSync(full).size > 200, `Arquivo vazio: ${rel}`);
  }
  const stAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/objects/world-market-stalls-atlas.json'), 'utf8'));
  assert.equal(stAtlas.stalls.length, 6);
  const gdAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/objects/world-trade-goods-atlas.json'), 'utf8'));
  assert.equal(gdAtlas.items.length, 6);
  assert.ok(gdAtlas.items.includes('rain_umbrella'));
});
