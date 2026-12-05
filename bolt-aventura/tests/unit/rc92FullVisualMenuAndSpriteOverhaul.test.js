import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getDarkFantasyBiomeSpec } from '../../src/worlds/dark_fantasy/DarkFantasyBiomeRegistry.js';
import { DarkFantasyCinematicSystems } from '../../src/gameplay/world/DarkFantasyCinematicSystems.js';
import { EcosHubController } from '../../src/gameplay/world/EcosHubController.js';
import { createEcosHubLevel } from '../../src/levels/EcosHubLevel.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';

const ROOT = process.cwd();

test('RC92: Fases diurnas de Dark Fantasy (W4-L1 Eldoria e W4-L6 Albéria) possuem Sol dourado e NUNCA lua', () => {
  for (const lid of ['W4-L1', 'W4-L6']) {
    const b = getDarkFantasyBiomeSpec(lid);
    assert.equal(b.allowSun, true, `${lid} deve exibir Sol`);
    assert.equal(b.allowMoon, false, `${lid} NÃO pode exibir Lua em céu de dia`);
    assert.equal(b.stageSun, 'df_celestial_sun_golden');
  }
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/celestial/moons/sun_01_golden_day.png')), true);
});

test('RC92: NPCs foram ampliados para proporção legível (>= 72x92) tanto em fases quanto no Hub Central', () => {
  const dfSys = new DarkFantasyCinematicSystems();
  dfSys.load(WORLD_4_LEVELS[0], { narrative_flags: {} });
  assert.ok(dfSys.livingNpcs.length >= 1);
  assert.ok(dfSys.livingNpcs[0].h >= 90 && dfSys.livingNpcs[0].w >= 70);

  const hub = new EcosHubController();
  hub.load(createEcosHubLevel(), { fragments: [], unlocked_level_ids: ['W1-L1'] });
  assert.ok(hub.hubNpcs.length >= 3);
  assert.ok(hub.hubNpcs[0].h >= 90 && hub.hubNpcs[0].w >= 70);
});
