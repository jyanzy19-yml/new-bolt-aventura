#!/usr/bin/env node
// ARQUITETO DE FASES — BOLT · AVENTURA
// Regenera a geometria/conteúdo das 35 fases de progressão (L1–L5 × 7 mundos) a partir de uma biblioteca de
// segmentos de level design (verticalidade, rotas alta/baixa, pilares, ponte móvel, arenas, kits por mundo…).
// Determinístico (seed = level_id), idempotente (usa scripts/data/level-blueprint.json + textos/narrativa atuais)
// e VALIDADO com a física real do Bolt (src/levels/LevelReach.js). Fases de chefe (L6), tutorial e final: intactos.
//
// Uso:  node scripts/level-architect.mjs            (reescreve src/levels/data/world1..7.js)
//       node scripts/level-architect.mjs --dry      (só valida e imprime resumo)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CAMPAIGN_WORLDS } from '../src/levels/LevelRegistry.js';
import { ENEMY_ARCHETYPES } from '../src/gameplay/enemies/EnemyArchetypes.js';
import { comfortableGap, checkLevelReachability } from '../src/levels/LevelReach.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BP = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/data/level-blueprint.json'), 'utf8'));
const DRY = process.argv.includes('--dry');
const FORCE_LEGACY = process.argv.includes('--force-legacy-h620');
if (!DRY && !FORCE_LEGACY) {
  console.warn('[BOLT Level Architect Guard] As 42 fases atuais (src/levels/data/world1..7.js) utilizam a arquitetura evoluída H=880 (rotas diagonais, torres, câmaras subterrâneas, 70 segredos e arenas multi-nível).');
  console.warn('Para evitar sobrescrita acidental com o molde legado H=620, nenhuma fase foi modificada.');
  console.warn('Use `--dry` para inspeção ou passe explicitamente `--force-legacy-h620` apenas se desejar regredir ao molde antigo.');
  process.exit(0);
}
const H = 620;
const GY_MIN = 340;
const GY_MAX = 500;

