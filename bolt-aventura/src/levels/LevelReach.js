// Verificador de alcançabilidade de fases, baseado na física REAL do Bolt (BalanceConfig).
// Usado pelo "arquiteto de fases" (scripts/level-architect.mjs) e por tests/unit/levelReachability.test.js.
// Modelo conservador: salto simples + salto duplo, SEM Dash (o Dash é bônus, nunca requisito).
import { BALANCE_CONFIG } from '../config/BalanceConfig.js';

const P = BALANCE_CONFIG.player;
const DT = 1 / 240;

/**
 * Distância horizontal máxima (centro do Bolt) para pousar numa plataforma cujo topo está `dyUp` px ACIMA
 * (negativo = abaixo) do ponto de decolagem. `launch` = velocidade vertical inicial (pad de bounce).
 * Retorna -Infinity se a altura é inalcançável.
 */
export function maxJumpReach(dyUp, { double = true, launch = P.jumpSpeed } = {}) {
  const t2List = double ? [] : [null];
  if (double) for (let t = 0.04; t <= 1.2; t += 0.02) t2List.push(t);
  let best = -Infinity;
  for (const t2 of t2List) {
    let x = 0;
    let y = 0;
    let vy = launch;
    let t = 0;
    let used2 = false;
    while (t < 3.5) {
      if (t2 !== null && !used2 && t >= t2) { vy = Math.max(vy, P.doubleJumpSpeed); used2 = true; }
      vy -= P.gravity * DT;
      const ny = y + vy * DT;
      x += P.maxRunSpeed * DT;
      if (vy < 0 && y >= dyUp && ny < dyUp) { best = Math.max(best, x); break; }
      y = ny;
      t += DT;
    }
  }
  return best;
}

const cache = new Map();
function reachCached(dyUp, double, launch) {
  const k = `${Math.round(dyUp / 2)}|${double ? 1 : 0}|${launch}`;
  if (!cache.has(k)) cache.set(k, maxJumpReach(Math.round(dyUp / 2) * 2, { double, launch }));
  return cache.get(k);
}

// Fatores de conforto: o jogador nunca precisa de precisão de pixel.
export const COMFORT = Object.freeze({ single: 0.86, double: 0.72, edgeBonus: 16 });

/** Maior vão (borda-a-borda) confortável para subir/descer `dyUp` px. */
export function comfortableGap(dyUp, { double = true, launch = P.jumpSpeed } = {}) {
  const r = reachCached(dyUp, double, launch);
  if (!Number.isFinite(r)) return -Infinity;
  return r * (double ? COMFORT.double : COMFORT.single) + COMFORT.edgeBonus;
}

/** Converte os dados da fase em nós de plataforma (topo + extensão em x). */
export function buildPlatformNodes(level) {
  const nodes = [];
  for (const s of level.solids || []) {
    if (s.y <= 0 || s.w <= 24 && s.h >= level.bounds.height - 40 && s.x < 40) continue; // paredes/teto
    if (s.y <= 0) continue;
    nodes.push({ kind: 'solid', x1: s.x, x2: s.x + s.w, top: s.y });
  }
  for (const o of level.oneWay || []) nodes.push({ kind: 'oneway', x1: o.x, x2: o.x + o.w, top: o.y });
  for (const m of level.moving || []) {
    // Extremos do trajeto; o jogador pode esperar a plataforma chegar.
    nodes.push({ kind: 'moving', x1: m.x, x2: m.x + m.w, top: m.y });
    nodes.push({ kind: 'moving', x1: m.x + (m.rangeX || 0), x2: m.x + (m.rangeX || 0) + m.w, top: m.y + (m.rangeY || 0) });
  }
  for (const sp of level.specialPlatforms || []) {
    nodes.push({ kind: sp.kind, x1: sp.x, x2: sp.x + sp.w, top: sp.y, launch: sp.kind === 'bounce' ? (sp.launchSpeed || 700) : undefined });
  }
  return nodes;
}

