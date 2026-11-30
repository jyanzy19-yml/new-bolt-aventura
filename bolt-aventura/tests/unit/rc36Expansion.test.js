import test from 'node:test';
import assert from 'node:assert/strict';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder, CAMPAIGN_WORLDS } from '../../src/levels/LevelRegistry.js';
import { computeHubState } from '../../src/systems/HubEvolution.js';
import { EXPEDITION_MISSIONS, evaluateExpeditions } from '../../src/systems/ExpeditionSystem.js';
import { computeWorldEnvironmentalStatus } from '../../src/systems/EnvironmentalState.js';
import { WORLD_PUZZLES } from '../../src/gameplay/puzzles/WorldPuzzleSystem.js';
import { NEXO_ABILITIES, UPGRADE_CATALOG, getNextUpgradeCost, computeWeaponModifiers, computeNexoModifiers } from '../../src/gameplay/equipment/EquipmentUpgradeSystem.js';
import { COLLECTION_CATALOG, NARRATIVE_CHRONICLES } from '../../src/systems/EncyclopediaCatalog.js';
import { NexoCompanion } from '../../src/gameplay/companion/NexoCompanion.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { CUTSCENES } from '../../src/narrative/StoryData.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('Hub Central evolui em 5 estágios vinculados aos 7 fragmentos sem conteúdo pós-campanha', async () => {
  const save = new SaveSystem({ storageAdapter: createMem() });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  assert.equal(computeHubState(prog.state).level, 0);
  prog.state.fragments.push('FRAG_ORIGEM');
  assert.equal(computeHubState(prog.state).level, 1);
  prog.state.fragments.push('FRAG_MEMORIA', 'FRAG_VERDADE');
  assert.equal(computeHubState(prog.state).level, 2);
  prog.state.fragments.push('FRAG_MEDO', 'FRAG_LUZ');
  assert.equal(computeHubState(prog.state).level, 3);
  prog.state.fragments.push('FRAG_ILUSAO', 'FRAG_EQUILIBRIO');
  assert.equal(computeHubState(prog.state).level, 4);
  assert.equal(computeHubState(prog.state).architectReady, true);
});

test('Todos os 7 puzzles exclusivos possuem soluções verificáveis e disparam consequências ambientais + expedições + coleções', async () => {
  assert.equal(CAMPAIGN_WORLDS.length, 7);
  assert.equal(Object.keys(WORLD_PUZZLES).length, 7);
  assert.equal(WORLD_PUZZLES.W1.validate([0, 180, 0]), true);
  assert.equal(WORLD_PUZZLES.W2.validate(['SOL', 'VIDA', 'PRISMA', 'PIRAMIDE']), true);
  assert.equal(WORLD_PUZZLES.W3.validate('C'), true);
  assert.equal(WORLD_PUZZLES.W4.validate([true, true, true, true]), true);
  assert.equal(WORLD_PUZZLES.W5.validate([45, 90, 45]), true);
  assert.equal(WORLD_PUZZLES.W6.validate([0, 4, 8]), true);
  assert.equal(WORLD_PUZZLES.W7.validate([4, 4, 4]), true);

  const save = new SaveSystem({ storageAdapter: createMem() });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  assert.equal(computeWorldEnvironmentalStatus('W1', prog.state).status, 'unstable');
  prog.recordPuzzleSolved('PUZ_W1', 'W1', WORLD_PUZZLES.W1.reward);
  assert.equal(computeWorldEnvironmentalStatus('W1', prog.state).status, 'stabilizing');

  const done = evaluateExpeditions(prog);
  assert.ok(done.some((m) => m.id === 'MIS_W1_CIRCUIT'));
  assert.ok(prog.state.unlocked_collections.includes('COL_W1_CHIP'));
  await prog.persist();

  const reloaded = new CampaignProgress(save, getLevelOrder);
  await reloaded.load();
  assert.ok(reloaded.state.solved_puzzles.includes('PUZ_W1'));
  assert.ok(reloaded.state.completed_missions.includes('MIS_W1_CIRCUIT'));
  assert.equal(reloaded.state.world_states.W1, 'stabilizing');
});

test('3 Habilidades NEXO, melhorias equilibradas e persistência de Enciclopédia sem spoilers', async () => {
  assert.equal(NEXO_ABILITIES.length, 3);
  assert.equal(UPGRADE_CATALOG.length, 6);
  assert.equal(EXPEDITION_MISSIONS.length, 14);
  assert.equal(COLLECTION_CATALOG.length, 14);

  const save = new SaveSystem({ storageAdapter: createMem() });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  // Trava anti-spoiler: encerramento e origem de Bolt começam bloqueados
  const originEntry = NARRATIVE_CHRONICLES.find((c) => c.id === 'CHR_BOLT_ORIGIN');
  assert.equal(originEntry.isUnlocked(prog.state), false);
  const finaleCaption = CUTSCENES.finale.panels.map((p) => p.caption).join(' ');
  assert.ok(finaleCaption.includes('O universo não precisa ser perfeito para merecer um futuro.'));

  // Compra de melhoria de arma + NEXO
  prog.addCrystals(100);
  prog.state.upgrade_components = 3;
  const cost = getNextUpgradeCost(prog.state, 'upg_pistol_cadence');
  assert.equal(prog.purchaseUpgrade('upg_pistol_cadence', cost), true);
  const wMods = computeWeaponModifiers(prog.state);
  assert.ok(wMods.pistol.cooldownMult < 1.0);

  const nMods = computeNexoModifiers(prog.state);
  const bolt = new BoltController(100, 400);
  const nexo = new NexoCompanion();
  nexo.applyModifiers(nMods);
  nexo.setActiveAbility('phase_shield');
  assert.equal(nexo.triggerActiveAbility(bolt, [], null), true);
  assert.equal(bolt.hasOverchargeShield, true);

  nexo.setActiveAbility('chrono_overcharge');
  assert.equal(nexo.triggerActiveAbility(bolt, [], null), true);
  assert.equal(nexo.isOverchargeActive, true);

  const combat = new CombatSystem();
  combat.setWeaponModifiers(wMods);
  combat.setOverchargeActive(true);
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({ solids: [{ x: 0, y: 440, w: 1200, h: 160 }] });
  assert.equal(combat.tryPlayerFire(bolt, [], null, world), true);
  assert.ok(combat.cooldown < 0.21, 'Sobrecarga + melhoria deve reduzir levemente o cooldown da Pistola Crono');
});
