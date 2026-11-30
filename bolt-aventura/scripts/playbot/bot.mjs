// Núcleo do PLAYBOT — roda DENTRO da página (importado via /scripts/playbot/bot.mjs) e dirige o jogo REAL:
// injeta input em `game.input` e avança a simulação com `game._update(1/60)` em passo fixo (rápido, sem esperar tempo real; o jogo usa aleatoriedade, então os resultados variam um pouco entre execuções).
// Planejamento: rota de plataformas (LevelReach.canTraverse, física real, SEM Dash) → chaves → portal.
// É um bot heurístico: serve para calibrar tempos e achar trechos letais, NÃO substitui playtest humano.
import { ACTIONS } from '../../src/core/constants.js';
import { buildPlatformNodes, canTraverse, comfortableGap } from '../../src/levels/LevelReach.js';
import { BALANCE_CONFIG } from '../../src/config/BalanceConfig.js';

const PH = BALANCE_CONFIG.player;
const DT = 1 / 60;
/** Posição horizontal (px, a partir da decolagem) em que o pé cruza `dyUp` descendo, com duplo no atraso t2 (null = sem duplo). */
function landingX(dyUp, t2) {
  const D = 1 / 240; let x = 0; let y = 0; let vy = PH.jumpSpeed; let t = 0; let used = t2 === null;
  while (t < 3.5) {
    if (!used && t >= t2) { vy = Math.max(vy, PH.doubleJumpSpeed); used = true; }
    vy -= PH.gravity * D; const ny = y + vy * D; x += PH.maxRunSpeed * D;
    if (vy < 0 && y >= dyUp && ny < dyUp) return { x, t };
    y = ny; t += D;
  }
  return { x: -Infinity, t };
}

/** Escolhe o atraso do duplo (ou nenhum) que faz o pouso cair o mais perto possível de `dx` px à frente, `dyUp` acima. */
function planJump(dx, dyUp) {
  let best = { t2: null, err: Infinity, t: 0 };
  const cands = [null]; for (let t2 = 0.06; t2 <= 1.3; t2 += 0.04) cands.push(+t2.toFixed(2));
  for (const t2 of cands) {
    const r = landingX(dyUp, t2); if (!Number.isFinite(r.x)) continue;
    const err = Math.abs(r.x - dx) + (t2 === null ? 0 : 3); // leve preferência por não gastar o duplo
    if (err < best.err) best = { t2, err, t: r.t };
  }
  return best;
}

function nodeUnder(nodes, x, y) {
  let best = null;
  for (const n of nodes) {
    if (x >= n.x1 - 4 && x <= n.x2 + 4 && n.top >= y - 8) {
      if (!best || n.top < best.top) best = n;
    }
  }
  return best;
}

