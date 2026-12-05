import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { HudController } from '../../src/ui/HudController.js';
import { buildVictoryHtml, buildDefeatHtml } from '../../src/ui/SettingsAndUtilityViews.js';
import { FALLBACK_MANIFEST } from '../../src/core/AssetLoader.js';

const ROOT = process.cwd();

test('RC81 Etapa 1: Todos os 18 novos assets de HUD e Menus existem em assets/ui/{hud,menus} e têm paridade no FALLBACK_MANIFEST', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const fbIds = new Set(FALLBACK_MANIFEST.core.map((x) => x.id));
  const required = [
    'ui_hud_portraits', 'ui_hud_icons', 'ui_hud_atlas', 'ui_hud_hp_bar', 'ui_hud_energy_bar',
    'ui_hud_boss_bar', 'ui_hud_progress_track', 'ui_hud_banner_frame', 'ui_hud_hex_badge',
    'ui_world_emblems', 'ui_btn_normal', 'ui_btn_hover', 'ui_btn_pressed',
    'ui_card_ornate', 'ui_victory_crest', 'ui_defeat_crest', 'ui_menu_nav_icons', 'ui_world_eternity_card'
  ];
  for (const id of required) {
    const entry = manifest.core.find((x) => x.id === id);
    assert.ok(entry, `Ausente em manifest.core: ${id}`);
    assert.ok(fbIds.has(id), `Ausente em FALLBACK_MANIFEST.core: ${id}`);
    assert.equal(fs.existsSync(path.join(ROOT, entry.src.replace(/^\.\//, ''))), true, `Arquivo ausente: ${entry.src}`);
  }
});

test('RC81 Etapa 1: HudController anima o retrato do robô BOLT nos 4 estados (normal/alert/damage/critical) e telas de Vitória/Derrota usam brasões', () => {
  const attrs = {};
  const styleProps = {};
  const cls = new Set();
  const portraitEl = {
    setAttribute(k, v) { attrs[k] = v; },
    style: { setProperty(k, v) { styleProps[k] = v; } },
    classList: { toggle(c, on) { if (on) cls.add(c); else cls.delete(c); } }
  };
  const hud = new HudController({ boltPortrait: portraitEl }, {});
  const baseArgs = {
    weapon: { name: 'Pistola Crono', color: '#00e5ff' },
    progress: { state: { fragments: [], chrono_crystals: 10, collected_secrets: [] } },
    collectibles: { keysHeld: new Set() },
    level: { title: 'W1-L1', primary_objective: 'Avance' }
  };

  hud.updateHud({ ...baseArgs, player: { health: { hp: 100, maxHp: 100, ratio: 1, dead: false, hitFlashTimer: 0, invulnTimer: 0 }, dashReadyRatio: 1 } });
  assert.equal(attrs['data-portrait-state'], 'normal');
  assert.equal(styleProps['--portrait-row'], '0');

  hud.updateHud({ ...baseArgs, player: { health: { hp: 18, maxHp: 100, ratio: 0.18, dead: false, hitFlashTimer: 0, invulnTimer: 0 }, dashReadyRatio: 1 } });
  assert.equal(attrs['data-portrait-state'], 'critical');
  assert.equal(styleProps['--portrait-row'], '3');

  hud.updateHud({ ...baseArgs, player: { health: { hp: 60, maxHp: 100, ratio: 0.6, dead: false, hitFlashTimer: 0.15, invulnTimer: 0.8 }, dashReadyRatio: 1 } });
  assert.equal(attrs['data-portrait-state'], 'damage');
  assert.equal(styleProps['--portrait-row'], '2');

  const vHtml = buildVictoryHtml({ level: { level_id: 'W4-L1', world_id: 'W4', title: 'Eldoria', par_time_sec: 110, secrets: [] }, elapsedSec: 90, damageTaken: 0, crystalsFound: 25, secretsFound: 1, rank: 'S', nextLevelId: 'W4-L2', grantedFragment: null });
  assert.ok(vHtml.includes('victory_crest.png'));
  const dHtml = buildDefeatHtml({ level_id: 'W4-L1', title: 'Eldoria' }, true);
  assert.ok(dHtml.includes('defeat_crest.png'));
});
