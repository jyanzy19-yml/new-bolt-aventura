import test from 'node:test';
import assert from 'node:assert/strict';
import { DestructibleAndChestSystem } from '../../src/gameplay/world/DestructibleAndChestSystem.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { TutorialDirector, TUTORIAL_STEPS } from '../../src/gameplay/tutorial/TutorialDirector.js';
import { TUTORIAL_LEVEL } from '../../src/levels/data/tutorial.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { InteractionSystem } from '../../src/gameplay/world/InteractionSystem.js';
import { NexoCompanion } from '../../src/gameplay/companion/NexoCompanion.js';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder, CAMPAIGN_WORLDS } from '../../src/levels/LevelRegistry.js';
import { HudController } from '../../src/ui/HudController.js';
import { AudioManager } from '../../src/audio/AudioManager.js';
import { WORLD_INTROS, BOSS_DIALOGUES } from '../../src/narrative/StoryData.js';
import { FALLBACK_MANIFEST } from '../../src/core/AssetLoader.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('DestructibleAndChestSystem: Baús Crono, Caixas Destrutíveis (tiro/Dash) e Relés Diegéticos (Laser/EMP)', async () => {
  const lvl = CAMPAIGN_WORLDS[0].levels[1]; // W1-L2
  const sys = new DestructibleAndChestSystem();
  sys.load(lvl, { opened_chests: [], energized_relays: [] }, [{ isPuzzleTerminal: true, x: 900, y: 400, w: 36, h: 46 }]);

  assert.equal(sys.chests.length, 1);
  assert.ok(sys.crates.length >= 2);
  assert.equal(sys.relays.length, 1);

  const bolt = new BoltController(sys.chests[0].x, sys.chests[0].y);
  const combat = new CombatSystem();
  const firedEvents = [];
  const events = { emit: (name, d) => firedEvents.push({ name, d }) };

  // 1. Abrir Baú Crono
  sys.update(1 / 60, bolt, combat, events);
  assert.equal(sys.chests[0].opened, true);
  assert.ok(firedEvents.some((e) => e.name === 'chest:opened'));

  // 2. Quebrar Caixa Destrutível via Dash
  const crate = sys.crates[0];
  bolt.x = crate.x;
  bolt.y = crate.y;
  bolt.dashTimer = 0.1;
  sys.update(1 / 60, bolt, combat, events);
  assert.equal(crate.broken, true);
  assert.ok(firedEvents.some((e) => e.name === 'crate:broken'));

  // 3. Energizar Relé Diegético via Pulso EMP de NEXO
  const relay = sys.relays[0];
  const energized = sys.onNexoEmp(relay.x + 10, relay.y + 10, 175, events);
  assert.equal(energized, 1);
  assert.equal(relay.energized, true);
  assert.ok(firedEvents.some((e) => e.name === 'relay:energized'));

  // Persistência por slot impede farm infinito de baús
  const save = new SaveSystem({ storageAdapter: createMem() });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.resetNewGame(1);
  assert.equal(prog.recordChestOpened(sys.chests[0].id, 17), true);
  assert.equal(prog.recordChestOpened(sys.chests[0].id, 17), false);
  assert.equal(prog.state.chrono_crystals, 17);
  const bk = prog.computeCompletionBreakdown();
  assert.equal(bk.chests, 1);
  assert.equal(bk.totalBestiary, 79);
});

