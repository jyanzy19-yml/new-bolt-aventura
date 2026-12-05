import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { UI_SOUND_CUES, UiSoundBank } from '../../src/audio/UiSoundBank.js';
import { MenuNavigator } from '../../src/ui/MenuNavigator.js';
import { NotificationCenter } from '../../src/ui/NotificationCenter.js';
import { buildStageMapHtml } from '../../src/ui/StageMapView.js';
import { buildTutorialGuideHtml, TUTORIAL_TOPICS_9 } from '../../src/ui/TutorialOverlayView.js';
import { buildPhotoModeHtml, PHOTO_FILTERS } from '../../src/ui/PhotoModeOverlay.js';
import { buildUniverseClearedHtml, buildDimensionalTerminalHtml, CHRONOLOGY_EVENTS } from '../../src/ui/DimensionalArchiveViews.js';
import { LOADING_TIPS_BY_WORLD } from '../../src/systems/ExtrasCatalog.js';
import { CAMPAIGN_WORLDS } from '../../src/levels/LevelRegistry.js';
import { createDefaultCampaignProgress } from '../../src/save/CampaignProgress.js';

const ROOT = process.cwd();

test('RC95: Todos os 12 novos recursos gráficos e visual canônico de BOLT existem em disco', () => {
  assert.ok(UI_SOUND_CUES.length >= 10);
  assert.equal(TUTORIAL_TOPICS_9.length, 9);
  assert.equal(PHOTO_FILTERS.length, 5);
  assert.equal(CHRONOLOGY_EVENTS.length, 10);
  for (const rel of [
    'assets/sprites/skins/bolt_original.png',
    'assets/ui/menus/portal_anim_8f.png', 'assets/ui/menus/tutorial_bot_8f.png',
    'assets/ui/menus/universe_clear_crest.png', 'assets/ui/menus/photo_frame_overlay.png',
    'assets/ui/loading/load_w1.png', 'assets/ui/loading/load_w2.png',
    'assets/ui/loading/load_w3.png', 'assets/ui/loading/load_w4.png',
    'assets/ui/loading/load_w5.png', 'assets/ui/loading/load_w6.png',
    'assets/ui/loading/load_w7.png', 'assets/ui/loading/load_final.png'
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, rel)), true, `Asset RC95 ausente: ${rel}`);
  }
  assert.ok(LOADING_TIPS_BY_WORLD.W4.bg.includes('assets/ui/loading/load_w4.png'));
});

test('RC95: MenuNavigator, UiSoundBank, NotificationCenter e novas telas funcionam sem spoilers', () => {
  const nav = new MenuNavigator();
  let last = '';
  nav.reset('main_menu', () => { last = 'main_menu'; });
  nav.push('stage_map', () => { last = 'stage_map'; });
  assert.equal(last, 'stage_map');
  assert.equal(nav.canGoBack(), true);
  nav._lockedUntil = 0;
  nav.back();
  assert.equal(last, 'main_menu');

  const bank = new UiSoundBank();
  bank.setVolume(0.75);
  assert.equal(bank.volume, 0.75);

  const notif = new NotificationCenter();
  assert.equal(notif.enqueue({ title: 'Teste', durationMs: 10 }), 1);
  notif.clear();

  const st = createDefaultCampaignProgress();
  const prog = { state: st, isLevelUnlocked: (id) => id === 'W1-L1', isWorldUnlocked: (w) => w === 'W1' };
  const mapHtml = buildStageMapHtml(CAMPAIGN_WORLDS[0], prog, 'W1-L1');
  assert.ok(mapHtml.includes('bolt-portal-sprite-8f'));
  assert.ok(mapHtml.includes('TRILHA DIMENSIONAL CONECTADA'));
  assert.ok(buildTutorialGuideHtml(prog, 'walljump').includes('Wall Jump'));
  assert.ok(buildPhotoModeHtml({ activeFilter: 'holo', showFrame: true, levelTitle: 'Eldoria' }).includes('MODO FOTOGRAFIA'));
  assert.ok(buildUniverseClearedHtml({ worldId: 'W4', grantedFragment: 'FRAG_MEDO', rank: 'S', crystalsFound: 120, elapsedSec: 132 }).includes('universe_clear_crest.png'));
  assert.ok(buildDimensionalTerminalHtml(prog, 'terminal').includes('TERMINAL DIMENSIONAL'));
  assert.ok(buildDimensionalTerminalHtml(prog, 'chronology').includes('Evento Ainda Não Vivido'));
});
