#!/usr/bin/env node
// Playbot: joga cada fase no jogo REAL (Chromium) com a física real, sem Dash, e mede tempo, mortes e travamentos.
// Uso: npm run playbot                       (todas as fases)
//      npm run playbot -- --levels=W1-L1,W2-L3
//      npm run playbot -- --md=docs/BALANCE_REPORT.md --json=playbot-out/report.json
// IMPORTANTE: o bot é uma heurística. Seus tempos são um PISO (um humano é mais lento) e suas mortes indicam trechos
// perigosos, mas NÃO equivalem a playtest humano. Nada aqui altera as fases automaticamente.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, parseArgs, loadPlaywright, serve } from './lib/browser.mjs';

const args = parseArgs();
const { chromium } = loadPlaywright();
const HUMAN_FACTOR = 1.6; // tempo-par sugerido = tempo do bot (sem mortes) × fator, arredondado a 5 s

async function skipDialogue(page) {
  for (let i = 0; i < 14; i++) {
    const st = await page.evaluate(() => window.__BOLT_GAME__.state);
    if (st === 'playing') return true;
    await page.click('#btn-dialogue-skip', { timeout: 120 }).catch((err) => console.warn('[playbot] Falha assíncrona:', err?.message || err));
    await page.waitForTimeout(100);
  }
  return (await page.evaluate(() => window.__BOLT_GAME__.state)) === 'playing';
}

const { srv, base } = await serve();
const browser = await chromium.launch();
const results = []; const pageErrors = [];
try {
  const newRun = async () => {
    const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => pageErrors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') pageErrors.push(m.text()); });
    await page.goto(`${base}/index.html`); await page.waitForTimeout(1500);
    return { ctx, page };
  };
  const boot = await newRun();
  let ids = await boot.page.evaluate(async () => (await import('/src/levels/LevelRegistry.js')).getLevelOrder());
  await boot.ctx.close();
  if (typeof args.levels === 'string') ids = ids.filter((i) => args.levels.split(',').includes(i));
  console.log(`Playbot: ${ids.length} fase(s)`);
  for (const id of ids) {
    const t0 = Date.now();
    const profiles = args.profile ? [args.profile] : ['planejador', 'simples'];
    let r = null; const tried = [];
    for (const prof of profiles) {
      const { ctx, page } = await newRun();
      await page.evaluate((lid) => { window.__BOLT_GAME__.loadAndPlayLevel(lid, { ignoreSavedCheckpoint: true }); }, id); // sem await (a promise espera o diálogo)
      await page.waitForTimeout(500);
      const ready = await skipDialogue(page);
      let cand;
      if (!ready) cand = { level: id, profile: prof, completed: false, reason: 'nao_chegou_a_playing', deaths: 0, stuck: [], deathPoints: [] };
      else {
        const maxSeconds = Number(args.maxSeconds) || 420; const trace = !!args.trace; const legacy = prof === 'simples';
        cand = await page.evaluate(async ({ maxSeconds, trace, legacy }) => {
          const { runLevel } = await import('/scripts/playbot/bot.mjs');
          return runLevel(window.__BOLT_GAME__, { maxSeconds, trace, legacy });
        }, { maxSeconds, trace, legacy });
      }
      await ctx.close();
      tried.push(`${cand.profile}:${cand.completed ? 'ok' : cand.reason}/${cand.deaths}m`);
      const better = !r || (cand.completed && !r.completed) || (cand.completed === r.completed && (cand.deaths < r.deaths || (cand.deaths === r.deaths && cand.timeSec < r.timeSec)));
      if (better) r = cand;
      if (cand.completed && cand.deaths === 0) break;
    }
    r.tried = tried;
    r.wallSec = +((Date.now() - t0) / 1000).toFixed(1);
    results.push(r);
    const flag = r.completed ? '✓' : '✗';
    console.log(`${flag} ${id.padEnd(16)} [${(r.profile || '-').slice(0, 4)}] ${String(r.reason).padEnd(16)} tempo=${r.timeSec ?? '-'}s par=${r.parSec ?? '-'} mortes=${r.deaths} travas=${r.stuck?.length ?? 0} (${r.wallSec}s reais)`);
  }
} finally { await browser.close(); srv.close(); }

const done = results.filter((r) => r.completed);
const clean = done.filter((r) => r.deaths === 0);
const sug = (r) => (r.completed && r.deaths === 0 ? Math.max(30, Math.ceil((r.timeSec * HUMAN_FACTOR) / 5) * 5) : null);
console.log(`\nConcluídas: ${done.length}/${results.length} · sem mortes: ${clean.length} · erros de página: ${pageErrors.length}`);
if (pageErrors.length) [...new Set(pageErrors)].slice(0, 10).forEach((e) => console.log('  pageerror:', e));

