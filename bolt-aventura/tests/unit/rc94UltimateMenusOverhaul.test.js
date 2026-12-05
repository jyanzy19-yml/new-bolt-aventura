import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { MENU_TRANSITIONS } from '../../src/ui/MenuTransitions.js';
import { UI_ICON_MAP, NEXO_PORTRAIT_MAP, ARSENAL_CARD_MAP, ART_GALLERY_CATALOG, LOADING_TIPS_BY_WORLD, getNexoMenuGreeting } from '../../src/systems/ExtrasCatalog.js';
import { ACHIEVEMENT_TROPHIES, BOSS_GALLERY_CATALOG, computeGlobalStats, buildUnlockNewsFeed } from '../../src/systems/TrophiesAndStatsCatalog.js';
import { buildArsenalHangarHtml, buildBossArenaHtml, buildTrophiesAndStatsHtml, buildArtGalleryHtml, buildTrainingRoomHtml } from '../../src/ui/UltimateMenuViews.js';
import { createDefaultCampaignProgress } from '../../src/save/CampaignProgress.js';

const ROOT = process.cwd();

test('RC94: Todas as sprites de menu criadas 100% do zero existem e possuem catálogos completos', () => {
  assert.equal(Object.keys(MENU_TRANSITIONS).length, 10);
  assert.equal(Object.keys(UI_ICON_MAP).length, 48);
  assert.equal(Object.keys(NEXO_PORTRAIT_MAP).length, 8);
  assert.equal(Object.keys(ARSENAL_CARD_MAP).length, 6);
  assert.equal(ACHIEVEMENT_TROPHIES.length, 12);
  assert.equal(BOSS_GALLERY_CATALOG.length, 14);
  assert.ok(ART_GALLERY_CATALOG.length >= 10);
  assert.equal(Object.keys(LOADING_TIPS_BY_WORLD).length, 8);
  for (const rel of [
    'assets/ui/menu/menu_logo.png', 'assets/ui/menu/diorama_sky.png', 'assets/ui/menu/diorama_horizon.png',
    'assets/ui/menu/diorama_foreground.png', 'assets/ui/menu/theme_crystal_citadel.png',
    'assets/ui/menus/ui_icons_32bit_sheet.png', 'assets/ui/menus/nexo_menu_portraits_4x2.png',
    'assets/ui/menus/rank_medals_4x1.png', 'assets/ui/menus/trophy_badges_sheet.png',
    'assets/ui/menus/arsenal_cards_sheet.png', 'assets/ui/menus/victory_crest.png',
    'assets/ui/menus/defeat_crest.png', 'assets/ui/skin-pedestal-stage.png', 'assets/ui/skin-legendary-bg.png'
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, rel)), true, `Sprite RC94 ausente: ${rel}`);
  }
});

test('RC94: Novos menus profundos renderizam com dados reais e protegem spoilers', () => {
  const st = createDefaultCampaignProgress();
  const prog = { state: st, activeSlotId: 1, isWorldUnlocked: (w) => w === 'W1' };
  const greet = getNexoMenuGreeting(st);
  assert.equal(greet.mood, 'happy');
  assert.ok(greet.text.includes('Refúgio Dimensional'));
  assert.ok(buildArsenalHangarHtml(prog, 'weapons', 'pistol').includes('hangar-demo-canvas'));
  assert.ok(buildArsenalHangarHtml(prog, 'nexo', 'emp_pulse').includes('Pulso EMP Temporal'));
  assert.ok(buildBossArenaHtml(prog, 'all').includes('Guardião Não Encontrado'));
  assert.ok(buildTrophiesAndStatsHtml(prog, 'trophies').includes('Sala de Troféus'));
  assert.ok(buildTrophiesAndStatsHtml(prog, 'stats').includes('MULTIVERSO'));
  assert.ok(buildTrophiesAndStatsHtml(prog, 'journal').includes('Cybercore'));
  assert.ok(buildTrophiesAndStatsHtml(prog, 'news').includes('Refúgio Dimensional Online'));
  assert.ok(buildArtGalleryHtml(prog).includes('O Refúgio Dimensional'));
  assert.ok(buildTrainingRoomHtml(prog).includes('Treino de Pulo'));
  assert.equal(computeGlobalStats(st).totalStages, 48);
  assert.ok(buildUnlockNewsFeed(st).length >= 1);
});