// ---------- utilidades ----------
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function mulberry32(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const R = Math.round;

class Builder {
  constructor(old, bp, rng) {
    this.old = old; this.bp = bp; this.rng = rng;
    this.solids = []; this.oneWay = []; this.moving = []; this.sp = []; this.hazards = []; this.gates = [];
    this.items = []; this.crystalN = 0; this.forks = []; this.spots = []; this.cpSpots = []; this.cx = 0; this.gy = 460;
    this.tag = old.level_id.replace(/-/g, '_');
    const m = /^W(\d)-L(\d)$/.exec(old.level_id);
    this.W = +m[1]; this.L = +m[2];
    this.d = clamp(0.55 * ((this.L - 1) / 4) + 0.45 * ((this.W - 1) / 6), 0, 1); // dificuldade 0..1
  }
  r(a, b) { return a + this.rng() * (b - a); }
  ri(a, b) { return Math.floor(this.r(a, b + 1)); }
  pick(arr) { return arr[Math.floor(this.rng() * arr.length)]; }
  ground(x, w, y, { spot = true, cp = true } = {}) {
    this.solids.push({ x: R(x), y: R(y), w: R(w), h: H - R(y) });
    if (spot) this.spots.push({ x1: R(x), x2: R(x + w), top: R(y) });
    if (cp && w >= 160) this.cpSpots.push({ x1: R(x), x2: R(x + w), top: R(y) });
  }
  pit(x, w) { (this.airPts = this.airPts || []).push({ x: R(x + w / 2), top: R(this.gy) }); this.hazards.push({ x: R(x), y: 556, w: R(w), h: 64, kind: 'plasma', damage: 24 }); }
  spikes(x, w, top) { this.hazards.push({ x: R(x), y: R(top - 16), w: R(w), h: 16, kind: 'spikes', damage: 14 }); }
  crystal(x, y) { this.items.push({ id: `cryst_${this.tag}_${++this.crystalN}`, kind: 'crystal', x: R(x), y: R(y), value: 1 }); }
  arc(x1, x2, baseY, n = 3, lift = 46) { for (let i = 0; i < n; i++) { const t = n === 1 ? 0.5 : i / (n - 1); this.crystal(lerp(x1, x2, t), baseY - Math.sin(t * Math.PI) * lift); } }
  // maior vão confortável com hardness 0..1 (0 = só salto simples, 1 = salto duplo)
  gapFor(dyUp, hardness) {
    const single = comfortableGap(dyUp, { double: false });
    const dbl = comfortableGap(dyUp, { double: true });
    const s = Number.isFinite(single) ? single : dbl * 0.55;
    const maxG = Math.min(214, lerp(s * 0.85, Math.min(dbl * 0.86, s * 1.45), hardness)); // política do projeto: vão sem assistência ≤ 220
    return clamp(R(lerp(104, maxG, Math.pow(this.rng(), 0.7))), 100, R(maxG));
  }
  nextTop(dyWanted) { // aplica dy (positivo = sobe) respeitando limites de altura
    let top = this.gy - dyWanted;
    if (top < GY_MIN) top = GY_MIN + this.ri(0, 20);
    if (top > GY_MAX) top = GY_MAX - this.ri(0, 20);
    return R(top);
  }
  bias() { return this.gy > 430 ? 1 : this.gy < 390 ? -1 : (this.rng() < 0.5 ? 1 : -1); } // +1 prefere subir
}

// ---------- biblioteca de segmentos ----------
const SEG = {
  flat(B) {
    const len = B.ri(300, 520);
    B.ground(B.cx, len, B.gy);
    if (B.rng() < 0.6) B.arc(B.cx + 60, B.cx + len - 60, B.gy - 40, 4, 0);
    B.cx += len;
  },
  steps(B) {
    const n = B.ri(2, 4); const dir = B.bias();
    for (let i = 0; i < n; i++) {
      const w = B.ri(150, 220);
      const rise = dir > 0 ? B.ri(36, 62) : B.ri(40, 96);
      const top = B.nextTop(dir * rise);
      B.ground(B.cx, w, top);
      B.crystal(B.cx + w / 2, top - 48);
      B.cx += w; B.gy = top;
    }
  },
  hill(B) { // sobe em degraus, platô com inimigo/cristais, desce em degraus maiores
    const up = B.ri(2, 3), down = B.ri(2, 3);
    if (B.gy - up * 62 < GY_MIN + 10) { SEG.steps(B); return; }
    for (let i = 0; i < up; i++) { const w = B.ri(130, 190), top = B.gy - B.ri(40, 62); B.ground(B.cx, w, top, { cp: false }); B.cx += w; B.gy = top; }
    const pw = B.ri(240, 360); B.ground(B.cx, pw, B.gy); B.arc(B.cx + 50, B.cx + pw - 50, B.gy - 44, 4, 0); B.cx += pw;
    for (let i = 0; i < down; i++) { const w = B.ri(130, 190), top = Math.min(GY_MAX, B.gy + B.ri(52, 96)); B.ground(B.cx, w, top, { cp: false }); B.cx += w; B.gy = top; }
  },
  gap(B) {
    const dy = B.bias() * B.ri(0, 56);
    const top = B.nextTop(dy);
    const g = B.gapFor(B.gy - top, B.d);
    B.pit(B.cx, g);
    B.arc(B.cx - 20, B.cx + g + 20, Math.min(B.gy, top) - 64, 3, 40);
    B.cx += g;
    const w = B.ri(220, 340);
    B.ground(B.cx, w, top); B.cx += w; B.gy = top;
  },
  pillars(B) {
    const n = B.ri(3, 5);
    for (let i = 0; i < n; i++) {
      const top = B.nextTop(B.ri(-50, 50));
      const g = B.gapFor(B.gy - top, Math.min(1, B.d + 0.1));
      B.pit(B.cx, g); B.cx += g;
      const w = i === n - 1 ? B.ri(220, 280) : B.ri(84, 130);
      B.ground(B.cx, w, top, { spot: i === n - 1, cp: i === n - 1 });
      B.crystal(B.cx + w / 2, top - 62);
      B.cx += w; B.gy = top;
    }
  },
  fork(B) {
    const k = Math.min(3, Math.floor((B.gy - 110) / 88));
    const len = 500 + 160 * k + B.ri(0, 80);
    const x0 = B.cx;
    B.ground(x0, len, B.gy, { spot: false, cp: false });
    B.spots.push({ x1: R(x0), x2: R(x0 + 200), top: R(B.gy) });
    B.cpSpots.push({ x1: R(x0), x2: R(x0 + 190), top: R(B.gy) });
    B.spots.push({ x1: R(x0 + len - 170), x2: R(x0 + len), top: R(B.gy) });
    const strips = B.ri(2, 3);
    for (let i = 0; i < strips; i++) B.spikes(x0 + len * (0.35 + 0.22 * i) + B.ri(-20, 20), B.ri(54, 80), B.gy);
    const ledges = [];
    for (let i = 1; i <= k; i++) {
      const lx = x0 + 90 + (i - 1) * 150, top = B.gy - 85 * i;
      B.oneWay.push({ x: R(lx), y: R(top), w: 130, h: 14 });
      ledges.push({ x: lx, top, w: 130 });
      B.crystal(lx + 65, top - 40);
    }
    const last = ledges[ledges.length - 1];
    const piece = { x: last.x + last.w + 70, top: last.top, w: 160 };
    B.oneWay.push({ x: R(piece.x), y: R(piece.top), w: piece.w, h: 14 });
    B.arc(piece.x + 20, piece.x + piece.w - 20, piece.top - 40, 3, 24);
    B.forks.push({ ledges, piece, len });
    B.cx += len;
  },
  spikeRun(B) {
    const len = B.ri(480, 640); const x0 = B.cx;
    B.ground(x0, len, B.gy, { spot: false });
    B.spots.push({ x1: R(x0), x2: R(x0 + 170), top: R(B.gy) });
    B.cpSpots.push({ x1: R(x0), x2: R(x0 + 170), top: R(B.gy) });
    B.spots.push({ x1: R(x0 + len - 170), x2: R(x0 + len), top: R(B.gy) });
    const n = B.ri(2, 3 + Math.round(B.d));
    for (let i = 0; i < n; i++) {
      const sx = x0 + 150 + i * ((len - 220) / n) + B.ri(-12, 12), sw = B.ri(54, 76);
      B.spikes(sx, sw, B.gy); B.arc(sx - 24, sx + sw + 24, B.gy - 70, 3, 34);
    }
    B.cx += len;
  },
  movingBridge(B) {
    const W = B.ri(300, 400);
    const m = { x: R(B.cx + 62), y: R(B.gy - 8), w: 96, h: 16, rangeX: R(W - 62 * 2 - 96), rangeY: B.pick([-24, -12, 0, 16, 24]), speed: R(lerp(1.1, 1.5, B.d) * 100) / 100 };
    B.moving.push(m); B.pit(B.cx, W);
    B.arc(B.cx + 70, B.cx + W - 70, B.gy - 100, 4, 26);
    B.cx += W;
    const w = B.ri(230, 330); B.ground(B.cx, w, B.gy); B.cx += w;
  },
  arena(B) {
    const len = B.ri(620, 800); const x0 = B.cx;
    B.ground(x0, len, B.gy);
    B.oneWay.push({ x: R(x0 + 110), y: R(B.gy - 108), w: 170, h: 14 });
    B.oneWay.push({ x: R(x0 + len - 290), y: R(B.gy - 108), w: 170, h: 14 });
    if (B.d > 0.3) B.oneWay.push({ x: R(x0 + len / 2 - 75), y: R(B.gy - 196), w: 150, h: 14 });
    B.arc(x0 + 130, x0 + 260, B.gy - 150, 3, 10);
    B.cx += len; B.arenaSpots = (B.arenaSpots || 0) + 1;
    B.forcedEnemies = (B.forcedEnemies || []).concat([{ x: x0 + len * 0.45, top: B.gy, w: len }, { x: x0 + len * 0.78, top: B.gy, w: len }]);
  },
  gateRun(B) {
    const len = B.ri(480, 600); const x0 = B.cx;
    B.ground(x0, len, B.gy, { spot: false });
    B.spots.push({ x1: R(x0 + len - 220), x2: R(x0 + len), top: R(B.gy) });
    B.cpSpots.push({ x1: R(x0), x2: R(x0 + 170), top: R(B.gy) });
    const gx = x0 + len * B.r(0.4, 0.6);
    B.gates.push({ x: R(gx), y: R(B.gy - 112), w: 22, h: 112, period: 3.8, openDuration: 1.95, offset: R(B.r(0, 3) * 100) / 100 });
    B.crystal(gx - 80, B.gy - 40); B.crystal(gx + 80, B.gy - 40);
    B.cx += len;
  },
  laserHall(B) {
    const len = B.ri(520, 640); const x0 = B.cx;
    B.ground(x0, len, B.gy, { spot: false });
    B.spots.push({ x1: R(x0), x2: R(x0 + 160), top: R(B.gy) });
    B.cpSpots.push({ x1: R(x0), x2: R(x0 + 170), top: R(B.gy) });
    B.spots.push({ x1: R(x0 + len - 170), x2: R(x0 + len), top: R(B.gy) });
    const n = B.d > 0.5 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const lx = x0 + len * (n === 1 ? 0.5 : 0.35 + 0.3 * i);
      B.hazards.push({ x: R(lx), y: R(B.gy - 92), w: 18, h: 92, kind: 'pulse_laser', damage: 16, period: 3.4, activeDuration: 1.3, offset: R(B.r(0, 3) * 10) / 10 });
      B.crystal(lx + 60, B.gy - 44);
    }
    B.cx += len;
  },
  special(B) {
    const kind = B.pick(B.bp.spKinds.length ? B.bp.spKinds : ['conveyor']);
    SEG['sp_' + kind](B);
  },
  sp_conveyor(B) {
    const len = B.ri(520, 680); const x0 = B.cx;
    B.ground(x0, len, B.gy, { spot: false });
    B.spots.push({ x1: R(x0), x2: R(x0 + 150), top: R(B.gy) });
    B.cpSpots.push({ x1: R(x0), x2: R(x0 + 170), top: R(B.gy) });
    B.spots.push({ x1: R(x0 + len - 170), x2: R(x0 + len), top: R(B.gy) });
    const w = B.ri(220, 320), sx = x0 + B.ri(110, 150);
    B.sp.push({ id: `sp_${B.tag}_conv_${B.sp.length + 1}`, kind: 'conveyor', x: R(sx), y: R(B.gy - 12), w, h: 12, surfaceSpeed: B.pick([-1, 1]) * R(lerp(100, 135, B.d)) });
    B.spikes(sx + w + B.ri(60, 100), 54, B.gy);
    B.arc(sx, sx + w, B.gy - 66, 4, 30);
    B.cx += len;
  },
  _chain(B, kind, extra) {
    const n = B.ri(2, 3 + (B.d > 0.55 ? 1 : 0));
    let prevTop = B.gy;
    for (let i = 0; i < n; i++) {
      const top = clamp(R(prevTop - B.ri(-30, 36)), GY_MIN, GY_MAX);
      const g = B.gapFor(prevTop - top, Math.min(0.35, B.d * 0.5)) ;
      B.pit(B.cx, g); B.cx += g;
      const p = { id: `sp_${B.tag}_${kind.slice(0, 5)}_${B.sp.length + 1}`, kind, x: R(B.cx), y: top, w: 112, h: 16, ...extra(i) };
      B.sp.push(p); B.crystal(B.cx + 56, top - 52);
      B.cx += 112; prevTop = top;
    }
    const top = clamp(R(prevTop - B.ri(-20, 30)), GY_MIN, GY_MAX);
    const g = B.gapFor(prevTop - top, Math.min(0.35, B.d * 0.5));
    B.pit(B.cx, g); B.cx += g;
    const w = B.ri(240, 320); B.ground(B.cx, w, top); B.cx += w; B.gy = top;
  },
  sp_crumbling(B) { SEG._chain(B, 'crumbling', () => ({ shakeDuration: 0.58, respawnDuration: 2.4 })); },
  sp_phasing(B) { SEG._chain(B, 'phasing', (i) => ({ period: 3.8, solidDuration: 2.2, offset: R(i * 90) / 100 })); },
  sp_bounce(B) {
    const x0 = B.cx; const lenA = B.ri(300, 380);
    B.ground(x0, lenA, B.gy);
    const pad = { id: `sp_${B.tag}_bounce_${B.sp.length + 1}`, kind: 'bounce', x: R(x0 + lenA - 76), y: R(B.gy - 14), w: 56, h: 14, launchSpeed: 690 };
    B.sp.push(pad);
    const ledge = { x: R(x0 + lenA + 36), y: R(B.gy - 140), w: 190, h: 14 };
    B.oneWay.push(ledge); B.arc(ledge.x + 30, ledge.x + ledge.w - 30, ledge.y - 42, 3, 18);
    const gapW = 250; B.pit(x0 + lenA, gapW);
    B.cx = x0 + lenA + gapW;
    const w = B.ri(260, 360); B.ground(B.cx, w, B.gy); B.cx += w;
  },
  sp_ice(B) {
    const len = B.ri(600, 760); const x0 = B.cx;
    B.ground(x0, len, B.gy, { spot: false });
    B.spots.push({ x1: R(x0), x2: R(x0 + 140), top: R(B.gy) });
    B.cpSpots.push({ x1: R(x0), x2: R(x0 + 170), top: R(B.gy) });
    const w = B.ri(330, 420), sx = x0 + 120;
    B.sp.push({ id: `sp_${B.tag}_ice_${B.sp.length + 1}`, kind: 'ice', x: R(sx), y: R(B.gy - 10), w, h: 10, frictionScale: 0.24 });
    B.spikes(sx + w + 70, 54, B.gy); B.arc(sx + 20, sx + w - 20, B.gy - 62, 4, 22);
    B.cx += len;
  }
};