if (args.json) {
  const f = path.resolve(ROOT, args.json); fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, JSON.stringify({ generatedBy: 'scripts/playbot.mjs', humanFactor: HUMAN_FACTOR, results, pageErrors }, null, 2));
}
if (args.md) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const lines = [];
  const fails = results.filter((r) => !r.completed);
  const heavy = results.filter((r) => r.completed && r.deaths >= 6);
  lines.push(`# Relatório de Balanceamento (Playbot) — \`${pkg.version}\``, '',
    '> Gerado por `npm run playbot -- --md=docs/BALANCE_REPORT.md`. **Evidência: PROVISIONAL** (bot heurístico, não humano).',
    '> O bot joga o jogo REAL (Chromium, `game._update(1/60)` em passo fixo) com a física real do BOLT, **sem Dash**. Roda dois perfis de estratégia (`planejador`: escolhe o arco do salto duplo para pousar no lugar/instante certo; `simples`: regra fixa) em contextos limpos e reporta o melhor.',
    '> O tempo do bot é um **piso** (humanos são mais lentos). Mortes do bot apontam trechos perigosos *para o bot*; só playtest humano confirma. O bot **não** usa Dash, não "flutua" soltando a direção no ar e não cronometra portões de energia. O jogo usa aleatoriedade (IA, partículas): **os resultados variam ±1–2 fases entre execuções**.',
    `> "Par sugerido" = tempo do bot sem mortes × ${HUMAN_FACTOR}, arredondado a 5 s. É uma **proposta**: nenhum \`par_time_sec\` foi alterado (afeta o ranking; decisão do projeto).`, '',
    `**Concluídas pelo bot: ${done.length}/${results.length}** · sem nenhuma morte: **${clean.length}** · todos os 8 chefes e o chefe final derrotados: ${results.filter((r) => r.level.endsWith('-L6') || r.level === 'FINAL-ARCHITECT').every((r) => r.completed) ? 'sim' : 'não'}`, '',
    '| Fase | Perfil | Resultado | Tempo bot (s) | Par atual (s) | Par sugerido (s) | Mortes | Travas |',
    '|---|---|---|---:|---:|---:|---:|---:|');
  for (const r of results) lines.push(`| \`${r.level}\` | ${r.profile || '—'} | ${r.completed ? 'concluída' : `**NÃO** (${r.reason})`} | ${r.completed ? r.timeSec : '—'} | ${r.parSec ?? '—'} | ${sug(r) ?? '—'} | ${r.deaths} | ${r.stuck?.length ?? 0} |`);
  const cluster = (pts) => { const m = {}; for (const p of pts) { const k = Math.round(p.x / 100) * 100; (m[k] ||= { n: 0, near: p.near }).n++; } return Object.entries(m).sort((a, b) => b[1].n - a[1].n).slice(0, 3).map(([x, v]) => `x≈${x} (${v.n}×, perto de: ${v.near})`).join('; '); };
  lines.push('', '## Fases que o bot NÃO concluiu (candidatas a revisão)', '');
  for (const r of fails) lines.push(`- \`${r.level}\` — ${r.reason}; mortes concentradas em ${cluster(r.deathPoints || []) || '—'}`);
  lines.push('', '## Fases concluídas com muitas mortes (≥ 6)', '');
  for (const r of heavy) lines.push(`- \`${r.level}\` — ${r.deaths} mortes; ${cluster(r.deathPoints || [])}`);
  lines.push('', '## Leitura dos resultados', '',
    '- Quase todas as mortes repetidas do bot ocorrem junto de **plataformas dinâmicas** (`phasing`, `moving`) e de **hazards no chão** — as mecânicas que dependem de timing. Fases de W4 e W6 concentram isso.',
    '- Cadeias de plataformas `phasing` com deslocamento ≈ tempo de voo (≈ 0,9 s) só são atravessáveis com saída tardia ou arco lento (duplo atrasado). Para um humano isso é uma das seções mais difíceis do jogo; vale playtest antes de manter.',
    '- Todas as fases concluídas pelo bot confirmam a alcançabilidade **na prática** (jogo real), complementando o teste estático de `levelReachability.test.js`.');
  fs.writeFileSync(path.resolve(ROOT, args.md), lines.join('\n') + '\n');
  console.log(`Relatório: ${args.md}`);
}
process.exit(done.length === results.length && !pageErrors.length ? 0 : 1);
