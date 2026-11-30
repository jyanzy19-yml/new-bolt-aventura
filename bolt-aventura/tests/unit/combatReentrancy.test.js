import test from 'node:test';
import assert from 'node:assert/strict';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { EventBus } from '../../src/core/EventBus.js';
import { GameLoop } from '../../src/core/GameLoop.js';

// Regressão (descoberta pelo playbot): matar o chefe com projéteis no ar disparava boss:defeated →
// clearEnemyProjectiles() encurtava o array no meio do laço → TypeError → o GameLoop parava de agendar frames.
test('CombatSystem.update sobrevive a handler que limpa projéteis inimigos no meio do laço (boss:defeated)', () => {
  const combat = new CombatSystem();
  const events = new EventBus();
  const mk = (owner, x) => combat.spawnProjectile({ owner, x, y: 100, vx: 0, vy: 0, damage: 5, color: '#fff', size: 8 });
  // ordem do array: [inimigo, inimigo, inimigo, jogador] — o do jogador (último) é processado primeiro e mata o chefe
  mk('enemy', 900); mk('enemy', 910); mk('enemy', 920);
  const bossHit = mk('player', 500);
  assert.equal(combat.projectiles.length, 4);
  const boss = {
    id: 'boss_x', dead: false, x: 480, y: 80, w: 60, h: 60,
    takeDamage() { this.dead = true; events.emit('boss:defeated', { id: this.id }); }
  };
  events.on('boss:defeated', () => combat.clearEnemyProjectiles());
  const physics = { getActiveSolids: () => [], bounds: { width: 4000, height: 620 } };
  const player = { x: 0, y: 0, w: 28, h: 40, health: { dead: false } };
  assert.doesNotThrow(() => combat.update(1 / 60, player, [], boss, physics, events));
  assert.equal(combat.projectiles.length, 0, 'sem projéteis restantes (inimigos limpos, o do jogador consumido)');
  assert.equal(bossHit.active, false);
});

test('CombatSystem.update com handler que zera toda a lista (reset) também não lança', () => {
  const combat = new CombatSystem();
  const events = new EventBus();
  for (let i = 0; i < 5; i++) combat.spawnProjectile({ owner: 'player', x: 500 + i, y: 100, vx: 0, vy: 0, damage: 1, color: '#fff', size: 8, piercing: true });
  const boss = { id: 'b', dead: false, x: 480, y: 80, w: 60, h: 60, takeDamage() { events.emit('boss:defeated', {}); } };
  events.on('boss:defeated', () => combat.reset());
  const physics = { getActiveSolids: () => [], bounds: { width: 4000, height: 620 } };
  assert.doesNotThrow(() => combat.update(1 / 60, { x: 0, y: 0, w: 28, h: 40, health: { dead: false } }, [], boss, physics, events));
});

test('GameLoop continua agendando frames mesmo se update lançar exceção (sem congelar o jogo)', () => {
  const realRaf = globalThis.requestAnimationFrame; const realErr = console.error;
  let scheduled = 0; const errors = [];
  globalThis.requestAnimationFrame = () => { scheduled++; return scheduled; };
  console.error = (...a) => errors.push(a.join(' '));
  try {
    const loop = new GameLoop({ onUpdate: () => { throw new Error('boom'); }, onRender: () => {} });
    loop._running = true; loop._lastTime = 0;
    loop._tick(100);
    loop._tick(200);
    assert.equal(scheduled, 2, 'o próximo frame deve ser reagendado após a exceção');
    assert.ok(errors.length >= 1 && /boom/.test(errors[0]), 'o erro deve ser reportado via console.error');
  } finally { globalThis.requestAnimationFrame = realRaf; console.error = realErr; }
});
