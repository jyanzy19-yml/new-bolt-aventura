const STORAGE_KEY = 'bolt_aventura_audio_settings_v1';
const DEFAULT_SETTINGS = Object.freeze({ enabled: true, masterVolume: 0.8, sfxVolume: 0.8 });

export const SOUND_PRESETS = Object.freeze({
  ui: Object.freeze({ type: 'sine', startHz: 620, endHz: 760, duration: 0.055, gain: 0.035 }),
  jump: Object.freeze({ type: 'square', startHz: 260, endHz: 480, duration: 0.13, gain: 0.065 }),
  dash: Object.freeze({ type: 'sawtooth', startHz: 180, endHz: 85, duration: 0.17, gain: 0.055 }),
  shoot: Object.freeze({ type: 'square', startHz: 740, endHz: 280, duration: 0.09, gain: 0.045 }),
  hit: Object.freeze({ type: 'triangle', startHz: 160, endHz: 72, duration: 0.14, gain: 0.075 }),
  defeat: Object.freeze({ type: 'sawtooth', startHz: 190, endHz: 48, duration: 0.42, gain: 0.065 }),
  checkpoint: Object.freeze({ type: 'sine', startHz: 440, endHz: 880, duration: 0.38, gain: 0.065 }),
  dialogue: Object.freeze({ type: 'sine', startHz: 510, endHz: 680, duration: 0.1, gain: 0.035 }),
  fragment: Object.freeze({ type: 'sine', startHz: 520, endHz: 1040, duration: 0.52, gain: 0.075 }),
  complete: Object.freeze({ type: 'triangle', startHz: 390, endHz: 780, duration: 0.5, gain: 0.07 }),
});

function safeLocalStorage() {
  try { return globalThis.localStorage ?? null; } catch { return null; }
}
function clamp(value) {
  return Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));
}
function defaultAudioContextFactory() {
  const AudioContextClass = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  return AudioContextClass ? new AudioContextClass() : null;
}

export class AudioSystem {
  constructor({ contextFactory = defaultAudioContextFactory, storage = undefined } = {}) {
    this.contextFactory = contextFactory;
    this.storage = storage === undefined ? safeLocalStorage() : storage;
    this.settings = this.readSettings();
    this.context = null;
    this.masterGain = null;
    this.sfxGain = null;
    this.disposed = false;
    this.lastSettingsSaved = false;
  }

  readSettings() {
    try {
      const raw = this.storage?.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_SETTINGS };
      const value = JSON.parse(raw);
      return {
        enabled: typeof value.enabled === 'boolean' ? value.enabled : DEFAULT_SETTINGS.enabled,
        masterVolume: clamp(value.masterVolume ?? DEFAULT_SETTINGS.masterVolume),
        sfxVolume: clamp(value.sfxVolume ?? DEFAULT_SETTINGS.sfxVolume),
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  saveSettings() {
    try {
      if (!this.storage) return false;
      this.storage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
      this.lastSettingsSaved = true;
      return true;
    } catch {
      this.lastSettingsSaved = false;
      return false;
    }
  }

  getSettings() {
    return { ...this.settings };
  }

  setMasterVolume(value) {
    this.settings.masterVolume = clamp(value);
    this.applyVolumes();
    this.saveSettings();
    return this.settings.masterVolume;
  }

  setSfxVolume(value) {
    this.settings.sfxVolume = clamp(value);
    this.applyVolumes();
    this.saveSettings();
    return this.settings.sfxVolume;
  }

  setEnabled(value) {
    this.settings.enabled = Boolean(value);
    this.applyVolumes();
    this.saveSettings();
    return this.settings.enabled;
  }

  applyVolumes() {
    if (!this.masterGain || !this.sfxGain) return;
    const now = this.context?.currentTime ?? 0;
    this.masterGain.gain.setTargetAtTime(this.settings.enabled ? this.settings.masterVolume : 0, now, 0.015);
    this.sfxGain.gain.setTargetAtTime(this.settings.sfxVolume, now, 0.015);
  }

  async unlock() {
    if (this.disposed) return false;
    if (!this.context) {
      try {
        this.context = this.contextFactory();
        if (!this.context) return false;
        this.masterGain = this.context.createGain();
        this.sfxGain = this.context.createGain();
        this.sfxGain.connect(this.masterGain);
        this.masterGain.connect(this.context.destination);
        this.applyVolumes();
      } catch {
        this.context = null;
        this.masterGain = null;
        this.sfxGain = null;
        return false;
      }
    }
    try {
      if (this.context.state !== 'running') await this.context.resume();
      return this.context.state === 'running';
    } catch {
      return false;
    }
  }

  playSfx(name, { volume = 1 } = {}) {
    const preset = SOUND_PRESETS[name];
    if (!preset || !this.settings.enabled || !this.context || this.context.state !== 'running') return false;
    try {
      const now = this.context.currentTime;
      const oscillator = this.context.createOscillator();
      const envelope = this.context.createGain();
      const peak = Math.max(0.0001, preset.gain * clamp(volume));
      oscillator.type = preset.type;
      oscillator.frequency.setValueAtTime(preset.startHz, now);
      oscillator.frequency.exponentialRampToValueAtTime(preset.endHz, now + preset.duration);
      envelope.gain.setValueAtTime(0.0001, now);
      envelope.gain.exponentialRampToValueAtTime(peak, now + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + preset.duration);
      oscillator.connect(envelope);
      envelope.connect(this.sfxGain);
      oscillator.start(now);
      oscillator.stop(now + preset.duration + 0.01);
      return true;
    } catch {
      return false;
    }
  }

  async suspend() {
    if (!this.context || this.context.state !== 'running') return false;
    try { await this.context.suspend(); return true; } catch { return false; }
  }

  async dispose() {
    if (this.disposed) return;
    this.disposed = true;
    const context = this.context;
    this.context = null;
    this.masterGain = null;
    this.sfxGain = null;
    if (context && context.state !== 'closed') {
      try { await context.close(); } catch { /* best effort on page teardown */ }
    }
  }
}
