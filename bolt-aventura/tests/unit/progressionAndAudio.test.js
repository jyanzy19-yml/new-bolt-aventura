import test from 'node:test';
import assert from 'node:assert/strict';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder } from '../../src/levels/LevelRegistry.js';
import { EcosystemSystem } from '../../src/gameplay/world/EcosystemSystem.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { AudioManager } from '../../src/audio/AudioManager.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('Campanha registra conclusão do tutorial e desbloqueia mundos de forma consistente', async () => {
  const mem = createMem();
  const save = new SaveSystem({ storageAdapter: mem });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  assert.equal(prog.state.tutorial_completed, false);
  assert.equal(prog.isWorldUnlocked('W1'), true);
  assert.equal(prog.isWorldUnlocked('W2'), false);

  prog.markTutorialCompleted();
  await prog.persist();

  const reloaded = new CampaignProgress(save, getLevelOrder);
  await reloaded.load();
  assert.equal(reloaded.state.tutorial_completed, true);

  reloaded.completeLevel('W1-L6', { worldId: 'W1', grantedFragment: 'FRAG_ORIGEM', rank: 'S' });
  assert.equal(reloaded.isWorldUnlocked('W2'), true);
});

test('EcosystemSystem gera fauna reativa por mundo e AudioManager ajusta intensidade de combate', () => {
  const eco = new EcosystemSystem();
  eco.load({
    world_id: 'W5',
    level_id: 'W5-L1',
    bounds: { width: 4000, height: 880 },
    solids: [{ x: 600, y: 460, w: 600, h: 420 }]
  }, 'high');
  assert.ok(eco.creatures.length > 0);

  const bolt = new BoltController(eco.creatures[0].x - 20, eco.creatures[0].y);
  const startX = eco.creatures[0].x;
  for (let i = 0; i < 20; i++) eco.update(1 / 60, bolt);
  assert.ok(eco.creatures[0].x > startX, 'Criatura deve reagir afastando-se quando BOLT se aproxima');

  const audio = new AudioManager();
  assert.doesNotThrow(() => audio.setCombatIntensity(0.8));
});
