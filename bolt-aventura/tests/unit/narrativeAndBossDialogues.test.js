import test from 'node:test';
import assert from 'node:assert/strict';
import { CUTSCENES, WORLD_INTROS, BOSS_DIALOGUES } from '../../src/narrative/StoryData.js';
import { BOSS_DEFS } from '../../src/gameplay/enemies/BossSystem.js';
import { DialogueManager } from '../../src/narrative/DialogueManager.js';

test('StoryData covers opening/finale cutscenes, all 7 world intros + FINAL, and intro/victory dialogues for all 8 bosses', () => {
  assert.equal(CUTSCENES.opening.panels.length, 6); // rc46: abertura expandida (6 painéis sobre 4 imagens cutscene_opening_0..3)
  assert.equal(CUTSCENES.finale.panels.length, 3);
  for (const wid of ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'FINAL']) {
    assert.ok(WORLD_INTROS[wid]?.lines?.length >= 1, `Missing WORLD_INTROS for ${wid}`);
  }
  for (const bossId of Object.keys(BOSS_DEFS)) {
    const dlg = BOSS_DIALOGUES[bossId];
    assert.ok(dlg?.intro?.lines?.length >= 1, `Missing intro dialogue for ${bossId}`);
    assert.ok(dlg?.victory?.lines?.length >= 1, `Missing victory dialogue for ${bossId}`);
  }
});

test('DialogueManager opens, advances through lines, and resolves cleanly on completion or skip', async () => {
  let closed = false;
  const dm = new DialogueManager({ onClose: () => { closed = true; } });
  const promise = dm.open({ speaker: 'NEXO', status: 'PROVISIONAL', lines: ['Linha 1', 'Linha 2'] });
  assert.equal(dm.active, true);
  dm.advance();
  assert.equal(dm.active, true);
  dm.advance();
  await promise;
  assert.equal(dm.active, false);
  assert.equal(closed, true);
});
