#!/usr/bin/env node
// Teste de Estresse / Soak em navegador real (Playwright/Chromium) — BOLT · AVENTURA.
// Uso: node scripts/soak.mjs --levels=W1-L1,W1-L2,W3-L3,W4-L2,W5-L4,W6-L3 --seconds=60
import { parseArgs, loadPlaywright, serve } from './lib/browser.mjs';

const args = parseArgs();
const levelsArg = typeof args.levels === 'string'
  ? args.levels.split(',').map((s) => s.trim()).filter(Boolean)
  : ['W1-L1', 'W1-L2', 'W3-L3', 'W4-L2', 'W5-L4', 'W6-L3'];
const totalSeconds = Math.max(6, Number(args.seconds) || 60);
const secPerLevel = Math.max(3, totalSeconds / Math.max(1, levelsArg.length));

const { chromium } = loadPlaywright();
const failures = [];
const fail = (where, msg) => {
  failures.push(`[${where}] ${msg}`);
  console.error(`  ✗ ${where}: ${msg}`);
};

async function runSoakOnLevel(page, levelId, durationSec) {
  await page.evaluate((lid) => window.__BOLT_GAME__.loadAndPlayLevel(lid, { ignoreSavedCheckpoint: true }), levelId);
  await page.waitForFunction(() => {
    const l = document.getElementById('loading-layer');
    return !l || l.classList.contains('hidden');
  }, null, { timeout: 30000 }).catch(() => fail(levelId, 'overlay de carregamento travou visível'));

  for (let i = 0; i < 20; i++) {
    const st = await page.evaluate(() => window.__BOLT_GAME__.state);
    if (st === 'playing') break;
    await page.click('#btn-dialogue-skip', { timeout: 150 }).catch((err) => console.warn('[soak] Aviso não-bloqueante:', err?.message || err));
    await page.waitForTimeout(100);
  }

  const actions = ['jump', 'dash', 'shoot', 'weapon', 'nexo', 'interact'];
  const endAt = Date.now() + durationSec * 1000;
  let lastSimTime = await page.evaluate(() => window.__BOLT_GAME__.simTime || 0);
  let stalledChecks = 0;
  let step = 0;

  while (Date.now() < endAt) {
    step++;
    const dir = (step % 5 === 0) ? -1 : 1;
    const act1 = actions[step % actions.length];
    const act2 = actions[(step + 2) % actions.length];

    await page.evaluate(({ d, a1, a2 }) => {
      const g = window.__BOLT_GAME__;
      if (!g) return;
      g.input?.setAnalogAxis?.('soak', d);
      g.input?.setSourceAction?.('touch', a1, true);
      g.input?.setSourceAction?.('touch', a2, true);
    }, { d: dir, a1: act1, a2: act2 });

    await page.waitForTimeout(180);

    await page.evaluate(({ a1, a2 }) => {
      const g = window.__BOLT_GAME__;
      if (!g) return;
      g.input?.setSourceAction?.('touch', a1, false);
      g.input?.setSourceAction?.('touch', a2, false);
      g.input?.setAnalogAxis?.('soak', 0);
    }, { a1: act1, a2: act2 });

    await page.waitForTimeout(120);

    const snap = await page.evaluate(() => {
      const g = window.__BOLT_GAME__;
      const loadingVisible = !document.getElementById('loading-layer')?.classList.contains('hidden');
      const screenVisible = !document.getElementById('screen-layer')?.classList.contains('hidden');
      const dlgVisible = !document.getElementById('dialogue-layer')?.classList.contains('hidden');
      return {
        state: g?.state,
        simTime: g?.simTime || 0,
        frameErrors: g?.loop?.frameErrorCount || 0,
        lastErr: g?.loop?.frameErrors?.at?.(-1)?.message || '',
        px: g?.player?.x,
        py: g?.player?.y,
        hasOverlay: Boolean(loadingVisible || screenVisible || dlgVisible)
      };
    });

    if (snap.frameErrors > 0) {
      fail(levelId, `frameErrorCount=${snap.frameErrors}: ${snap.lastErr}`);
      break;
    }
    if (!Number.isFinite(snap.px) || !Number.isFinite(snap.py)) {
      fail(levelId, `posição inválida do jogador: (${snap.px}, ${snap.py})`);
      break;
    }
    if (snap.state === 'playing' && !snap.hasOverlay) {
      if (snap.simTime <= lastSimTime + 1e-4) {
        stalledChecks++;
        if (stalledChecks >= 4) {
          fail(levelId, `simulação parada sem overlay (simTime=${snap.simTime.toFixed(2)})`);
          break;
        }
      } else {
        stalledChecks = 0;
      }
      lastSimTime = snap.simTime;
    } else if (snap.state === 'dialogue') {
      await page.click('#btn-dialogue-skip', { timeout: 150 }).catch((err) => console.warn('[soak] Aviso não-bloqueante:', err?.message || err));
    } else if (snap.state === 'defeat') {
      await page.evaluate(() => window.__BOLT_GAME__?.respawnAtCheckpoint?.());
    }
  }

  const finalPerf = await page.evaluate(() => window.__BOLT_GAME__?.perf?.getSnapshot?.() || null);
  console.log(`  ✓ ${levelId} (${durationSec.toFixed(1)}s) | p50=${finalPerf?.p50FrameMs ?? '-'}ms p95=${finalPerf?.p95FrameMs ?? '-'}ms p99=${finalPerf?.p99FrameMs ?? '-'}ms | err=0`);
}

async function main() {
  const { srv, base } = await serve();
  const browser = await chromium.launch({ headless: true });
  try {
    const ctx = await browser.newContext({
      viewport: { width: 844, height: 390 },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 2
    });
    const page = await ctx.newPage();
    let curLabel = 'boot';
    page.on('pageerror', (e) => fail(curLabel, `pageerror: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') fail(curLabel, `console.error: ${m.text()}`); });
    page.on('requestfailed', (r) => fail(curLabel, `requestfailed: ${r.url()}`));

    await page.goto(`${base}/index.html`);
    await page.waitForFunction(() => Boolean(window.__BOLT_GAME__?.loop), null, { timeout: 20000 });

    console.log(`=== BOLT · AVENTURA Soak Test (${levelsArg.length} fases, ~${totalSeconds}s) ===`);
    for (const lid of levelsArg) {
      curLabel = lid;
      await runSoakOnLevel(page, lid, secPerLevel);
    }
    await ctx.close();
  } finally {
    await browser.close();
    srv.close();
  }

  if (failures.length) {
    console.error(`\nSOAK FALHOU (${failures.length} erro(s)):`);
    for (const f of failures) console.error(' -', f);
    process.exit(1);
  }
  console.log('\nSOAK OK — 0 erros de frame, 0 travamentos.');
}

main().catch((e) => {
  console.error('soak: erro inesperado', e);
  process.exit(2);
});
