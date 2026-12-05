import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DARK_FANTASY_BIOME_CATALOG, DARK_FANTASY_SUB_BIOMES, isSubterraneanBiome } from '../../src/worlds/dark_fantasy/DarkFantasyBiomeRegistry.js';
import { DarkFantasyAnimationController, buildStandardDarkFantasyAnimDef } from '../../src/worlds/dark_fantasy/DarkFantasyAnimationSystem.js';
import { validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';
import { renderDarkFantasyEnvironment } from '../../src/worlds/dark_fantasy/DarkFantasyParallaxRenderer.js';
import { drawDarkFantasyAutoTiledSolid } from '../../src/worlds/dark_fantasy/DarkFantasyTilesetRenderer.js';
import { DarkFantasyWorldSystems } from '../../src/gameplay/world/DarkFantasyWorldSystems.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';

const ROOT = process.cwd();

test('Etapa 1.1: Estrutura elaborada de pastas Dark Fantasy existe e Reino Subterrâneo proíbe céu/nuvens/lua', () => {
  for (const rel of [
    'assets/dark_fantasy/skies',
    'assets/dark_fantasy/celestial/moons',
    'assets/dark_fantasy/biomes/01_eldoria',
    'assets/dark_fantasy/biomes/03_arvand',
    'assets/dark_fantasy/biomes/06_alberia',
    'assets/dark_fantasy/biomes/10_oniria',
    'assets/dark_fantasy/biomes/11_drakoria',
    'assets/dark_fantasy/biomes/12_eclipsia',
    'assets/dark_fantasy/biomes/sub_biomes/ashen_catacombs',
    'assets/dark_fantasy/biomes/sub_biomes/eclipse_spires',
    'assets/dark_fantasy/tilesets/03_arvand',
    'assets/dark_fantasy/bridges',
    'assets/dark_fantasy/platforms',
    'assets/dark_fantasy/creatures/headless_knight',
    'assets/dark_fantasy/bosses/grimvold',
    'assets/dark_fantasy/props/ground',
    'assets/dark_fantasy/props/wall',
    'assets/dark_fantasy/props/ceiling',
    'assets/dark_fantasy/props/interactive',
    'assets/dark_fantasy/audio'
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, rel)), true, `Pasta ausente: ${rel}`);
  }

  assert.equal(isSubterraneanBiome('W4-L3'), true);
  assert.equal(isSubterraneanBiome('W4-L8'), true);
  assert.equal(DARK_FANTASY_BIOME_CATALOG['W4-L3'].allowSky, false);
  assert.equal(DARK_FANTASY_BIOME_CATALOG['W4-L3'].allowMoon, false);
  assert.equal(DARK_FANTASY_BIOME_CATALOG['W4-L3'].allowDayNight, false);
  assert.equal(DARK_FANTASY_SUB_BIOMES.ashen_catacombs.environmentType, 'subterranean');

  // Renderizador subterrâneo NUNCA desenha céu, nuvens ou lua!
  const drawn = [];
  const ctx = { globalAlpha: 1, fillStyle: '', fillRect() {}, drawImage(img) { drawn.push(img.id); } };
  renderDarkFantasyEnvironment(ctx, { x: 100, y: 200, bounds: { height: 2300 } }, 1.0, { get: (id) => ({ id, width: 960, height: 540 }) }, 'W4-L3', false);
  assert.equal(drawn.some((id) => id.includes('sky') || id.includes('cloud') || id.includes('moon')), false, 'Reino Subterrâneo NÃO pode desenhar céu, nuvens ou lua!');
  assert.ok(drawn.includes('df_stage_w4_l3_scene'));
});

test('Etapa 1.2: DarkFantasyAnimationController suporta múltiplos estados, FPS variável, multi-sheet e event frames', () => {
  const fired = [];
  const ctrl = new DarkFantasyAnimationController({
    defaultSheetKey: 'sheet_idle',
    frameWidth: 96,
    frameHeight: 96,
    states: {
      idle: { sheetKey: 'sheet_idle', row: 0, startCol: 0, frames: 8, fps: 8, loop: true },
      attack: { sheetKey: 'sheet_atk', row: 0, startCol: 0, frames: 12, fps: 12, loop: false, nextState: 'idle', events: { 4: ['hitbox_on', 'play_slash_sfx'], 9: ['hitbox_off'] } }
    }
  });
  ctrl.setState('attack');
  assert.equal(ctrl.getCurrentDrawSpec().sheetKey, 'sheet_atk');
  for (let i = 0; i < 12; i++) {
    ctrl.update(1 / 12, (ev) => fired.push(ev));
  }
  assert.deepEqual(fired, ['hitbox_on', 'play_slash_sfx', 'hitbox_off']);
  assert.equal(ctrl.currentState, 'idle', 'Estado one-shot com nextState deve transicionar automaticamente de volta a idle');

  const std = buildStandardDarkFantasyAnimDef({ defaultSheetKey: 'en_sheet' });
  assert.ok(std.states.attack && std.states.windup);
});

test('Etapa 1.3: DarkFantasyPropPlacer bloqueia sino no chão, tumba no Reino Anão e valida ancoragem real', () => {
  const solids = [{ x: 0, y: 500, w: 400, h: 128 }];
  // Sino apoiado no chão -> REJEITADO!
  const badBell = validatePropPlacement({ kind: 'df_bell', x: 80, y: 460, w: 44, h: 48 }, { levelId: 'W4-L3', solids, floorY: 500 });
  assert.equal(badBell.ok, false);
  // Sino suspenso com suporte superior -> APROVADO!
  const goodBell = validatePropPlacement({ kind: 'df_bell', x: 80, y: 340, w: 44, h: 48, hasOverheadSupport: true }, { levelId: 'W4-L5', solids, floorY: 500 });
  assert.equal(goodBell.ok, true);
  // Tumba no Reino Subterrâneo Anão -> REJEITADO!
  const badTomb = validatePropPlacement({ kind: 'df_stone_tomb', x: 100, y: 500, w: 72, h: 54 }, { levelId: 'W4-L3', solids });
  assert.equal(badTomb.ok, false);

  const ws = new DarkFantasyWorldSystems();
  ws.load(WORLD_4_LEVELS[2], null); // W4-L3 Mosteiro
  assert.equal(ws.validateMechanismAnchors(WORLD_4_LEVELS[2].solids), true);

  let tiled = 0;
  assert.equal(drawDarkFantasyAutoTiledSolid({ drawImage() { tiled++; } }, solids[0], { get: () => ({ width: 256, height: 256 }) }, solids, { x: 0, y: 0, width: 960, height: 540 }, 'W4-L5'), true);
  assert.ok(tiled > 0);
});