test('Tutorial atualizado ensina Wall Jump, Disparo Contínuo (Toggle Fire) e 3 habilidades de NEXO', () => {
  assert.equal(TUTORIAL_STEPS.length, 7);
  assert.ok(TUTORIAL_STEPS[2].bubble.includes('Wall Jump'));
  assert.ok(TUTORIAL_STEPS[4].bubble.includes('Disparo Contínuo'));
  assert.ok(TUTORIAL_STEPS[5].bubble.includes('Escudo de Fase'));

  const physics = new PhysicsWorld({ width: 3120, height: 600 });
  physics.loadGeometry({ solids: TUTORIAL_LEVEL.solids, oneWay: TUTORIAL_LEVEL.oneWay, energyGates: TUTORIAL_LEVEL.energyGates });
  const interactions = new InteractionSystem();
  interactions.load([], TUTORIAL_LEVEL.goalPortal);
  const bolt = new BoltController(64, 412);
  const nexo = new NexoCompanion();
  const dir = new TutorialDirector();
  dir.start(TUTORIAL_LEVEL, bolt, nexo, physics, interactions, null);

  // Cumpre Etapa 1 e 2 e valida Etapa 3 via Wall Jump!
  bolt.x = 370; dir.update(1 / 60, { player: bolt, enemies: [], physics, interactions, nexo });
  bolt.x = 590; bolt.y = 340; dir.recordEvent('player:jump', { double: false });
  dir.update(1 / 60, { player: bolt, enemies: [], physics, interactions, nexo });
  assert.equal(dir.stepIndex, 2);

  bolt.x = 1200; bolt.y = 330; dir.recordEvent('player:wallJump', { dir: 1 });
  dir.update(1 / 60, { player: bolt, enemies: [], physics, interactions, nexo });
  assert.equal(dir.stepIndex, 3, 'Wall Jump deve concluir a Etapa 3 do tutorial');
});

test('HudController atualiza recarga nos botões touch DASH/NEXO, vinheta de HP crítico, SFX weapon_swap e StoryData CANON', () => {
  const dashCls = new Set();
  const nexoCls = new Set();
  const vigCls = new Set(['hidden']);
  const props = {};
  const dom = {
    touchDashBtn: { style: { setProperty: (k, v) => { props['dash_' + k] = v; } }, classList: { toggle: (c, f) => (f ? dashCls.add(c) : dashCls.delete(c)) } },
    touchNexoBtn: { style: { setProperty: (k, v) => { props['nexo_' + k] = v; } }, classList: { toggle: (c, f) => (f ? nexoCls.add(c) : nexoCls.delete(c)) } },
    lowHpVignette: { classList: { toggle: (c, f) => (f ? vigCls.add(c) : vigCls.delete(c)), add: (c) => vigCls.add(c) } }
  };
  const hud = new HudController(dom, {});
  hud.updateHud({
    player: { health: { hp: 20, maxHp: 100, ratio: 0.2, dead: false }, hasOverchargeShield: false, dashReadyRatio: 0.5 },
    weapon: { name: 'Pistola Crono', color: '#00e5ff' },
    nexoReadyRatio: 0.4,
    progress: { state: { fragments: [], chrono_crystals: 0, collected_secrets: [] } }
  });
  assert.equal(props['dash_--btn-ready-pct'], '50%');
  assert.equal(dashCls.has('is-recharging'), true);
  assert.equal(nexoCls.has('is-recharging'), true);
  assert.equal(vigCls.has('hidden'), false, 'Vinheta de HP crítico deve aparecer com HP <= 25%');

  // StoryData sem PROVISIONAL residual
  for (const w of Object.values(WORLD_INTROS)) assert.equal(w.status, 'CANON');
  for (const b of Object.values(BOSS_DIALOGUES)) {
    assert.equal(b.intro.status, 'CANON');
    assert.equal(b.victory.status, 'CANON');
  }

  // Novos assets PNG/atlas presentes no FALLBACK_MANIFEST
  const fbIds = new Set(FALLBACK_MANIFEST.core.map((c) => c.id));
  assert.ok(fbIds.has('interactables_sheet'));
  assert.ok(fbIds.has('world_decor_sheet'));
  assert.ok(fbIds.has('enemies_expanded_atlas'));

  // AudioManager weapon_swap / chest_open / crate_break
  const audio = new AudioManager();
  let played = 0;
  audio.ctx = {
    state: 'running', currentTime: 2.0,
    createGain: () => ({ gain: { value: 1, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }),
    createOscillator: () => ({ type: 'sine', frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, start() { played++; }, stop() {} })
  };
  audio.sfxGain = audio.ctx.createGain();
  audio.unlocked = true;
  audio.playSfx('weapon_swap');
  audio.playSfx('crate_break');
  audio.playSfx('chest_open');
  assert.ok(played >= 6);
});
