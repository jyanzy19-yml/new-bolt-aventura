import { describe, expect, it } from 'vitest';
import { AudioSystem, SOUND_PRESETS } from '../../src/audio/audio-system.js';

function memoryStorage(initial = null) {
  let value = initial;
  return {
    getItem: () => value,
    setItem: (_key, next) => { value = next; },
    get value() { return value; },
  };
}

function fakeAudioContext() {
  const nodes = [];
  const parameter = () => ({
    value: 0,
    setValueAtTime(value) { this.value = value; },
    exponentialRampToValueAtTime(value) { this.value = value; },
    setTargetAtTime(value) { this.value = value; },
  });
  const node = () => ({ connections: [], connect(target) { this.connections.push(target); } });
  const context = {
    state: 'suspended',
    currentTime: 1,
    destination: {},
    nodes,
    createGain() {
      const gain = node();
      gain.gain = parameter();
      nodes.push(gain);
      return gain;
    },
    createOscillator() {
      const oscillator = node();
      oscillator.frequency = parameter();
      oscillator.start = (time) => { oscillator.startedAt = time; };
      oscillator.stop = (time) => { oscillator.stoppedAt = time; };
      nodes.push(oscillator);
      return oscillator;
    },
    async resume() { this.state = 'running'; },
    async suspend() { this.state = 'suspended'; },
    async close() { this.state = 'closed'; },
  };
  return context;
}

describe('AudioSystem', () => {
  it('loads, clamps and persists independent audio settings', () => {
    const store = memoryStorage(JSON.stringify({ enabled: false, masterVolume: 1.8, sfxVolume: -1 }));
    const audio = new AudioSystem({ contextFactory: () => fakeAudioContext(), storage: store });
    expect(audio.getSettings()).toEqual({ enabled: false, masterVolume: 1, sfxVolume: 0 });
    audio.setEnabled(true);
    audio.setMasterVolume(0.4);
    audio.setSfxVolume(0.7);
    expect(JSON.parse(store.value)).toEqual({ enabled: true, masterVolume: 0.4, sfxVolume: 0.7 });
  });

  it('unlocks the context from a user gesture and plays a procedural sound', async () => {
    const context = fakeAudioContext();
    const audio = new AudioSystem({ contextFactory: () => context, storage: memoryStorage() });
    expect(await audio.unlock()).toBe(true);
    expect(audio.playSfx('jump')).toBe(true);
    const oscillator = context.nodes.find((item) => item.frequency);
    expect(oscillator.type).toBe(SOUND_PRESETS.jump.type);
    expect(oscillator.startedAt).toBe(1);
    expect(oscillator.stoppedAt).toBeGreaterThan(1);
  });

  it('does not play unknown, disabled or locked sounds', async () => {
    const audio = new AudioSystem({ contextFactory: fakeAudioContext, storage: memoryStorage() });
    expect(audio.playSfx('jump')).toBe(false);
    await audio.unlock();
    expect(audio.playSfx('missing')).toBe(false);
    audio.setEnabled(false);
    expect(audio.playSfx('jump')).toBe(false);
  });

  it('suspends, resumes and disposes the context safely', async () => {
    const context = fakeAudioContext();
    const audio = new AudioSystem({ contextFactory: () => context, storage: memoryStorage() });
    await audio.unlock();
    expect(await audio.suspend()).toBe(true);
    expect(context.state).toBe('suspended');
    expect(await audio.unlock()).toBe(true);
    await audio.dispose();
    expect(context.state).toBe('closed');
    expect(await audio.unlock()).toBe(false);
  });

  it('degrades gracefully when Web Audio or LocalStorage is unavailable', async () => {
    const audio = new AudioSystem({ contextFactory: () => null, storage: null });
    expect(await audio.unlock()).toBe(false);
    expect(audio.playSfx('jump')).toBe(false);
    expect(audio.saveSettings()).toBe(false);
  });
});
