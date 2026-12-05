import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TOTAL_CAMPAIGN_LEVELS, TOTAL_ALL_LEVELS, TOTAL_CAMPAIGN_CHESTS,
  getWorldBossLevelId, isWorldBossLevelId, SAVE_SCHEMA_VERSION, ACTIONS
} from '../../src/core/constants.js';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { CampaignProgress, migrateCampaignProgress } from '../../src/save/CampaignProgress.js';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { Camera2D } from '../../src/core/Camera2D.js';
import { CinematicDirector } from '../../src/rendering/CinematicDirector.js';
import { BossEntity, BOSS_DEFS } from '../../src/gameplay/enemies/BossSystem.js';
import { AssetLoader } from '../../src/core/AssetLoader.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { InputManager } from '../../src/input/InputManager.js';

test('M5: Constantes centralizadas batem 100% com ALL_LEVELS/ENEMY_ARCHETYPES e migração v3->v4 preserva progresso', () => {
  assert.equal(SAVE_SCHEMA_VERSION, 4);
  assert.equal(TOTAL_ALL_LEVELS, ALL_LEVELS.length);
  assert.equal(TOTAL_CAMPAIGN_LEVELS, 48);
  assert.equal(TOTAL_CAMPAIGN_CHESTS, 63);
  assert.equal(getWorldBossLevelId('W4'), 'W4-L12');
  assert.equal(isWorldBossLevelId('W4-L12'), true);
  assert.equal(isWorldBossLevelId('W4-L6'), false);

  const mem = new Map();
  const ss = new SaveSystem({ storageAdapter: { get: (k) => mem.get(k) || null, set: (k, v) => mem.set(k, v) } });
  const prog = new CampaignProgress(ss, () => ALL_LEVELS.map((l) => l.level_id));
  const bk = prog.computeCompletionBreakdown();
  assert.equal(bk.totalMainLevels, TOTAL_CAMPAIGN_LEVELS);
  assert.equal(bk.totalChests, TOTAL_CAMPAIGN_CHESTS);
  assert.equal(bk.totalBestiary, Object.keys(ENEMY_ARCHETYPES).length);

  const migrated = migrateCampaignProgress({
    campaign_id: 'main',
    current_level_id: 'W5-L1',
    completed_level_ids: ['W1-L1', 'W4-L9'],
    unlocked_level_ids: ['TUTORIAL', 'W1-L1', 'W4-L9', 'W5-L1'],
    fragments: ['FRAG_MEDO'],
    chrono_crystals: 450,
    opened_chests: ['CHEST_W1-L1']
  }, 3);
  assert.equal(migrated.chrono_crystals, 450);
  assert.ok(migrated.unlocked_level_ids.includes('W4-L12'));
  assert.ok(migrated.completed_level_ids.includes('W4-L12'));
  assert.ok(migrated.unlocked_level_ids.includes('W5-L1'));
});

test('M6 + 1.1.8: BossEntity aceita delayedTrigger, todos os chefes têm telegraph >= 0.50s e CinematicDirector preserva letterbox', () => {
  for (const bossId of Object.keys(BOSS_DEFS)) {
    const boss = new BossEntity(bossId, 800, 400, { minX: 100, maxX: 1100, floorY: 500 }, { delayedTrigger: true });
    assert.equal(boss.dormant, true);
    boss.awaken();
    assert.equal(boss.dormant, false);
    const fakePlayer = { x: 400, y: 400, w: 34, h: 48, health: { dead: false }, applyDamage() {} };
    const fakeCombat = { spawnProjectile() {} };
    const fakePhysics = { moveAndCollide() {}, getActiveSolids: () => [], solids: [] };
    let tele = 0;
    for (let f = 0; f < 240; f++) {
      boss.update(1 / 60, fakePlayer, fakePhysics, fakeCombat, null);
      if (boss.state === 'telegraph') { tele = boss.stateTimer; break; }
    }
    assert.ok(tele >= 0.50, `${bossId}: telegraph ${tele}s < 0.50s`);
  }

  const cin = new CinematicDirector();
  cin.showFragmentFlourish('Fragmento do Medo', '#a855f7', { worldId: 'W4', isNew: true });
  cin.update(0.2);
  assert.ok(cin.targetLetterbox > 0.5, 'targetLetterbox não pode ser zerado com fragmentShowcase ativo');
});

test('M7: Camera2D preserva zoom cinematográfico quando shake decai para 0', () => {
  const cam = new Camera2D();
  cam.setBounds(4000, 1400);
  const target = { x: 600, y: 500, w: 34, h: 48, vx: 0, vy: 0, facing: 1 };
  cam.snapTo(target);
  cam.triggerCinematicFocus({ duration: 1.2, zoom: 1.24 });
  cam.shake(8, 0.08);
  for (let i = 0; i < 20; i++) cam.update(target, 1 / 60);
  assert.equal(cam.shakeTime, 0);
  assert.ok(cam.zoom > 1.16, `Zoom cinematográfico foi resetado indevidamente: ${cam.zoom}`);
});

test('M8: AssetLoader.disposeStageCache descarta bundle anterior e Dash/Pulo permanecem estáveis com dt = 100ms', () => {
  const loader = new AssetLoader();
  loader.stageOwnedKeys.set('W4-L1', new Set(['tmp_a', 'tmp_b']));
  loader.cache.set('tmp_a', { width: 960, height: 540 });
  loader.cache.set('tmp_b', { width: 768, height: 768 });
  const evicted = loader.disposeStageCache('W4-L2');
  assert.equal(evicted, 2);
  assert.equal(loader.cache.has('tmp_a'), false);

  const world = new PhysicsWorld({ width: 2400, height: 800 });
  world.loadGeometry({ solids: [{ x: 0, y: 500, w: 2400, h: 200 }] });
  const bolt = new BoltController(200, 452);
  const input = new InputManager();
  for (let i = 0; i < 4; i++) bolt.update(1 / 60, input, world);
  input.setSourceAction('touch', ACTIONS.RIGHT, true);
  input.setSourceAction('touch', ACTIONS.JUMP, true);
  input.setSourceAction('touch', ACTIONS.DASH, true);
  bolt.update(0.10, input, world);
  bolt.update(0.10, input, world);
  assert.equal(Number.isFinite(bolt.x) && Number.isFinite(bolt.y), true);
  assert.ok(bolt.y + bolt.h <= 502, `BOLT atravessou o piso com dt=100ms: y=${bolt.y}`);
});
