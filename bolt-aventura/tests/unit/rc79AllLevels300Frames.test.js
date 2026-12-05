import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';
import { getWorldTheme } from '../../src/levels/WorldThemes.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { InputManager } from '../../src/input/InputManager.js';
import { Camera2D } from '../../src/core/Camera2D.js';
import { CanvasRenderer } from '../../src/rendering/CanvasRenderer.js';
import { EnemyEntity } from '../../src/gameplay/enemies/EnemyBase.js';
import { BossEntity } from '../../src/gameplay/enemies/BossSystem.js';
import { CombatSystem } from '../../src/gameplay/combat/CombatSystem.js';
import { ParticleSystem } from '../../src/rendering/ParticleSystem.js';
import { HazardSystem } from '../../src/gameplay/world/HazardSystem.js';
import { CheckpointSystem } from '../../src/gameplay/world/CheckpointSystem.js';
import { CollectibleSystem } from '../../src/gameplay/world/CollectibleSystem.js';
import { InteractionSystem } from '../../src/gameplay/world/InteractionSystem.js';
import { EcosystemSystem } from '../../src/gameplay/world/EcosystemSystem.js';
import { DestructibleAndChestSystem } from '../../src/gameplay/world/DestructibleAndChestSystem.js';
import { DarkFantasyWorldSystems } from '../../src/gameplay/world/DarkFantasyWorldSystems.js';
import { DarkFantasySubBossManager } from '../../src/gameplay/enemies/DarkFantasySubBossSystem.js';
import { CinematicDirector } from '../../src/rendering/CinematicDirector.js';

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

test('M2 Regressão Total: todas as 50 fases de ALL_LEVELS executam 300 quadros de update + renderWorld sem nenhuma exceção', () => {
  assert.equal(ALL_LEVELS.length, 50);
  const renderer = new CanvasRenderer({ width: 960, height: 540, getContext: makeMockCtx, style: {} });
  const input = new InputManager();

  for (const lvl of ALL_LEVELS) {
    const physics = new PhysicsWorld(lvl.bounds);
    physics.loadGeometry(lvl);
    const bolt = new BoltController(lvl.spawn.x, lvl.spawn.y);
    const camera = new Camera2D();
    camera.setBounds(lvl.bounds.width, lvl.bounds.height);
    camera.snapTo(bolt);
    const hazards = new HazardSystem(); hazards.load(lvl.hazards || []);
    const checkpoints = new CheckpointSystem(); checkpoints.load(lvl.checkpoints || [], lvl.spawn, null);
    const collectibles = new CollectibleSystem(); collectibles.load(lvl.items || [], lvl.secrets || [], []);
    const ecosystem = new EcosystemSystem(); ecosystem.load(lvl, 'low', null);
    const interactions = new InteractionSystem(); interactions.load([...(lvl.npcs || []), ...(ecosystem.ambientNpcs || [])], lvl.goalPortal);
    const destructibles = new DestructibleAndChestSystem(); destructibles.load(lvl, null, interactions.npcs);
    const w4WorldSystems = new DarkFantasyWorldSystems(); w4WorldSystems.load(lvl, null);
    const w4SubBosses = new DarkFantasySubBossManager(); w4SubBosses.load(lvl, null);
    const cinematic = new CinematicDirector();
    const combat = new CombatSystem();
    const particles = new ParticleSystem();
    const enemies = (lvl.enemies || []).map((e) => new EnemyEntity(e));
    const boss = lvl.boss ? new BossEntity(lvl.boss.id, lvl.boss.x, lvl.boss.y, lvl.boss.arena, { delayedTrigger: Boolean(lvl.boss.delayedTrigger) }) : null;
    const theme = getWorldTheme(lvl.visual_theme);

    for (let f = 0; f < 300; f++) {
      const dt = 1 / 60;
      physics.update(dt);
      bolt.update(dt, input, physics);
      camera.update(bolt, dt);
      ecosystem.update(dt, bolt, camera);
      cinematic.update(dt);
      w4WorldSystems.update(dt, bolt, {});
      w4SubBosses.update(dt, bolt, physics, combat, null);
      for (let i = 0; i < enemies.length; i++) enemies[i].update(dt, bolt, physics, combat, null);
      if (boss) boss.update(dt, bolt, physics, combat, null);
      particles.update(dt);
      renderer.renderWorld({
        theme, camera, physics, hazards, checkpoints, collectibles, interactions,
        props: lvl.props || [], ecosystem, destructibles, w4WorldSystems, w4SubBosses,
        cinematic, player: bolt, enemies, boss, combat, particles,
        cosmeticId: 'bolt_original', time: f * dt, levelId: lvl.level_id
      });
    }
  }
});
