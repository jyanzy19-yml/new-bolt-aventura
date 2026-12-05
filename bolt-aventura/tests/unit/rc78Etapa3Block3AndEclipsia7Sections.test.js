import test from 'node:test';
import assert from 'node:assert/strict';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { checkLevelReachability } from '../../src/levels/LevelReach.js';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';

test('Etapa 3.1: Bloco 3 reconstruído (Ignis, Noctheria e Eclipsia 7 Seções + Arena Final MALAKOR) com topologias distintas', () => {
  const [l7, l8, l9] = [WORLD_4_LEVELS[7], WORLD_4_LEVELS[8], WORLD_4_LEVELS[11]];
  // Ignis: >= 4 pistões/elevadores + oficinas internas + chave/porta
  assert.ok(l7.moving.length >= 4 && l7.lockedDoors.length === 1);
  // Noctheria: Catedral vertical + jardins + plataformas fásicas
  assert.ok(l8.specialPlatforms.some((p) => p.kind === 'phasing') && l8.solids.some((s) => s.isHighPlateau));
  // Eclipsia: NÃO é mais uma caixa plana 1280x680! É castelo monumental de 7 seções (>10.000px) com delayedTrigger em MALAKOR!
  assert.ok(l9.bounds.width >= 10000 && l9.bounds.height >= 2000, 'Eclipsia deve ser um castelo monumental completo');
  assert.equal(l9.boss?.id, 'boss_w4_guardian');
  assert.equal(l9.boss?.delayedTrigger, true, 'MALAKOR deve despertar somente quando BOLT entrar na Seção 7 (Arena Final)');
  assert.ok(l9.boss?.arena?.minX >= 9000, 'Arena Final de MALAKOR deve ficar na Seção 7 ao final do castelo');
  assert.ok(l9.checkpoints.length >= 4, 'Eclipsia de 7 seções deve possuir checkpoints ao longo da exploração');
  assert.equal(l9.granted_fragment, 'FRAG_MEDO');

  for (const lvl of [l7, l8, l9]) {
    const rep = checkLevelReachability(lvl);
    assert.deepEqual(rep.problems, [], `${lvl.level_id}: ${rep.problems.join('; ')}`);
    for (const pr of lvl.props || []) {
      if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
      const res = validatePropPlacement(pr, { levelId: lvl.level_id, solids: lvl.solids });
      assert.equal(res.ok, true, `${lvl.level_id} prop inválido (${pr.kind}): ${res.reason}`);
    }
  }
});

test('Etapa 3.2: Todas as 9 fases de Dark Fantasy possuem assinaturas espaciais e topologias 100% únicas', () => {
  const sigs = new Set();
  for (const lvl of WORLD_4_LEVELS) {
    const sig = lvl.solids.filter((s) => s.y > 0).map((s) => `${s.x}:${s.w}@${s.y}`).join('|');
    assert.ok(!sigs.has(sig), `${lvl.level_id} duplicou geometria de outra fase W4`);
    sigs.add(sig);
  }
  assert.equal(sigs.size, 12);
});
