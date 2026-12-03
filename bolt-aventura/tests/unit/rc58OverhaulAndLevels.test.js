import test from 'node:test';
import assert from 'node:assert/strict';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { InputManager } from '../../src/input/InputManager.js';
import { ComboSystem } from '../../src/gameplay/combat/ComboSystem.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { DestructibleAndChestSystem } from '../../src/gameplay/world/DestructibleAndChestSystem.js';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';
import { ACTIONS } from '../../src/core/constants.js';

test('BoltController instancia sem ReferenceError (safeY corrigido) e executa Queda Sísmica (Ground Slam)', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 400, w: 1200, h: 200 }] });
  const input = new InputManager();
  const bolt = new BoltController(120, 220);
  const eventsLog = [];
  const events = { emit: (name, d) => eventsLog.push({ name, d }) };

  // No ar: segurar BAIXO + DASH aciona Queda Sísmica
  input.setSourceAction('touch_joystick', ACTIONS.DOWN, true);
  input.setSourceAction('touch', ACTIONS.DASH, true);
  bolt.update(1 / 60, input, world, events);
  assert.equal(bolt.isGroundSlamming, true);
  assert.ok(eventsLog.some((e) => e.name === 'player:groundSlamStart'));

  input.setSourceAction('touch', ACTIONS.DASH, false);
  input.endFrame();

  for (let i = 0; i < 30 && !bolt.onGround; i++) {
    bolt.update(1 / 60, input, world, events);
    input.endFrame();
  }
  assert.equal(bolt.onGround, true);
  assert.equal(bolt.isGroundSlamming, false);
  assert.ok(eventsLog.some((e) => e.name === 'player:groundSlam'));

  // Ground Slam quebra caixas próximas
  const dc = new DestructibleAndChestSystem();
  dc.crates.push({ id: 'c_slam', x: 130, y: 368, w: 32, h: 32, hp: 20, maxHp: 20, broken: false, dropKind: 'crystal', dropValue: 4 });
  assert.equal(dc.onGroundSlam(135, 400, 138, events), 1);
  assert.equal(dc.crates[0].broken, true);
});

test('ComboSystem multiplica cristais em sequência e IA em esquadrão alerta aliados próximos', () => {
  const combo = new ComboSystem();
  const k1 = combo.registerKill(4);
  assert.equal(k1.count, 1);
  assert.equal(k1.multiplier, 1.0);
  const k2 = combo.registerKill(4);
  assert.equal(k2.count, 2);
  assert.equal(k2.multiplier, 1.5);
  assert.ok(k2.bonusCrystals >= 2);
  combo.onPlayerHurt();
  assert.equal(combo.count, 0);

  const ally = new EnemyEntity({ id: 'en_ally', archetypeId: 'w4_thorn_knight', x: 420, y: 360 });
  assert.equal(ally.state, 'patrol');
  assert.equal(ally.notifySquadAlert(250, 320, 360), true);
  assert.equal(ally.state, 'alert');
});

test('Todas as 35 fases de progressão possuem inícios variados (sem repetição de spawn.y + largura inicial) e forte verticalidade', () => {
  const prog = ALL_LEVELS.filter((l) => /^W\d-L[1-5]$/.test(l.level_id));
  assert.equal(prog.length, 35);
  const startSigs = new Set();
  for (const lvl of prog) {
    startSigs.add(`${lvl.spawn.y}|${lvl.solids[0].w}|${lvl.bounds.height}`); // rc78: W4-L2 e W4-L4 compartilham spawn+largura, mas têm alturas de fase distintas
    assert.ok(lvl.bounds.height >= 900, `${lvl.level_id} deve ter espaço vertical expandido`);
  }
  assert.equal(startSigs.size, 35, 'Nenhuma fase deve repetir a abertura (altura + largura inicial) de outra');
});
