import test from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { buildExpandedWorldEnemies } from '../../src/gameplay/enemies/WorldEncounterSpawner.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { WorldMomentsSystem } from '../../src/systems/WorldMomentsSystem.js';
import { CAMPAIGN_WORLDS } from '../../src/levels/LevelRegistry.js';

test('79 famílias de inimigos (8 por universo W1–W3/W5–W7 + 31 em W4 Dark Fantasy; base: 5 base + especialista + elite rara + neutra reativa)', () => {
  const all = Object.values(ENEMY_ARCHETYPES);
  assert.equal(all.length, 79);
  assert.equal(all.filter((e) => e.world === 'W4').length, 31, 'W4 Dark Fantasy possui 31 famílias (rc78)');
  for (const w of CAMPAIGN_WORLDS) {
    if (w.id === 'W4') continue;
    const byW = all.filter((e) => e.world === w.id);
    assert.equal(byW.length, 8, `${w.id} deve possuir 8 famílias distintas`);
    assert.equal(byW.filter((e) => e.tier === 'specialist').length, 1);
    assert.equal(byW.filter((e) => e.tier === 'elite').length, 1);
    assert.equal(byW.filter((e) => e.tier === 'neutral').length, 1);
  }
});

test('IA reativa suporta estados AMBIENT, OBSERVE, DEFEND e fuga não-letal para criaturas neutras', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 450, w: 1200, h: 150 }] });
  const combat = new CombatSystem();
  const bolt = new BoltController(100, 400);

  // 1. Criatura neutra inicia em AMBIENT, foge quando atingida sem morrer nem causar dano
  const cat = new EnemyEntity({ id: 'n1', archetypeId: 'w3_clockwork_cat', x: 400, y: 430 });
  assert.equal(cat.state, 'ambient');
  const res = cat.takeDamage(25, { sourceX: 350 });
  assert.equal(res.fled, true);
  assert.equal(cat.dead, false);
  assert.equal(cat.state, 'retreat');

  // 2. Elite entra em OBSERVE na faixa periférica e em DEFEND sob fogo sem armorBreak
  const elite = new EnemyEntity({ id: 'el1', archetypeId: 'w1_substation_colossus', x: 540, y: 398 });
  elite.update(1 / 60, bolt, world, combat);
  assert.equal(elite.state, 'observe', 'Elite deve observar BOLT à distância periférica');

  elite.state = 'pursue';
  elite.health.hp = Math.round(elite.health.maxHp * 0.65);
  elite.takeDamage(15, { armorBreak: false, sourceX: 100 });
  assert.equal(elite.state, 'defend', 'Elite sob fogo sem armorBreak deve entrar em postura DEFEND');
});

test('WorldEncounterSpawner distribui neutras (L1/L2/L4), especialistas (L3..L5) e elites (L4/L5) em todos os mundos', () => {
  for (const w of CAMPAIGN_WORLDS) {
    const l1 = buildExpandedWorldEnemies(w.levels[0], []);
    const l3 = buildExpandedWorldEnemies(w.levels[2], []);
    const l5 = buildExpandedWorldEnemies(w.levels[4], []);
    assert.ok(l1.some((e) => e.def.tier === 'neutral'), `${w.id}-L1 deve incluir criatura neutra`);
    assert.ok(l3.some((e) => e.def.tier === 'specialist'), `${w.id}-L3 deve incluir especialista`);
    assert.ok(l5.some((e) => e.def.tier === 'elite'), `${w.id}-L5 deve incluir elite rara`);
  }
});

test('WorldMomentsSystem renderiza elementos icônicos de céu nos 7 mundos (incluindo Papai Noel e renas em W7)', () => {
  const drawOps = [];
  const fakeCtx = {
    save() {}, restore() {},
    beginPath() {}, closePath() {},
    moveTo() {}, lineTo() {}, quadraticCurveTo() {},
    arc() {}, ellipse() {},
    fill() { drawOps.push('fill'); },
    stroke() { drawOps.push('stroke'); },
    fillRect() { drawOps.push('fillRect'); },
    strokeRect() { drawOps.push('strokeRect'); }
  };
  for (const wid of ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7']) {
    drawOps.length = 0;
    const wm = new WorldMomentsSystem();
    wm.load({ world_id: wid, level_id: `${wid}-L3` }, 'high');
    wm.renderBackgroundPhenomena(fakeCtx, { id: wid }, 2.5, false);
    assert.ok(drawOps.length > 0, `Céu animado de ${wid} deve renderizar elementos distantes`);
  }
});
