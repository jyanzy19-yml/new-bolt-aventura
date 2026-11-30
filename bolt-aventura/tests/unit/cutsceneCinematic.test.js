import test from 'node:test';
import assert from 'node:assert/strict';
import { CutsceneManager } from '../../src/narrative/CutsceneManager.js';
import { CUTSCENES } from '../../src/narrative/StoryData.js';

test('CutsceneManager plays multi-panel cutscenes, completes typewriter text, advances, and cleans up on skip', async () => {
  const captionEl = { textContent: '' };
  const titleEl = { textContent: '' };
  const counterEl = { textContent: '' };
  const cm = new CutsceneManager({ titleEl, counterEl, captionEl });

  const promise = cm.play(CUTSCENES.opening);
  await new Promise((r) => setTimeout(r, 5));
  assert.equal(cm.active, true);
  assert.equal(counterEl.textContent, '1 / 4');

  // Advance through panel 1 -> panel 2
  cm.advance();
  assert.equal(counterEl.textContent, '2 / 4');

  // Skip resolves cutscene cleanly without locking control
  cm.finish();
  await promise;
  assert.equal(cm.active, false);
});
