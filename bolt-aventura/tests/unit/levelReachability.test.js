import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';
import { checkLevelReachability, findRoute } from '../../src/levels/LevelReach.js';
import { InputManager } from '../../src/input/InputManager.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { ACTIONS } from '../../src/core/constants.js';

const PROGRESSION = ALL_LEVELS.filter((l) => /^W[1-7]-L(?:[1-9]|1[0-1])$/.test(l.level_id) && !l.boss);

test('41 fases de progressão: spawn→portal, chaves, itens, segredos e respawn de cada checkpoint são alcançáveis (sem softlock)', () => {
  assert.equal(PROGRESSION.length, 41);
  for (const lvl of PROGRESSION) {
    const rep = checkLevelReachability(lvl);
    assert.deepEqual(rep.problems, [], `${lvl.level_id}: ${rep.problems.join('; ')}`);
  }
});

test('Level design: nenhuma fase de progressão repete o molde de outra e todas têm verticalidade e checkpoints suficientes', () => {
  const sigs = new Set();
  for (const lvl of PROGRESSION) {
    const grounds = lvl.solids.filter((s) => s.y > 0 && s.w > 40);
    const tops = grounds.map((s) => s.y);
    const sig = grounds.map((s) => `${s.w}@${s.y}`).join('|');
    assert.ok(!sigs.has(sig), `${lvl.level_id} duplica layout de outra fase`);
    sigs.add(sig);
    assert.ok(lvl.checkpoints.length >= 2, `${lvl.level_id} precisa de ao menos 2 checkpoints`);
    assert.ok(lvl.checkpoints.length >= Math.floor(lvl.bounds.width / 1800), `${lvl.level_id}: checkpoints escassos para ${lvl.bounds.width}px`);
    const verticalSpan = Math.max(...tops) - Math.min(...tops, ...lvl.oneWay.map((o) => o.y));
    assert.ok(verticalSpan >= 150, `${lvl.level_id}: verticalidade insuficiente (${verticalSpan}px)`);
    assert.ok(lvl.oneWay.length >= 3, `${lvl.level_id}: precisa de rotas elevadas`);
    assert.ok(lvl.enemies.length >= 2, `${lvl.level_id}: inimigos insuficientes`);
  }
});

const DT = 1 / 60;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function makeWorld(a, b, phaseOffset = 0) {
  const world = new PhysicsWorld({ width: 40000, height: 3200 });
  const solids = [], oneWay = [], moving = [], specialPlatforms = [];
  for (const n of [a, b]) {
    const w = Math.max(24, n.x2 - n.x1);
    if (n.kind === 'solid') solids.push({ x: n.x1, y: n.top, w, h: 800 });
    else if (n.kind === 'bounce') specialPlatforms.push({ id: `sp_${n.x1}_${n.top}`, kind: 'bounce', x: n.x1, y: n.top, w, h: 16, launchSpeed: n.launch || 700 });
    else if (n.kind === 'moving') moving.push({ x: n.x1, y: n.top, w, h: 16, rangeX: 0, rangeY: 0, speed: 1, phase: phaseOffset });
    else oneWay.push({ x: n.x1, y: n.top, w, h: 14 });
  }
  world.loadGeometry({ solids, oneWay, moving, specialPlatforms });
  return world;
}

