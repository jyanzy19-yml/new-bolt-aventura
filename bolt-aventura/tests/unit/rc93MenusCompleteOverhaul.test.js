import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { UI_ICON_MAP, FRAGMENT_ORDER_7, MENU_THEMES, JUKEBOX_TRACKS, MEMORY_CINEMA_ENTRIES, getNexoMenuGreeting, getDefeatTipForLevel, computeMenuBadges } from '../../src/systems/ExtrasCatalog.js';
import { renderUiIcon, renderFragmentGemsBar } from '../../src/ui/MenuVisuals.js';
import { buildExtrasHtml, buildEcosQuestsAndNpcsHtml, buildEcosRelicsAndMarketHtml } from '../../src/ui/EcosExpansionViews.js';
import { buildPauseHtml, buildDefeatHtml, buildSettingsHtml } from '../../src/ui/SettingsAndUtilityViews.js';
import { SIDE_QUESTS_14 } from '../../src/systems/SideQuestCatalog.js';
import { createDefaultCampaignProgress } from '../../src/save/CampaignProgress.js';
import { DEFAULT_SETTINGS } from '../../src/save/SettingsStore.js';

const ROOT = process.cwd();

test('RC93: Todas as novas sprites 32-bit de menu existem e possuem 32 ícones e 7 gemas dimensionais', () => {
  assert.ok(Object.keys(UI_ICON_MAP).length >= 32);
  assert.equal(FRAGMENT_ORDER_7.length, 7);
  assert.ok(MENU_THEMES.length >= 5);
  assert.equal(JUKEBOX_TRACKS.length, 10);
  assert.equal(MEMORY_CINEMA_ENTRIES.length, 10);
  for (const rel of [
    'assets/ui/menus/ui_icons_32bit_sheet.png',
    'assets/ui/menu/fragment_gems_7x2.png',
    'assets/ui/skin-pedestal-stage.png',
    'assets/ui/menu/menu_logo.png',
    'assets/ui/stages/w4_l1.png',
    'assets/ui/stages/w4_l6.png'
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, rel)), true, `Sprite ausente: ${rel}`);
  }
  assert.ok(renderUiIcon('trophy', 18).includes('bolt-ui-ico32'));
  assert.ok(renderFragmentGemsBar(['FRAG_ORIGEM']).includes('is-lit'));
});

test('RC93: Cinema de Memórias protege spoilers pós-créditos e menus renderizam 100% funcionais', () => {
  const st = createDefaultCampaignProgress();
  const epilogue = MEMORY_CINEMA_ENTRIES.find((m) => m.id === 'epilogue');
  assert.equal(epilogue.isUnlocked(st), false, 'Epílogo pós-créditos deve permanecer bloqueado antes do Arquiteto');
  const prog = { state: st, activeSlotId: 1 };
  assert.ok(buildExtrasHtml(prog, 'jukebox').includes('JUKEBOX DIMENSIONAL'));
  assert.ok(buildExtrasHtml(prog, 'cinema').includes('CINEMA DE MEMÓRIAS'));
  assert.ok(buildEcosQuestsAndNpcsHtml(prog, 'npcs', 'W4').includes('Bramia'));
  assert.ok(buildEcosRelicsAndMarketHtml(prog, 'relics', 'W4').includes('Eldoria'));
  assert.ok(buildSettingsHtml(DEFAULT_SETTINGS).includes('set-menu-theme'));
  assert.ok(buildPauseHtml({ title: 'Eldoria', par_time_sec: 150 }, { elapsedSec: 42, crystals: 15, secretsFound: 1, totalSecrets: 2 }).includes('Meta 150s'));
  assert.ok(buildDefeatHtml({ title: 'Eldoria', world_id: 'W4' }, true).includes('NEXO:'));
  assert.ok((getNexoMenuGreeting(st).text || '').includes('NEXO:'));
  assert.ok(getDefeatTipForLevel({ world_id: 'W4' }).includes('NEXO:'));
  assert.equal(typeof computeMenuBadges(st, SIDE_QUESTS_14).claimableQuests, 'number');
});