// ---------- montagem de uma fase ----------
function buildLevel(old, bp, attempt, nFill) {
  const rng = mulberry32(hashStr(old.level_id) + attempt * 7919);
  const B = new Builder(old, bp, rng);
  // 1) início seguro
  B.ground(0, 440, 460, { spot: false, cp: false });
  B.cx = 440; B.gy = 460;
  // 2) lista de segmentos
  const req = [];
  const forkN = (B.L >= 5 ? 2 : 1);
  for (let i = 0; i < forkN; i++) req.push('fork');
  for (let i = 0; i < bp.gates; i++) req.push('gateRun');
  for (let i = 0; i < Math.min(bp.moving, 2); i++) req.push('movingBridge');
  for (let i = 0; i < bp.lasers; i++) req.push('laserHall');
  const spN = bp.spKinds.length ? clamp(Math.round(bp.spCount / 4), 1, 2) : 0;
  for (let i = 0; i < spN; i++) req.push('special');
  const fillers = ['flat', 'steps', 'gap', 'pillars', 'spikeRun', 'hill', 'hill', 'steps'];
  if (B.d > 0.2) fillers.push('arena', 'gap', 'pillars');
  const finalLen = 600;
  const list = [...req];
  for (let i = 0; i < nFill; i++) list.push(fillers[Math.floor(rng() * fillers.length)]);
  // ordem: embaralha, sem repetir tipo adjacente, primeiros segmentos mais leves
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  for (let i = 1; i < list.length; i++) { if (list[i] === list[i - 1]) { const j = list.findIndex((s, k) => k > i && s !== list[i] && s !== list[i - 1]); if (j > 0) [list[i], list[j]] = [list[j], list[i]]; } }
  const light = new Set(['flat', 'steps', 'gap', 'spikeRun', 'hill']);
  const e = list.findIndex((s) => light.has(s));
  if (e > 0) { const [s] = list.splice(e, 1); list.unshift(s); } else if (e < 0) list.unshift(rng() < 0.5 ? 'flat' : 'hill');
  // 3) constrói
  for (const s of list) SEG[s](B);
  // 4) final: plataforma com porta (se houver) + portal
  const fx = B.cx; const flen = finalLen;
  B.ground(fx, flen, B.gy, { spot: false, cp: false });
  const width = R(fx + flen + 20);
  B.solids.push({ x: 0, y: 0, w: 20, h: H }, { x: width - 20, y: 0, w: 20, h: H });
  const goal = { x: R(fx + flen - 120), y: R(B.gy - 68), unlocked: true };
  const doors = [];
  bp.doors.forEach((d, i) => {
    const dx = R(fx + 150 + i * 60), dy = R(B.gy - 130);
    doors.push({ id: d.id, keyId: d.keyId, x: dx, y: dy, w: 24, h: 130 });
    B.solids.push({ x: dx - 8, y: 0, w: 40, h: dy });
  });
  // 5) checkpoints
  const cpN = Math.max(2, Math.round(width / 1250));
  const cps = [];
  const usable = B.cpSpots.filter((s) => s.x1 > 700 && s.x2 < fx - 200);
  const used = new Set();
  for (let i = 1; i <= cpN; i++) {
    const targetX = (width * i) / (cpN + 1);
    let best = null, bd = 1e9;
    for (const s of usable) { if (used.has(s)) continue; const dd = Math.abs((s.x1 + s.x2) / 2 - targetX); if (dd < bd) { bd = dd; best = s; } }
    if (!best) break;
    used.add(best);
    cps.push({ id: `CP_${B.tag}_${i}`, x: R((best.x1 + best.x2) / 2 - 17), y: R(best.top - 54), _spot: best });
  }
  cps.sort((a, b) => a.x - b.x).forEach((c, i) => { c.id = `CP_${B.tag}_${i + 1}`; });
  // 6) inimigos
  const pool = bp.archetypes.map((id) => ENEMY_ARCHETYPES[id]).filter(Boolean);
  const airs = pool.filter((a) => a.flying), grounds = pool.filter((a) => !a.flying);
  const enemies = [];
  const target = Math.max(bp.enemyCount, Math.round(width / 560), Math.round(3 + B.L * 1.9 + B.W * 0.45));
  const addEnemy = (cx, top, platW, wantAir) => {
    const useAir = airs.length && (wantAir || !grounds.length);
    const list2 = useAir ? airs : (grounds.length ? grounds : pool);
    const def = list2[Math.floor(rng() * list2.length)];
    enemies.push({
      id: `en_${B.tag}_${enemies.length + 1}`, archetypeId: def.id, x: R(cx),
      y: def.flying ? R(Math.max(70, top - 130)) : R(top - def.h),
      patrolWidth: def.flying ? 180 : clamp(R(platW - 70), 60, 180)
    });
  };
  const farFromCp = (x) => cps.every((c) => Math.abs(c.x - x) > 110);
  const okX = (x, gap = 170) => x > 720 && x < fx - 80 && farFromCp(x) && enemies.every((en) => Math.abs(en.x - x) > gap);
  for (const f of B.forcedEnemies || []) { if (okX(f.x)) addEnemy(f.x, f.top, 220, false); }
  let tries = 0;
  while (enemies.length < target && tries++ < 800) {
    const wantAir = airs.length > 0 && rng() < 0.32;
    if (wantAir && (B.airPts || []).length && rng() < 0.6) {
      const p = B.airPts[Math.floor(rng() * B.airPts.length)];
      if (okX(p.x, 150)) addEnemy(p.x, p.top, 200, true);
      continue;
    }
    const s = B.spots[Math.floor(rng() * B.spots.length)];
    if (s.x2 - s.x1 < 120) continue;
    const cx = lerp(s.x1 + 45, s.x2 - 45, rng());
    if (okX(cx)) addEnemy(cx, s.top, s.x2 - s.x1, wantAir);
  }
  tries = 0; // 2ª passada (espaçamento menor) para garantir ao menos o nº de inimigos do design original
  while (enemies.length < bp.enemyCount && tries++ < 800) {
    const s2 = B.spots[Math.floor(rng() * B.spots.length)];
    if (s2.x2 - s2.x1 < 110) continue;
    const cx = lerp(s2.x1 + 35, s2.x2 - 35, rng());
    if (okX(cx, 110)) addEnemy(cx, s2.top, s2.x2 - s2.x1, false);
  }
  // 7) itens: heals, chave, escudo, segredo
  const items = [...B.items];
  const heals = bp.heals.length ? bp.heals : [];
  const healSpots = cps.length ? cps : [];
  heals.concat(heals.length < 3 ? [{ id: `item_${B.tag}_heal_x`, amount: 35 }] : []).forEach((h, i) => {
    const c = healSpots[Math.min(i, healSpots.length - 1)]; if (!c) return;
    items.push({ id: h.id, kind: 'heal', x: R(c.x + 120), y: R(c._spot.top - 34), amount: h.amount || 35 });
  });
  const f1 = B.forks[0], f2 = B.forks[1] || B.forks[0];
  const topLedge = (f) => f.ledges[f.ledges.length - 1];
  if (bp.key) { const l = topLedge(f1); items.push({ id: bp.key.id, kind: 'key', keyId: bp.key.keyId, x: R(l.x + 60), y: R(l.top - 40) }); }
  if (bp.shield) { const l = f1.ledges[Math.max(0, f1.ledges.length - 2)]; items.push({ id: bp.shield.id, kind: 'shield', x: R(l.x + 60), y: R(l.top - 40) }); }
  const secrets = old.secrets.map((s) => ({ ...s, x: R(f2.piece.x + 80), y: R(f2.piece.top - 44) }));
  // 8) props (cenário ancorado em chão sólido)
  const props = [{ kind: bp.propKinds[0], x: 120, y: 380 }, { kind: bp.propKinds[1] || bp.propKinds[0], x: 342, y: 380 }];
  const solidsForProps = B.spots.concat(B.cpSpots).filter((s) => s.x2 - s.x1 >= 150);
  let pt = 0;
  while (props.length < bp.propCount && pt++ < 300) {
    const s = solidsForProps[Math.floor(rng() * solidsForProps.length)];
    const px = R(lerp(s.x1 + 30, s.x2 - 60, rng()));
    if (px < 600 || px > fx + 200) continue;
    if (props.some((p) => Math.abs(p.x - px) < 110)) continue;
    props.push({ kind: bp.propKinds[Math.floor(rng() * bp.propKinds.length)], x: px, y: R(s.top - 80) });
  }
  // 9) NPCs (no ponto de partida)
  const npcs = old.npcs.map((n) => ({ ...n, x: 215, y: 416 }));
  const parScale = width / bp.width;
  const level = {
    ...old,
    par_time_sec: Math.round((bp.par * Math.max(1, parScale)) / 5) * 5,
    bounds: { width, height: H },
    spawn: { x: 64, y: 410 },
    solids: B.solids, oneWay: B.oneWay, moving: B.moving, specialPlatforms: B.sp, energyGates: B.gates,
    lockedDoors: doors, hazards: B.hazards, enemies, checkpoints: cps.map(({ _spot, ...c }) => c), npcs,
    items, secrets, props, goalPortal: goal
  };
  return level;
}

