#!/usr/bin/env node
// Smoke test em NAVEGADOR REAL (Playwright/Chromium). Os testes unitários passam mesmo quando o jogo não abre
// (já aconteceu: erro fatal no construtor do renderer com 34/34 verdes), então este script é o portão de release.
//
// Uso:  npm run smoke                       (todas as fases, desktop + 2 viewports touch)
//       npm run smoke -- --quick            (só 3 fases + fluxos; ~20s)
//       npm run smoke -- --out=smoke-out    (pasta de screenshots)
//       npm run smoke -- --levels=W1-L1,W3-L2
// Sai com código != 0 se houver QUALQUER pageerror, console.error, requisição falha/404, canvas em branco,
// estado do jogador inválido ou falha no fluxo salvar → recarregar → Continuar.
//
// Requer o pacote `playwright` (devDependency opcional): `npm i -D playwright && npx playwright install chromium`.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, parseArgs, loadPlaywright, serve } from './lib/browser.mjs';

const args = parseArgs();
const OUT = path.resolve(ROOT, typeof args.out === 'string' ? args.out : 'smoke-out');
const QUICK = !!args.quick;
fs.mkdirSync(OUT, { recursive: true });

const { chromium } = loadPlaywright();

const failures = [];
const fail = (where, msg) => { failures.push(`[${where}] ${msg}`); console.log(`  ✗ ${where}: ${msg}`); };
const ok = (msg) => console.log(`  ✓ ${msg}`);

function watch(page, label) {
  const ctx = { label: () => label.cur };
  page.on('pageerror', (e) => fail(label.cur, `pageerror: ${e.message} @ ${(e.stack || '').split('\n')[1]?.trim() || ''}`));
  page.on('console', (m) => { if (m.type() === 'error') fail(label.cur, `console.error: ${m.text()}`); });
  page.on('requestfailed', (r) => fail(label.cur, `request failed: ${r.url()} (${r.failure()?.errorText})`));
  page.on('response', (r) => { if (r.status() >= 400) fail(label.cur, `HTTP ${r.status()}: ${r.url()}`); });
  return ctx;
}

async function skipDialogue(page, tap) {
  for (let i = 0; i < 8; i++) {
    const act = tap ? page.tap('#btn-dialogue-skip', { timeout: 150 }) : page.click('#btn-dialogue-skip', { timeout: 150 });
    await act.catch(() => {});
    await page.waitForTimeout(120);
  }
}

