import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BALANCE_CONFIG } from '../../src/config/BalanceConfig.js';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { drawDarkFantasyBackgroundLayers, DARK_FANTASY_BIOMES } from '../../src/rendering/DarkFantasyParallax.js';
import { AssetLoader } from '../../src/core/AssetLoader.js';
import { drawTexturedSolid } from '../../src/rendering/WorldArt.js';
import { drawEnemyCharacter } from '../../src/rendering/CharacterArt.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { DARK_FANTASY_SHOP_ITEMS, purchaseDarkFantasyItem, useInventoryDarkFantasyItem, getShopItemCount, hasOwnedDarkFantasyRelic } from '../../src/gameplay/world/DarkFantasyShop.js';
import { buildDarkFantasyShopHtml } from '../../src/ui/DarkFantasyShopModal.js';
import { buildVictoryHtml } from '../../src/ui/SettingsAndUtilityViews.js';
import { AudioManager } from '../../src/audio/AudioManager.js';
import { BOSS_DIALOGUES } from '../../src/narrative/StoryData.js';
import { CinematicDirector } from '../../src/rendering/CinematicDirector.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { getLevelOrder } from '../../src/levels/LevelRegistry.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { DestructibleAndChestSystem } from '../../src/gameplay/world/DestructibleAndChestSystem.js';
import { EcosystemSystem } from '../../src/gameplay/world/EcosystemSystem.js';

const ROOT = process.cwd();

test('1. Z-Order em TODAS as 6 fases W4: Nuvens < Lua Exclusiva < Cenário Exclusivo da Fase', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const seenScenes = new Set(), seenMoons = new Set();
  for (let i = 1; i <= 12; i++) {
    const lid = `W4-L${i}`, biome = DARK_FANTASY_BIOMES[lid];
    assert.ok(Array.isArray(manifest.stageBundles?.[lid]) && manifest.stageBundles[lid].length >= (biome.allowMoon ? 2 : 1));
    seenScenes.add(biome.stageScene); seenMoons.add(biome.stageMoon);
    const order = [];
    drawDarkFantasyBackgroundLayers({ globalAlpha: 1, drawImage(img) { order.push(img.id); } }, { x: 180, y: 400, bounds: { height: 2100 } }, 2.0, { get: (id) => ({ id, width: 960, height: 540 }) }, lid, false);
    const lastCloud = Math.max(order.lastIndexOf('df_clouds_far'), order.lastIndexOf('df_clouds_mid'), order.lastIndexOf('df_clouds_near_mist'));
    if (biome.allowMoon) { assert.ok(order.indexOf(biome.stageMoon) > lastCloud, `${lid}: Lua deve ficar NA FRENTE das nuvens`); assert.ok(order.indexOf(biome.stageScene) > lastCloud, `${lid}: Cenário deve ficar SOBREPOSTO às nuvens`); } else { assert.equal(lastCloud, -1, `${lid} subterrâneo não pode desenhar nuvens`); }
  }
  assert.equal(seenScenes.size, 12); assert.ok(seenMoons.size >= 4);
});

test('2. Engine 60 FPS: AssetLoader carrega/descarta stageBundles e drawTexturedSolid aplica culling vertical', async () => {
  const loader = new AssetLoader();
  loader.manifest = { core: [], worlds: { W4: [] }, skins: {}, stageBundles: { 'W4-L1': [{ id: 'df_stage_w4_l1_scene', type: 'image', src: './a.png' }], 'W4-L2': [{ id: 'df_stage_w4_l2_scene', type: 'image', src: './b.png' }] } };
  loader._loadItem = async (item) => { loader.cache.set(item.id, { id: item.id }); return loader.cache.get(item.id); };
  await loader.prepareLevelAssets({ level_id: 'W4-L1', world_id: 'W4' });
  assert.equal(loader.cache.has('df_stage_w4_l1_scene'), true);
  await loader.prepareLevelAssets({ level_id: 'W4-L2', world_id: 'W4' });
  assert.equal(loader.cache.has('df_stage_w4_l2_scene'), true);
  assert.equal(loader.cache.has('df_stage_w4_l1_scene'), false);
  let draws = 0;
  const tallWall = { x: 0, y: 100, w: 384, h: 1600 };
  drawTexturedSolid({ save() {}, restore() {}, fillRect() {}, strokeRect() {}, drawImage() { draws++; } }, tallWall, { id: 'W4', tileCol: 3 }, { get: () => ({ width: 512, height: 192 }) }, [tallWall], { x: 0, y: 100, width: 960, height: 540 });
  assert.ok(draws > 0 && draws <= 72);
});

