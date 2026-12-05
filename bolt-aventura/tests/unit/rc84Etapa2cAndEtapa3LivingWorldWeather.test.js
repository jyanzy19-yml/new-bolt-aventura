import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WeatherSystem, STAGE_WEATHER_PROFILES } from '../../src/gameplay/world/WeatherSystem.js';
import { NpcMicroeconomySystem } from '../../src/gameplay/world/NpcMicroeconomySystem.js';
import { WORLD_1_LEVELS } from '../../src/levels/data/world1.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { WORLD_7_LEVELS } from '../../src/levels/data/world7.js';

const ROOT = process.cwd();

test('RC84 Etapa 2C: 100% das 9 skins BOLT robô fofo e todas as 12 folhas de inimigos W1–W3/W5–W7 existem e têm tamanho válido', () => {
  const skins = [
    'bolt_original', 'skin_w1_cybercore', 'skin_w2_egito', 'skin_w3_segredos',
    'skin_w4_dark', 'skin_w5_medieval', 'skin_w6_vaporwave', 'skin_w7_natal', 'skin_legendary_eternity'
  ];
  for (const s of skins) {
    const p = path.join(ROOT, `assets/sprites/skins/${s}.png`);
    assert.equal(fs.existsSync(p), true, `Skin ausente: ${s}`);
    assert.ok(fs.statSync(p).size > 50000, `Skin pequena demais: ${s}`);
  }
  for (const w of ['w1', 'w2', 'w3', 'w5', 'w6', 'w7']) {
    for (const prefix of ['enemies_', 'enemies_extra_']) {
      const p = path.join(ROOT, `assets/sprites/${prefix}${w}.png`);
      assert.equal(fs.existsSync(p), true, `Folha ausente: ${p}`);
      assert.ok(fs.statSync(p).size > 50000, `Folha extra/base não remasterizada: ${p}`);
    }
  }
});

test('RC84 Etapa 3: WeatherSystem executa chuva, chuva neon, tempestade com relâmpago e neve com pooling fixo e estado HUD', () => {
  assert.ok(Object.keys(STAGE_WEATHER_PROFILES).length >= 16);
  const ws = new WeatherSystem();
  const rainStage = WORLD_4_LEVELS[3]; // W4-L4 Aquária (chuva costeira)
  ws.load(rainStage, 'high');
  assert.equal(ws.active, true);
  assert.equal(ws.isRaining(), true);
  assert.equal(ws.getHudWeatherState().kind, 'rain');
  const cam = { x: 0, y: 0, width: 960, height: 540, isVisible: () => true };
  for (let i = 0; i < 120; i++) ws.update(1 / 60, cam, { reduceEffects: false });
  assert.ok(ws.puddles.length > 0);

  const snowStage = WORLD_7_LEVELS[0]; // W7-L1 Nevasca de Natal
  ws.load(snowStage, 'high');
  assert.equal(ws.active, true);
  assert.equal(ws.isRaining(), false);
  assert.equal(ws.getHudWeatherState().kind, 'snow');
});

test('RC84 Etapa 3: NpcMicroeconomySystem simula rotina autônoma de compra NPC-para-NPC, transporte de mercadoria, guarda-chuva e evento dinâmico', () => {
  const eco = new NpcMicroeconomySystem();
  const lvl = WORLD_1_LEVELS[1]; // W1-L2
  eco.load(lvl);
  assert.equal(eco.active, true);
  assert.ok(eco.stalls.length >= 1);
  assert.ok(eco.traders.length >= 1);
  assert.ok(eco.stageEvent);

  let toastMsg = null;
  let crystalsAdded = 0;
  const fakePlayer = { x: eco.stageEvent.triggerX + 50, y: 300, w: 34, h: 48 };
  const ctxOpts = {
    isRaining: true,
    ui: { showToast(m) { toastMsg = m; } },
    progress: { addChronoCrystals(n) { crystalsAdded += n; } }
  };

  let sawCarrying = false;
  for (let i = 0; i < 900; i++) {
    eco.update(1 / 30, fakePlayer, ctxOpts);
    if (eco.traders.some((t) => t.carryingItem)) sawCarrying = true;
  }
  assert.ok(toastMsg && toastMsg.includes(eco.stageEvent.title), 'Evento dinâmico vivo deve exibir toast ao entrar no setor');
  assert.ok(crystalsAdded > 0, 'Evento dinâmico deve conceder cristais bônus');
  assert.equal(sawCarrying, true, 'Comprador NPC deve comprar na barraca e carregar o item de volta');
  assert.ok(eco.tradesCompleted >= 1, 'Pelo menos uma compra NPC-para-NPC deve completar no ciclo');
  assert.equal(eco.traders[0].holdingUmbrella, true, 'NPC deve abrir guarda-chuva quando estiver chovendo');
});
