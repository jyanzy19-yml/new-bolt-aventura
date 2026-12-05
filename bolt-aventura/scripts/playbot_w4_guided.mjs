#!/usr/bin/env node
// Playtest guiado headless das 12 fases do Universo 4 (Dark Fantasy) até despertar MALAKOR (M6).
import { WORLD_4_LEVELS } from '../src/levels/data/world4.js';
import { checkLevelReachability, findRoute } from '../src/levels/LevelReach.js';
import { BossEntity } from '../src/gameplay/enemies/BossSystem.js';
import { BALANCE_CONFIG } from '../src/config/BalanceConfig.js';

const P = BALANCE_CONFIG.player;
const failures = [];
const rows = [];

for (const lvl of WORLD_4_LEVELS) {
  const rep = checkLevelReachability(lvl);
  if (!rep.ok) failures.push(`${lvl.level_id}: ${rep.problems.join('; ')}`);
  const route = findRoute(lvl, null);
  if (!route) failures.push(`${lvl.level_id}: sem rota spawn -> portal`);

  for (const cp of lvl.checkpoints || []) {
    const rCp = findRoute(lvl, { x: cp.x + 17, y: cp.y + 54 });
    if (!rCp) failures.push(`${lvl.level_id}: checkpoint ${cp.id} sem rota`);
  }

  const anchors = [
    lvl.spawn.x,
    ...(lvl.checkpoints || []).map((c) => c.x),
    ...(lvl.items || []).filter((i) => i.kind === 'heal').map((i) => i.x),
    lvl.goalPortal.x
  ].sort((a, b) => a - b);
  let maxGap = 0;
  for (let i = 0; i < anchors.length - 1; i++) maxGap = Math.max(maxGap, anchors[i + 1] - anchors[i]);
  if (maxGap > 2000) failures.push(`${lvl.level_id}: trecho ${maxGap}px > 2000px sem checkpoint/cura`);

  const estSec = Math.round((lvl.goalPortal.x - lvl.spawn.x) / (P.maxRunSpeed * 0.72));
  let bossInfo = '—';
  if (lvl.boss) {
    const boss = new BossEntity(lvl.boss.id, lvl.boss.x, lvl.boss.y, lvl.boss.arena, { delayedTrigger: Boolean(lvl.boss.delayedTrigger) });
    if (lvl.boss.delayedTrigger) {
      if (!boss.dormant || boss.state !== 'dormant') failures.push(`${lvl.level_id}: MALAKOR deveria iniciar dormente`);
      boss.awaken();
      if (boss.dormant || boss.state !== 'intro') failures.push(`${lvl.level_id}: MALAKOR não despertou`);
    }
    const fakeCombat = { spawnProjectile() {} };
    const fakePlayer = { x: lvl.boss.x - 160, y: lvl.boss.y, w: 34, h: 48 };
    let teleDur = 0;
    for (let f = 0; f < 240; f++) {
      boss.update(1 / 60, fakePlayer, fakeCombat, null);
      if (boss.state === 'telegraph') { teleDur = boss.stateTimer; break; }
    }
    if (teleDur < 0.5) failures.push(`${lvl.level_id}: telegrafia (${teleDur.toFixed(2)}s) < 0.50s`);
    bossInfo = `${lvl.boss.id} (delayed=${Boolean(lvl.boss.delayedTrigger)}, telegraph=${teleDur.toFixed(2)}s)`;
  }
  rows.push(`${lvl.level_id.padEnd(6)} | saltos=${String(route ? route.length - 1 : 0).padEnd(3)} | est=${String(estSec).padEnd(3)}s / par=${String(lvl.par_time_sec).padEnd(3)}s | maxGap=${String(maxGap).padEnd(4)}px | boss=${bossInfo}`);
}

console.log('=== PLAYBOT GUIADO W4 (12 FASES + MALAKOR) ===');
for (const r of rows) console.log(' ', r);
if (failures.length) {
  console.error(`playbot_w4_guided FALHOU (${failures.length}):`);
  for (const f of failures) console.error(' -', f);
  process.exit(1);
}
console.log('playbot_w4_guided OK — todas as 12 fases de W4 percorrem spawn -> checkpoints -> portal e despertam MALAKOR.');