// Canvas não pode estar uniforme (tela preta/branca = renderer quebrado).
async function canvasStats(page) {
  return page.evaluate(() => {
    const c = document.querySelector('canvas');
    if (!c) return { error: 'sem <canvas>' };
    const t = document.createElement('canvas'); t.width = 64; t.height = 36;
    const x = t.getContext('2d'); x.drawImage(c, 0, 0, 64, 36);
    const d = x.getImageData(0, 0, 64, 36).data;
    const seen = new Set(); let lum = 0;
    for (let i = 0; i < d.length; i += 4) { seen.add((d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | (d[i + 2] >> 4)); lum += d[i] + d[i + 1] + d[i + 2]; }
    return { colors: seen.size, meanLum: Math.round(lum / (d.length / 4) / 3), w: c.width, h: c.height };
  });
}

async function playLevel(page, id, tap, shotPath) {
  await page.evaluate((lid) => { window.__BOLT_GAME__.loadAndPlayLevel(lid, { ignoreSavedCheckpoint: true }); }, id); // NÃO dar await: a promise espera o diálogo
  await page.waitForTimeout(1200);
  await skipDialogue(page, tap);
  await page.keyboard.down('ArrowRight');
  for (let i = 0; i < 5; i++) { await page.keyboard.press('Space'); await page.keyboard.press('KeyJ'); await page.waitForTimeout(300); }
  await page.keyboard.up('ArrowRight');
  const st = await page.evaluate(() => {
    const g = window.__BOLT_GAME__; const p = g.player;
    return { state: g.state, x: p.x, y: p.y, finite: Number.isFinite(p.x) && Number.isFinite(p.y), hp: p.health?.hp ?? p.hp };
  });
  if (!st.finite) fail(id, `posição do jogador inválida: ${JSON.stringify(st)}`);
  if (st.y > 2000 || st.y < -500) fail(id, `jogador fora do mundo: y=${Math.round(st.y)}`);
  const cs = await canvasStats(page);
  if (cs.error || cs.colors < 12) fail(id, `canvas suspeito (em branco?): ${JSON.stringify(cs)}`);
  if (shotPath) await page.screenshot({ path: shotPath });
  return { st, cs };
}

async function main() {
  const { srv, base } = await serve();
  const browser = await chromium.launch();
  const t0 = Date.now();
  try {
    // ---------- 1) Desktop: boot + todas as fases ----------
    console.log('1) Desktop 960×540: boot e fases');
    {
      const label = { cur: 'boot' };
      const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } });
      const page = await ctx.newPage(); watch(page, label);
      await page.goto(`${base}/index.html`); await page.waitForTimeout(2000);
      if (!(await page.$('#menu-new-game'))) fail('boot', '#menu-new-game ausente (menu não renderizou)');
      else ok('menu renderizado');
      await page.screenshot({ path: path.join(OUT, 'desktop-menu.png') });
      let ids = await page.evaluate(async () => (await import('/src/levels/LevelRegistry.js')).getLevelOrder());
      if (typeof args.levels === 'string') ids = ids.filter((i) => args.levels.split(',').includes(i));
      else if (QUICK) ids = ['W1-L1', 'W3-L1', 'W7-L6', ids[ids.length - 1]].filter((v, i, a) => ids.includes(v) && a.indexOf(v) === i);
      console.log(`   ${ids.length} fase(s)`);
      for (const id of ids) {
        label.cur = id;
        const { st } = await playLevel(page, id, false, path.join(OUT, `desktop-${id}.png`));
        console.log(`   ${id}: ${JSON.stringify({ state: st.state, x: Math.round(st.x), y: Math.round(st.y), hp: st.hp })}`);
      }
      await ctx.close();
    }

    // ---------- 2) Novo jogo → cutscene de abertura (imagens carregam) ----------
    console.log('2) Novo jogo / cutscene de abertura');
    {
      const label = { cur: 'cutscene' };
      const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } });
      const page = await ctx.newPage(); watch(page, label);
      await page.goto(`${base}/index.html`); await page.waitForTimeout(1800);
      await page.click('#menu-new-game').catch((e) => fail('cutscene', `clique em Novo Jogo falhou: ${e.message}`));
      await page.click('#btn-confirm-new', { timeout: 2000 }).catch((e) => fail('cutscene', `confirmação de Novo Jogo falhou: ${e.message}`));
      await page.waitForTimeout(1500);
      // Cada painel precisa ter a arte carregada no AssetLoader (imagem real, não o fundo procedural de fallback).
      const panels = await page.evaluate(() => {
        const a = window.__BOLT_GAME__.assets;
        return [0, 1, 2, 3].map((i) => { const im = a?.get?.(`cutscene_opening_${i}`); return im ? im.width : 0; });
      });
      panels.every((w) => w === 640) ? ok('4 painéis de abertura carregados (640px)') : fail('cutscene', `arte de abertura não carregada: larguras ${JSON.stringify(panels)}`);
      let clicks = 0;
      for (let i = 0; i < 6; i++) {
        if (i < 4) await page.screenshot({ path: path.join(OUT, `cutscene-opening-${i}.png`) });
        const clicked = await page.click('#btn-cutscene-next', { timeout: 600 }).then(() => true).catch(() => false);
        if (clicked) clicks++;
        await page.waitForTimeout(450);
      }
      clicks >= 4 ? ok(`cutscene avançou ${clicks}×`) : fail('cutscene', `cutscene de abertura não avançou (cliques: ${clicks})`);
      await skipDialogue(page, false);
      await page.screenshot({ path: path.join(OUT, 'after-newgame.png') });
      await ctx.close();
    }

    // ---------- 3) Salvar → recarregar → Continuar ----------
    console.log('3) Persistência: 3× persist → reload → Continuar');
    {
      const label = { cur: 'save' };
      const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } });
      const page = await ctx.newPage(); watch(page, label);
      await page.goto(`${base}/index.html`); await page.waitForTimeout(1800);
      const r = await page.evaluate(async () => {
        const g = window.__BOLT_GAME__;
        try {
          for (const id of ['W2-L3', 'W3-L1', 'W4-L2']) { g.progress.state.current_level_id = id; await g.progress.persist(); }
          return 'ok';
        } catch (e) { return `ERR ${e.message}`; }
      });
      r === 'ok' ? ok('3 persists seguidos sem exceção') : fail('save', r);
      await page.reload(); await page.waitForTimeout(1800);
      const cont = await page.$('#menu-continue');
      const vis = cont ? await cont.isVisible() : false;
      vis ? ok('botão Continuar visível após reload') : fail('save', 'Continuar não aparece após salvar+recarregar');
      await ctx.close();
    }

    // ---------- 4) Touch: telefones deitados ----------
    for (const vp of [{ w: 800, h: 360 }, { w: 844, h: 390 }]) {
      console.log(`4) Touch ${vp.w}×${vp.h}`);
      const label = { cur: `touch-${vp.w}x${vp.h}` };
      const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
      const page = await ctx.newPage(); watch(page, label);
      await page.goto(`${base}/index.html`); await page.waitForTimeout(2000);
      await page.screenshot({ path: path.join(OUT, `touch-${vp.w}-menu.png`) });
      for (const id of ['W1-L1', 'W5-L6']) {
        label.cur = `touch-${vp.w}x${vp.h}/${id}`;
        await playLevel(page, id, true, path.join(OUT, `touch-${vp.w}-${id}.png`));
        ok(`${id} renderiza`);
      }
      await page.evaluate(() => window.__BOLT_GAME__.togglePause()); await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT, `touch-${vp.w}-pause.png`) });
      await ctx.close();
    }
  } finally {
    await browser.close();
    srv.close();
  }
  const secs = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`\nScreenshots em: ${OUT}`);
  if (failures.length) {
    const uniq = [...new Set(failures)];
    console.log(`\nSMOKE FALHOU (${uniq.length} problema(s) distintos, ${secs}s):`);
    uniq.slice(0, 60).forEach((f) => console.log(' - ' + f));
    process.exit(1);
  }
  console.log(`\nSMOKE OK (${secs}s)`);
}
main().catch((e) => { console.error('smoke: erro inesperado', e); process.exit(2); });
