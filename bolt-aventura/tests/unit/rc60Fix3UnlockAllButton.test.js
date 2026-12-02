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

test('Botão de liberar tudo aparece nas Configurações e desbloqueia todos os 7 mundos, 44 fases e 9 skins com persistência', async () => {
  const htmlBefore = buildSettingsHtml({
    masterVolume: 0.75, musicVolume: 0.55, sfxVolume: 0.85, voiceVolume: 0.8,
    touchScale: 1, touchOpacity: 0.64, leftHandedTouch: false, hapticsEnabled: true,
    graphicsQuality: 'high', muted: false, adaptiveQuality: true, showPerfHud: false, qaUnlockAllLevels: false
  }, { qaAvailable: false, allContentUnlocked: false });
  assert.ok(htmlBefore.includes('id="btn-unlock-all-content"'), 'Botão de desbloqueio total deve existir nas Configurações');
  assert.ok(htmlBefore.toLowerCase().includes('liberar mundos, fases e skins'));

  const mem = createMem();
  const save = new SaveSystem({ storageAdapter: mem });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  assert.equal(prog.isAllContentUnlocked(), false);
  const res = prog.unlockAllContent();
  assert.equal(res.unlockedLevels, getLevelOrder().length);
  assert.equal(res.unlockedCosmetics, COSMETICS.length);
  assert.equal(prog.isAllContentUnlocked(), true);
  assert.equal(prog.hasSavedCampaign(), true);

  for (const wid of WORLD_IDS) {
    assert.equal(prog.isWorldUnlocked(wid), true, `Mundo ${wid} deve estar desbloqueado`);
  }
  assert.equal(prog.isLevelUnlocked(FINAL_BOSS_LEVEL_ID), true, 'Batalha Final deve estar desbloqueada');
  for (const skin of COSMETICS) {
    assert.equal(prog.selectCosmetic(skin.id), true, `Skin ${skin.id} deve poder ser selecionada`);
  }

  await prog.persist();
  const reloaded = new CampaignProgress(save, getLevelOrder);
  await reloaded.load();
  assert.equal(reloaded.isAllContentUnlocked(), true, 'Desbloqueio total deve persistir após recarregar o save');

  const htmlAfter = buildSettingsHtml({
    masterVolume: 0.75, musicVolume: 0.55, sfxVolume: 0.85, voiceVolume: 0.8,
    touchScale: 1, touchOpacity: 0.64, leftHandedTouch: false, hapticsEnabled: true,
    graphicsQuality: 'high', muted: false, adaptiveQuality: true, showPerfHud: false, qaUnlockAllLevels: false
  }, { qaAvailable: false, allContentUnlocked: true });
  assert.ok(htmlAfter.toLowerCase().includes('tudo liberado'));
});
