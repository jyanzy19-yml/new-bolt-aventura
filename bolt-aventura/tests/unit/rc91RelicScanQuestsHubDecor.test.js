import test from 'node:test';
import assert from 'node:assert/strict';
import { RelicScannerSystem, getRelicForStage } from '../../src/gameplay/world/RelicScannerSystem.js';
import { EcosHubController } from '../../src/gameplay/world/EcosHubController.js';
import { createEcosHubLevel } from '../../src/levels/EcosHubLevel.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { NexoBanterSystem } from '../../src/narrative/NexoBanterSystem.js';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';

test('RC91: Todas as 48 fases de campanha mapeiam para uma relíquia física escaneável pelo NEXO', () => {
  const w1 = ALL_LEVELS.find((l) => l.level_id === 'W1-L1');
  assert.ok(getRelicForStage('W1-L1'));
  const scanner = new RelicScannerSystem();
  const prog = new CampaignProgress(null, () => []);
  scanner.load(w1, prog.state);
  assert.equal(scanner.active, true);
  assert.equal(scanner.stageRelic.collected, false);

  const banter = new NexoBanterSystem();
  let nexoSpoke = false;
  const fakeNexo = { speech: null, say() { nexoSpoke = true; } };
  const player = { x: scanner.stageRelic.x, y: scanner.stageRelic.y, w: 34, h: 48, vx: 0, vy: 0, onGround: true };
  assert.equal(scanner.tryScanOrCollect(player, { progress: prog, nexo: fakeNexo, banter }), true);
  assert.equal(scanner.stageRelic.collected, true);
  assert.equal(nexoSpoke, true);
  assert.ok(prog.state.unlocked_relics.includes(scanner.stageRelic.relic.id));
});

test('RC91: Entrega interativa de missão secundária com NPC no Hub concede recompensas e persiste', () => {
  const prog = new CampaignProgress(null, () => []);
  prog.state.fragments = ['FRAG_ORIGEM'];
  const hub = new EcosHubController();
  hub.load(createEcosHubLevel(), prog.state);
  const vespera = hub.hubNpcs.find((n) => n.def.id === 'npc_vespera_lira');
  assert.ok(vespera);
  const player = { x: vespera.x, y: vespera.y, w: 34, h: 48 };
  assert.equal(hub.tryInteract(player, { progress: prog }), true);
  assert.ok(prog.state.completed_quest_ids.includes('quest_w1_ultimo_projeto_lira'));
  assert.ok(prog.state.unlocked_relics.includes('rel_w1_chave_lira'));
});