function overlapsGatesWithOneWay(l) {
  for (const g of l.energyGates) for (const ow of l.oneWay) if (ow.x < g.x + g.w && ow.x + ow.w > g.x && ow.y >= g.y - 10 && ow.y <= g.y + g.h) return true;
  return false;
}

function generate(old) {
  const bp = BP[old.level_id];
  for (let attempt = 0; attempt < 60; attempt++) {
    let nFill = 2;
    let lvl = buildLevel(old, bp, attempt, nFill);
    for (let it = 0; it < 14; it++) { // ajusta nº de segmentos de enchimento até a largura ficar perto do alvo
      if (lvl.bounds.width > bp.width * 1.3 && nFill > 0) nFill--;
      else if (lvl.bounds.width < bp.width * 0.92) nFill++;
      else break;
      lvl = buildLevel(old, bp, attempt, nFill);
    }
    const rep = checkLevelReachability(lvl);
    if (rep.ok && !overlapsGatesWithOneWay(lvl) && lvl.bounds.width <= bp.width * 1.65) return { lvl, attempt };
    if (process.env.ARCH_DEBUG) console.error(old.level_id, 'try', attempt, 'w', lvl.bounds.width, 'bp', bp.width, 'nFill', nFill, rep.problems.slice(0, 3), overlapsGatesWithOneWay(lvl) ? 'GATE/OW' : '');
  }
  throw new Error(`Não foi possível gerar ${old.level_id} alcançável em 60 tentativas`);
}

