import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DARK_FANTASY_BIOME_CATALOG, isSubterraneanBiome } from '../../src/worlds/dark_fantasy/DarkFantasyBiomeRegistry.js';
import { renderDarkFantasyEnvironment } from '../../src/worlds/dark_fantasy/DarkFantasyParallaxRenderer.js';

const ROOT = process.cwd();

test('RC80 Etapa 3.1: Todos os 10 biomas com céu possuem sky e nuvens próprios em stageBundles; Arvand e Ignis bloqueiam céu/nuvens/lua', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const sbIds = new Set(Object.values(manifest.stageBundles).flat().map((x) => x.id));
  const uniqueSkies = new Set();
  const uniqueClouds = new Set();

  for (let i = 1; i <= 12; i++) {
    const lid = `W4-L${i}`;
    const b = DARK_FANTASY_BIOME_CATALOG[lid];
    if (isSubterraneanBiome(lid)) {
      assert.equal(b.allowSky, false);
      assert.equal(b.allowClouds, false);
      assert.equal(b.allowMoon, false);
      assert.equal(b.cloudsFar, null);
    } else {
      assert.equal(b.allowSky, true, `${lid} deve permitir céu`);
      assert.equal(b.allowClouds, true, `${lid} deve possuir nuvens próprias`);
      assert.ok(sbIds.has(b.sky), `${lid} sky ausente nos stageBundles: ${b.sky}`);
      assert.ok(sbIds.has(b.cloudsFar), `${lid} cloudsFar ausente nos stageBundles: ${b.cloudsFar}`);
      uniqueSkies.add(b.sky);
      uniqueClouds.add(b.cloudsFar);
    }
  }
  assert.equal(uniqueSkies.size, 10, 'Todos os 10 biomas abertos/interiores devem ter céu único');
  assert.equal(uniqueClouds.size, 10, 'Todos os 10 biomas abertos/interiores devem ter banda de nuvens única');
});

test('RC80 Etapa 3.2: DarkFantasyParallaxRenderer desenha céu e nuvens dedicadas do bioma atrás da lua e nunca desenha em subterrâneos', () => {
  const drawn = [];
  const ctx = { globalAlpha: 1, fillStyle: '', fillRect() {}, drawImage(img) { drawn.push(img.id); } };
  const fakeAssets = { get: (id) => ({ id, width: 960, height: 540 }) };

  renderDarkFantasyEnvironment(ctx, { x: 100, y: 200, bounds: { width: 9200, height: 2200 } }, 1.2, fakeAssets, 'W4-L6', false);
  assert.ok(drawn.includes('df_sky_alberia_sunset'));
  assert.ok(drawn.includes('df_clouds_alberia'));

  drawn.length = 0;
  renderDarkFantasyEnvironment(ctx, { x: 100, y: 200, bounds: { width: 9500, height: 2280 } }, 1.2, fakeAssets, 'W4-L8', false);
  assert.equal(drawn.some((id) => id.includes('sky') || id.includes('clouds') || id.includes('moon')), false);
});
