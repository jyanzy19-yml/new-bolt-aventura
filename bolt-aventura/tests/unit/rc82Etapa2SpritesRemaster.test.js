import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { FALLBACK_MANIFEST } from '../../src/core/AssetLoader.js';

const ROOT = process.cwd();

test('RC82 Etapa 2A: Todos os spritesheets remasterizados do 2º ZIP e o novo weather_rain_snow_16f existem com paridade', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const fbIds = new Set(FALLBACK_MANIFEST.core.map((x) => x.id));
  assert.ok(manifest.core.some((x) => x.id === 'vfx_weather_rain_snow'));
  assert.ok(fbIds.has('vfx_weather_rain_snow'));
  assert.ok(fbIds.has('vfx_weather_atlas'));

  const remastered = [
    'assets/sprites/skins/bolt_original.png',
    'assets/sprites/nexo-sheet.png',
    'assets/sprites/objects/world_fragments_anim.png',
    'assets/sprites/hazards/hazards_and_doors.png',
    'assets/sprites/platforms/special_platforms.png',
    'assets/sprites/weapons/weapons_and_projectiles.png',
    'assets/sprites/vfx/particles_and_vfx.png',
    'assets/sprites/vfx/weather_rain_snow_16f.png',
    'assets/sprites/vfx/weather-vfx-atlas.json',
    'assets/sprites/interactables-sheet.png',
    'assets/sprites/objects/interactables_anim.png',
    'assets/sprites/entities-world.png',
    'assets/sprites/objects/entities_world_anim.png'
  ];
  for (const rel of remastered) {
    const full = path.join(ROOT, rel);
    assert.equal(fs.existsSync(full), true, `Sprite remasterizada ausente: ${rel}`);
    assert.ok(fs.statSync(full).size > 200, `Arquivo vazio: ${rel}`);
  }
  const wAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/vfx/weather-vfx-atlas.json'), 'utf8'));
  assert.equal(wAtlas.totalFrames, 16);
  assert.ok(wAtlas.clips.rain_splash && wAtlas.clips.neon_rain && wAtlas.clips.lightning && wAtlas.clips.snow_flurry);
});