function attempt(a, b, startCx, dir, takeoffCx, doubleAt) {
  const world = makeWorld(a, b);
  const input = new InputManager();
  const bolt = new BoltController(startCx - 17, a.top - 48 - 1);
  const press = (act, on) => input.setSourceAction('touch', act, on);

  const isBounceStart = a.kind === 'bounce';
  let bounced = false;
  if (!isBounceStart) {
    for (let i = 0; i < 8; i++) { world.update(DT); bolt.update(DT, input, world); }
    if (!bolt.onGround) return false;
  }

  let jumped = false, jumpFrame = -1;
  press(dir > 0 ? ACTIONS.RIGHT : ACTIONS.LEFT, dir !== 0);
  for (let f = 0; f < 420; f++) {
    world.update(DT);
    const cx = bolt.x + bolt.w / 2;
    let held = false;
    if (isBounceStart && !bounced && bolt.vy < -550) { bounced = true; jumped = true; jumpFrame = f; }
    if (!isBounceStart && !jumped && takeoffCx !== null && (dir >= 0 ? cx >= takeoffCx : cx <= takeoffCx)) { jumped = true; jumpFrame = f; }
    if (jumped) {
      const k = f - jumpFrame;
      if (isBounceStart) { if (doubleAt !== null && doubleAt > 0) held = k >= doubleAt && k < doubleAt + 24; }
      else if (doubleAt === null) held = k < 40;
      else if (doubleAt < 0) held = k < -doubleAt;
      else if (k < doubleAt - 1) held = true;
      else if (k === doubleAt - 1) held = false;
      else held = k < doubleAt + 30;
    }
    press(ACTIONS.JUMP, held);
    bolt.update(DT, input, world);
    input.endFrame();
    const landedOnTarget =
      (b.kind === 'bounce' ? (bolt.vy < -550 && Math.abs(bolt.y + bolt.h - b.top) < 24) : (bolt.onGround && Math.abs(bolt.y + bolt.h - b.top) < 4)) &&
      (bolt.x + bolt.w / 2) >= b.x1 - 4 && (bolt.x + bolt.w / 2) <= b.x2 + 4;
    if (jumped && f > jumpFrame + 2 && landedOnTarget) return true;
    if (bolt.y > 2900) return false;
  }
  return false;
}

function edgeWorks(a, b) {
  const dir = (b.x1 + b.x2) / 2 >= (a.x1 + a.x2) / 2 ? 1 : -1;
  const gap = Math.max(0, b.x1 - a.x2, a.x1 - b.x2);
  const edge = dir > 0 ? a.x2 : a.x1;
  const doubles = [null, -14, -9, -5, 12, 18, 24, 30, 36, 44];
  if (gap > 0) {
    for (const off of [4, 14, 26]) for (const run of [90, 200]) {
      const startCx = clamp(edge - dir * run, a.x1 + 12, a.x2 - 12);
      for (const d2 of doubles) if (attempt(a, b, startCx, dir, edge - dir * off + dir * 6, d2)) return true;
    }
    if (b.top >= a.top) for (const run of [90, 200]) if (attempt(a, b, clamp(edge - dir * run, a.x1 + 12, a.x2 - 12), dir, null, null)) return true;
    return false;
  }
  if (b.top >= a.top) return true;
  for (const sx of [b.x1 + 24, (b.x1 + b.x2) / 2, b.x2 - 24]) {
    const startCx = clamp(sx, a.x1 + 12, a.x2 - 12);
    for (const d2 of doubles) { if (attempt(a, b, startCx, 0, startCx, d2)) return true; if (attempt(a, b, startCx, dir, startCx, d2)) return true; }
  }
  return false;
}

test('M4 Física real completa: cada salto (incluindo bounce pads e plataformas moving) nas 41 fases é executável sem Dash', () => {
  const failures = [];
  let edges = 0;
  for (const lvl of PROGRESSION) {
    const targets = [
      null,
      ...lvl.items.filter((i) => i.kind === 'key' || i.kind === 'shield').map((i) => ({ x: i.x, y: i.y })),
      ...lvl.secrets.map((s) => ({ x: s.x, y: s.y }))
    ];
    const seen = new Set();
    for (const t of targets) {
      const route = findRoute(lvl, t);
      assert.ok(route, `${lvl.level_id}: sem rota`);
      for (let i = 0; i < route.length - 1; i++) {
        const a = route[i], b = route[i + 1];
        const key = `${a.kind}|${a.x1}|${a.top}>${b.kind}|${b.x1}|${b.top}`;
        if (seen.has(key)) continue;
        seen.add(key);
        edges++;
        if (!edgeWorks(a, b)) failures.push(`${lvl.level_id}: ${a.kind}[${Math.round(a.x1)}-${Math.round(a.x2)}@${a.top}] → ${b.kind}[${Math.round(b.x1)}-${Math.round(b.x2)}@${b.top}]`);
      }
    }
  }
  assert.ok(edges > 350, `rota com poucos saltos (${edges})`);
  assert.deepEqual(failures, [], `Saltos não executáveis na física real:
${failures.join('\n')}`);
});