function bfs(nodes, start, goal) {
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

class Pilot {
  constructor(game, { legacy = false } = {}) {
    this.g = game;
    this.legacy = legacy; // perfil 'simples': duplo ao cair à altura do alvo + janela fixa para plataformas dinâmicas
    this.held = new Set();
    this.nodes = buildPlatformNodes(game.currentLevel);
    this._linkDynamic();
    this.cur = null; this.next = null; this.route = null; this.routeKey = '';
    this.wasGround = true;
    this.airTime = 0;
    this.jumpLatch = false;      // pulou neste voo
    this.doubleDone = false;
    this.jumpWantHold = false;
    this.releaseNext = false;
    this.enemyJumpCd = 0;
    this.bossJumpT = 0;
  }

  // Liga cada nó 'moving'/'phasing' ao objeto vivo da física (posição/timer reais), para cronometrar saltos.
  _linkDynamic() {
    const ph = this.g.physics;
    for (const n of this.nodes) {
      if (n.kind === 'moving') {
        for (const m of ph.movingPlatforms || []) {
          if (n.x1 === m.startX && n.top === m.startY) { n.live = m; n.endpoint = 0; }
          else if (n.x1 === m.startX + (m.rangeX || 0) && n.top === m.startY + (m.rangeY || 0)) { n.live = m; n.endpoint = 1; }
        }
      } else if (n.kind === 'phasing') {
        for (const sp of ph.specialPlatforms || []) if (sp.kind === 'phasing' && sp.x === n.x1 && sp.y === n.top) n.live = sp;
      }
    }
  }

  static moverAt(m, T) {
    const t = (Math.sin(m.phase + T * (m.speed || 1.6)) + 1) * 0.5;
    return { x: m.startX + (m.rangeX || 0) * t, y: m.startY + (m.rangeY || 0) * t };
  }

  /**
   * Plano de salto para um alvo DINÂMICO (plataforma móvel/phasing): entre os arcos possíveis (duplo em vários atrasos),
   * escolhe um cujo pouso caia dentro da plataforma, no instante em que ela estiver na posição/estado certo.
   * Retorna o plano ({t2,t,err}) ou null se agora não há arco bom (o bot espera na borda).
   */
  _dynamicPlan(cur, next, foot, { gamble = false } = {}) {
    const dir = next.x1 >= cur.x2 ? 1 : -1;
    const cands = [null]; for (let t2 = 0.06; t2 <= 1.3; t2 += 0.04) cands.push(+t2.toFixed(2));
    let best = null;
    for (const t2 of cands) {
      const dyEst = next.kind === 'moving' && next.live ? cur.top - Pilot.moverAt(next.live, 0.8).y : cur.top - next.top;
      const r = landingX(dyEst, t2); if (!Number.isFinite(r.x)) continue;
      let x1 = next.x1; let x2 = next.x2;
      if (next.kind === 'moving' && next.live) { const m = Pilot.moverAt(next.live, r.t); x1 = m.x; x2 = m.x + next.live.w; }
      const landAt = foot.x + dir * r.x;
      const margin = 10;
      const inside = landAt >= x1 + margin && landAt <= x2 - margin;
      if (!inside) continue;
      if (next.kind === 'phasing' && next.live && !gamble) {
        const sp = next.live; let okSolid = true;
        for (let dt = r.t - 0.05; dt <= r.t + 0.45; dt += 0.05) if (((sp.timer + dt) % sp.period) >= sp.solidDuration) { okSolid = false; break; }
        if (!okSolid) continue;
      }
      const err = Math.abs(landAt - (x1 + x2) / 2) + (t2 === null ? 0 : 4);
      if (!best || err < best.err) best = { t2, t: r.t, err };
    }
    return best;
  }

  /** Perfil simples: janela fixa (prevê a chegada em ~0.7 s) para plataformas móveis/phasing. */
  _legacyReady(cur, next, dir) {
    const T = 0.7;
    if (next.kind === 'moving' && next.live) {
      const m = next.live; const pr = Pilot.moverAt(m, T);
      const gap = dir > 0 ? pr.x - cur.x2 : cur.x1 - (pr.x + m.w);
      const dy = cur.top - pr.y; const lim = comfortableGap(dy, { double: true });
      return Number.isFinite(lim) && gap <= lim * 0.85 && gap >= -m.w * 0.6;
    }
    if (next.kind === 'phasing' && next.live) {
      const sp = next.live;
      const solidAhead = (a, b) => { for (let dt = a; dt <= b; dt += 0.05) if (((sp.timer + dt) % sp.period) >= sp.solidDuration) return false; return true; };
      if (solidAhead(0.55, 1.6)) return true;
      const c = cur.kind === 'phasing' ? cur.live : null;
      if (c && c.isSolid && (c.solidDuration - c.timer) < 1.2) return solidAhead(0.5, 0.95);
      return false;
    }
    return true;
  }

  set(action, on) {
    const has = this.held.has(action);
    if (on === has) return;
    this.g.input.setSourceAction('keyboard', action, on);
    on ? this.held.add(action) : this.held.delete(action);
  }

  releaseAll() { for (const a of [...this.held]) this.set(a, false); }

  currentTarget() {
    const g = this.g;
    const keysLeft = (g.currentLevel.items || []).filter((i) => i.kind === 'key');
    // chave já coletada some da lista de itens ativos do CollectibleSystem; confere por existência viva
    const alive = g.collectibles?.items?.filter?.((i) => i.kind === 'key' && !i.collected && !i.taken) ?? keysLeft;
    if (alive.length) { const k = alive.sort((a, b) => a.x - b.x)[0]; return { x: k.x, y: k.y, id: k.id }; }
    const gp = g.currentLevel.goalPortal;
    return gp ? { x: gp.x + 23, y: gp.y + 60, id: 'goal' } : null;
  }

  step() {
    const g = this.g; const p = g.player;
    const foot = { x: p.x + p.w / 2, y: p.y + p.h };
    const ground = p.onGround;
    if (ground && !this.wasGround) { this.jumpLatch = false; this.doubleDone = false; this.airTime = 0; this.flight = null; }
    if (!ground) this.airTime += DT;
    this.wasGround = ground;
    this.enemyJumpCd = Math.max(0, this.enemyJumpCd - DT);

    const boss = g.boss && !g.boss.dead ? g.boss : null;
    const enemies = (g.enemies || []).filter((e) => !e.dead);

    // ---------- tiro: sempre que houver inimigo/chefe à frente ----------
    let shoot = false;
    for (const e of enemies) {
      const dx = (e.x + e.w / 2) - foot.x; const dy = (e.y + e.h / 2) - (p.y + p.h / 2);
      if (Math.sign(dx) === p.facing && Math.abs(dx) < 420 && Math.abs(dy) < 95) shoot = true;
    }
    if (boss) shoot = true;
    this.set(ACTIONS.SHOOT, shoot);

    // ---------- chefe: manter distância e atirar ----------
    if (boss) { this._bossBehavior(p, boss, foot); return; }

    // ---------- navegação ----------
    const target = this.currentTarget();
    if (!target) { this.set(ACTIONS.RIGHT, true); return; }
    if (ground) {
      const n = nodeUnder(this.nodes, foot.x, foot.y);
      if (n) this.cur = n;
      const goalNode = nodeUnder(this.nodes, target.x, target.y + 6) || nodeUnder(this.nodes, target.x, target.y - 30);
      const key = `${this.nodes.indexOf(this.cur)}>${this.nodes.indexOf(goalNode)}`;
      if (key !== this.routeKey) {
        this.routeKey = key;
        this.route = bfs(this.nodes, this.cur, goalNode);
      }
      this.next = this.route && this.route.length > 1 ? this.route[1] : null;
      this.goalNode = goalNode;
    }
    const cur = this.cur; const next = this.next;
    let dir = 0; let wantJump = false; let gapJump = false;

    if (ground) {
      if (!next) {
        const dx = target.x - foot.x; dir = Math.abs(dx) > 5 ? Math.sign(dx) : 0;
        // sem rota (ex.: alvo no mesmo nó ou rota não encontrada): tenta seguir em frente
        if (!this.route && this.goalNode !== cur) dir = Math.sign(target.x - foot.x) || 1;
      } else {
        const gap = Math.max(0, next.x1 - cur.x2, cur.x1 - next.x2);
        const dyUp = cur.top - next.top;
        if (gap > 0) {
          dir = next.x1 >= cur.x2 ? 1 : -1;
          const edge = dir > 0 ? cur.x2 : cur.x1;
          const distEdge = (edge - foot.x) * dir;
          if (distEdge <= (dyUp > 20 ? 8 : 4) && (gap > 14 || dyUp > 6)) {
            const blocker = enemies.find((e) => {
              const ex = e.x + e.w / 2; const lo = Math.min(edge, dir > 0 ? next.x2 : next.x1) - 30; const hi = Math.max(edge, dir > 0 ? next.x2 : next.x1) + 30;
              return ex >= lo && ex <= hi && Math.abs((e.y + e.h / 2) - (cur.top - 40)) < 140;
            });
            this.waitEnemy = blocker ? (this.waitEnemy || 0) + DT : 0;
            if (blocker && this.waitEnemy < 5) { dir = 0; }
            else if (this.legacy) { if (this._legacyReady(cur, next, dir)) { wantJump = true; gapJump = true; } else dir = 0; }
            else if (next.kind === 'moving' || next.kind === 'phasing') {
              // plataforma dinâmica: só salta com um arco cujo pouso caia no lugar/instante certo; se a minha está sumindo, arrisca
              let plan = this._dynamicPlan(cur, next, foot);
              const c = cur.kind === 'phasing' ? cur.live : null;
              if (!plan && c && c.isSolid && (c.solidDuration - c.timer) < 0.45) plan = this._dynamicPlan(cur, next, foot, { gamble: true });
              if (plan) { wantJump = true; gapJump = true; this.pendingPlan = plan; } else dir = 0;
            } else { wantJump = true; gapJump = true; }
          }
        } else if (dyUp > 6) {
          // plataforma acima, sobreposta: decola de fora da quina
          let launchX;
          const left = next.x1 - 30; const right = next.x2 + 30;
          if (left >= cur.x1 + 4) launchX = left; else if (right <= cur.x2 - 4) launchX = right;
          else launchX = Math.min(next.x2 - 12, Math.max(next.x1 + 12, foot.x));
          const dx = launchX - foot.x;
          dir = Math.abs(dx) > 6 ? Math.sign(dx) : 0;
          if (Math.abs(dx) <= 10) { wantJump = true; gapJump = true; dir = launchX === left ? 1 : launchX === right ? -1 : 0; }
        } else {
          // mesma altura / descida sobreposta: andar até o centro do próximo
          const cx = (next.x1 + next.x2) / 2; const dx = cx - foot.x;
          dir = Math.abs(dx) > 6 ? Math.sign(dx) : 0;
        }
      }
      // parede à frente: pula
      if (dir > 0 && p.onWallRight) wantJump = true;
      if (dir < 0 && p.onWallLeft) wantJump = true;
      // hazard (espinhos etc.) no chão à frente: pula por cima
      if (!wantJump && dir !== 0) {
        for (const h of g.currentLevel.hazards || []) {
          if (!(h.y < foot.y + 4 && h.y + h.h > foot.y - 44)) continue; // fora da faixa do corpo
          const ahead = dir > 0 ? h.x - (foot.x + 14) : (foot.x - 14) - (h.x + h.w);
          if (ahead > -4 && ahead < 55) { wantJump = true; break; }
        }
      }
      // inimigo à frente: pula por cima
      if (!wantJump && this.enemyJumpCd === 0) {
        for (const e of enemies) {
          const ex = e.x + e.w / 2;
          if (cur && (ex < cur.x1 - 10 || ex > cur.x2 + 10)) continue; // inimigo fora desta plataforma (ex.: pairando sobre o vão): não saltar às cegas
          const dx = (ex - foot.x) * (dir || p.facing);
          if (dx > 0 && dx < 80 && Math.abs((e.y + e.h) - foot.y) < 50) { wantJump = true; this.enemyJumpCd = 0.6; break; }
        }
      }
      if (wantJump && !this.jumpLatch) {
        this.jumpLatch = true; this.doubleDone = false; this._press(true);
        let plan = null;
        if (this.legacy) plan = null;
        else if (gapJump && next && this.pendingPlan && (next.kind === 'moving' || next.kind === 'phasing')) { plan = this.pendingPlan; plan.dir = next.x1 >= cur.x2 ? 1 : -1; }
        else if (gapJump && next) {
          const dirJ = next.x1 >= cur.x2 ? 1 : (next.x2 <= cur.x1 ? -1 : (((next.x1 + next.x2) / 2 >= foot.x) ? 1 : -1));
          let tx = (next.x1 + next.x2) / 2;
          if (next.kind === 'moving' && next.live) tx = Pilot.moverAt(next.live, 0.8).x + next.live.w / 2;
          tx = Math.min(next.x2 - 18, Math.max(next.x1 + 18, tx));
          const dyU = next.kind === 'moving' && next.live ? cur.top - Pilot.moverAt(next.live, 0.8).y : cur.top - next.top;
          plan = planJump(Math.abs(tx - foot.x), dyU);
          plan.dir = dirJ;
        }
        this.flight = { t: 0, gapJump: !!gapJump, dyUp: next ? cur.top - next.top : 0, plan };
      }
      else this._press(false);
    } else {
      // ---------- no ar ----------
      if (next) {
        const cx = (next.x1 + next.x2) / 2;
        const inside = foot.x > next.x1 + 6 && foot.x < next.x2 - 6;
        dir = inside ? 0 : Math.sign(cx - foot.x);
        if (inside && p.vx !== 0 && foot.y > next.top - 40) dir = -Math.sign(p.vx) * 0; // neutro
      } else dir = p.facing;
      // segura o salto até o ápice (sem "jump cut"), depois solta para poder dar o duplo
      const fl = this.flight || (this.flight = { t: this.airTime, gapJump: false, dyUp: 0 });
      fl.t += DT;
      if (this.held.has(ACTIONS.JUMP) && (p.vy > -40)) this._press(false);
      const over = !nodeUnder(this.nodes, foot.x, foot.y - 4) || !this.cur || foot.x < this.cur.x1 - 2 || foot.x > this.cur.x2 + 2; // já saiu da plataforma de origem
      const canDouble = !this.doubleDone && p.airJumpsRemaining > 0 && !this.held.has(ACTIONS.JUMP) && fl.t > 0.2;
      if (this.legacy && !this.doubleDone && p.airJumpsRemaining > 0 && !this.held.has(ACTIONS.JUMP) && p.vy > -10) {
        const needDouble = next && (next.top < foot.y - 6);
        const lowEnough = next ? foot.y > next.top - 18 : p.vy > 120;
        const far = next ? Math.abs(cx(next) - foot.x) > (next.x2 - next.x1) / 2 + 10 : false;
        const fireL = needDouble ? (p.vy > 0 && (lowEnough || (this.cur && this.cur.top - next.top > 85))) : (lowEnough && far);
        if (fireL || (!next && p.vy > 260)) { this.doubleDone = true; this._press(true); }
      } else if (canDouble && !this.legacy) {
        let fire = false;
        if (fl.gapJump) {
          const pl = fl.plan;
          if (pl && pl.t2 !== null) fire = fl.t >= pl.t2 && (fl.dyUp <= 85 || fl.t >= 0.37);
          // resgate: caindo abaixo do alvo sem duplo planejado e ainda longe horizontalmente
          if (!fire && next && p.vy > 200 && foot.y > next.top + 4 && (foot.x < next.x1 || foot.x > next.x2)) fire = true;
        } else {
          // hop (espinhos/inimigo): só resgata se estiver caindo sobre um vão
          fire = over && p.vy > 200 && (!next || foot.y > next.top - 30);
        }
        if (fire) { this.doubleDone = true; this._press(true); }
      }
    }
    this.set(ACTIONS.RIGHT, dir > 0);
    this.set(ACTIONS.LEFT, dir < 0);
  }

  _press(on) {
    if (on) { this.set(ACTIONS.JUMP, false); this.pendingJump = true; }
    this.set(ACTIONS.JUMP, on);
  }

  _bossBehavior(p, boss, foot) {
    const bx = boss.x + boss.w / 2; const dx = bx - foot.x; const ad = Math.abs(dx);
    let dir = 0;
    if (ad > 300) dir = Math.sign(dx); else if (ad < 190) dir = -Math.sign(dx);
    else dir = Math.sign(dx) * (Math.floor(this.g.simTime * 2) % 2 ? 0 : 0.0001); // fica parado, voltado para o chefe
    const arena = boss.arena;
    if (arena) {
      if (foot.x < arena.minX + 40 && dir < 0) dir = 1;
      if (foot.x > arena.maxX - 40 && dir > 0) dir = -1;
    }
    this.bossJumpT -= DT;
    if (p.onGround && this.bossJumpT <= 0) { this._press(true); this.bossJumpT = 1.1; }
    else if (!p.onGround && this.held.has(ACTIONS.JUMP) && p.vy > -40) this._press(false);
    else if (p.onGround) this._press(false);
    // para virar de frente sem andar: toque curto na direção do chefe
    const face = Math.sign(dx) || 1;
    if (dir === 0 && p.facing !== face) { this.set(face > 0 ? ACTIONS.RIGHT : ACTIONS.LEFT, true); return; }
    this.set(ACTIONS.RIGHT, dir > 0.5);
    this.set(ACTIONS.LEFT, dir < -0.5);
  }
}
function cx(n) { return (n.x1 + n.x2) / 2; }

/** Joga a fase atualmente carregada (state 'playing'). Retorna relatório. */
export function runLevel(game, { maxSeconds = 300, maxDeaths = 25, stuckSeconds = 4, trace = false, legacy = false } = {}) {
  game.loop?.stop?.();
  const lvl = game.currentLevel;
  const pilot = new Pilot(game, { legacy });
  const deaths = []; const stuckEvents = []; const ring = [];
  let steps = 0; let idle = 0; let lastX = game.player.x; let lastY = game.player.y; let stuckT = 0; let recover = 0;
  let reason = 'timeout';
  const maxSteps = Math.round(maxSeconds / DT);
  while (steps < maxSteps) {
    steps++;
    const st = game.state;
    if (st === 'victory') { reason = 'victory'; break; }
    if (st === 'defeat') {
      const dx0 = game.player.x;
      const nearKinds = [...new Set(pilot.nodes.filter((n) => n.kind !== 'solid' && n.kind !== 'oneway' && n.x2 > dx0 - 320 && n.x1 < dx0 + 320).map((n) => n.kind))];
      for (const h of lvl.hazards || []) if (h.x + h.w > dx0 - 160 && h.x < dx0 + 160 && h.kind !== 'plasma') nearKinds.push(`hazard:${h.kind}`);
      if (game.player.y > game.physics.bounds.height) nearKinds.push('queda');
      deaths.push({ x: Math.round(dx0), y: Math.round(game.player.y), t: +game.elapsedLevelTime.toFixed(1), near: [...new Set(nearKinds)].join('+') || 'chão', ...(trace ? { trace: ring.slice() } : {}) });
      if (deaths.length >= maxDeaths) { reason = 'too_many_deaths'; break; }
      pilot.releaseAll(); pilot.cur = null; pilot.routeKey = '';
      game.respawnAtCheckpoint();
      continue;
    }
    if (st === 'dialogue' && game.dialogue?.finish) { pilot.releaseAll(); game.dialogue.finish(); idle = 0; continue; } // diálogo do chefe no meio da luta
    if (st !== 'playing') { if (++idle > 600) { reason = `estado_${st}`; break; } game._update(DT); continue; }
    idle = 0;
    if (recover > 0) {
      recover -= DT;
      pilot.set(ACTIONS.LEFT, recover > 0.25); pilot.set(ACTIONS.RIGHT, recover <= 0.25);
      if (Math.floor(recover * 6) % 2 === 0) pilot._press(true); else pilot._press(false);
    } else pilot.step();
    if (trace && steps % 3 === 0) { const p = game.player; ring.push(`${(game.elapsedLevelTime).toFixed(1)} x=${Math.round(p.x)} y=${Math.round(p.y)} vy=${Math.round(p.vy)} g=${p.onGround ? 1 : 0} aj=${p.airJumpsRemaining} dd=${pilot.doubleDone ? 1 : 0} cur=${pilot.cur ? pilot.cur.kind + '@' + Math.round(pilot.cur.x1) + '-' + Math.round(pilot.cur.x2) + '/' + pilot.cur.top : '-'} next=${pilot.next ? pilot.next.kind + '@' + Math.round(pilot.next.x1) + '-' + Math.round(pilot.next.x2) + '/' + pilot.next.top : '-'} held=${[...pilot.held].join('+')}${game.physics.specialPlatforms.some((q) => q.kind === 'phasing') ? ' ph=' + game.physics.specialPlatforms.filter((q) => q.kind === 'phasing' && Math.abs(q.x - p.x) < 500).map((q) => (q.isSolid ? 'S' : '_') + q.timer.toFixed(1)).join(',') : ''}`); if (ring.length > 24) ring.shift(); }
    game._update(DT);
    // detector de travamento
    if (Math.abs(game.player.x - lastX) < 6 && Math.abs(game.player.y - lastY) < 6) stuckT += DT; else { stuckT = 0; lastX = game.player.x; lastY = game.player.y; }
    if (game.boss && !game.boss.dead) stuckT = 0; // na luta de chefe o bot fica parado de propósito (mantém distância)
    if (stuckT > stuckSeconds && game.state === 'playing') {
      stuckEvents.push({ x: Math.round(game.player.x), y: Math.round(game.player.y), t: +game.elapsedLevelTime.toFixed(1) });
      stuckT = 0; recover = 0.8; pilot.routeKey = '';
      if (stuckEvents.length >= 6) { reason = 'stuck'; break; }
    }
  }
  pilot.releaseAll();
  const completed = reason === 'victory';
  return {
    level: lvl.level_id, profile: legacy ? 'simples' : 'planejador', completed, reason, parSec: lvl.par_time_sec,
    timeSec: +game.elapsedLevelTime.toFixed(1), simSec: +(steps * DT).toFixed(1),
    deaths: deaths.length, deathPoints: deaths, stuck: stuckEvents,
    damage: game.player.damageTakenInLevel, widthPx: lvl.bounds.width
  };
}
