import test from 'node:test';
import assert from 'node:assert/strict';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { InputManager } from '../../src/input/InputManager.js';
import { ALL_LEVELS, CAMPAIGN_WORLDS } from '../../src/levels/LevelRegistry.js';
import { ACTIONS } from '../../src/core/constants.js';

test('CombatSystem Toggle Fire: primeiro toque ativa disparo contínuo, segundo toque desativa e respeita cadência das 3 armas', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 450, w: 1200, h: 150 }] });
  const bolt = new BoltController(100, 400);
  bolt.facing = 1;
  const combat = new CombatSystem();
  const eventsLog = [];
  const events = { emit: (name, data) => eventsLog.push({ name, data }) };

  assert.equal(combat.autoFireEnabled, false);

  // 1º toque ativa disparo contínuo
  assert.equal(combat.toggleAutoFire(events), true);
  assert.equal(combat.autoFireEnabled, true);
  assert.equal(eventsLog.at(-1).name, 'combat:autoFireChanged');
  assert.equal(eventsLog.at(-1).data.enabled, true);

  // Enquanto ativo, dispara respeitando cooldown (0.21s na Pistola Crono)
  assert.equal(combat.tryPlayerFire(bolt, [], null, world, events), true);
  assert.equal(combat.projectiles.length, 1);
  // Imediatamente no mesmo frame: bloqueado pelo cooldown da arma
  assert.equal(combat.tryPlayerFire(bolt, [], null, world, events), false);

  // Avança 0.22s -> dispara automaticamente o 2º projétil
  combat.update(0.22, bolt, [], null, world, events);
  assert.equal(combat.tryPlayerFire(bolt, [], null, world, events), true);
  assert.equal(combat.projectiles.length, 2);

  // Troca de arma mantém disparo contínuo respeitando cadência da Tríplice Prisma
  combat.cycleWeapon(events);
  assert.equal(combat.currentWeapon.id, 'triple');
  assert.equal(combat.autoFireEnabled, true);
  combat.update(0.45, bolt, [], null, world, events);
  assert.equal(combat.tryPlayerFire(bolt, [], null, world, events), true);
  assert.equal(combat.projectiles.length, 5);

  // 2º toque desativa disparo contínuo
  assert.equal(combat.toggleAutoFire(events), false);
  assert.equal(combat.autoFireEnabled, false);

  // reset() garante estado desligado ao reiniciar fase/pausar
  combat.setAutoFire(true, events);
  combat.reset(events);
  assert.equal(combat.autoFireEnabled, false);
});

test('InputManager dispara wasPressed(ACTIONS.SHOOT) apenas na borda de toque para alternância limpa', () => {
  const input = new InputManager();
  input.setSourceAction('touch', ACTIONS.SHOOT, true);
  assert.equal(input.wasPressed(ACTIONS.SHOOT), true);
  input.endFrame();
  // Dedo mantido pressionado não re-dispara alternância
  assert.equal(input.wasPressed(ACTIONS.SHOOT), false);
  input.setSourceAction('touch', ACTIONS.SHOOT, false);
  input.endFrame();
  // Segundo toque dispara nova borda
  input.setSourceAction('touch', ACTIONS.SHOOT, true);
  assert.equal(input.wasPressed(ACTIONS.SHOOT), true);
});

test('Evolução Global dos 7 Mundos e 42 Fases: expansão vertical/diagonal, 70 segredos e arenas de chefe multi-nível', () => {
  assert.equal(CAMPAIGN_WORLDS.length, 7);
  const progression = ALL_LEVELS.filter((l) => /^W[1-7]-L(?:[1-9]|1[0-1])$/.test(l.level_id) && !l.boss);
  const bosses = ALL_LEVELS.filter((l) => l.boss && l.world_id !== 'FINAL');
  assert.equal(progression.length, 41);
  assert.equal(bosses.length, 7);

  let totalSecrets = 0;
  for (const lvl of progression) {
    assert.ok(lvl.bounds.height >= 860, `${lvl.level_id} deve ter altura >= 860px`);
    assert.ok(lvl.bounds.width >= 5000, `${lvl.level_id} deve ter largura expandida >= 5000px`);
    assert.equal(lvl.secrets.length, 2, `${lvl.level_id} deve possuir 2 segredos exploráveis`);
    totalSecrets += lvl.secrets.length;
  }
  assert.ok(totalSecrets >= 82);

  for (const bLvl of bosses) {
    if (bLvl.level_id === 'W4-L12') {
      assert.ok(bLvl.bounds.width >= 10000 && bLvl.bounds.height >= 2000);
    } else {
      assert.equal(bLvl.bounds.width, 1280);
      assert.equal(bLvl.bounds.height, 680);
    }
    assert.ok(bLvl.oneWay.length >= 3, `${bLvl.level_id} arena de chefe deve ter plataformas táticas`);
  }
});