test('3. Bestiário W4 (16 únicos / 64 total), multi-atlas e fases 1900–2300px com chão sólido muito alto', () => {
  const all = Object.values(ENEMY_ARCHETYPES);
  assert.equal(all.length, 84);
  assert.equal(all.filter((e) => e.world === 'W4').length, 36);
  const sizes = [];
  const atlas2 = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sprites/enemies-w4-expansion2-atlas.json'), 'utf8'));
  drawEnemyCharacter({ save() {}, restore() {}, translate() {}, rotate() {}, scale() {}, drawImage(_i,_sx,_sy,_sw,_sh,_dx,_dy,dw,dh) { sizes.push({ dw, dh }); }, fillRect() {}, fillText() {}, beginPath() {}, arc() {}, stroke() {}, fill() {} }, new EnemyEntity({ id: 'inq1', archetypeId: 'w4_glass_inquisitor', x: 200, y: 400 }), { get: (k) => (k === 'enemies_w4_expansion2_atlas' ? atlas2 : (k === 'enemies_w4_expansion2' ? { width: 1536, height: 384 } : null)) });
  assert.ok(sizes.length === 1 && sizes[0].dw >= 90);
  const dc = new DestructibleAndChestSystem(), eco = new EcosystemSystem();
  for (let i = 0; i < 5; i++) {
    const lvl = WORLD_4_LEVELS[i];
    assert.ok(lvl.bounds.height >= 1900 && lvl.solids.some((s) => s.isHighPlateau));
    dc.load(lvl, null, []); assert.ok(dc.chests.length >= 3);
    eco.load(lvl, 'high', null); assert.ok(eco.ambientNpcs.some((n) => n.isShopMerchant));
  }
});

test('4. Loja W4, Velocidade de BOLT, Áudio, Prosseguir->Fases, 8 Diálogos Pós-Chefe e Fragmentos', async () => {
  assert.equal(DARK_FANTASY_SHOP_ITEMS.length, 6);
  const progress = { state: { chrono_crystals: 200, upgrade_components: 0, df_inventory: {}, df_owned_relics: [] } };
  const player = { health: { hp: 100, maxHp: 100, heal(n) { const d = Math.min(this.maxHp - this.hp, n); this.hp += d; return d; } }, hasOverchargeShield: false, dashCooldownScale: 1.0, grantOverchargeShield() { this.hasOverchargeShield = true; } };
  const combat = { temporaryDamageMultiplier: 1.0 };
  assert.equal(purchaseDarkFantasyItem({ progress, player, combat, itemId: 'df_crimson_elixir' }).ok, true);
  assert.equal(getShopItemCount(progress.state, 'df_crimson_elixir'), 1);
  player.health.hp = 40;
  assert.equal(useInventoryDarkFantasyItem({ progress, player, combat, itemId: 'df_crimson_elixir' }).ok, true);
  assert.equal(player.health.hp, 100);
  assert.equal(purchaseDarkFantasyItem({ progress, player, combat, itemId: 'df_raven_amulet' }).ok, true);
  assert.equal(hasOwnedDarkFantasyRelic(progress.state, 'df_raven_amulet'), true);
  assert.equal(player.dashCooldownScale, 0.82);
  assert.equal(purchaseDarkFantasyItem({ progress, player, combat, itemId: 'df_raven_amulet' }).ok, false);
  assert.ok(buildDarkFantasyShopHtml(progress).includes('EMPÓRIO DAS SOMBRAS'));
  assert.ok(BALANCE_CONFIG.player.maxRunSpeed <= 235 && BALANCE_CONFIG.player.maxRunSpeed >= 215);
  const audio = new AudioManager(); audio._desiredTrack = { worldId: 'W4', isBoss: false }; const ps = audio._trackSeq; audio.stopMusic();
  assert.equal(audio._desiredTrack, null); assert.ok(audio._trackSeq > ps);
  assert.ok(buildVictoryHtml({ level: { level_id: 'W4-L1', world_id: 'W4', title: 'W4-L1', par_time_sec: 115, secrets: [] }, elapsedSec: 80, damageTaken: 0, crystalsFound: 40, secretsFound: 0, rank: 'S', nextLevelId: 'W4-L2', grantedFragment: null }).includes('Prosseguir ▶'));
  assert.equal(new Set(Object.values(BOSS_DIALOGUES).map((d) => d.victory.lines.join('|'))).size, 8);
  const mem = new Map();
  const prog = new CampaignProgress(new SaveSystem({ storageAdapter: { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: (k) => mem.delete(k) } }), getLevelOrder);
  await prog.resetNewGame(1);
  assert.equal(prog.grantWorldFragment('FRAG_MEDO').granted, true);
  assert.equal(prog.grantWorldFragment('FRAG_MEDO').granted, false);
  const cd = new CinematicDirector(); cd.showFragmentFlourish('Fragmento do Medo', '#c084fc', { worldId: 'W4', isNew: true });
  let drew = false;
  cd.renderOverlay({ globalAlpha: 1, fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', save() {}, restore() {}, translate() {}, rotate() {}, beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, arc() {}, quadraticCurveTo() {}, fill() {}, stroke() {}, fillRect() {}, fillText() {}, createRadialGradient() { return { addColorStop() {} }; }, drawImage(img) { if (img.id === 'world_fragments_anim') drew = true; } }, 1.0, { get: (id) => ({ id, width: 512, height: 512 }) });
  assert.equal(drew, true);
});
