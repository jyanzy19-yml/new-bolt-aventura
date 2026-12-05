import test from 'node:test';
import assert from 'node:assert/strict';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';

test('Etapa 4.1: Os 9 níveis de Dark Fantasy possuem geometria e assinaturas mecânicas diferenciadas', () => {
  assert.equal(WORLD_4_LEVELS.length, 12);
  // Aurelion (W4-L6) é a ascensão vertical extrema (2400px)
  assert.ok(WORLD_4_LEVELS[6].bounds.height >= 2400);
  // Aquária (W4-L4) e Sylvandor (W4-L2) têm alturas e mecânicas distintas
  assert.notEqual(WORLD_4_LEVELS[1].bounds.height, WORLD_4_LEVELS[3].bounds.height);
  // Arvand (W4-L3), Aquária (W4-L4), Aurelion (W4-L6) e Ignis (W4-L7) têm plataformas móveis / elevadores
  for (const idx of [2, 3, 6, 7]) {
    assert.ok(WORLD_4_LEVELS[idx].moving.length >= 2, `${WORLD_4_LEVELS[idx].level_id} deve ter múltiplos elevadores/plataformas móveis`);
  }
  // Valtherion (W4-L5) e Noctheria (W4-L8) têm plataformas fásicas arcanas
  assert.ok(WORLD_4_LEVELS[4].specialPlatforms.some((p) => (p.kind === 'phasing' || p.kind === 'phase')));
  assert.ok(WORLD_4_LEVELS[8].specialPlatforms.some((p) => (p.kind === 'phasing' || p.kind === 'phase')));
});

test('Etapa 4.2: ZERO violações de ancoragem e ZERO props de teto flutuando no céu aberto nos 9 níveis W4', () => {
  let checked = 0;
  for (const lvl of WORLD_4_LEVELS) {
    for (const pr of lvl.props || []) {
      if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
      checked++;
      const res = validatePropPlacement(pr, { levelId: lvl.level_id, solids: lvl.solids });
      assert.equal(res.ok, true, `${lvl.level_id} prop inválido (${pr.kind} em ${pr.x},${pr.y}): ${res.reason}`);
    }
  }
  assert.ok(checked >= 90, `Esperados >= 90 props validados nos 9 níveis W4, encontrados ${checked}`);
});
