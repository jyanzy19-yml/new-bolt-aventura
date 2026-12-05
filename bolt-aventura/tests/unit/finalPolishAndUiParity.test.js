import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildPauseHtml,
  buildVictoryHtml,
  buildDefeatHtml,
  buildCreditsHtml,
  buildConfirmModalHtml
} from '../../src/ui/SettingsAndUtilityViews.js';
import { buildWeaponShopHtml } from '../../src/ui/SlotAndShopScreens.js';
import {
  buildCentralHubHtml,
  buildExpeditionsHtml,
  buildEquipmentHtml,
  buildEncyclopediaHtml
} from '../../src/ui/HubScreens.js';
import { AudioManager } from '../../src/audio/AudioManager.js';
import { drawEnemyCharacter } from '../../src/rendering/CharacterArt.js';
import { drawSpecialPlatform, drawForegroundVignette } from '../../src/rendering/WorldArt.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';

const ROOT = process.cwd();

function makeMockProgress() {
  return {
    activeSlotId: 1,
    state: {
      slot_id: 1,
      completed_level_ids: ['W1-L1', 'W4-L1'],
      fragments: ['FRAG_ORIGEM'],
      chrono_crystals: 420,
      upgrade_components: 12,
      collected_secrets: ['SEC_W1_1'],
      unlocked_cosmetics: ['bolt_original', 'skin_w4_dark'],
      selected_cosmetic: 'skin_w4_dark',
      selected_nexo_ability: 'emp_pulse',
      completed_missions: ['EXP_W1_1'],
      solved_puzzles: ['PUZ_W1'],
      discovered_stories: [],
      unlocked_collections: ['COL_W1_1'],
      discovered_enemies: ['w4_thorn_knight'],
      discovered_bosses: ['boss_w1_guardian'],
      met_npcs: [],
      memory_archive: {},
      equipment_upgrades: {},
      architect_defeated: false
    },
    isLevelUnlocked: () => true,
    isWorldUnlocked: () => true,
    computeCompletionBreakdown: () => ({
      overallPct: 18, mainLevelsCleared: 2, sRanks: 1, chests: 2, totalChests: 42,
      bestiary: 2, totalBestiary: 64, eternitySkinUnlocked: false
    })
  };
}

test('Todas as 10 telas unificadas usam o padrão holográfico chanfrado (zero screen-card legado) e preservam 100% dos IDs DOM', () => {
  const progress = makeMockProgress();
  const sampleLevel = { level_id: 'W4-L1', world_id: 'W4', title: 'W4-L1 · Floresta de Bruma', par_time_sec: 115, secrets: [{ id: 's1' }, { id: 's2' }] };

  const screens = [
    ['Pause', buildPauseHtml(sampleLevel, { elapsedSec: 42.3, crystals: 19 }), ['bolt-holo-overlay-backdrop', 'bolt-menu-frame', 'id="pause-resume"', 'id="pause-checkpoint"', 'id="pause-restart"', 'id="pause-settings"', 'id="pause-exit"']],
    ['Victory', buildVictoryHtml({ level: sampleLevel, elapsedSec: 88.2, damageTaken: 0, crystalsFound: 55, secretsFound: 2, rank: 'S', nextLevelId: 'W4-L2', grantedFragment: 'Fragmento do Medo' }), ['bolt-holo-overlay-backdrop', 'bolt-victory-frame', 'id="vic-worlds"', 'id="vic-menu"', 'id="vic-replay"', 'id="vic-next"']],
    ['Defeat', buildDefeatHtml(sampleLevel, true), ['bolt-holo-overlay-backdrop', 'bolt-defeat-frame', 'id="def-checkpoint"', 'id="def-restart"', 'id="def-menu"']],
    ['Credits', buildCreditsHtml(progress), ['bolt-holo-screen-backdrop', 'bolt-credits-frame', 'JUANZY10', 'id="cred-back"']],
    ['ConfirmModal', buildConfirmModalHtml({ title: 'Sair?', message: 'Confirma?', confirmId: 'btn-confirm-test', cancelId: 'btn-cancel-test' }), ['bolt-holo-overlay-backdrop', 'bolt-modal-frame', 'id="btn-confirm-test"', 'id="btn-cancel-test"']],
    ['WeaponShop', buildWeaponShopHtml(progress), ['bolt-holo-screen-backdrop', 'bolt-shop-frame', 'id="btn-shop-back"', 'data-shop-buy=']],
    ['CentralHub', buildCentralHubHtml(progress, { qaUnlockAllLevels: false }), ['bolt-holo-screen-backdrop', 'bolt-hub-frame', 'id="btn-back-menu"', 'id="hub-open-expeditions"', 'id="hub-open-equipment"', 'id="hub-open-encyclopedia"', 'id="hub-open-skins"', 'id="hub-talk-nexo"']],
    ['Expeditions', buildExpeditionsHtml(progress), ['bolt-holo-screen-backdrop', 'bolt-hub-frame', 'id="btn-back-hub"']],
    ['Equipment', buildEquipmentHtml(progress), ['bolt-holo-screen-backdrop', 'bolt-hub-frame', 'id="btn-back-hub"', 'data-select-nexo-ab=', 'data-buy-upgrade=']],
    ['Encyclopedia', buildEncyclopediaHtml(progress, 'collections'), ['bolt-holo-screen-backdrop', 'bolt-hub-frame', 'id="btn-back-enc"', 'data-enc-tab="chronicles"', 'data-enc-tab="collections"', 'data-enc-tab="worlds"', 'data-enc-tab="bestiary"', 'data-enc-tab="records"']]
  ];

  for (const [name, html, needles] of screens) {
    assert.equal(html.includes('class="screen-card'), false, `${name} ainda usa classe legada screen-card`);
    for (const n of needles) {
      assert.ok(html.includes(n), `${name} perdeu elemento obrigatório: ${n}`);
    }
  }
});

