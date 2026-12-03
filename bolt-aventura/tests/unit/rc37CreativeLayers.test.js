import test from 'node:test';
import assert from 'node:assert/strict';
import { HIDDEN_STORIES, getHiddenStoriesForLevel } from '../../src/systems/HiddenStoriesCatalog.js';
import { WorldMomentsSystem, WORLD_SET_PIECES } from '../../src/systems/WorldMomentsSystem.js';
import { SynergySystem } from '../../src/gameplay/combat/SynergySystem.js';
import { NexoBanterSystem } from '../../src/narrative/NexoBanterSystem.js';
import { CinematicDirector } from '../../src/rendering/CinematicDirector.js';
import { NexoCompanion } from '../../src/gameplay/companion/NexoCompanion.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder, CAMPAIGN_WORLDS } from '../../src/levels/LevelRegistry.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('Todos os 7 universos possuem Histórias Escondidas (14) e Momentos Especiais Jogáveis (7 Set-Pieces)', () => {
  assert.equal(HIDDEN_STORIES.length, 14);
  assert.equal(Object.keys(WORLD_SET_PIECES).length, 7);
  for (const w of CAMPAIGN_WORLDS) {
    assert.ok(WORLD_SET_PIECES[w.id], `Set-piece ausente em ${w.id}`);
    assert.equal(getHiddenStoriesForLevel(`${w.id}-L1`).length, 1);
    assert.equal(getHiddenStoriesForLevel(`${w.id}-L5`).length, 1);
  }
});

test('Sinergias emergentes: EMP + Laser ativa Ressonância (+25%) e Dash + Tríplice ativa Impulso', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 440, w: 1200, h: 160 }] });
  const bolt = new BoltController(100, 390);
  bolt.facing = 1;
  const enemy = new EnemyEntity({ id: 'en_syn', archetypeId: 'w1_aegis_unit', x: 240, y: 398 });
  const synergy = new SynergySystem();
  const combat = new CombatSystem();
  const triggered = [];
  const events = { emit: (name, d) => triggered.push({ name, d }) };

  // 1. NEXO EMP marca inimigo -> Laser Nexo aplica Ressonância (+25%)
  synergy.onNexoEmp([enemy], 200, 410, 175);
  combat.selectWeapon(2); // Laser Nexo (base 34 -> 43 com Ressonância)
  const hpBefore = enemy.health.hp;
  assert.equal(combat.tryPlayerFire(bolt, [enemy], null, world, events, synergy), true);
  assert.ok(hpBefore - enemy.health.hp >= 42, 'Ressonância EMP + Laser deve aplicar +25% de dano');
  assert.ok(triggered.some((e) => e.name === 'synergy:triggered' && e.d.kind === 'resonance'));

  // 2. Pós-Dash + Tríplice Prisma dispara Disparo de Impulso
  combat.reset();
  combat.selectWeapon(1); // Tríplice Prisma
  synergy.onPlayerDash();
  assert.equal(combat.tryPlayerFire(bolt, [], null, world, events, synergy), true);
  assert.ok(triggered.some((e) => e.name === 'synergy:triggered' && e.d.kind === 'impulse'));
});

test('Anéis Crono (Mastery Trial), NexoBanterSystem, WorldMomentsSystem, CinematicDirector e persistência funcionam integrados', async () => {
  const save = new SaveSystem({ storageAdapter: createMem() });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  // Persistência de Histórias Escondidas e Anéis Crono
  assert.equal(prog.recordHiddenStory('STORY_W1_TOYBOT', 8), true);
  assert.equal(prog.recordMasteryTrial('W1-L1', 12), true);
  await prog.persist();

  const reloaded = new CampaignProgress(save, getLevelOrder);
  await reloaded.load();
  assert.ok(reloaded.state.discovered_stories.includes('STORY_W1_TOYBOT'));
  assert.ok(reloaded.state.mastery_trials_completed.includes('W1-L1'));
  assert.equal(reloaded.state.chrono_crystals, 20);

  // NexoBanterSystem evolui o vínculo e reage à vida baixa
  const banter = new NexoBanterSystem();
  assert.equal(banter.getBondStage(0).stage, 'Curiosidade');
  assert.equal(banter.getBondStage(7).stage, 'Vínculo Inquebrável');
  const bolt = new BoltController(100, 400);
  bolt.health.hp = 20;
  const nexo = new NexoCompanion();
  banter.cooldown = 0;
  banter.update(1 / 60, { player: bolt, nexo, worldId: 'W1', fragmentsCount: 4 });
  assert.ok(nexo.speech && nexo.speech.text.length > 0, 'NEXO deve expressar preocupação com HP baixo');

  // WorldMomentsSystem & CinematicDirector
  const moments = new WorldMomentsSystem();
  moments.load({ world_id: 'W7', level_id: 'W7-L3' }, 'high');
  assert.ok(moments.setPieceDef && moments.setPieceDef.id === 'setpiece_w7_aurora');
  const cin = new CinematicDirector();
  cin.showFragmentFlourish('Fragmento da Origem');
  assert.ok(cin.flourishTimer > 0 && cin.fragmentShowcase !== null);
  cin.update(0.5);
  assert.ok(cin.letterboxRatio > 0);
});
