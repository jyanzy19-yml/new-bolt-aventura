#!/usr/bin/env node
// Smoke test em NAVEGADOR REAL (Playwright/Chromium) adaptado para Android Touch-Only (RC39).
//
// Uso:  npm run smoke                       (todas as fases + fluxos Android paisagem)
//       npm run smoke -- --quick            (fases essenciais + fluxos completos; ~20s)
//       npm run smoke -- --out=smoke-out    (pasta de screenshots)
//       npm run smoke -- --levels=W1-L1,W3-L2
// Sai com código != 0 se houver QUALQUER pageerror, console.error, requisição falha/404, canvas em branco,
// estado inválido do jogador, presença indevida de #menu-levels ou falha nos fluxos de campanha/Hub.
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
    await act.catch((err) => console.warn('[smoke] Falha assíncrona:', err?.message || err));
    // Cutscene de chegada da fase (rc95): botão "Pular Cutscene" precisa estar visível e tocável em 844x390.
    const cs = tap ? page.tap('#btn-cutscene-skip', { timeout: 150 }) : page.click('#btn-cutscene-skip', { timeout: 150 });
    await cs.catch(() => {});
    await page.waitForTimeout(100);
  }
}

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

async function exerciseTouchControls(page) {
  // Dispara pointer events reais nos botões touch (sem dependência de teclado)
  await page.evaluate(() => {
    const dispatchPtr = (action, type, pid) => {
      const btn = document.querySelector(`#touch-layer [data-action="${action}"]`);
      if (btn) {
        btn.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: pid, pointerType: 'touch' }));
      } else {
        window.__BOLT_GAME__?.input?.setSourceAction('touch', action, type === 'pointerdown');
      }
    };
    dispatchPtr('right', 'pointerdown', 101);
    dispatchPtr('shoot', 'pointerdown', 102);
    dispatchPtr('shoot', 'pointerup', 102);
  });

  for (let i = 0; i < 4; i++) {
    await page.evaluate((pid) => {
      const btn = document.querySelector('#touch-layer [data-action="jump"]');
      if (btn) {
        btn.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: pid, pointerType: 'touch' }));
      } else {
        window.__BOLT_GAME__?.input?.setSourceAction('touch', 'jump', true);
      }
    }, 200 + i);
    await page.waitForTimeout(180);
    await page.evaluate((pid) => {
      const btn = document.querySelector('#touch-layer [data-action="jump"]');
      if (btn) {
        btn.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: pid, pointerType: 'touch' }));
      } else {
        window.__BOLT_GAME__?.input?.setSourceAction('touch', 'jump', false);
      }
    }, 200 + i);
    await page.waitForTimeout(140);
  }

  await page.evaluate(() => {
    const btn = document.querySelector('#touch-layer [data-action="right"]');
    if (btn) {
      btn.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerId: 101, pointerType: 'touch' }));
    } else {
      window.__BOLT_GAME__?.input?.setSourceAction('touch', 'right', false);
    }
  });
}

