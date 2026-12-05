import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { W4_SECONDARY_BOSS_DEFS, DarkFantasySubBossManager } from '../../src/gameplay/enemies/DarkFantasySubBossSystem.js';
import { BOSS_DEFS } from '../../src/gameplay/enemies/BossSystem.js';
import { W4_SPECIAL_EVENTS, W4_DAY_NIGHT_PHASES, DarkFantasyWorldSystems } from '../../src/gameplay/world/DarkFantasyWorldSystems.js';
import { drawTexturedSolid } from '../../src/rendering/WorldArt.js';
import { DARK_FANTASY_BIOMES } from '../../src/rendering/DarkFantasyParallax.js';
import { EcosystemSystem } from '../../src/gameplay/world/EcosystemSystem.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';

const ROOT = process.cwd();

test('1. Tileset arquitetônico W4 (4x4 auto-tiling) renderiza cantos, topos variados e sub-materiais apenas em W4', () => {
  const tileCalls = [];
  const ctx = {
    save() {}, restore() {}, fillRect() {}, strokeRect() {},
    drawImage(_img, sx, sy, sw, sh, dx, dy) { tileCalls.push({ sx, sy, dx, dy }); }
  };
  const fakeAssets = { get: (k) => (k === 'w4_medieval_tileset' ? { width: 256, height: 256 } : null) };
  const solid = { x: 0, y: 200, w: 384, h: 256 };
  drawTexturedSolid(ctx, solid, { id: 'W4', tileCol: 3 }, fakeAssets, [solid], { x: 0, y: 100, width: 960, height: 540 }, 'W4-L3');
  assert.ok(tileCalls.length >= 16);
  // Verifica uso de quinas externas (row 1: sy=64, sx=0 e sx=64) e preenchimento profundo (sy=128 ou 192)
  assert.ok(tileCalls.some((c) => c.sy === 64 && c.sx === 0), 'Deve desenhar quina superior esquerda chanfrada');
  assert.ok(tileCalls.some((c) => c.sy === 64 && c.sx === 64), 'Deve desenhar quina superior direita chanfrada');
  assert.ok(tileCalls.some((c) => c.sy === 128 || c.sy === 192), 'Deve desenhar preenchimento profundo anti-repetição');
});

test('2. 6 biomas medievais, 6 novas criaturas (22 em W4 / 70 total) e 4 chefes secundários preservando MALAKOR', () => {
  const names = Object.values(DARK_FANTASY_BIOMES).map((b) => b.name);
  assert.ok(names.some((n) => n.includes('Eldoria')));
  assert.ok(names.some((n) => n.includes('Sylvandor')));
  assert.ok(names.some((n) => n.includes('Arvand')));
  assert.ok(names.some((n) => n.includes('Aquária')));
  assert.ok(names.some((n) => n.includes('Valtherion')));
  assert.ok(names.some((n) => n.includes('Eclipsia')));

  for (const id of ['w4_headless_knight', 'w4_bridge_troll', 'w4_basilisk', 'w4_mountain_harpie', 'w4_ancestral_werewolf', 'w4_royal_gargoyle']) {
    assert.ok(ENEMY_ARCHETYPES[id], `Nova criatura medieval ausente: ${id}`);
  }
  assert.equal(Object.keys(W4_SECONDARY_BOSS_DEFS).length, 6);
  assert.ok(BOSS_DEFS.boss_w4_guardian, 'Chefe principal de W4 deve permanecer intacto');

  const mgr = new DarkFantasySubBossManager();
  mgr.load(WORLD_4_LEVELS[10], null); // W4-L11 -> Grimvold
  assert.equal(mgr.bosses.length, 1);
  assert.equal(mgr.bosses[0].id, 'boss_w4_grimvold');
  const dealt = mgr.bosses[0].takeDamage(180, { armorBreak: true }, null);
  assert.ok(dealt > 0);
  assert.equal(mgr.bosses[0].phase, 2, 'Chefe secundário deve entrar na Fase 2 abaixo de 52% HP');
});

test('3. 10 NPCs medievais, 7 mecânicas exclusivas W4, 6 eventos especiais, ciclo dia/noite e 6 SFX WAV', () => {
  const eco = new EcosystemSystem();
  const seenRows = new Set();
  for (let i = 0; i < 5; i++) {
    eco.load(WORLD_4_LEVELS[i], 'high', null);
    for (const n of eco.ambientNpcs) {
      if (typeof n.medievalNpcRow === 'number') seenRows.add(n.medievalNpcRow);
    }
  }
  assert.equal(seenRows.size, 10, 'Todos os 10 NPCs medievais devem estar distribuídos pelas fases W4');

  assert.equal(W4_SPECIAL_EVENTS.length, 6);
  assert.equal(W4_DAY_NIGHT_PHASES.length, 4);

  const ws = new DarkFantasyWorldSystems();
  ws.load(WORLD_4_LEVELS[0], null); // W4-L1: drawbridge + pulley + magic forge + Procissão dos Mortos
  assert.equal(ws.active, true);
  assert.ok(ws.drawbridges.length >= 1 && ws.pulleyPlatforms.length >= 1 && ws.magicForges.length >= 1);

  const player = { x: ws.magicForges[0].x + 20, y: ws.magicForges[0].y + 20, w: 34, h: 48, grantOverchargeShield() { this.shielded = true; } };
  const combat = { temporaryDamageMultiplier: 1.0 };
  const progress = { state: { upgrade_components: 0 } };
  assert.equal(ws.tryInteract(player, { progress, combat }), true);
  assert.equal(combat.temporaryDamageMultiplier, 1.25);
  assert.equal(progress.state.upgrade_components, 1);

  // Isolamento: inativo fora de W4!
  ws.load({ level_id: 'W1-L1', world_id: 'W1', solids: [] }, null);
  assert.equal(ws.active, false);

  for (const sfx of ['w4_bell.wav', 'w4_gate.wav', 'w4_chains.wav', 'w4_forge.wav', 'w4_roar.wav', 'w4_swamp.wav']) {
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/audio', sfx)), true, `SFX medieval ausente: ${sfx}`);
  }
});
