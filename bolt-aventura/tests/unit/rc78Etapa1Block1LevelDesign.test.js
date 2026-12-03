import test from 'node:test';
import assert from 'node:assert/strict';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { checkLevelReachability } from '../../src/levels/LevelReach.js';
import { BossEntity } from '../../src/gameplay/enemies/BossSystem.js';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';

test('Etapa 1.1: BossEntity suporta delayedTrigger (dormant -> awaken) para fases de exploração com Arena Final', () => {
  const b = new BossEntity('boss_w4_guardian', 7800, 900, { minX: 7200, maxX: 8400 }, { delayedTrigger: true });
  assert.equal(b.dormant, true);
  assert.equal(b.state, 'dormant');
  const dmgBefore = b.takeDamage(50, {}, null);
  assert.equal(dmgBefore.applied, false);
  assert.equal(b.awaken(), true);
  assert.equal(b.dormant, false);
  assert.equal(b.state, 'intro');
});

test('Etapa 1.2: Bloco 1 reconstruído (W4-L1 Eldoria, W4-L2 Sylvandor, W4-L3 Arvand) tem topologias distintas, 100% alcançáveis sem Dash e 0 violações de props', () => {
  const [l1, l2, l3] = WORLD_4_LEVELS;
  // Topologias completamente distintas entre si:
  // L1 Eldoria: prédio transitável (telhado sólido) + Torre do Sino em zigue-zague
  assert.ok(l1.solids.some((s) => s.isHighPlateau && s.w >= 400), 'Eldoria deve ter estrutura arquitetônica elevada (telhado/sótão)');
  // L2 Sylvandor: saída elevada na copa da Árvore Colossal (y <= 900)
  assert.ok(l2.goalPortal.y <= 900, 'Sylvandor deve terminar no alto da Árvore Colossal');
  // L3 Arvand: spawn no topo descendo para a cidade subterrânea (spawn.y < 900) + 4 elevadores
  assert.ok(l3.spawn.y < 900, 'Arvand deve começar no alto da montanha e descer');
  assert.ok(l3.moving.length >= 4, 'Arvand deve possuir Complexo de Elevadores com >= 4 elevadores');

  for (const lvl of [l1, l2, l3]) {
    const rep = checkLevelReachability(lvl);
    assert.deepEqual(rep.problems, [], `${lvl.level_id}: ${rep.problems.join('; ')}`);
    for (const pr of lvl.props || []) {
      if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
      const res = validatePropPlacement(pr, { levelId: lvl.level_id, solids: lvl.solids });
      assert.equal(res.ok, true, `${lvl.level_id} prop inválido (${pr.kind}): ${res.reason}`);
    }
  }
});
