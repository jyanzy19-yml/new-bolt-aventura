import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('RC80 Etapa 1: Estrutura estrita de pastas em assets/dark_fantasy e docs/dark_fantasy sem duplicatas', () => {
  const biomes = [
    '01_eldoria', '02_sylvandor', '03_arvand', '04_aquaria',
    '05_valtherion', '06_alberia', '07_aurelion', '08_ignis',
    '09_noctheria', '10_oniria', '11_drakoria', '12_eclipsia'
  ];
  for (const b of biomes) {
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/biomes', b, 'scene.png')), true, `Missing biome ${b}`);
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/tilesets', b, 'tileset.png')), true, `Missing tileset ${b}`);
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/bridges', `${b}_bridge.png`)), true, `Missing bridge ${b}`);
  }
  for (const rel of [
    'assets/dark_fantasy/skies/sky_alberia_sunset.png',
    'assets/dark_fantasy/skies/sky_oniria_dream.png',
    'assets/dark_fantasy/props/ground/props_furniture_sheet.png',
    'assets/dark_fantasy/props/ground/props_ruins_sheet.png',
    'assets/dark_fantasy/props/wall/props_wall_sheet.png',
    'assets/dark_fantasy/props/ceiling/props_ceiling_sheet.png',
    'assets/dark_fantasy/props/interactive/w4_nine_landmarks_anim.png',
    'assets/dark_fantasy/bosses/grimvold/boss_w4_grimvold.png',
    'assets/dark_fantasy/bosses/tharagon/boss_w4_tharagon.png',
    'assets/dark_fantasy/bosses/morgatha/boss_w4_morgatha.png',
    'assets/dark_fantasy/bosses/valdrik/boss_w4_valdrik.png',
    'assets/dark_fantasy/audio/w4_bell.wav',
    'docs/dark_fantasy/PALETAS_12_FASES.md',
    'docs/dark_fantasy/INVENTARIO_ASSETS_W4.md'
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, rel)), true, `Missing required asset/doc: ${rel}`);
  }
  // Sem pastas duplicadas antigas
  for (const legacy of ['06_aurelion', '07_ignis', '08_noctheria', '09_eclipsia']) {
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/biomes', legacy)), false, `Legacy folder still exists: ${legacy}`);
  }
});
