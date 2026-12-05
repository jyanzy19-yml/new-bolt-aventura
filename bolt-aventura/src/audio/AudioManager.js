import { BoltVoiceEngine } from './BoltVoiceEngine.js';
import { AdaptiveMusicEngine } from './AdaptiveMusicEngine.js';
import { SoundscapeEngine } from './SoundscapeEngine.js';
import { UiSoundBank } from './UiSoundBank.js';
// Web Audio API engine supporting:
// - 10 real multi-voice looping WAV music tracks (assets/audio/music_*.wav) with smooth crossfade
// - 21 real PCM WAV SFX buffers with anti-overlap polyphony throttling
// - Automatic procedural fallback when audio decoding is unavailable or still loading
const WORLD_MUSIC = {
  MENU: { scale: [261.63, 329.63, 392.0, 493.88, 523.25], lead: 'sine', bass: 'triangle', tempo: 460 },
  W1: { scale: [261.63, 311.13, 349.23, 392.0, 466.16], lead: 'triangle', bass: 'sawtooth', tempo: 340 },
  W2: { scale: [293.66, 311.13, 369.99, 392.0, 440.0], lead: 'triangle', bass: 'triangle', tempo: 360 },
  W3: { scale: [220.0, 261.63, 293.66, 329.63, 392.0], lead: 'sine', bass: 'triangle', tempo: 380 },
  W4: { scale: [196.0, 233.08, 261.63, 277.18, 349.23], lead: 'sawtooth', bass: 'triangle', tempo: 400 },
  W5: { scale: [293.66, 329.63, 369.99, 440.0, 493.88], lead: 'triangle', bass: 'sine', tempo: 330 },
  W6: { scale: [246.94, 293.66, 329.63, 392.0, 440.0], lead: 'square', bass: 'sawtooth', tempo: 290 },
  W7: { scale: [261.63, 293.66, 329.63, 392.0, 440.0], lead: 'sine', bass: 'triangle', tempo: 340 },
  FINAL: { scale: [220.0, 233.08, 293.66, 329.63, 415.3], lead: 'sawtooth', bass: 'sawtooth', tempo: 250 }
};

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.ambientGain = null;
    this.sfxGain = null;
    this.voiceGain = null;
    this.unlocked = false;
    this.settings = { masterVolume: 0.75, musicVolume: 0.55, sfxVolume: 0.85, uiSfxVolume: 0.85, voiceVolume: 0.80, muted: false };

    this._musicTimer = null;
    this._musicSource = null;
    this._musicTrackGain = null;
    this._ambientSource = null;
    this._ambientWorld = null;
    this._musicStep = 0;
    this._currentTrack = null;
    this._desiredTrack = null;
    this._trackSeq = 0;

    this._sfxBuffers = new Map();
    this._musicBuffers = new Map();
    this._buffersLoading = false;
    this._lastSfxTime = new Map();
    this._activeSfxVoices = 0;
    this._maxConcurrentSfx = 10;
    this._dialogueDucking = false;
    this.adaptive = new AdaptiveMusicEngine();
    this.soundscape = new SoundscapeEngine();
    this.voices = new BoltVoiceEngine();
    this.uiBank = new UiSoundBank();
  }

  unlock(assetLoader = null) {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.ambientGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.voiceGain = this.ctx.createGain();
      this.musicGain.connect(this.masterGain);
      this.ambientGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.voiceGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.adaptive.attach(this.ctx, this.musicGain);
      this.soundscape.attach(this.ctx, this.ambientGain);
      this.voices.attach(this.ctx, this.voiceGain);
      this.applySettings(this.settings);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch((err) => console.warn('[AudioManager] Operação de áudio falhou:', err?.message || err));
    }
    this.unlocked = true;

    if (assetLoader && !this._buffersLoading && this._sfxBuffers.size === 0) {
      this._buffersLoading = true;
      assetLoader.loadAudioBuffers(this.ctx).then(({ sfx, music }) => {
        for (const [k, buf] of sfx.entries()) this._sfxBuffers.set(k, buf);
        for (const [k, buf] of music.entries()) this._musicBuffers.set(k, buf);
        // Upgrade currently playing procedural track to decoded WAV seamlessly
        if (this._desiredTrack && !this._musicSource) {
          this.startWorldMusic(this._desiredTrack.worldId, this._desiredTrack.isBoss, assetLoader);
        }
      }).catch((err) => console.warn('[AudioManager] Operação de áudio falhou:', err?.message || err));
    }
  }

  playUiCue(cue = 'ui') {
    if (this.settings.muted) return false;
    if (this.ctx && this.sfxGain) {
      return this.uiBank.play(this.ctx, this.sfxGain, cue, { muted: this.settings.muted });
    }
    return false;
  }

  applySettings(settings) {
    this.settings = { ...this.settings, ...settings };
    if (typeof this.settings.uiSfxVolume === 'number') this.uiBank.setVolume(this.settings.uiSfxVolume);
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const master = this.settings.muted ? 0 : this.settings.masterVolume;
    this.masterGain.gain.setTargetAtTime(master, now, 0.025);
    this.musicGain.gain.setTargetAtTime(this.settings.musicVolume * 0.45, now, 0.025);
    if (this.ambientGain) this.ambientGain.gain.setTargetAtTime(this.settings.musicVolume * 0.24, now, 0.04);
    this.sfxGain.gain.setTargetAtTime(this.settings.sfxVolume * 0.55, now, 0.025);
    if (this.voiceGain) this.voiceGain.gain.setTargetAtTime((this.settings.voiceVolume ?? 0.8) * 0.62, now, 0.025);
  }

  setAdaptiveContext(context = {}) {
    this.adaptive.setContext(context);
    this.setCombatIntensity(context.combat || 0);
  }

  playBoltVoice(skinId, eventType, opts = {}) {
    if (this.settings.muted || (this.settings.voiceVolume ?? 0.8) <= 0.01) return false;
    return this.voices.play(skinId, eventType, opts);
  }

  setDialogueVoiceMute(muted) {
    this._dialogueDucking = Boolean(muted);
    this.voices.setDialogueMuted(muted);
    if (this.ctx && this.musicGain && !this.settings.muted) {
      const now = this.ctx.currentTime;
      const factor = this._dialogueDucking ? 0.22 : 0.45;
      this.musicGain.gain.setTargetAtTime(this.settings.musicVolume * factor, now, 0.08);
    }
  }

  playEnvironmentalCue(cueType, opts = {}) {
    if (this.settings.muted) return false;
    return this.soundscape.triggerCue(cueType, opts);
  }

  setCombatIntensity(intensity = 0) {
    if (!this.ctx || !this.musicGain || !this.ambientGain) return;
    const clamped = Math.max(0, Math.min(1, Number(intensity) || 0));
    const now = this.ctx.currentTime;
    const musicBoost = 0.45 + clamped * 0.14;
    const ambDuck = Math.max(0.10, 0.24 - clamped * 0.10);
    this.musicGain.gain.setTargetAtTime(this.settings.musicVolume * musicBoost, now, 0.18);
    this.ambientGain.gain.setTargetAtTime(this.settings.musicVolume * ambDuck, now, 0.18);
  }

  playPositionalSfx(key, sourceX, sourceY, listenerX, listenerY, maxDist = 520) {
    const dist = Math.hypot((sourceX || 0) - (listenerX || 0), (sourceY || 0) - (listenerY || 0));
    if (dist > maxDist) return;
    const atten = Math.max(0.15, 1 - dist / maxDist);
    this.playSfx(key, { volumeScale: atten });
  }

  suspend() {
    this.adaptive?.pause();
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch((err) => console.warn('[AudioManager] Operação de áudio falhou:', err?.message || err));
    }
  }

  resume() {
    if (this.unlocked && this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch((err) => console.warn('[AudioManager] Operação de áudio falhou:', err?.message || err));
    }
    this.adaptive?.resume();
  }

  startMenuMusic(assetLoader = null) {
    this.stopAmbience();
    this.startWorldMusic('MENU', false, assetLoader);
  }

  startWorldAmbience(worldId, assetLoader = null) {
    if (!worldId || worldId === 'MENU' || worldId === 'FINAL') {
      this.stopAmbience();
      return;
    }
    if (this._ambientWorld === worldId && this._ambientSource) return;
    this.stopAmbience();
    this._ambientWorld = worldId;
    if (!this.ctx || !this.ambientGain) return;

    const cached = assetLoader?.get?.(`amb_${worldId.toLowerCase()}`);
    if (cached) {
      this._playAmbientBuffer(cached);
      return;
    }
    if (assetLoader?.loadWorldAmbientBuffer) {
      assetLoader.loadWorldAmbientBuffer(worldId, this.ctx).then((buf) => {
        if (buf && this._ambientWorld === worldId && !this._ambientSource) {
          this._playAmbientBuffer(buf);
        }
      }).catch((err) => console.warn('[AudioManager] Operação de áudio falhou:', err?.message || err));
    }
  }

  _playAmbientBuffer(buffer) {
    if (!this.ctx || !this.ambientGain) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(this.ambientGain);
    src.start(this.ctx.currentTime);
    this._ambientSource = src;
  }

  stopAmbience() {
    if (this._ambientSource) {
      try { this._ambientSource.stop(); } catch (_) { console.warn('[AudioManager] Falha tratada:', _?.message || _); }
      this._ambientSource = null;
    }
    this._ambientWorld = null;
  }

  startWorldMusic(worldId = 'W1', isBoss = false, assetLoader = null, bossId = null) {
    const trackKey = `${worldId}:${isBoss ? 'boss' : 'std'}`;
    this._desiredTrack = { worldId, isBoss };

    const bufferKey = isBoss ? (worldId === 'FINAL' ? 'FINAL' : 'BOSS') : worldId;
    let decodedBuf = this._musicBuffers.get(bufferKey) || assetLoader?.get?.(`music_${bufferKey.toLowerCase()}`) || null;

    if (this._currentTrack === trackKey && this._musicSource) {
      return;
    }
    if (this._currentTrack === trackKey && !decodedBuf && this._musicTimer) {
      // Allow late WAV fetch/upgrade once AudioContext is unlocked
      if (assetLoader && this.ctx && worldId !== 'MENU' && !isBoss) {
        const upgradeSeq = this._trackSeq;
        assetLoader.loadWorldAudioBuffer(worldId, this.ctx).then((buf) => {
          if (buf && upgradeSeq === this._trackSeq && this._currentTrack === trackKey && !this._musicSource) {
            this._clearProceduralTimer();
            this._playLoopingBuffer(buf);
          }
        }).catch((err) => {
          console.warn('[AudioManager] Falha no upgrade tardio de trilha WAV:', err?.message || err);
        });
      }
      return;
    }

    this.stopMusic();
    this._desiredTrack = { worldId, isBoss };
    this._currentTrack = trackKey;
    const mySeq = this._trackSeq;
    this._musicStep = 0;
    if (worldId !== 'MENU') {
      this.adaptive.start({ worldId, bossId: isBoss ? (bossId || `boss_${worldId.toLowerCase()}_guardian`) : null });
    } else {
      this.adaptive.stop();
    }

    // 1. Prefer real decoded multi-voice looping WAV track with smooth fade-in
    if (decodedBuf && this.ctx) {
      this._playLoopingBuffer(decodedBuf);
      return;
    }

    // 2. Request world WAV buffer asynchronously if not loaded yet
    if (assetLoader && this.ctx && worldId !== 'MENU' && !isBoss) {
      assetLoader.loadWorldAudioBuffer(worldId, this.ctx).then((buf) => {
        if (buf && mySeq === this._trackSeq && this._currentTrack === trackKey && !this._musicSource) {
          this._clearProceduralTimer();
          this._playLoopingBuffer(buf);
        }
      }).catch((err) => console.warn('[AudioManager] Operação de áudio falhou:', err?.message || err));
    }

    // 3. Immediate seamless procedural fallback while WAV decodes or in offline fallback
    const cfg = WORLD_MUSIC[worldId] || WORLD_MUSIC.W1;
    const intervalMs = isBoss ? Math.max(200, Math.round(cfg.tempo * 0.72)) : cfg.tempo;
    const leadPattern = worldId === 'MENU'
      ? [0, 2, 4, 2, 1, 3, 2, 0]
      : (isBoss ? [0, 2, 4, 3, 1, 4, 2, 3] : [0, 2, 3, 2, 4, 3, 1, 2]);
    const bassPattern = [0, 0, 2, 2, 1, 1, 3, 0];

    this._musicTimer = setInterval(() => {
      if (!this.unlocked || !this.ctx || this.ctx.state !== 'running' || this.settings.muted) return;
      const step = this._musicStep++;
      const note = cfg.scale[leadPattern[step % leadPattern.length]];
      const bassNote = cfg.scale[bassPattern[step % bassPattern.length]] * 0.5;
      const dur = (intervalMs / 1000) * 0.72;

      this._playTone({
        freq: isBoss ? note * 0.92 : note,
        duration: dur,
        type: isBoss ? 'sawtooth' : cfg.lead,
        target: this.musicGain,
        volume: worldId === 'MENU' ? 0.14 : 0.2
      });

      if (step % 2 === 0) {
        this._playTone({
          freq: bassNote,
          duration: dur * 1.4,
          type: cfg.bass,
          target: this.musicGain,
          volume: worldId === 'MENU' ? 0.11 : 0.16
        });
      }
    }, intervalMs);
  }

  _playLoopingBuffer(buffer) {
    if (!this.ctx || !this.musicGain) return;
    // Trilhas musicais completas (>= 20s, como music_w4.mp3 de 65s) tocam limpas em loop sem camada procedural competindo
    // e com ganho normalizado (0.62 vs 0.85 dos loops WAV) para equilibrar com SFX e vozes de BOLT.
    const isLongCustomTrack = Boolean(buffer && typeof buffer.duration === 'number' && buffer.duration >= 20);
    if (isLongCustomTrack) {
      this.adaptive?.stop?.();
    }
    const targetTrackGain = isLongCustomTrack ? 0.62 : 0.85;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    const fadeGain = this.ctx.createGain();
    src.buffer = buffer;
    src.loop = true;
    src.loopStart = 0;
    if (typeof buffer?.duration === 'number' && buffer.duration > 0) {
      src.loopEnd = buffer.duration;
    }
    fadeGain.gain.setValueAtTime(0.001, now);
    fadeGain.gain.linearRampToValueAtTime(targetTrackGain, now + 0.35);
    src.connect(fadeGain);
    fadeGain.connect(this.musicGain);
    src.start(now);
    this._musicSource = src;
    this._musicTrackGain = fadeGain;
    this._currentTrackTargetGain = targetTrackGain;
  }

  _clearProceduralTimer() {
    if (this._musicTimer) {
      clearInterval(this._musicTimer);
      this._musicTimer = null;
    }
  }

  stopMusic() {
    this.adaptive?.stop();
    this._clearProceduralTimer();
    if (this._musicSource) {
      const src = this._musicSource;
      const gain = this._musicTrackGain;
      this._musicSource = null;
      this._musicTrackGain = null;
      try {
        if (this.ctx && gain) {
          const now = this.ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(0.001, gain.gain.value), now);
          gain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
          src.stop(now + 0.37);
        } else {
          src.stop();
        }
      } catch (_) { console.warn('[AudioManager] Falha tratada:', _?.message || _); }
    }
    this._currentTrack = null;
    this._desiredTrack = null;
    this._trackSeq = (this._trackSeq || 0) + 1;
  }

  playSurfaceStep(material = 'metal', { volumeScale = 0.48 } = {}) {
    if (!this.unlocked || !this.ctx || this.ctx.state !== 'running' || this.settings.muted) return;
    const now = this.ctx.currentTime;
    const prev = this._lastSfxTime.get('surface_step') || 0;
    if (now - prev < 0.06) return;
    this._lastSfxTime.set('surface_step', now);

    const profiles = {
      metal:      { f0: 260, f1: 115, dur: 0.036, wave: 'triangle' },
      sand:       { f0: 145, f1: 72,  dur: 0.048, wave: 'sine' },
      stone:      { f0: 195, f1: 88,  dur: 0.038, wave: 'triangle' },
      obsidian:   { f0: 155, f1: 66,  dur: 0.042, wave: 'sawtooth' },
      wood:       { f0: 215, f1: 105, dur: 0.040, wave: 'triangle' },
      neon_glass: { f0: 420, f1: 240, dur: 0.032, wave: 'sine' },
      ice:        { f0: 540, f1: 310, dur: 0.035, wave: 'sine' },
      astral:     { f0: 360, f1: 190, dur: 0.042, wave: 'triangle' }
    };
    const p = profiles[material] || profiles.metal;
    const jitter = 0.92 + Math.random() * 0.16;
    const scale = Math.max(0.1, Math.min(1.0, Number(volumeScale) || 0.48));
    this._playSweep(p.f0 * jitter, p.f1 * jitter, p.dur, p.wave, 0.14 * scale);
  }

  playSurfaceLand(material = 'metal', { volumeScale = 0.85 } = {}) {
    if (!this.unlocked || !this.ctx || this.ctx.state !== 'running' || this.settings.muted) return;
    const now = this.ctx.currentTime;
    const prev = this._lastSfxTime.get('surface_land') || 0;
    if (now - prev < 0.06) return;
    this._lastSfxTime.set('surface_land', now);

    const baseMap = {
      metal: 185, sand: 110, stone: 150, obsidian: 120,
      wood: 165, neon_glass: 280, ice: 340, astral: 230
    };
    const f0 = (baseMap[material] || 155) * (0.94 + Math.random() * 0.12);
    const scale = Math.max(0.1, Math.min(1.0, Number(volumeScale) || 0.85));
    this._playSweep(f0, Math.max(48, f0 * 0.42), 0.065, material === 'sand' ? 'sine' : 'triangle', 0.24 * scale);
  }

  playSfx(kind, { volumeScale = 1.0 } = {}) {
    if (!this.unlocked || !this.ctx || this.ctx.state !== 'running' || this.settings.muted) return;

    const now = this.ctx.currentTime;
    const prev = this._lastSfxTime.get(kind) || 0;
    if (now - prev < 0.045) return;
    this._lastSfxTime.set(kind, now);
    const scale = Math.max(0.1, Math.min(1.0, Number(volumeScale) || 1.0));

    const mappedKey = kind === 'unlock' ? 'key' : kind;
    if (this._activeSfxVoices >= this._maxConcurrentSfx && kind !== 'victory' && kind !== 'hurt') {
      return;
    }

    const buf = this._sfxBuffers.get(mappedKey);
    if (buf) {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      if (src.playbackRate && kind !== 'ui' && kind !== 'victory') {
        src.playbackRate.value = 0.95 + Math.random() * 0.10;
      }
      const gain = this.ctx.createGain();
      gain.gain.value = (kind === 'ui' ? 0.55 : 0.88) * scale;
      src.connect(gain);
      gain.connect(this.sfxGain);
      this._activeSfxVoices += 1;
      src.onended = () => { this._activeSfxVoices = Math.max(0, this._activeSfxVoices - 1); };
      src.start(now);
      return;
    }

    switch (kind) {
      case 'jump': this._playSweep(240, 520, 0.11, 'square', 0.34); break;
      case 'double_jump': this._playSweep(360, 760, 0.13, 'triangle', 0.38); break;
      case 'dash': this._playSweep(680, 180, 0.14, 'sawtooth', 0.4); break;
      case 'footstep': this._playSweep(165 + Math.random() * 35, 78, 0.035, 'triangle', 0.11 * scale); break;
      case 'skid': this._playSweep(320, 120, 0.07, 'sawtooth', 0.14 * scale); break;
      case 'alert': this._playSweep(520, 880, 0.08, 'sine', 0.18 * scale); break;
      case 'land': this._playSweep(140, 58, 0.06, 'triangle', 0.24 * scale); break;
      case 'bounce': this._playSweep(210, 880, 0.19, 'sine', 0.45); break;
      case 'crumble': this._playSweep(190, 75, 0.16, 'sawtooth', 0.35); break;
      case 'pistol': this._playSweep(760, 320, 0.08, 'square', 0.3); break;
      case 'triple': this._playSweep(620, 240, 0.11, 'triangle', 0.36); break;
      case 'laser': this._playSweep(1040, 420, 0.18, 'sawtooth', 0.44); break;
      case 'hit': this._playTone({ freq: 185, duration: 0.07, type: 'square', target: this.sfxGain, volume: 0.32 }); break;
      case 'crit': this._playSweep(480, 960, 0.1, 'triangle', 0.42); break;
      case 'shield_block': this._playTone({ freq: 880, duration: 0.06, type: 'triangle', target: this.sfxGain, volume: 0.3 }); break;
      case 'shield_absorb': this._playSweep(720, 320, 0.22, 'sine', 0.46); break;
      case 'hurt': this._playSweep(240, 90, 0.22, 'sawtooth', 0.48); break;
      case 'checkpoint': this._playSweep(440, 880, 0.22, 'sine', 0.44); break;
      case 'crystal': this._playSweep(660, 1120, 0.09, 'sine', 0.3); break;
      case 'key':
      case 'unlock': this._playSweep(520, 1040, 0.2, 'triangle', 0.44); break;
      case 'collect': this._playSweep(520, 980, 0.14, 'sine', 0.38); break;
      case 'boss_phase': this._playSweep(140, 420, 0.35, 'sawtooth', 0.48); break;
      case 'victory': this._playFanfare([392, 493.88, 587.33, 783.99]); break;
      case 'ui': this._playTone({ freq: 580, duration: 0.05, type: 'sine', target: this.sfxGain, volume: 0.24 * scale }); break;
      case 'ui_confirm': this._playSweep(520, 780, 0.075, 'triangle', 0.26 * scale); break;
      case 'ui_cancel': this._playSweep(420, 260, 0.075, 'sine', 0.22 * scale); break;
      case 'ui_slot': this._playSweep(380, 640, 0.09, 'triangle', 0.26 * scale); break;
      case 'ui_skin': this._playSweep(460, 840, 0.10, 'sine', 0.26 * scale); break;
      case 'shop_buy': this._playFanfare([523.25, 659.25, 783.99]); break;
      case 'shop_denied': this._playSweep(210, 140, 0.12, 'sawtooth', 0.24 * scale); break;
      case 'puzzle_tick': this._playTone({ freq: 640 + Math.random() * 80, duration: 0.045, type: 'triangle', target: this.sfxGain, volume: 0.22 * scale }); break;
      case 'puzzle_scan': this._playSweep(440, 920, 0.18, 'sine', 0.28 * scale); break;
      case 'puzzle_solve': this._playFanfare([440, 554.37, 659.25, 880]); break;
      case 'save_ok': this._playSweep(480, 720, 0.09, 'sine', 0.20 * scale); break;
      case 'weapon_swap': this._playSweep(340, 760, 0.075, 'triangle', 0.28 * scale); break;
      case 'chest_open': this._playFanfare([523.25, 659.25, 783.99, 1046.5]); break;
      case 'crate_break': this._playSweep(240, 82, 0.11, 'sawtooth', 0.30 * scale); break;
    }
  }

  _playFanfare(notes) {
    notes.forEach((freq, idx) => {
      const start = this.ctx.currentTime + idx * 0.085;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.36, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  }

  _playTone({ freq, duration, type, target, volume }) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(target);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  _playSweep(startFreq, endFreq, duration, type, volume) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }
}
