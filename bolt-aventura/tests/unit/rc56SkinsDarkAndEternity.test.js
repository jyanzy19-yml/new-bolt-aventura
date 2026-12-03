import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getCosmeticById } from '../../src/gameplay/player/Cosmetics.js';

const ROOT = process.cwd();

test('Skins Guardião do Vitral Lunar (W4) e Unidade Infinita (09) estão registradas e atualizadas', () => {
  const dark = getCosmeticById('skin_w4_dark');
  assert.equal(dark.name, 'Guardião do Vitral Lunar');
  assert.equal(dark.visor, '#00e5ff');
  assert.equal(dark.trim, '#a855f7');

  const eternity = getCosmeticById('skin_legendary_eternity');
  assert.equal(eternity.name, 'Unidade Infinita (Secreta)');
  assert.equal(eternity.trim, '#8b5cf6');
  assert.equal(eternity.visor, '#00e5ff');

  for (const rel of [
    'assets/sprites/skins/skin_w4_dark.png',
    'assets/sprites/skins/skin_legendary_eternity.png'
  ]) {
    const full = path.join(ROOT, rel);
    assert.equal(fs.existsSync(full), true, `Spritesheet ausente: ${rel}`);
    assert.ok(fs.statSync(full).size > 100000, `Spritesheet inválida/vazia: ${rel}`);
  }
});
