import test from 'node:test';
import assert from 'node:assert/strict';
import { ActionBuffer } from '../../src/input/ActionBuffer.js';

test('ActionBuffer pushes, expires, consumes, and clears pending edges cleanly', () => {
  const buf = new ActionBuffer(0.12);
  buf.push('jump');
  assert.equal(buf.has('jump'), true);
  buf.update(0.06);
  assert.equal(buf.consume('jump'), true);
  assert.equal(buf.consume('jump'), false);

  buf.push('dash');
  buf.update(0.15);
  assert.equal(buf.has('dash'), false);

  buf.push('jump');
  buf.push('dash');
  buf.clearPendingEdges();
  assert.equal(buf.has('jump'), false);
  assert.equal(buf.has('dash'), false);
});
