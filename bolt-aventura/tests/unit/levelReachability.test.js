import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_LEVELS } from '../../src/levels/LevelRegistry.js';
import { checkLevelReachability, findRoute } from '../../src/levels/LevelReach.js';
import { InputManager } from '../../src/input/InputManager.js';
import { PhysicsWorld } from '../../src/gameplay/physics/PhysicsWorld.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { ACTIONS } from '../../src/core/constants.js';

const PROGRESSION = ALL_LEVELS.filter((l) => /^W\d-L[1-5]$/.test(l.level_id) || /^W4-L[6-8]$/.test(l.level_id));

test('38 fases de progressão (W1–W7 L1–L5 + W4-L6..L8): spawn→portal, chaves, itens, segredos e respawn de cada checkpoint são alcançáveis (sem softlock)', () => {
  assert.equal(PROGRESSION.length, 38);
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

// ---- Prova com a FÍSICA REAL (BoltController + PhysicsWorld), sem Dash ----
const DT = 1 / 60;
function makeWorld(a, b) {
  const world = new PhysicsWorld({ width: 40000, height: 3000 });
  const solids = []; const oneWay = [];
  for (const n of [a, b]) (n.kind === 'solid' ? solids : oneWay).push({ x: n.x1, y: n.top, w: n.x2 - n.x1, h: n.kind === 'solid' ? 800 : 14 });
  world.loadGeometry({ solids, oneWay });
  return world;
}
function attempt(a, b, startCx, dir, takeoffCx, doubleAt) {
  const world = makeWorld(a, b);
  const input = new InputManager();
  const bolt = new BoltController(startCx - 17, a.top - 48 - 1);
  const press = (act, on) => input.setSourceAction('touch', act, on);
  for (let i = 0; i < 8; i++) bolt.update(DT, input, world);
  if (!bolt.onGround) return false;
  let jumped = false; let jumpFrame = -1;
  press(dir > 0 ? ACTIONS.RIGHT : ACTIONS.LEFT, dir !== 0);
  for (let f = 0; f < 420; f++) {
    const cx = bolt.x + bolt.w / 2;
    let held = false;
    if (!jumped && takeoffCx !== null && (dir >= 0 ? cx >= takeoffCx : cx <= takeoffCx)) { jumped = true; jumpFrame = f; }
    if (jumped) {
      // Jogador real SEGURA o botão até o ápice (soltar cedo aciona o "corte de salto"); o 2º salto é um toque novo.
      const k = f - jumpFrame;
      if (doubleAt === null) held = k < 40;
      else if (doubleAt < 0) held = k < -doubleAt; // toque curto: soltar cedo = pulinho (variableJumpCut)
      else if (k < doubleAt - 1) held = true;
      else if (k === doubleAt - 1) held = false;
      else held = k < doubleAt + 30;
    }
    press(ACTIONS.JUMP, held);
    bolt.update(DT, input, world);
    input.endFrame();
    if (jumped && f > jumpFrame && bolt.onGround) {
      const c = bolt.x + bolt.w / 2;
      return c >= b.x1 && c <= b.x2 && Math.abs(bolt.y + bolt.h - b.top) < 2;
    }
    if (bolt.y > 2500) return false;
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
      const startCx = clamp(edge - dir * run, a.x1 + 16, a.x2 - 16);
      for (const d2 of doubles) if (attempt(a, b, startCx, dir, edge - dir * off + dir * 6, d2)) return true;
    }
    // descida: simplesmente caminhar para fora da borda
    if (b.top >= a.top) for (const run of [90, 200]) if (attempt(a, b, clamp(edge - dir * run, a.x1 + 16, a.x2 - 16), dir, null, null)) return true;
    return false;
  }
  if (b.top >= a.top) return true; // queda direta
  for (const sx of [b.x1 + 24, (b.x1 + b.x2) / 2, b.x2 - 24]) {
    const startCx = clamp(sx, a.x1 + 16, a.x2 - 16);
    for (const d2 of doubles) { if (attempt(a, b, startCx, 0, startCx, d2)) return true; if (attempt(a, b, startCx, dir, startCx, d2)) return true; }
  }
  return false;
}
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

test('Física real: cada salto da rota spawn→portal de cada fase de progressão é executável (salto/salto duplo, sem Dash)', () => {
  const failures = [];
  let edges = 0;
  for (const lvl of PROGRESSION) {
    // alvos: portal + chave/escudo/segredo (rotas altas)
    const targets = [null, ...lvl.items.filter((i) => i.kind === 'key' || i.kind === 'shield').map((i) => ({ x: i.x, y: i.y })), ...lvl.secrets.map((s) => ({ x: s.x, y: s.y }))];
    const seen = new Set();
    for (const t of targets) {
      const route = findRoute(lvl, t);
      assert.ok(route, `${lvl.level_id}: sem rota`);
      for (let i = 0; i < route.length - 1; i++) {
        const a = route[i], b = route[i + 1];
        const key = `${a.x1}|${a.top}>${b.x1}|${b.top}`;
        if (seen.has(key)) continue;
        seen.add(key);
        // Pads de bounce (velocidade de lançamento) e plataformas móveis são validados pelo modelo estático (LevelReach, `launch`/rangeX/rangeY);
        // este teste simula só salto/salto duplo a partir de plataformas fixas.
        if (a.kind === 'bounce' || a.kind === 'moving' || b.kind === 'moving') continue;
        edges++;
        if (!edgeWorks(a, b)) failures.push(`${lvl.level_id}: ${a.kind}[${Math.round(a.x1)}-${Math.round(a.x2)}@${a.top}] → ${b.kind}[${Math.round(b.x1)}-${Math.round(b.x2)}@${b.top}]`);
      }
    }
  }
  assert.ok(edges > 300, `rota com poucos saltos (${edges})`);
  assert.deepEqual(failures, [], `Saltos não executáveis na física real:\n${failures.join('\n')}`);
});