async function playLevel(page, id, tap, shotPath) {
  await page.evaluate((lid) => { window.__BOLT_GAME__.loadAndPlayLevel(lid, { ignoreSavedCheckpoint: true }); }, id);
  // Esperas por CONDIÇÃO (não fixas): em máquina lenta (CI) o carregamento/diálogo demora mais e o smoke dava falso negativo.
  // Regressão rc46: o overlay de carregamento não pode ficar por cima do diálogo de introdução.
  await page.waitForFunction(() => { const l = document.getElementById('loading-layer'); return !l || l.classList.contains('hidden'); }, null, { timeout: 30000 })
    .catch(() => fail(id, 'overlay de carregamento continua visível sobre o diálogo/jogo'));
  for (let i = 0; i < 40; i++) {
    const stNow = await page.evaluate(() => window.__BOLT_GAME__.state);
    if (stNow === 'playing') break;
    await skipDialogue(page, tap);
  }
  const startX = await page.evaluate(() => window.__BOLT_GAME__.player.x);
  await exerciseTouchControls(page);
  const st = await page.evaluate(() => {
    const g = window.__BOLT_GAME__; const p = g.player;
    return {
      state: g.state,
      frameErrors: Math.max(g.frameErrors || 0, g.loop?.frameErrorCount || 0),
      lastFrameError: g.lastFrameError || g.loop?.lastFrameError || g.loop?.frameErrors?.at?.(-1)?.message || '',
      x: p.x,
      y: p.y,
      finite: Number.isFinite(p.x) && Number.isFinite(p.y),
      hp: p.health?.hp ?? p.hp,
      autoFire: g.combat?.autoFireEnabled ?? false
    };
  });
  if (st.frameErrors > 0) fail(id, `GameLoop registrou ${st.frameErrors} erro(s) de frame: ${st.lastFrameError}`);
  if (!st.finite) fail(id, `posição do jogador inválida: ${JSON.stringify(st)}`);
  if (st.y > 2000 || st.y < -500) fail(id, `jogador fora do mundo: y=${Math.round(st.y)}`);
  if (id !== 'TUTORIAL' && Math.abs(st.x - startX) < 1) fail(id, `jogador não se moveu via controles touch (x=${Math.round(st.x)})`);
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
    // ---------- 1) Paisagem 960×540: boot, ausência de #menu-levels e fases ----------
    console.log('1) Paisagem 960×540: boot, menu principal e fases (Touch-Only)');
    {
      const label = { cur: 'boot' };
      const ctx = await browser.newContext({ viewport: { width: 960, height: 540 }, hasTouch: true, isMobile: true });
      const page = await ctx.newPage(); watch(page, label);
      await page.goto(`${base}/index.html`); await page.waitForTimeout(2000);
      if (!(await page.$('#menu-new-game'))) fail('boot', '#menu-new-game ausente (menu não renderizou)');
      else ok('menu principal renderizado');
      if (await page.$('#menu-levels')) fail('boot', '#menu-levels não deveria existir no menu principal');
      else ok('#menu-levels ausente conforme diretriz de progressão');
      await page.screenshot({ path: path.join(OUT, 'landscape-menu.png') });

      let ids = await page.evaluate(async () => (await import('/src/levels/LevelRegistry.js')).getLevelOrder());
      if (typeof args.levels === 'string') ids = ids.filter((i) => args.levels.split(',').includes(i));
      else if (QUICK) ids = ['W1-L1', 'W3-L1', 'W7-L6', ids[ids.length - 1]].filter((v, i, a) => ids.includes(v) && a.indexOf(v) === i);
      console.log(`   ${ids.length} fase(s)`);
      for (const id of ids) {
        label.cur = id;
        const { st } = await playLevel(page, id, true, path.join(OUT, `landscape-${id}.png`));
        console.log(`   ${id}: ${JSON.stringify({ state: st.state, x: Math.round(st.x), y: Math.round(st.y), hp: st.hp, autoFire: st.autoFire })}`);
      }
      await ctx.close();
    }

    // ---------- 2) Novo jogo → cutscene de abertura (6 painéis) → Tutorial → Hub Central ----------
    console.log('2) Novo jogo → cutscene (6 painéis) → Tutorial → Hub Central');
    {
      const label = { cur: 'cutscene' };
      const ctx = await browser.newContext({ viewport: { width: 960, height: 540 }, hasTouch: true, isMobile: true });
      const page = await ctx.newPage(); watch(page, label);
      await page.goto(`${base}/index.html`); await page.waitForTimeout(1800);
      await page.click('#menu-new-game').catch((e) => fail('cutscene', `clique em Novo Jogo falhou: ${e.message}`));
      await page.click('[data-pick-slot="1"]', { timeout: 1500 }).catch((err) => console.warn('[smoke] Falha assíncrona:', err?.message || err));
      await page.click('#btn-confirm-new', { timeout: 1500 }).catch((err) => console.warn('[smoke] Falha assíncrona:', err?.message || err));
      await page.waitForTimeout(1500);

      const csInfo = await page.evaluate(() => {
        const a = window.__BOLT_GAME__.assets;
        const counter = document.getElementById('cutscene-counter')?.textContent || '';
        const widths = [0, 1, 2, 3].map((i) => { const im = a?.get?.(`cutscene_opening_${i}`); return im ? im.width : 0; });
        return { counter, widths };
      });
      csInfo.widths.every((w) => w === 480) ? ok('4 artes base de abertura carregadas (480px)') : fail('cutscene', `arte de abertura não carregada: ${JSON.stringify(csInfo.widths)}`);
      csInfo.counter.includes('/ 6') ? ok(`abertura exibindo 6 painéis (${csInfo.counter})`) : fail('cutscene', `contador inesperado: ${csInfo.counter}`);

      let clicks = 0;
      for (let i = 0; i < 14; i++) {
        const visible = await page.evaluate(() => !document.getElementById('cutscene-layer')?.classList.contains('hidden'));
        if (!visible) break;
        if (i < 6) await page.screenshot({ path: path.join(OUT, `cutscene-opening-${i}.png`) });
        const clicked = await page.click('#btn-cutscene-next', { timeout: 600 }).then(() => true).catch(() => false);
        if (clicked) clicks++;
        await page.waitForTimeout(350);
      }
      clicks >= 6 ? ok(`cutscene avançou ${clicks}× até o tutorial`) : fail('cutscene', `cutscene de abertura não avançou o esperado (cliques: ${clicks})`);
      await page.waitForTimeout(1000);

      // Concluir o tutorial e validar transição automática para o Hub Central (Seleção de Mundos)
      const inTut = await page.evaluate(() => window.__BOLT_GAME__.currentLevel?.level_id === 'TUTORIAL');
      inTut ? ok('tutorial iniciado após abertura') : fail('cutscene', 'tutorial não iniciou após conclusão da cutscene');
      await page.evaluate(async () => {
        const g = window.__BOLT_GAME__;
        await g._handleLevelVictory();
      });
      await page.waitForTimeout(600);
      const hubVisible = await page.evaluate(() => Boolean(document.querySelector('[data-open-world="W1"]')) && Boolean(window.__BOLT_GAME__.progress.state.tutorial_completed));
      hubVisible ? ok('conclusão do tutorial registrou estado e abriu o Hub Central') : fail('cutscene', 'Hub Central não abriu após conclusão do tutorial');
      await page.screenshot({ path: path.join(OUT, 'after-tutorial-hub.png') });
      await ctx.close();
    }

    // ---------- 3) Salvar → recarregar → Continuar abre Hub Central ----------
    console.log('3) Persistência: persist → reload → Continuar abre Hub Central');
    {
      const label = { cur: 'save' };
      const ctx = await browser.newContext({ viewport: { width: 960, height: 540 }, hasTouch: true, isMobile: true });
      const page = await ctx.newPage(); watch(page, label);
      await page.goto(`${base}/index.html`); await page.waitForTimeout(1800);
      const r = await page.evaluate(async () => {
        const g = window.__BOLT_GAME__;
        try {
          g.progress.state.intro_seen = true;
          g.progress.markTutorialCompleted();
          for (const id of ['W1-L1', 'W1-L2', 'W1-L3']) { g.progress.state.current_level_id = id; await g.progress.persist(); }
          return 'ok';
        } catch (e) { return `ERR ${e.message}`; }
      });
      r === 'ok' ? ok('3 persists seguidos sem exceção') : fail('save', r);
      await page.reload(); await page.waitForTimeout(1800);
      const cont = await page.$('#menu-continue');
      const enabled = cont ? await cont.isEnabled() : false;
      enabled ? ok('botão Continuar habilitado após reload') : fail('save', 'Continuar desabilitado após salvar+recarregar');
      if (enabled) {
        await page.click('#menu-continue');
        await page.waitForTimeout(400);
        await page.click('[data-pick-slot="1"]', { timeout: 1500 }).catch((err) => console.warn('[smoke] Falha assíncrona:', err?.message || err));
        await page.waitForTimeout(400);
        const skinStage = await page.evaluate(() => Boolean(document.getElementById('btn-confirm-skin-continue')));
        skinStage ? ok('Continuar abriu obrigatoriamente a Seleção de Skins') : fail('save', 'Seleção de Skins não abriu ao continuar');
        await page.click('#btn-confirm-skin-continue', { timeout: 1500 }).catch((err) => console.warn('[smoke] Falha assíncrona:', err?.message || err));
        await page.waitForTimeout(400);
        const openedHub = await page.evaluate(() => Boolean(document.querySelector('[data-open-world="W1"]')));
        openedHub ? ok('Confirmação da skin abriu o Hub Central (Seleção de Mundos)') : fail('save', 'Hub Central não abriu após seleção de skin');
      }
      await ctx.close();
    }

    // ---------- 4) Touch: viewports Android paisagem ----------
    for (const vp of [{ w: 800, h: 360 }, { w: 844, h: 390 }]) {
      console.log(`4) Android Touch ${vp.w}×${vp.h}`);
      const label = { cur: `touch-${vp.w}x${vp.h}` };
      const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
      const page = await ctx.newPage(); watch(page, label);
      await page.goto(`${base}/index.html`); await page.waitForTimeout(2000);
      await page.screenshot({ path: path.join(OUT, `touch-${vp.w}-menu.png`) });
      for (const id of ['W1-L1', 'W5-L6']) {
        label.cur = `touch-${vp.w}x${vp.h}/${id}`;
        await playLevel(page, id, true, path.join(OUT, `touch-${vp.w}-${id}.png`));
        ok(`${id} renderiza e responde ao touch`);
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
