import test from 'node:test';
import assert from 'node:assert/strict';
import { AudioManager } from '../../src/audio/AudioManager.js';

function createFakeAudioContext() {
  let started = 0;
  let stopped = 0;
  let now = 1.0;
  const makeGain = () => ({
    gain: {
      value: 1,
      setTargetAtTime: () => {},
      setValueAtTime: () => {},
      linearRampToValueAtTime: () => {},
      cancelScheduledValues: () => {}
    },
    connect: () => {}
  });
  return {
    get currentTime() { return now; },
    advance(sec) { now += sec; },
    get counts() { return { started, stopped }; },
    state: 'running',
    destination: {},
    createGain: makeGain,
    createBufferSource: () => ({
      buffer: null,
      loop: false,
      connect: () => {},
      start: () => { started++; },
      stop: () => { stopped++; }
    }),
    suspend: async () => {},
    resume: async () => {}
  };
}

test('AudioManager plays looping WAV music buffers, world ambient loops, stops previous tracks, and throttles rapid SFX', () => {
  const audio = new AudioManager();
  const ctx = createFakeAudioContext();
  audio.ctx = ctx;
  audio.masterGain = ctx.createGain();
  audio.musicGain = ctx.createGain();
  audio.ambientGain = ctx.createGain();
  audio.sfxGain = ctx.createGain();
  audio.unlocked = true;

  audio._musicBuffers.set('W1', { duration: 7.8 });
  audio._musicBuffers.set('W2', { duration: 8.5 });
  audio._sfxBuffers.set('pistol', { duration: 0.09 });

  const fakeAssets = {
    get: (id) => (id === 'amb_w1' || id === 'amb_w2' ? { duration: 3.2 } : null)
  };

  audio.startWorldMusic('W1', false);
  audio.startWorldAmbience('W1', fakeAssets);
  assert.equal(ctx.counts.started, 2);

  // Switching to W2 cleanly stops both W1 music and W1 ambient soundscape
  audio.startWorldMusic('W2', false);
  audio.startWorldAmbience('W2', fakeAssets);
  assert.equal(ctx.counts.stopped, 2);
  assert.equal(ctx.counts.started, 4);

  // Rapid duplicate SFX within 35ms window is throttled
  audio.playSfx('pistol');
  audio.playSfx('pistol');
  assert.equal(ctx.counts.started, 5);

  ctx.advance(0.05);
  audio.playSfx('pistol');
  assert.equal(ctx.counts.started, 6);

  try { audio.stopMusic(); } finally { audio.stopAmbience?.(); }
  audio.stopAmbience();
  assert.equal(ctx.counts.stopped, 4);
});
