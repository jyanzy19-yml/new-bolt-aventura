#!/usr/bin/env node
// Validador estrito de esquema e contratos de Level Design (M9).
import { ALL_LEVELS } from '../src/levels/LevelRegistry.js';
import { checkLevelReachability } from '../src/levels/LevelReach.js';
import { DARK_FANTASY_PROP_RULES, validatePropPlacement } from '../src/worlds/dark_fantasy/DarkFantasyPropPlacer.js';

const errors = [];
const seenLevelIds = new Set();

for (const lvl of ALL_LEVELS) {
  const lid = lvl.level_id;
  if (seenLevelIds.has(lid)) errors.push(`ID de fase duplicado: ${lid}`);
  seenLevelIds.add(lid);

  const entityIds = new Set();
  for (const listName of ['enemies', 'checkpoints', 'items', 'secrets', 'specialPlatforms', 'lockedDoors', 'energyGates']) {
    for (const item of lvl[listName] || []) {
      if (!item?.id) continue;
      if (entityIds.has(item.id)) errors.push(`${lid}: ID duplicado em ${listName}: ${item.id}`);
      entityIds.add(item.id);
    }
  }

  const isProg = /^W[1-7]-L(?:[1-9]|1[0-1])$/.test(lid) && !lvl.boss;
  if (isProg || lid === 'W4-L12') {
    const reqCp = Math.floor((lvl.bounds?.width || 0) / 1800);
    const cps = lvl.checkpoints || [];
    if (cps.length < reqCp) {
      errors.push(`${lid}: checkpoints insuficientes (${cps.length} < ${reqCp} para largura ${lvl.bounds?.width})`);
    }
    for (const cp of cps) {
      const hasFloor = (lvl.solids || []).some(
        (s) => s.y > 0 && s.x <= cp.x + 17 && cp.x + 17 <= s.x + s.w && Math.abs(s.y - (cp.y + 54)) <= 4
      );
      if (!hasFloor) {
        errors.push(`${lid}: checkpoint ${cp.id} em (${cp.x}, ${cp.y}) não respeita contrato y = chão - 54`);
      }
    }
    const rep = checkLevelReachability(lvl);
    if (!rep.ok) {
      errors.push(`${lid}: alcançabilidade sem Dash falhou (${rep.problems.join('; ')})`);
    }
  }

  if (lvl.world_id === 'W4') {
    const anchors = [
      lvl.spawn?.x || 0,
      ...(lvl.checkpoints || []).map((c) => c.x),
      ...(lvl.items || []).filter((it) => it.kind === 'heal').map((it) => it.x),
      lvl.goalPortal?.x || lvl.bounds.width
    ].sort((a, b) => a - b);
    for (let i = 0; i < anchors.length - 1; i++) {
      const gap = anchors[i + 1] - anchors[i];
      if (gap > 2000) {
        errors.push(`${lid}: trecho de ${gap}px (> 2000px) sem checkpoint ou cura entre x=${anchors[i]} e x=${anchors[i + 1]}`);
      }
    }
    for (const pr of lvl.props || []) {
      if (!DARK_FANTASY_PROP_RULES[pr.kind]) continue;
      const res = validatePropPlacement(pr, { levelId: lid, solids: lvl.solids });
      if (!res.ok) errors.push(`${lid}: prop ${pr.kind} inválido (${res.reason})`);
    }
  }
}

if (errors.length) {
  console.error(`validate_level_schema FALHOU (${errors.length} erro(s)):`);
  for (const e of errors.slice(0, 40)) console.error(' -', e);
  process.exit(1);
}
console.log(`validate_level_schema OK — ${ALL_LEVELS.length} fases validadas (IDs únicos, checkpoints y=chão-54, densidade <=2000px, alcançabilidade sem Dash e props ancorados).`);
