import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { WORLD_4_LEVELS } from '../../src/levels/data/world4.js';
import { EcosystemSystem } from '../../src/gameplay/world/EcosystemSystem.js';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';
import { BossEntity } from '../../src/gameplay/enemies/BossSystem.js';
import { drawBossCharacter } from '../../src/rendering/CharacterArt.js';

const ROOT = process.cwd();

test('RC80 Definitivo: 36/36 arquétipos de Dark Fantasy têm folha 8x8 individual, incluindo Dragão Wyvern em Drakoria', () => {
  const w4Archs = Object.values(ENEMY_ARCHETYPES).filter((e) => e.world === 'W4');
  assert.equal(w4Archs.length, 36);
  assert.ok(ENEMY_ARCHETYPES.w4_drakorian_wyvern);
  const dirs = fs.readdirSync(path.join(ROOT, 'assets/dark_fantasy/creatures'), { withFileTypes: true }).filter((d) => d.isDirectory());
  assert.equal(dirs.length, 36);
  assert.ok(WORLD_4_LEVELS[10].enemies.some((e) => e.archetypeId === 'w4_drakorian_wyvern'));
});

test('RC80 Definitivo: MALAKOR possui folha 32-frames + atlas e renderiza com VFX de Onda do Eclipse', () => {
  const sheetPath = path.join(ROOT, 'assets/dark_fantasy/bosses/malakor/sheet_32f.png');
  const atlasPath = path.join(ROOT, 'assets/dark_fantasy/bosses/malakor/anim_atlas.json');
  assert.equal(fs.existsSync(sheetPath), true);
  assert.equal(fs.existsSync(atlasPath), true);
  const atlas = JSON.parse(fs.readFileSync(atlasPath, 'utf8'));
  assert.equal(atlas.totalFrames, 32);

  const boss = new BossEntity('boss_w4_guardian', 800, 400, { minX: 100, maxX: 1100, floorY: 500 });
  boss.state = 'attack';
  if (boss.animator) boss.animator.state = 'attack';
  let draws = 0;
  const noop = () => {};
  const ctx = { save: noop, restore: noop, translate: noop, rotate: noop, scale: noop, beginPath: noop, arc: noop, stroke: noop, fill: noop, fillRect: noop, fillText: noop, drawImage() { draws++; }, globalAlpha: 1, strokeStyle: '', fillStyle: '', lineWidth: 1, textAlign: 'center', font: '' };
  const assets = {
    get: (k) => {
      if (k === 'df_boss_malakor_32') return { width: 1536, height: 768 };
      if (k === 'df_boss_malakor_32_atlas') return atlas;
      if (k === 'w4_spell_vfx_12x4') return { width: 1152, height: 384 };
      return null;
    }
  };
  drawBossCharacter(ctx, boss, assets, {});
  assert.equal(draws, 2, 'MALAKOR em ataque deve desenhar a folha 32f + VFX Onda do Eclipse');
});

test('RC80 Definitivo: 12 NPCs exclusivos dos reinos (0 NPCs PROVISIONAL) e 100% dos novos props animados ancorados', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/npcs/w4_kingdom_npcs_12x12.png')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/interactive/w4_mechanisms_anim_12x4.png')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/props/interactive/w4_env_scenery_anim_12x4.png')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/dark_fantasy/vfx/w4_spell_vfx_12x4.png')), true);

  for (const lvl of WORLD_4_LEVELS) {
    for (const npc of lvl.npcs || []) {
      assert.notEqual(npc.status, 'PROVISIONAL', `${lvl.level_id}: NPC provisório encontrado (${npc.name})`);
    }
    const eco = new EcosystemSystem();
    eco.load(lvl, 'high', null);
    if (!lvl.boss) assert.ok(eco.ambientNpcs.some((n) => typeof n.kingdomNpcRow === 'number'), `${lvl.level_id}: NPC exclusivo do reino ausente`);

    for (const pr of lvl.props || []) {
      if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
      const res = validatePropPlacement(pr, { levelId: lvl.level_id, solids: lvl.solids });
      assert.equal(res.ok, true, `${lvl.level_id}: prop ${pr.kind} inválido (${res.reason})`);
    }
  }
});
