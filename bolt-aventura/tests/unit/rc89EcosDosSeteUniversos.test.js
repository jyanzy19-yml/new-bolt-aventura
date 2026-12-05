import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ECOS_HUB_LEVEL_ID, ECOS_HUB_SECTORS, createEcosHubLevel } from '../../src/levels/EcosHubLevel.js';
import { NARRATIVE_NPCS_34 } from '../../src/systems/NarrativeNpcCatalog.js';
import { SIDE_QUESTS_14 } from '../../src/systems/SideQuestCatalog.js';
import { RELICS_48, DIMENSIONAL_MARKET_ITEMS } from '../../src/systems/RelicAndMarketCatalog.js';
import { EcosHubController } from '../../src/gameplay/world/EcosHubController.js';
import { CampaignProgress, createDefaultCampaignProgress } from '../../src/save/CampaignProgress.js';

const ROOT = process.cwd();

test('RC89: Ecos dos Sete Universos possui Hub de 8 setores, 34 NPCs, 14 missões e 48 relíquias/colecionáveis com sprites reais', () => {
  assert.equal(ECOS_HUB_SECTORS.length, 8);
  assert.equal(NARRATIVE_NPCS_34.length, 34);
  assert.equal(SIDE_QUESTS_14.length, 14);
  assert.equal(RELICS_48.length, 48);
  assert.ok(DIMENSIONAL_MARKET_ITEMS.length >= 6);

  for (const relPath of [
    'assets/hub/ecos_hub_landmarks.png',
    'assets/hub/ecos_hub_portals.png',
    'assets/hub/ecos_hub_sky_bg.png',
    'assets/hub/ecos_hub_sanctuary_bg.png',
    'assets/sprites/narrative_npcs/ecos_named_npcs_4x34.png',
    'assets/sprites/relics/ecos_relics_4x48.png',
    'assets/ui/expansion/ecos_ui_vfx.png'
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, relPath)), true, `Asset ausente: ${relPath}`);
  }

  const ctrl = new EcosHubController();
  ctrl.load(createEcosHubLevel(), createDefaultCampaignProgress());
  assert.equal(ctrl.active, true);
  assert.equal(ctrl.portals.length, 7);
  assert.ok(ctrl.hubNpcs.length >= 3);
  assert.equal(ECOS_HUB_LEVEL_ID, 'ECOS-HUB');
});

test('RC89: Persistência de relíquias, missões secundárias e mercado cosmético/decorativo sem desequilíbrio de combate', () => {
  const prog = new CampaignProgress(null, () => []);
  assert.equal(prog.recordRelicDiscovered('rel_w1_mini_b0', 20), true);
  assert.equal(prog.recordRelicDiscovered('rel_w1_mini_b0', 20), false);
  assert.equal(prog.state.chrono_crystals, 20);

  const mItem = DIMENSIONAL_MARKET_ITEMS[0];
  assert.equal(prog.purchaseMarketItem(mItem), false);
  prog.addChronoCrystals(50);
  assert.equal(prog.purchaseMarketItem(mItem), true);
  assert.ok(prog.state.unlocked_cosmetics.includes(mItem.cosmeticId));
});
