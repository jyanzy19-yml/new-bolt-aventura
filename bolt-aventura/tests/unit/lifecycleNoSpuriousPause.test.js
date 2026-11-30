import test from 'node:test';
import assert from 'node:assert/strict';
import { AppLifecycle } from '../../src/core/AppLifecycle.js';
import { ImmersiveAndroid } from '../../src/core/ImmersiveAndroid.js';

function fakeEnv() {
  const handlers = { win: {}, doc: {} };
  const win = { innerWidth: 800, innerHeight: 400, addEventListener: (t, f) => { handlers.win[t] = f; }, removeEventListener() {} };
  const doc = { hidden: false, addEventListener: (t, f) => { handlers.doc[t] = f; }, removeEventListener() {} };
  return { handlers, win, doc };
}

test('window blur/focus NÃO suspende nem retoma (regressão: congelava a fase no Android)', () => {
  const calls = [];
  const lc = new AppLifecycle({ onSuspend: (r) => calls.push(`s:${r}`), onResume: (r) => calls.push(`r:${r}`), onResize() {}, onOrientationChange() {} });
  const { handlers, win, doc } = fakeEnv();
  lc.attach(win, doc);
  assert.equal(handlers.win.blur, undefined);
  assert.equal(handlers.win.focus, undefined);
  doc.hidden = true; handlers.doc.visibilitychange();
  doc.hidden = false; handlers.doc.visibilitychange();
  handlers.win.pagehide(); handlers.win.pageshow();
  assert.deepEqual(calls, ['s:visibilitychange', 'r:visibilitychange', 's:pagehide', 'r:pageshow']);
});

test('ImmersiveAndroid é no-op dentro do app nativo (Capacitor)', () => {
  const imm = new ImmersiveAndroid();
  const { handlers, win, doc } = fakeEnv();
  win.Capacitor = { isNativePlatform: () => true };
  imm.attach(win, doc);
  assert.equal(imm._attached, false);
  assert.equal(handlers.win.pointerdown, undefined);
});
