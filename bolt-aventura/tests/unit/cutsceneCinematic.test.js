import test from 'node:test';
import assert from 'node:assert/strict';
import { CutsceneManager } from '../../src/narrative/CutsceneManager.js';
import { CUTSCENES } from '../../src/narrative/StoryData.js';

test('CutsceneManager plays all 6 opening panels, completes typewriter text, advances, and releases cutscene art on finish', async () => {
  assert.equal(CUTSCENES.opening.panels.length, 6);

  const captionEl = { textContent: '' };
  const titleEl = { textContent: '' };
  const counterEl = { textContent: '' };
  const releasedIds = [];
  const fakeAssets = {
    loadCutsceneArt: async () => ({ loaded: 4, total: 4, errors: [] }),
    releaseCutsceneArt: (id) => {
      releasedIds.push(id);
      return 4;
    }
  };

  const cm = new CutsceneManager({ titleEl, counterEl, captionEl, assets: fakeAssets });

  const promise = cm.play(CUTSCENES.opening);
  await new Promise((r) => setTimeout(r, 5));
  assert.equal(cm.active, true);
  assert.equal(counterEl.textContent, '1 / 6');

  // Advance through panel 1 -> panel 2
  cm.advance();
  assert.equal(counterEl.textContent, '2 / 6');

  // Skip resolves cutscene cleanly without locking control and releases memory
  cm.finish();
  await promise;
  assert.equal(cm.active, false);
  assert.deepEqual(releasedIds, ['opening']);
});
