import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { W4_BIOME_AMBIENT_VFX, renderDarkFantasyAmbientVfx } from '../../src/worlds/dark_fantasy/DarkFantasyVfxSystem.js';
import { DARK_FANTASY_BIOME_CATALOG } from '../../src/worlds/dark_fantasy/DarkFantasyBiomeRegistry.js';

const ROOT = process.cwd();

test('Etapa 5.1: Todos os 9 níveis W4 possuem tileset dedicado, ponte coerente e VFX ambiental próprio', () => {
  const seenVfx = new Set();
  const seenTilesets = new Set();
  for (let i = 1; i <= 12; i++) {
    const lid = `W4-L${i}`;
    assert.ok(W4_BIOME_AMBIENT_VFX[lid], `VFX ausente para ${lid}`);
    seenVfx.add(W4_BIOME_AMBIENT_VFX[lid].kind);
    seenTilesets.add(DARK_FANTASY_BIOME_CATALOG[lid].tilesetId);

    let drawnFull = 0, drawnReduced = 0;
    const fullCount = renderDarkFantasyAmbientVfx({ save() {}, restore() {}, fillRect() { drawnFull++; } }, { x: 100, y: 200 }, 2.5, lid, false);
    renderDarkFantasyAmbientVfx({ save() {}, restore() {}, fillRect() { drawnReduced++; } }, { x: 100, y: 200 }, 2.5, lid, true);
    assert.equal(drawnFull, fullCount);
    assert.ok(drawnReduced < drawnFull, `${lid}: reduceEffects deve reduzir contagem de partículas`);
  }
  assert.equal(seenVfx.size, 12, 'Cada um dos 9 níveis deve ter VFX ambiental próprio');
  assert.equal(seenTilesets.size, 12, 'Cada um dos 9 níveis W4 deve apontar para seu tileset dedicado');
});

test('Etapa 5.2: Mapa de portais (StageMapView) suporta contagem dinâmica de fases para W4 (12 fases)', () => {
  const mapSrc = fs.readFileSync(path.join(ROOT, 'src/ui/StageMapView.js'), 'utf8');
  const cssSrc = fs.readFileSync(path.join(ROOT, 'styles/menus.css'), 'utf8');
  assert.ok(mapSrc.includes('levels.map'));
  assert.ok(mapSrc.includes('bolt-map-node'));
  assert.ok(cssSrc.includes('.bolt-map-node'));
});
