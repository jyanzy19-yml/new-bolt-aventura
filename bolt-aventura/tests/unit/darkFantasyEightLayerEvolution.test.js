import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DARK_FANTASY_BIOMES,
  DARK_FANTASY_PARALLAX_SPEEDS,
  drawDarkFantasyBackgroundLayers,
  drawDarkFantasyPlayableStructure
} from '../../src/rendering/DarkFantasyParallax.js';
import { drawForegroundVignette, drawForegroundDepthLayer } from '../../src/rendering/WorldArt.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';
import { Camera2D } from '../../src/core/Camera2D.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { drawEnemyCharacter, drawBoltCharacter } from '../../src/rendering/CharacterArt.js';

const ROOT = process.cwd();

test('Camadas Dark Fantasy (1–6 + 8 jogável) existem com PNGs no manifest, Camada 7 foi removida e ZERO pontes na Camada 6', () => {
  const activeDirs = [
    '01_sky', '02_moon_stars', '03_clouds', '04_mountains_islands',
    '05_castles', '06_near_buildings', '08_playable_platforms'
  ];
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const w4Ids = new Set(manifest.worlds.W4.map((it) => it.id));

  assert.equal(fs.existsSync(path.join(ROOT, 'assets/scenery/dark_fantasy/07_foreground')), false, 'Camada 7 (07_foreground) deve estar removida');
  for (const id of w4Ids) {
    assert.equal(id.startsWith('df_fg_'), false, `Asset da Camada 7 não deve permanecer no manifest: ${id}`);
  }

  for (const d of activeDirs) {
    const fullDir = path.join(ROOT, 'assets/scenery/dark_fantasy', d);
    assert.equal(fs.existsSync(fullDir), true, `Pasta de camada ausente: ${d}`);
    const pngs = fs.readdirSync(fullDir).filter((f) => f.endsWith('.png'));
    assert.ok(pngs.length >= 1, `Camada ${d} deve conter PNGs reais`);
    if (d === '06_near_buildings') {
      for (const fn of pngs) {
        assert.equal(fn.toLowerCase().includes('bridge'), false, `Camada 6 NÃO pode conter pontes: ${fn}`);
      }
    }
  }
  for (const reqId of ['df_sky_shadow_realm', 'df_moon_eclipse', 'df_clouds_mid', 'df_mountains_floating_islands', 'df_castles_skyline', 'df_castle_blood_citadel', 'df_near_medieval_village', 'df_bridge_wood_plank', 'df_bridge_chain_suspended', 'df_bridge_stone_arch']) {
    assert.ok(w4Ids.has(reqId), `Asset Dark Fantasy ausente no manifest W4: ${reqId}`);
  }
});

test('DarkFantasyParallax mantém ordem crescente de parallax, renderiza via PNG e vinheta degradê substitui Camada 7', () => {
  const sp = DARK_FANTASY_PARALLAX_SPEEDS;
  assert.ok(sp.sky < sp.moonStars);
  assert.ok(sp.moonStars < sp.cloudsFar);
  assert.ok(sp.cloudsFar < sp.mountainsIslands);
  assert.ok(sp.mountainsIslands < sp.castles);
  assert.ok(sp.castles < sp.nearBuildings);
  assert.ok(sp.nearBuildings < sp.playablePlatforms);

  const biomeIds = new Set(Object.values(DARK_FANTASY_BIOMES).map((b) => b.id));
  assert.equal(biomeIds.size, 12);

  const drawn = [];
  const fakeCtx = {
    globalAlpha: 1,
    save() {}, restore() {}, translate() {}, scale() {},
    drawImage(img, ...rest) { drawn.push({ id: img.id, args: rest }); }
  };
  const fakeAssets = { get: (id) => ({ id, width: 960, height: 320 }) };
  const cam = { x: 420, y: 260, bounds: { width: 8500, height: 1480 } };

  assert.equal(drawDarkFantasyBackgroundLayers(fakeCtx, cam, 2.5, fakeAssets, 'W4-L1', false), true);
  assert.equal(drawDarkFantasyPlayableStructure(fakeCtx, { x: 200, y: 500, w: 160, h: 16, playableStyle: 'wood' }, fakeAssets, 'W4-L1'), true);
  assert.equal(drawForegroundDepthLayer(), false, 'Camada 7 deve permanecer desativada');

  const ids = new Set(drawn.map((d) => d.id));
  assert.ok(ids.has('df_sky_eldoria_village') || ids.has('df_sky_shadow_realm'));
  assert.ok(ids.has('df_stage_w4_l1_moon') || ids.has('df_moon_blue_giant') || ids.has('df_celestial_sun_golden'));
  assert.ok(ids.has('df_clouds_eldoria') || (ids.has('df_clouds_far') && ids.has('df_clouds_mid')));
  assert.ok(ids.has('df_mountains_floating_islands'));
  assert.ok(ids.has('df_stage_w4_l1_scene') || ids.has('df_castles_skyline'));
  assert.ok(ids.has('df_stage_w4_l1_scene'));
  assert.ok(ids.has('df_bridge_village') || ids.has('df_bridge_wood_plank'));

  // Vinheta escura fraca com degradê nas 4 bordas + cantos radiais
  const stops = [];
  let fills = 0;
  const vigCtx = {
    fillStyle: null,
    createLinearGradient() { return { addColorStop: (o, c) => stops.push({ o, c }) }; },
    createRadialGradient() { return { addColorStop: (o, c) => stops.push({ o, c }) }; },
    fillRect() { fills++; }
  };
  assert.equal(drawForegroundVignette(vigCtx), true);
  assert.equal(fills, 5, 'Vinheta deve aplicar degradê nas 4 bordas + cantos radiais');
  assert.ok(stops.some((s) => s.c.includes(', 0)')), 'Vinheta deve ter degradê suave até transparência total');
});