export function canTraverse(a, b) {
  const gap = Math.max(0, b.x1 - a.x2, a.x1 - b.x2);
  const dyUp = a.top - b.top; // >0: b está acima
  if (a === b) return false;
  const launch = a.launch || P.jumpSpeed;
  if (gap === 0) {
    // Sobreposição horizontal: só altura. Subida exige salto (simples/duplo); descida é queda livre.
    if (dyUp <= 0) return true;
    const h = Number.isFinite(reachCached(dyUp, true, launch)) ? true : false;
    return h && dyUp <= (launch * launch) / (2 * P.gravity) + 70; // altura máxima segura (salto duplo conservador)
  }
  const g = comfortableGap(dyUp, { double: true, launch });
  return Number.isFinite(g) && gap <= g;
}

function nodeUnder(nodes, x, y) {
  let best = null;
  for (const n of nodes) {
    if (x >= n.x1 - 4 && x <= n.x2 + 4 && n.top >= y - 6) {
      if (!best || n.top < best.top) best = n;
    }
  }
  return best;
}

function reachableFrom(nodes, start) {
  const seen = new Set([start]);
  const q = [start];
  while (q.length) {
    const a = q.pop();
    for (const b of nodes) {
      if (!seen.has(b) && canTraverse(a, b)) { seen.add(b); q.push(b); }
    }
  }
  return seen;
}

/** Valida: spawn→portal, spawn→chaves, cada checkpoint→portal. */
export function checkLevelReachability(level) {
  const nodes = buildPlatformNodes(level);
  const problems = [];
  const spawnNode = nodeUnder(nodes, level.spawn.x + P.width * 0.5, level.spawn.y + P.height);
  if (!spawnNode) return { ok: false, problems: ['spawn sem plataforma abaixo'], nodes };
  const reach = reachableFrom(nodes, spawnNode);
  const goal = level.goalPortal && nodeUnder(nodes, level.goalPortal.x + 23, level.goalPortal.y + 60);
  if (level.goalPortal && !goal) problems.push('portal sem plataforma abaixo');
  if (goal && !reach.has(goal)) problems.push(`portal inalcançável a partir do spawn (${Math.round(goal.x1)}-${Math.round(goal.x2)} @${goal.top})`);
  for (const it of level.items || []) {
    if (it.kind !== 'key' && it.kind !== 'shield' && it.kind !== 'heal') continue;
    const n = nodeUnder(nodes, it.x, it.y);
    if (!n || !reach.has(n)) problems.push(`item ${it.id} inalcançável`);
  }
  for (const sec of level.secrets || []) {
    const n = nodeUnder(nodes, sec.x, sec.y);
    if (!n || !reach.has(n)) problems.push(`segredo ${sec.id} inalcançável`);
  }
  for (const cp of level.checkpoints || []) {
    const n = nodeUnder(nodes, cp.x + 17, cp.y + 54);
    if (!n) { problems.push(`checkpoint ${cp.id} sem plataforma`); continue; }
    if (!reach.has(n)) problems.push(`checkpoint ${cp.id} inalcançável`);
    if (goal && !reachableFrom(nodes, n).has(goal)) problems.push(`após respawn em ${cp.id} o portal fica inalcançável (softlock)`);
  }
  return { ok: problems.length === 0, problems, nodes };
}

/** Rota mais curta (em nº de saltos) spawn → portal, como lista de nós; null se inalcançável. */
export function findRoute(level, point = null) {
  const nodes = buildPlatformNodes(level);
  const start = nodeUnder(nodes, level.spawn.x + P.width * 0.5, level.spawn.y + P.height);
  const goal = point ? nodeUnder(nodes, point.x, point.y) : (level.goalPortal && nodeUnder(nodes, level.goalPortal.x + 23, level.goalPortal.y + 60));
  if (!start || !goal) return null;
  const parent = new Map([[start, null]]);
  const q = [start];
  while (q.length) {
    const a = q.shift();
    if (a === goal) break;
    for (const b of nodes) if (!parent.has(b) && canTraverse(a, b)) { parent.set(b, a); q.push(b); }
  }
  if (!parent.has(goal)) return null;
  const route = [];
  for (let n = goal; n; n = parent.get(n)) route.unshift(n);
  return route;
}
