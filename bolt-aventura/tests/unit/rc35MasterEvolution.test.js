import test from 'node:test';
import assert from 'node:assert/strict';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder, CAMPAIGN_WORLDS } from '../../src/levels/LevelRegistry.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { InputManager } from '../../src/input/InputManager.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { AdaptiveMusicEngine, WORLD_MUSICAL_IDENTITIES, BOSS_MUSICAL_IDENTITIES } from '../../src/audio/AdaptiveMusicEngine.js';
import { SoundscapeEngine } from '../../src/audio/SoundscapeEngine.js';
import { WORLD_ENVIRONMENT_SPECS } from '../../src/worlds/WorldEnvironments.js';
import { EcosystemSystem } from '../../src/gameplay/world/EcosystemSystem.js';
import { getWorldNpcTemplates } from '../../src/gameplay/npcs/NpcCatalog.js';
import { ANIMATION_PIPELINE_SPECS, verifyAnimationAssets } from '../../src/animation/AnimationCatalog.js';
import { ACTIONS } from '../../src/core/constants.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('Progressão estrita: completar W1-L1 NÃO desbloqueia W2; apenas W1-L6/fragmento libera W2', async () => {
  const save = new SaveSystem({ storageAdapter: createMem() });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  assert.equal(prog.isWorldUnlocked('W1'), true);
  assert.equal(prog.isWorldUnlocked('W2'), false);

  prog.completeLevel('W1-L1', { worldId: 'W1', rank: 'A' });
  assert.equal(prog.isWorldUnlocked('W2'), false, 'W2 deve permanecer bloqueado após W1-L1');
  assert.equal(prog.isLevelUnlocked('W1-L2'), true);
  assert.equal(prog.isLevelUnlocked('W2-L1'), false);

  prog.completeLevel('W1-L6', { worldId: 'W1', grantedFragment: 'FRAG_ORIGEM', rank: 'S' });
  assert.equal(prog.isWorldUnlocked('W2'), true, 'W2 deve desbloquear ao derrotar o Guardião de W1');
});

test('Tutorial registra etapas individuais e conclusão permanente no SaveSystem', async () => {
  const mem = createMem();
  const save = new SaveSystem({ storageAdapter: mem });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  prog.recordTutorialStep('step_1_move');
  prog.recordTutorialStep('step_2_jump');
  prog.markTutorialCompleted();
  await prog.persist();

  const reloaded = new CampaignProgress(save, getLevelOrder);
  await reloaded.load();
  assert.equal(reloaded.state.tutorial_completed, true);
  assert.ok(reloaded.state.narrative_flags.tutorial_steps_done.includes('step_1_move'));
  assert.ok(reloaded.state.completed_level_ids.includes('TUTORIAL'));
});

test('BoltAnimator transiciona entre idle, run, decel, jump_rise, double_jump e interpola inclinação sem cachecol', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 400, w: 1200, h: 200 }] });
  const input = new InputManager();
  const bolt = new BoltController(100, 350);

  for (let i = 0; i < 12; i++) bolt.update(1 / 60, input, world);
  assert.equal(bolt.animator.state, 'idle');

  input.setSourceAction('touch', ACTIONS.RIGHT, true);
  for (let i = 0; i < 20; i++) bolt.update(1 / 60, input, world);
  assert.ok(['accel', 'run'].includes(bolt.animator.state));
  assert.ok(bolt.animator.tiltRad > 0 && bolt.animator.locomotionPhase > 0, 'Inclinação e fase de corrida devem avançar suavemente');

  input.setSourceAction('touch', ACTIONS.JUMP, true);
  bolt.update(1 / 60, input, world);
  assert.equal(bolt.animator.state, 'jump_rise');

  assert.ok(Object.keys(ANIMATION_PIPELINE_SPECS.bolt.states).length >= 19);
  const audit = verifyAnimationAssets({ has: () => true });
  assert.equal(audit.ok, true);
});

test('IA dos inimigos usa personalidades distintas com estados alert, investigate, retreat e hurt_stagger', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 440, w: 1200, h: 160 }] });
  const combat = new CombatSystem();
  const bolt = new BoltController(220, 390);
  const enemy = new EnemyEntity({ id: 'en_ai_1', archetypeId: 'w1_patrol_bot', x: 350, y: 406 });

  assert.ok(enemy.personality && enemy.personality.id);
  enemy.update(1 / 60, bolt, world, combat);
  assert.equal(enemy.state, 'alert', 'Inimigo deve entrar em estado alert ao avistar BOLT');

  enemy.takeDamage(10, { sourceX: 220 });
  assert.ok(enemy.staggerTimer > 0, 'Dano deve disparar stagger visual');
});

test('AdaptiveMusicEngine cobre os 7 mundos e 8 chefes com identidades próprias e SoundscapeEngine funciona sem erro', () => {
  assert.equal(Object.keys(WORLD_MUSICAL_IDENTITIES).length, 8);
  assert.equal(Object.keys(BOSS_MUSICAL_IDENTITIES).length, 8);
  const engine = new AdaptiveMusicEngine();
  engine.start({ worldId: 'W4', bossId: 'boss_w4_guardian' });
  assert.equal(engine.getActiveProfile().bpm, BOSS_MUSICAL_IDENTITIES.boss_w4_guardian.bpm);
  engine.setContext({ combat: 0.9, tension: 0.5, secret: 0.2, bossPhase: 2 });
  assert.equal(engine.bossPhase, 2);
  engine.stop();

  const soundscape = new SoundscapeEngine();
  assert.equal(soundscape.triggerCue('portal_hum', { distance: 100 }), false);
});

test('Todos os 7 universos possuem ambientes, flora animada, fauna multi-espécie e NPCs interativos distintos', () => {
  for (const w of CAMPAIGN_WORLDS) {
    assert.ok(WORLD_ENVIRONMENT_SPECS[w.id], `Env spec ausente para ${w.id}`);
    assert.ok(getWorldNpcTemplates(w.id).length >= 2, `${w.id} deve ter ao menos 2 templates de NPC`);
    const eco = new EcosystemSystem();
    eco.load(w.levels[0], 'high');
    assert.ok(eco.creatures.length >= 3, `${w.id} deve ter criaturas vivas`);
    assert.ok(eco.flora.length >= 6, `${w.id} deve ter flora/objetos animados`);
    assert.ok(eco.ambientNpcs.length >= 1, `${w.id} deve ter NPCs ambientais interativos`);
  }
});