test('Expansão vertical global estilo Apple Knight 2: W4 >= 1480px e todos os demais mundos >= 1280px com torres escaláveis', () => {
  assert.equal(WORLD_4_LEVELS.length, 12);
  const biomes = new Set();
  for (let i = 0; i < 5; i++) {
    const lvl = WORLD_4_LEVELS[i];
    assert.ok(lvl.bounds.height >= 1480, `${lvl.level_id} deve ter altura >= 1480px (atual: ${lvl.bounds.height})`);
    biomes.add(lvl.darkFantasyBiome);
    assert.ok(lvl.oneWay.length >= 20, `${lvl.level_id} deve possuir torres verticais multi-andar exploráveis`);
    assert.ok(lvl.oneWay.some((o) => Boolean(o.playableStyle)), `${lvl.level_id} deve definir playableStyle na Camada 8`);
  }
  assert.ok(biomes.size >= 4, `W4 L1-L5 devem cobrir ao menos 4 biomas distintos (atual: ${biomes.size})`);
  assert.equal(WORLD_4_LEVELS[11].bounds.height, 2140);

  const allProg = ALL_LEVELS.filter((l) => /^W\d-L[1-5]$/.test(l.level_id));
  assert.equal(allProg.length, 35);
  for (const lvl of allProg) {
    assert.ok(lvl.bounds.height >= 1280, `${lvl.level_id} deve estar expandido verticalmente (>= 1280px, atual: ${lvl.bounds.height})`);
  }
});

test('Inimigos ampliados em proporção 1:1, câmera elevada e disparo de BOLT com paridade corporal', () => {
  const drawnEn = [];
  const fakeCtx = {
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    drawImage(_img, _sx, _sy, _sw, _sh, _dx, _dy, dw, dh) { drawnEn.push({ dw, dh }); },
    fillRect() {}, fillText() {}, beginPath() {}, arc() {}, ellipse() {}, moveTo() {}, lineTo() {}, closePath() {}, fill() {}, stroke() {}
  };
  const baseAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/enemies-atlas.json'), 'utf8'));
  const enemy = new EnemyEntity({ id: 'en_big', archetypeId: 'w4_thorn_knight', x: 200, y: 400 });
  drawEnemyCharacter(fakeCtx, enemy, {
    get: (k) => (k === 'enemies_atlas' ? baseAtlas : (k === 'enemies_w4' ? { width: 1536, height: 480 } : null))
  });
  assert.equal(drawnEn.length, 1);
  assert.ok(drawnEn[0].dw >= 62);
  assert.equal(drawnEn[0].dw, drawnEn[0].dh);

  const cam = new Camera2D();
  cam.setBounds(4000, 1480);
  cam.snapTo({ x: 800, y: 1100, w: 34, h: 48, facing: 1 });
  assert.ok(cam.y < 1100 - cam.height * 0.56);

  const drawnBolt = [];
  const boltCtx = {
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    drawImage(_img, _sx, _sy, _sw, _sh, _dx, _dy, dw, dh) { drawnBolt.push({ dw, dh }); },
    fillRect() {}, beginPath() {}, arc() {}, ellipse() {}, moveTo() {}, lineTo() {}, closePath() {}, fill() {}, stroke() {}
  };
  const fakeBoltAssets = {
    getSkinSpritesheet: () => ({ width: 768, height: 1408 }),
    get: (k) => (k === 'bolt_skins_atlas' ? { frameWidth: 96, frameHeight: 128 } : null)
  };
  const bolt = new BoltController(100, 300);
  bolt.animator.state = 'idle';
  drawBoltCharacter(boltCtx, bolt, 'bolt_original', null, 1, fakeBoltAssets, true);
  bolt.animator.state = 'run_shoot';
  drawBoltCharacter(boltCtx, bolt, 'bolt_original', null, 1, fakeBoltAssets, true);
  assert.equal(drawnBolt.length, 2);
  assert.ok(drawnBolt[1].dh > drawnBolt[0].dh);
});
