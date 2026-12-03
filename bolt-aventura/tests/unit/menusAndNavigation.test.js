import test from 'node:test';
import assert from 'node:assert/strict';
import { SettingsStore, DEFAULT_SETTINGS } from '../../src/save/SettingsStore.js';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder, CAMPAIGN_WORLDS } from '../../src/levels/LevelRegistry.js';
import { WORLD_UI_PROFILES } from '../../src/ui/MenuVisuals.js';
import { COSMETICS } from '../../src/gameplay/player/Cosmetics.js';
import { FINAL_BOSS_LEVEL_ID } from '../../src/core/constants.js';

function createMemStorage() {
  const map = new Map();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k)
  };
}

test('Todos os 7 mundos possuem perfis visuais exclusivos e correspondem ao catálogo real', () => {
  assert.equal(CAMPAIGN_WORLDS.length, 7);
  const primaries = new Set();
  const gradients = new Set();
  for (const world of CAMPAIGN_WORLDS) {
    const expectedLevels = world.id === 'W4' ? 9 : 6;
    assert.equal(world.levels.length, expectedLevels, `${world.id} deve ter ${expectedLevels} fases`);
    const profile = WORLD_UI_PROFILES[world.id];
    assert.ok(profile, `Perfil visual ausente para ${world.id}`);
    primaries.add(profile.primary);
    gradients.add(profile.gradient);
  }
  assert.ok(primaries.size >= 6, 'Universos devem ter identidades cromáticas distintas');
  assert.equal(gradients.size, 7, 'Cada um dos 7 universos deve ter gradiente exclusivo');
});

test('SettingsStore persiste e aplica todas as 8 configurações obrigatórias', () => {
  const mem = createMemStorage();
  const origLS = globalThis.localStorage;
  globalThis.localStorage = mem;

  try {
    const store = new SettingsStore();
    store.update({
      masterVolume: 0.6,
      musicVolume: 0.4,
      sfxVolume: 0.9,
      touchScale: 1.15,
      touchOpacity: 0.8,
      leftHandedTouch: true,
      hapticsEnabled: false,
      graphicsQuality: 'low',
      maxDpr: 1
    });

    const reloaded = new SettingsStore();
    const vals = reloaded.load();
    assert.equal(vals.masterVolume, 0.6);
    assert.equal(vals.musicVolume, 0.4);
    assert.equal(vals.sfxVolume, 0.9);
    assert.equal(vals.touchScale, 1.15);
    assert.equal(vals.touchOpacity, 0.8);
    assert.equal(vals.leftHandedTouch, true);
    assert.equal(vals.hapticsEnabled, false);
    assert.equal(vals.graphicsQuality, 'low');
    assert.equal(vals.maxDpr, 1);

    reloaded.reset();
    assert.equal(reloaded.values.masterVolume, DEFAULT_SETTINGS.masterVolume);
  } finally {
    globalThis.localStorage = origLS;
  }
});

test('Fluxo Novo Jogo, Continuar, Desbloqueio de Fases e Galeria de 9 Skins respeitam persistência', async () => {
  const mem = createMemStorage();
  const save = new SaveSystem({ storageAdapter: mem });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.load();

  assert.equal(prog.hasSavedCampaign(), false);
  assert.equal(prog.isLevelUnlocked('W1-L1'), true);
  assert.equal(prog.isLevelUnlocked('W1-L2'), false);

  prog.completeLevel('W1-L1', { worldId: 'W1', rank: 'A' });
  await prog.persist();
  assert.equal(prog.hasSavedCampaign(), true);
  assert.equal(prog.isLevelUnlocked('W1-L2'), true);
  assert.equal(prog.state.current_level_id, 'W1-L2');

  prog.completeLevel('W1-L6', { worldId: 'W1', grantedFragment: 'FRAG_ORIGEM', rank: 'S' });
  assert.equal(COSMETICS.length, 9);
  assert.equal(prog.selectCosmetic('skin_w1_cybercore'), true);
  assert.equal(prog.selectCosmetic('skin_legendary_eternity'), false);

  await prog.resetNewGame();
  assert.equal(prog.hasSavedCampaign(), false);
  assert.equal(prog.state.current_level_id, 'W1-L1');
  assert.equal(prog.state.selected_cosmetic, 'bolt_original');
  assert.equal(prog.isLevelUnlocked(FINAL_BOSS_LEVEL_ID), false);
});
