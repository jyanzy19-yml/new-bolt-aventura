import test from 'node:test';
import assert from 'node:assert/strict';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';

// Regressão rc46: `def.passive` (sem `this.`) lançava ReferenceError ao fim de um ataque/alerta e em resetToHome().
// A exceção ocorria dentro de Game._update a cada frame e fazia a câmera/HUD pararem enquanto o jogador ainda andava.
test('todo arquétipo percorre patrulha→alerta→ataque→recuperação e resetToHome sem lançar exceção', () => {
  const ids = Object.keys(ENEMY_ARCHETYPES);
  assert.ok(ids.length >= 30);
  for (const id of ids) {
    const world = new PhysicsWorld({ width: 1600, height: 700 });
    world.loadGeometry({ solids: [{ x: 0, y: 500, w: 1600, h: 200 }] });
    const bolt = new BoltController(400, 460);
    const combat = new CombatSystem();
    const enemy = new EnemyEntity({ id: `t_${id}`, archetypeId: id, x: 700, y: ENEMY_ARCHETYPES[id].flying ? 380 : 460 });
    const seen = new Set();
    for (let i = 0; i < 60 * 20; i++) {
      // jogador oscila dentro e fora do alcance de detecção para forçar todas as transições
      bolt.x = 700 + Math.sin(i / 90) * 260;
      bolt.y = 460;
      try {
        enemy.update(1 / 60, bolt, world, combat, { emit() {}, push() {} }, null);
      } catch (err) {
        assert.fail(`arquétipo ${id} lançou no estado '${enemy.state}' (frame ${i}): ${err.message}`);
      }
      seen.add(enemy.state);
      if (i === 600) enemy.resetToHome();
    }
    assert.ok(seen.size >= 2, `arquétipo ${id} nunca mudou de estado (${[...seen]})`);
  }
});