// ---------- execução ----------
const summary = [];
for (const [wi, world] of CAMPAIGN_WORLDS.entries()) {
  // W4 (Dark Fantasy, 9 fases) é level design manual desde o rc74–rc78: este gerador NÃO pode sobrescrever world4.js.
  if (world.id === 'W4') { console.log('W4: pulado (level design manual; world4.js preservado)'); continue; }
  const out = [];
  for (const old of world.levels) {
    if (!BP[old.level_id]) { out.push(old); continue; }
    const { lvl, attempt } = generate(old);
    summary.push(`${lvl.level_id.padEnd(7)} w=${String(lvl.bounds.width).padEnd(5)} solids=${String(lvl.solids.length).padEnd(2)} ow=${String(lvl.oneWay.length).padEnd(2)} mov=${lvl.moving.length} sp=${String(lvl.specialPlatforms.length).padEnd(2)} gates=${lvl.energyGates.length} haz=${String(lvl.hazards.length).padEnd(2)} en=${String(lvl.enemies.length).padEnd(2)} cp=${lvl.checkpoints.length} it=${String(lvl.items.length).padEnd(2)} par=${lvl.par_time_sec} try=${attempt}`);
    out.push(lvl);
  }
  if (!DRY) {
    const file = path.join(ROOT, `src/levels/data/world${wi + 1}.js`);
    const header = fs.readFileSync(file, 'utf8').split('\n')[0];
    fs.writeFileSync(file, `${header}\nexport const WORLD_${wi + 1}_LEVELS = ${JSON.stringify(out, null, 2)};\n`);
  }
}
console.log(summary.join('\n'));
console.log(DRY ? '\n(dry-run: nada gravado)' : '\nGravado src/levels/data/world1..7.js');
