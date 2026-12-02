import test from 'node:test';
import assert from 'node:assert/strict';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder } from '../../src/levels/LevelRegistry.js';
import { COSMETICS } from '../../src/gameplay/player/Cosmetics.js';
import { WORLD_IDS, FINAL_BOSS_LEVEL_ID } from '../../src/core/constants.js';
import { buildSettingsHtml } from '../../src/ui/SettingsAndUtilityViews.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('Botão de liberar tudo fica oculto em release (qaAvailable:false), aparece em QA e desbloqueia sem corromper o save', async () => {
  const baseSettings = {
    masterVolume: 0.75, musicVolume: 0.55, sfxVolume: 0.85, voiceVolume: 0.8,
    touchScale: 1, touchOpacity: 0.64, leftHandedTouch: false, hapticsEnabled: true,
    graphicsQuality: 'high', muted: false, adaptiveQuality: true, showPerfHud: false, qaUnlockAllLevels: false
  };

  const releaseHtml = buildSettingsHtml(baseSettings, { qaAvailable: false, allContentUnlocked: false });
  assert.equal(releaseHtml.includes('id="btn-unlock-all-content"'), false);

  const qaBefore = buildSettingsHtml(baseSettings, { qaAvailable: true, allContentUnlocked: false });
  assert.ok(qaBefore.includes('id="btn-unlock-all-content"'));
  assert.ok(qaBefore.includes('LIBERAR MUNDOS, FASES E SKINS'));

  const mem = createMem();
  const save = new SaveSystem({ storageAdapter: mem });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();
  prog.addCrystals(320);
  prog.addSecret('SEC_W1_1', { name: 'Memória', lore: 'Registro' });
  await prog.persist();

  assert.equal(prog.isAllContentUnlocked(), false);
  const res = prog.unlockAllContent();
  assert.equal(res.unlockedLevels, getLevelOrder().length);
  assert.equal(res.unlockedCosmetics, COSMETICS.length);
  assert.equal(prog.isAllContentUnlocked(), true);
  assert.equal(prog.hasSavedCampaign(), true);

  for (const wid of WORLD_IDS) assert.equal(prog.isWorldUnlocked(wid), true);
  assert.equal(prog.isLevelUnlocked(FINAL_BOSS_LEVEL_ID), true);
  for (const skin of COSMETICS) assert.equal(prog.selectCosmetic(skin.id), true);

  prog.unlockAllContent();
  await prog.persist();
  const reloaded = new CampaignProgress(save, getLevelOrder);
  await reloaded.load();
  assert.equal(reloaded.isAllContentUnlocked(), true);
  assert.equal(reloaded.state.chrono_crystals, 320);
  assert.ok(reloaded.state.collected_secrets.includes('SEC_W1_1'));

  const qaAfter = buildSettingsHtml(baseSettings, { qaAvailable: true, allContentUnlocked: true });
  assert.ok(qaAfter.includes('TUDO LIBERADO'));
});