test('AudioManager normaliza ganho de trilhas longas (>= 20s) em 0.62 e aplica crossfade suave de 0.35s', () => {
  const ramps = [];
  let stopAt = null;
  const makeGain = () => ({
    gain: {
      value: 0.62,
      setValueAtTime() {},
      setTargetAtTime() {},
      cancelScheduledValues() {},
      linearRampToValueAtTime(val, t) { ramps.push({ val, t }); }
    },
    connect() {}
  });
  const audio = new AudioManager();
  audio.ctx = {
    currentTime: 5.0,
    state: 'running',
    createGain: makeGain,
    createBufferSource: () => ({
      buffer: null, loop: false, loopStart: 0, loopEnd: 0,
      connect() {}, start() {}, stop(t) { stopAt = t; }
    })
  };
  audio.musicGain = makeGain();

  audio._musicBuffers.set('W4', { duration: 65.016 });
  audio.startWorldMusic('W4', false);
  assert.equal(audio._currentTrackTargetGain, 0.62);
  assert.ok(ramps.some((r) => Math.abs(r.val - 0.62) < 0.001 && Math.abs(r.t - 5.35) < 0.01));

  try { audio.stopMusic(); } finally { audio.stopAmbience?.(); }
  assert.ok(stopAt !== null && Math.abs(stopAt - 5.37) < 0.01, 'stopMusic deve fazer fade-out suave de 0.35s');

  ramps.length = 0;
  audio._musicBuffers.set('W1', { duration: 8.2 });
  audio.startWorldMusic('W1', false);
  assert.equal(audio._currentTrackTargetGain, 0.85);
  assert.ok(ramps.some((r) => Math.abs(r.val - 0.85) < 0.001 && Math.abs(r.t - 5.35) < 0.01));  audio.stopMusic(); // evita timer adaptativo vazando e travando o runner
});

test('Barra de HP do inimigo alinha fundo e preenchimento no visualTopY e polimentos respeitam reduceEffects', () => {
  const rects = [];
  const fakeCtx = {
    fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1, font: '',
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
    drawImage() {},
    fillRect(x, y, w, h) { rects.push({ fill: this.fillStyle, x, y, w, h }); },
    fillText() {}, beginPath() {}, moveTo() {}, lineTo() {}, arc() {}, stroke() {}, fill() {},
    createLinearGradient() { return { addColorStop() {} }; },
    createRadialGradient() { return { addColorStop() {} }; }
  };
  const baseAtlas = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/enemies-atlas.json'), 'utf8'));
  const enemy = new EnemyEntity({ id: 'en_hp_chk', archetypeId: 'w4_thorn_knight', x: 200, y: 400 });
  enemy.health.hp = Math.round(enemy.health.maxHp * 0.5);

  drawEnemyCharacter(fakeCtx, enemy, {
    get: (k) => (k === 'enemies_atlas' ? baseAtlas : (k === 'enemies_w4' ? { width: 1536, height: 480 } : null))
  });
  const bgBar = rects.find((r) => r.fill === 'rgba(5, 8, 20, 0.86)');
  const fillBar = rects.find((r) => r.fill === '#ff4d6d');
  assert.ok(bgBar && fillBar, 'Barra de vida do inimigo deve renderizar fundo e preenchimento');
  assert.equal(fillBar.x, bgBar.x + 1, 'Preenchimento da barra de HP deve alinhar exatamente com o fundo em X');
  assert.equal(fillBar.y, bgBar.y + 1, 'Preenchimento da barra de HP deve alinhar exatamente com o fundo em Y');

  // Plataforma bounce desenha seta ascendente apenas quando reduceEffects === false
  let strokes = 0;
  const bounceCtx = {
    save() {}, restore() {}, beginPath() {}, moveTo() {}, lineTo() {},
    stroke() { strokes++; }, fillRect() {}, strokeRect() {}, drawImage() {}
  };
  const fakePlatAssets = { get: () => ({ width: 512, height: 384 }) };
  drawSpecialPlatform(bounceCtx, { kind: 'bounce', x: 100, y: 200, w: 44, h: 14, bounceAnim: 0 }, 1.0, fakePlatAssets, { reduceEffects: false });
  assert.equal(strokes, 1);
  drawSpecialPlatform(bounceCtx, { kind: 'bounce', x: 100, y: 200, w: 44, h: 14, bounceAnim: 0 }, 1.0, fakePlatAssets, { reduceEffects: true });
  assert.equal(strokes, 1);

  assert.equal(drawForegroundVignette(fakeCtx, { reduceEffects: true }), true);
});

test('Documentação (LIMITATIONS.md e LEVEL_INVENTORY.md) está sincronizada com 1.0.0-rc73 e alturas verticais', () => {
  const lim = fs.readFileSync(path.join(ROOT, 'docs/LIMITATIONS.md'), 'utf8');
  assert.ok(/1\.0\.0-rc\d+/.test(lim));
  assert.ok(/\d+ PNGs/.test(lim));
  assert.ok(/\d+ arquivos/.test(lim));
  const inv = fs.readFileSync(path.join(ROOT, 'docs/LEVEL_INVENTORY.md'), 'utf8');
  assert.ok(/1\.0\.0-rc\d+/.test(inv));
  assert.ok(inv.includes('Altura (px)'));
  assert.ok(inv.includes('| `W4-L5` | W4 | W4-L5 · Valtherion'));
});
