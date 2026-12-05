import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';
import {
  EPILOGUE_CUTSCENE,
  getWorldArrivalCutscene,
  getBossIntroCutscene,
  getStageEndCutscene,
  getMidStageEventCutscenes
} from '../../src/narrative/StageCutsceneCatalog.js';

const ROOT = process.cwd();

test('RC85 Etapa 4: Todas as 40 ilustrações de cutscene (480x270) existem e estão registradas no manifest.json', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  assert.ok(manifest.cutscenes.length >= 40, 'Devem existir 40 cutscenes registradas em manifest.cutscenes');
  for (const item of manifest.cutscenes) {
    const full = path.join(ROOT, item.src.replace(/^\.\//, ''));
    assert.equal(fs.existsSync(full), true, `Cutscene ausente: ${item.src}`);
    assert.ok(fs.statSync(full).size > 5000, `Cutscene corrompida/vazia: ${item.src}`);
  }
});

test('RC85 Etapa 4: StageCutsceneCatalog cobre chegada dos 7 mundos, 8 confrontos de chefe, fim de cada fase, eventos meio de fase e epílogo', () => {
  assert.ok(EPILOGUE_CUTSCENE.panels.length >= 1);
  for (const w of ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7']) {
    assert.ok(getWorldArrivalCutscene(w)?.panels?.length === 1);
    assert.ok(getBossIntroCutscene(`boss_${w.toLowerCase()}_guardian`, w)?.panels?.length === 1);
  }
  assert.ok(getBossIntroCutscene('boss_final_architect', 'FINAL')?.panels?.length >= 1);

  const campaign = ALL_LEVELS.filter((l) => l.level_id !== 'TUTORIAL');
  assert.equal(campaign.length, 49);
  for (const lvl of campaign) {
    const endCs = getStageEndCutscene(lvl, { rank: 'S', grantedFragment: lvl.granted_fragment || null });
    assert.ok(endCs && endCs.panels.length >= 1, `Cutscene de fim de fase ausente para ${lvl.level_id}`);
    if (!lvl.boss || lvl.level_id === 'W4-L12') {
      const mid = getMidStageEventCutscenes(lvl);
      assert.ok(mid.length >= 2, `Eventos cinematográficos no meio da fase insuficientes em ${lvl.level_id}`);
      assert.ok(lvl.bounds.width >= 10480, `Fase ${lvl.level_id} deveria estar massivamente expandida (>= 10480px)`);
    }
  }
});
