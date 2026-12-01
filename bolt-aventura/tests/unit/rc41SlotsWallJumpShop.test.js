import test from 'node:test';
import assert from 'node:assert/strict';
import { SaveSystem, SAVE_KEYS } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder } from '../../src/levels/LevelRegistry.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { InputManager } from '../../src/input/InputManager.js';
import { BoltVoiceEngine, SKIN_VOICE_PROFILES } from '../../src/audio/BoltVoiceEngine.js';
import { COSMETICS } from '../../src/gameplay/player/Cosmetics.js';
import { UPGRADE_CATALOG, getNextUpgradeCost, computeWeaponModifiers } from '../../src/gameplay/equipment/EquipmentUpgradeSystem.js';
import { ACTIONS } from '../../src/core/constants.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('3 Slots independentes isolam progresso, cristais, skins e backups sem contaminação cruzada', async () => {
  const mem = createMem();
  const save = new SaveSystem({ storageAdapter: mem });
  const prog = new CampaignProgress(save, getLevelOrder);

  // Slot 1: campanha em W2 com 120 cristais e skin W1
  await prog.resetNewGame(1);
  prog.state.intro_seen = true;
  prog.addCrystals(120);
  prog.completeLevel('W1-L6', { worldId: 'W1', grantedFragment: 'FRAG_ORIGEM', rank: 'S' });
  prog.selectCosmetic('skin_w1_cybercore');
  await prog.persist();

  // Slot 2: campanha separada em W1 com 25 cristais e BOLT Original
  await prog.resetNewGame(2);
  prog.state.intro_seen = true;
  prog.addCrystals(25);
  await prog.persist();

  // Corrompe Slot 2 primário -> Slot 1 permanece intacto e Slot 2 recupera ou isola sem afetar Slot 1
  mem.setItem(SAVE_KEYS.SLOT_2, '{CORRUPT_SLOT_2');
  await prog.loadSlot(1);
  assert.equal(prog.state.chrono_crystals, 120);
  assert.equal(prog.state.selected_cosmetic, 'skin_w1_cybercore');
  assert.ok(prog.state.fragments.includes('FRAG_ORIGEM'));

  const summaries = await prog.getAllSlotSummaries();
  assert.equal(summaries.length, 3);
  assert.equal(summaries[0].occupied, true);
  assert.equal(summaries[0].crystals, 120);
  assert.equal(summaries[2].occupied, false);
  assert.equal(summaries[2].status, 'empty');
});

test('Wall Jump: BOLT desliza em parede elegível (wall_slide), impulsiona no sentido oposto e restaura 1 pulo aéreo', () => {
  const world = new PhysicsWorld({ width: 1200, height: 600 });
  world.loadGeometry({
    solids: [
      { x: 0, y: 500, w: 1200, h: 100 },
      { x: 240, y: 180, w: 40, h: 320 } // Parede vertical elegível (h=320 >= 64)
    ]
  });
  const input = new InputManager();
  const bolt = new BoltController(206, 260);
  bolt.vy = 180;
  bolt.airJumpsRemaining = 0;

  // Empurra contra parede direita enquanto cai -> entra em wall_slide
  input.setSourceAction('touch', ACTIONS.RIGHT, true);
  for (let i = 0; i < 4; i++) {
    bolt.update(1 / 60, input, world);
    input.endFrame();
  }
  assert.equal(bolt.isWallSliding, true, 'BOLT deve deslizar na parede elegível');
  assert.ok(bolt.vy <= 146, 'Velocidade de queda no wall slide deve ser controlada');

  // Toca PULO -> executa Wall Jump para a esquerda (-1) com impulso ascendente
  let wallJumpEmitted = false;
  const events = { emit: (ev) => { if (ev === 'player:wallJump') wallJumpEmitted = true; } };
  input.setSourceAction('touch', ACTIONS.JUMP, true);
  bolt.update(1 / 60, input, world, events);
  assert.equal(wallJumpEmitted, true);
  assert.equal(bolt.facing, -1);
  assert.ok(bolt.vx <= -300, 'Wall Jump deve impulsionar para longe da parede');
  assert.ok(bolt.vy <= -480, 'Wall Jump deve impulsionar para cima');
  assert.equal(bolt.airJumpsRemaining, 1, 'Wall Jump deve restaurar 1 pulo aéreo');
});

test('Todas as 9 skins possuem identidade vocal distinta e respeitam silenciamento em diálogos', () => {
  assert.equal(COSMETICS.length, 9);
  const baseHzSet = new Set();
  for (const skin of COSMETICS) {
    const prof = SKIN_VOICE_PROFILES[skin.id];
    assert.ok(prof, `Perfil vocal ausente para ${skin.id}`);
    baseHzSet.add(prof.baseHz);
  }
  assert.equal(baseHzSet.size, 9, 'Cada uma das 9 skins deve ter timbre vocal distinto');

  const engine = new BoltVoiceEngine();
  let played = 0;
  const fakeCtx = {
    state: 'running',
    currentTime: 2.0,
    createOscillator: () => ({ type: 'sine', frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, start() { played++; }, stop() {} }),
    createGain: () => ({ gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }),
    createBiquadFilter: () => ({ type: 'bandpass', frequency: { setValueAtTime() {} }, Q: { setValueAtTime() {} }, connect() {} })
  };
  engine.attach(fakeCtx, fakeCtx.createGain());
  assert.equal(engine.play('skin_legendary_eternity', 'jump'), true);
  assert.equal(played, 2, 'Unidade Infinita deve tocar camada harmônica dupla');

  engine.setDialogueMuted(true);
  fakeCtx.currentTime = 5.0;
  assert.equal(engine.play('bolt_original', 'jump'), false, 'Vozes não devem interromper diálogos');
});

test('Loja Permanente de Melhorias possui 4 níveis em Cristais por arma e isola compras por slot', async () => {
  const mem = createMem();
  const save = new SaveSystem({ storageAdapter: mem });
  const prog = new CampaignProgress(save, getLevelOrder);
  await prog.resetNewGame(1);

  const pistolUpg = UPGRADE_CATALOG.find((u) => u.id === 'upg_pistol_cadence');
  assert.equal(pistolUpg.maxLevel, 4);
  prog.addCrystals(500);
  for (let lvl = 0; lvl < 4; lvl++) {
    const cost = getNextUpgradeCost(prog.state, 'upg_pistol_cadence');
    assert.equal(prog.purchaseUpgrade('upg_pistol_cadence', cost, pistolUpg.maxLevel), true);
  }
  assert.equal(getNextUpgradeCost(prog.state, 'upg_pistol_cadence'), null);
  assert.ok(computeWeaponModifiers(prog.state).pistol.rangeBonus >= 90);
  await prog.persist();

  // Slot 2 continua com Pistola Nv. 0 e 0 Cristais
  await prog.loadSlot(2);
  assert.equal(prog.state.upgrades.upg_pistol_cadence || 0, 0);
  assert.equal(prog.state.chrono_crystals, 0);
});
