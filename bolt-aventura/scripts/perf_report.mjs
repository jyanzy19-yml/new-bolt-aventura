#!/usr/bin/env node
// Relatório de Performance Headless (p50/p95/p99 de frame-time, heap e descarte de stageBundles) — M8.
import { performance } from 'node:perf_hooks';
import { WORLD_4_LEVELS } from '../src/levels/data/world4.js';
import { getWorldTheme } from '../src/levels/WorldThemes.js';
import { PhysicsWorld } from '../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../src/gameplay/player/BoltController.js';
import { InputManager } from '../src/input/InputManager.js';
import { Camera2D } from '../src/core/Camera2D.js';
import { CanvasRenderer } from '../src/rendering/CanvasRenderer.js';
import { EnemyEntity } from '../src/gameplay/enemies/EnemyBase.js';
import { BossEntity } from '../src/gameplay/enemies/BossSystem.js';
import { DarkFantasyWorldSystems } from '../src/gameplay/world/DarkFantasyWorldSystems.js';
import { DarkFantasySubBossManager } from '../src/gameplay/enemies/DarkFantasySubBossSystem.js';
import { AssetLoader } from '../src/core/AssetLoader.js';

function makeMockCtx() {
  const noop = () => {};
  const grad = { addColorStop: noop };
  return {
    save: noop, restore: noop, setTransform: noop, translate: noop, scale: noop, rotate: noop,
    clearRect: noop, fillRect: noop, strokeRect: noop, beginPath: noop, closePath: noop,
    moveTo: noop, lineTo: noop, arc: noop, ellipse: noop, fill: noop, stroke: noop,
    drawImage: noop, fillText: noop, strokeText: noop, quadraticCurveTo: noop, bezierCurveTo: noop,
    createLinearGradient: () => grad, createRadialGradient: () => grad,
    measureText: () => ({ width: 40 }),
    imageSmoothingEnabled: false, globalAlpha: 1, fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, font: '12px sans-serif'
  };
}

function pct(sorted, p) {
  if (!sorted.length) return 0;
  return sorted[Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * p))];
}

const largeStages = WORLD_4_LEVELS.filter((l) => l.bounds.width >= 9500);
const loader = new AssetLoader();
const renderer = new CanvasRenderer({ width: 960, height: 540, getContext: makeMockCtx, style: {} });

console.log(`=== PERF REPORT HEADLESS (Node ${process.version} · ${process.platform}/${process.arch} · Canvas Mock) ===`);
console.log('Nota: mede custo CPU JS + memória heap; não representa FPS de GPU em aparelho Android físico.');

for (const lvl of largeStages) {
  loader.stageOwnedKeys.set(lvl.level_id, new Set([`sim_${lvl.level_id}_a`, `sim_${lvl.level_id}_b`]));
  loader.cache.set(`sim_${lvl.level_id}_a`, { width: 960, height: 540 });
  loader.cache.set(`sim_${lvl.level_id}_b`, { width: 768, height: 768 });
  const evicted = loader.disposeStageCache(lvl.level_id);

  const physics = new PhysicsWorld(lvl.bounds);
  physics.loadGeometry(lvl);
  const bolt = new BoltController(lvl.spawn.x, lvl.spawn.y);
  const input = new InputManager();
  const camera = new Camera2D();
  camera.setBounds(lvl.bounds.width, lvl.bounds.height);
  const w4Sys = new DarkFantasyWorldSystems();
  w4Sys.load(lvl, null);
  const subBosses = new DarkFantasySubBossManager();
  subBosses.load(lvl, null);
  const enemies = lvl.enemies.map((e) => new EnemyEntity(e));
  const boss = lvl.boss ? new BossEntity(lvl.boss.id, lvl.boss.x, lvl.boss.y, lvl.boss.arena, { delayedTrigger: Boolean(lvl.boss.delayedTrigger) }) : null;
  const theme = getWorldTheme(lvl.visual_theme);

  const times = [];
  const memBefore = process.memoryUsage().heapUsed;
  for (let f = 0; f < 180; f++) {
    const t0 = performance.now();
    physics.update(1 / 60);
    bolt.update(1 / 60, input, physics);
    camera.update(bolt, 1 / 60);
    w4Sys.update(1 / 60, bolt, {});
    renderer.renderWorld({
      theme, camera, physics, props: lvl.props, w4WorldSystems: w4Sys, w4SubBosses: subBosses,
      player: bolt, enemies, boss, cosmeticId: 'bolt_original', time: f / 60, levelId: lvl.level_id
    });
    times.push(performance.now() - t0);
  }
  const memAfter = process.memoryUsage().heapUsed;
  times.sort((a, b) => a - b);
  console.log(
    `  ${lvl.level_id.padEnd(6)} (${lvl.bounds.width}x${lvl.bounds.height}) | ` +
    `p50=${pct(times, 0.50).toFixed(2)}ms p95=${pct(times, 0.95).toFixed(2)}ms p99=${pct(times, 0.99).toFixed(2)}ms | ` +
    `heapDelta=${((memAfter - memBefore) / (1024 * 1024)).toFixed(2)} MiB | stageCacheEvicted=${evicted}`
  );
}
