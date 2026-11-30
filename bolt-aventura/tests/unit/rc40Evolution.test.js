import test from 'node:test';
import assert from 'node:assert/strict';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { EncounterCoordinator } from '../../src/gameplay/enemies/EncounterCoordinator.js';
import { applyBossArenaPhaseMutation } from '../../src/gameplay/enemies/BossArenaMutator.js';
import { SessionCoordinator } from '../../src/app/SessionCoordinator.js';
import { WORLD_THEMES } from '../../src/levels/WorldThemes.js';
import { GAME_STATES } from '../../src/core/constants.js';

test('PhysicsWorld aplica Ceiling Corner Nudge (<= 6px) preservando impulso vertical no salto', () => {
  const world = new PhysicsWorld({ width: 1000, height: 600 });
  world.loadGeometry({
    solids: [
      { x: 0, y: 450, w: 1000, h: 150 },
      { x: 200, y: 300, w: 120, h: 24 } // Plataforma acima
    ]
  });

  // BOLT sobe raspando apenas 4px da quina esquerda da plataforma acima (x+w = 204)
  const bolt = new BoltController(176, 326);
  bolt.vx = 0;
  bolt.vy = -300;
  world.moveAndCollide(bolt, 1 / 60);

  assert.equal(bolt.hitCeiling, false, 'Raspão <= 6px deve deslizar pela quina em vez de travar no teto');
  assert.ok(bolt.vy < 0, 'Impulso vertical do salto deve ser preservado');
  assert.ok(bolt.x + bolt.w <= 200, 'BOLT deve deslizar para fora da quina esquerda');
});

test('EncounterCoordinator limita rajadas simultâneas e aplica defasagem rítmica justa', () => {
  const coord = new EncounterCoordinator({ maxSimultaneous: 2, staggerSec: 0.3 });
  assert.equal(coord.requestAttackSlot('en_1', 0.8), true);
  // Imediatamente no mesmo frame: bloqueado pelo stagger rítmico
  assert.equal(coord.requestAttackSlot('en_2', 0.8), false);

  coord.update(0.35);
  assert.equal(coord.requestAttackSlot('en_2', 0.8), true);

  coord.update(0.35);
  // 3º inimigo simultâneo aguarda liberação de um dos 2 slots
  assert.equal(coord.requestAttackSlot('en_3', 0.8), false);

  coord.releaseSlot('en_1');
  assert.equal(coord.requestAttackSlot('en_3', 0.8), true);
});

test('Tríplice Prisma e NEXO Pulso EMP interceptam projéteis inimigos interceptáveis no ar', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 460, w: 1200, h: 140 }] });
  const bolt = new BoltController(100, 420);
  bolt.facing = 1;
  const combat = new CombatSystem();
  const intercepts = [];
  const events = { emit: (name, d) => { if (name === 'combat:intercept') intercepts.push(d); } };

  // 1. Tríplice Prisma intercepta orbe inimigo em rota de colisão
  combat.spawnProjectile({
    owner: 'enemy', x: 165, y: 438, vx: -120, vy: 0,
    damage: 15, color: '#e879f9', size: 12, interceptable: true
  });
  combat.selectWeapon(1); // Tríplice Prisma
  assert.equal(combat.tryPlayerFire(bolt, [], null, world, events), true);
  for (let i = 0; i < 6; i++) combat.update(1 / 60, bolt, [], null, world, events);
  assert.ok(intercepts.some((e) => e.source === 'triple'), 'Tríplice Prisma deve interceptar orbe inimigo');

  // 2. Pulso EMP limpa orbes interceptáveis em raio
  combat.spawnProjectile({
    owner: 'enemy', x: 190, y: 420, vx: -90, vy: 0,
    damage: 15, color: '#e879f9', size: 12, interceptable: true
  });
  const count = combat.interceptEnemyProjectilesInRadius(140, 420, 175, events);
  assert.equal(count, 1);
  assert.ok(intercepts.some((e) => e.source === 'emp'));
});

test('BossArenaMutator altera mecanicamente a arena nas Fases 2/3 e WorldThemes define materiais de superfície', () => {
  const physics = new PhysicsWorld({ width: 1280, height: 680 });
  physics.loadGeometry({
    solids: [{ x: 0, y: 540, w: 1280, h: 140 }],
    specialPlatforms: [{ id: 'c1', kind: 'conveyor', x: 490, y: 528, w: 300, h: 12, surfaceSpeed: 85 }]
  });
  const mut = applyBossArenaPhaseMutation({ bossId: 'boss_w1_guardian', worldId: 'W1', phase: 2, physics });
  assert.ok(mut && mut.description.length > 0);
  assert.ok(physics.specialPlatforms[0].surfaceSpeed < 0, 'Esteira de W1 deve inverter na Fase 2');

  for (const wid of ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'FINAL']) {
    assert.ok(WORLD_THEMES[wid].surfaceMaterial, `${wid} deve possuir surfaceMaterial`);
    assert.ok(WORLD_THEMES[wid].dustColor, `${wid} deve possuir dustColor`);
  }
});

test('SessionCoordinator gerencia fluxo Continuar -> Hub Central quando existe save válido', async () => {
  let hubOpened = false;
  const fakeGame = {
    state: GAME_STATES.MENU,
    combat: { setAutoFire: () => {} },
    input: { clearAllState: () => {} },
    touchControls: { resetAll: () => {} },
    audio: { startMenuMusic: () => {} },
    assets: null,
    settingsStore: { values: {} },
    progress: { load: async () => {}, hasSavedCampaign: () => true },
    ui: {
      setHudVisible: () => {},
      setTouchVisible: () => {},
      renderLevelSelect: () => { hubOpened = true; },
      renderMainMenu: () => {},
      showToast: () => {}
    }
  };
  const session = new SessionCoordinator(fakeGame);
  await session.continueCampaign();
  assert.equal(hubOpened, true);
});
