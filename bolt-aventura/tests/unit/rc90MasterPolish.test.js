import test from 'node:test';
import assert from 'node:assert/strict';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { NexoBanterSystem } from '../../src/narrative/NexoBanterSystem.js';
import { EcosHubController } from '../../src/gameplay/world/EcosHubController.js';
import { createEcosHubLevel } from '../../src/levels/EcosHubLevel.js';

test('RC90: Sanitização de progresso Ecos remove duplicatas e mantém consistência', () => {
  const prog = new CampaignProgress(null, () => []);
  prog.state.unlocked_relics = ['rel_w1_mini_b0', 'rel_w1_mini_b0'];
  prog.state.completed_quest_ids = ['quest_w1_farol_aprendiz', 'quest_w1_farol_aprendiz'];
  prog.state.hub_decorations = ['dec_amber_lamp', 'dec_amber_lamp'];
  prog.state = prog._sanitize(prog.state, new Set());
  assert.deepEqual(prog.state.unlocked_relics, ['rel_w1_mini_b0']);
  assert.deepEqual(prog.state.completed_quest_ids, ['quest_w1_farol_aprendiz']);
  assert.deepEqual(prog.state.hub_decorations, ['dec_amber_lamp']);
});

test('RC90: NEXO comenta varredura de relíquias e Hub atualiza setor conforme posição de BOLT', () => {
  const banter = new NexoBanterSystem();
  let spoken = '';
  const fakeNexo = { speech: null, say(txt) { spoken = txt; } };
  banter.onRelicScanned({ name: 'Astrolábio da Astrônoma', worldId: 'W2' }, fakeNexo);
  assert.ok(spoken.includes('Astrolábio da Astrônoma'));

  const ctrl = new EcosHubController();
  ctrl.load(createEcosHubLevel(), progState());
  const p = { x: 1050, y: 422, w: 34, h: 48, vx: 0, vy: 0, onGround: true };
  ctrl.update(0.6, p, { ui: { showToast() {} } });
  assert.equal(ctrl.currentSector.id, 'workshop');
});

function progState() {
  return { fragments: [], unlocked_level_ids: ['W1-L1'], completed_level_ids: [], unlocked_relics: [], completed_quest_ids: [], hub_decorations: [] };
}
