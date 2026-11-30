import test from 'node:test';
import assert from 'node:assert/strict';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { applyBossArenaPhaseMutation } from '../../src/gameplay/enemies/BossArenaMutator.js';
import { DialogueManager } from '../../src/narrative/DialogueManager.js';
import { SaveSystem } from '../../src/save/SaveSystem.js';
import { CampaignProgress } from '../../src/save/CampaignProgress.js';
import { getLevelOrder } from '../../src/levels/LevelRegistry.js';
import { CollectibleSystem } from '../../src/gameplay/world/CollectibleSystem.js';
import { SessionCoordinator } from '../../src/app/SessionCoordinator.js';
import { isQaModeAvailable, buildSettingsHtml } from '../../src/ui/SettingsAndUtilityViews.js';
import { GAME_STATES } from '../../src/core/constants.js';

function createMem() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
}

test('PhysicsWorld.resetTransientGeometry() restaura mutações de Fase 2/3 da arena dos chefes ao dar respawn', () => {
  const world = new PhysicsWorld({ width: 1280, height: 680 });
  world.loadGeometry({
    solids: [{ x: 0, y: 540, w: 1280, h: 140 }],
    moving: [{ x: 420, y: 370, w: 110, h: 16, rangeX: 330, rangeY: 0, speed: 1.35 }],
    specialPlatforms: [
      { id: 'conv_1', kind: 'conveyor', x: 490, y: 528, w: 300, h: 12, surfaceSpeed: 85 },
      { id: 'phase_1', kind: 'phasing', x: 545, y: 415, w: 190, h: 14, period: 3.8, solidDuration: 2.3, offset: 0.4 }
    ]
  });

  // Simula mutações de Fase 2 em W1, W3 e W4
  applyBossArenaPhaseMutation({ bossId: 'boss_w1_guardian', worldId: 'W1', phase: 2, physics: world });
  applyBossArenaPhaseMutation({ bossId: 'boss_w3_guardian', worldId: 'W3', phase: 2, physics: world });
  applyBossArenaPhaseMutation({ bossId: 'boss_w4_guardian', worldId: 'W4', phase: 2, physics: world });

  assert.ok(world.specialPlatforms[0].surfaceSpeed < 0);
  assert.ok(world.movingPlatforms[0].speed > 1.35);
  assert.ok(world.specialPlatforms[1].period < 3.8);

  // Respawn restaura integralmente os valores iniciais da arena
  world.resetTransientGeometry();
  assert.equal(world.specialPlatforms[0].surfaceSpeed, 85);
  assert.equal(world.movingPlatforms[0].speed, 1.35);
  assert.equal(world.movingPlatforms[0].x, 420);
  assert.equal(world.specialPlatforms[1].period, 3.8);
  assert.equal(world.specialPlatforms[1].solidDuration, 2.3);
});

test('DialogueManager dispara onOpen ao abrir e onClose ao encerrar (silenciamento garantido de vozes)', async () => {
  const events = [];
  const dlg = new DialogueManager({
    onOpen: () => events.push('open'),
    onClose: () => events.push('close')
  });
  const p = dlg.open({ speaker: 'NEXO', lines: ['Linha 1', 'Linha 2'] });
  assert.deepEqual(events, ['open']);
  dlg.finish();
  await p;
  assert.deepEqual(events, ['open', 'close']);
});

test('CampaignProgress.deleteSlot() limpa isoladamente um slot e preserva os outros dois', async () => {
  const mem = createMem();
  const save = new SaveSystem({ storageAdapter: mem });
  const prog = new CampaignProgress(save, getLevelOrder);

  await prog.resetNewGame(1);
  prog.state.intro_seen = true;
  prog.addCrystals(90);
  await prog.persist();

  await prog.resetNewGame(2);
  prog.state.intro_seen = true;
  prog.addCrystals(45);
  await prog.persist();

  await prog.deleteSlot(2);
  const summaries = await prog.getAllSlotSummaries();
  assert.equal(summaries[0].occupied, true);
  assert.equal(summaries[0].crystals, 90);
  assert.equal(summaries[1].occupied, false);
  assert.equal(summaries[1].status, 'empty');
});

test('CollectibleSystem.recordBonusCrystals() soma cristais de inimigos e guardiões na sessão', () => {
  const col = new CollectibleSystem();
  col.load([], [], []);
  assert.equal(col.crystalsCollectedInSession, 0);
  col.recordBonusCrystals(14);
  col.recordBonusCrystals(55);
  assert.equal(col.crystalsCollectedInSession, 69);
});

test('SessionCoordinator._navSeq descarta renderizações obsoletas em chamadas assíncronas rápidas', async () => {
  let menuRenders = 0;
  let shopRenders = 0;
  let resolveSlowRead;
  const slowPromise = new Promise((r) => { resolveSlowRead = r; });

  const fakeGame = {
    state: GAME_STATES.MENU,
    combat: { setAutoFire: () => {} },
    input: { clearAllState: () => {} },
    touchControls: { resetAll: () => {} },
    audio: { setDialogueVoiceMute: () => {}, startMenuMusic: () => {} },
    assets: null,
    progress: {
      hasSavedCampaign: () => false,
      getAllSlotSummaries: () => slowPromise
    },
    ui: {
      setHudVisible: () => {},
      setTouchVisible: () => {},
      renderMainMenu: () => { menuRenders++; },
      renderWeaponShop: () => { shopRenders++; }
    }
  };
  const session = new SessionCoordinator(fakeGame);
  const pEnter = session.enterMenu();
  // Jogador toca em Loja antes da leitura assíncrona do menu concluir
  session.openWeaponShop();
  resolveSlowRead([]);
  await pEnter;

  assert.equal(shopRenders, 1);
  assert.equal(menuRenders, 0, 'Renderização obsoleta de enterMenu() deve ser descartada pelo _navSeq');
});

test('Configurações Android: remove opção de desktop e oculta Modo QA por padrão', () => {
  assert.equal(isQaModeAvailable(), false);
  const prodHtml = buildSettingsHtml({
    masterVolume: 0.75, musicVolume: 0.55, sfxVolume: 0.85, voiceVolume: 0.8,
    touchScale: 1, touchOpacity: 0.64, leftHandedTouch: false, hapticsEnabled: true,
    graphicsQuality: 'high', muted: false, adaptiveQuality: true, showPerfHud: false, qaUnlockAllLevels: false
  }, { qaAvailable: false });
  assert.equal(prodHtml.includes('set-force-touch'), false, 'Opção de desktop deve ter sido removida');
  assert.equal(prodHtml.includes('set-qa-unlock'), false, 'Modo QA deve ficar oculto por padrão');

  const qaHtml = buildSettingsHtml({
    masterVolume: 0.75, musicVolume: 0.55, sfxVolume: 0.85, voiceVolume: 0.8,
    touchScale: 1, touchOpacity: 0.64, leftHandedTouch: false, hapticsEnabled: true,
    graphicsQuality: 'high', muted: false, adaptiveQuality: true, showPerfHud: false, qaUnlockAllLevels: false
  }, { qaAvailable: true });
  assert.equal(qaHtml.includes('set-qa-unlock'), true, 'Modo QA deve aparecer quando explicitamente habilitado');
});
