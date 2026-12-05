// Motor de Música Adaptativa em Camadas (Web Audio API):
// Combina camadas independentes (atmosfera, exploração, tensão, combate, segredo, narrativa)
// com identidade harmônica/rítmica exclusiva para os 7 universos e os 8 chefes.
export const WORLD_MUSICAL_IDENTITIES = Object.freeze({
  W1: { name: 'Cybercore', scale: [261.63, 311.13, 349.23, 392.00, 466.16, 523.25], bpm: 118, lead: 'triangle', bass: 'sawtooth', perc: 'electronic' },
  W2: { name: 'Egito Futurista', scale: [293.66, 311.13, 369.99, 392.00, 440.00, 466.16], bpm: 112, lead: 'triangle', bass: 'triangle', perc: 'tribal' },
  W3: { name: 'Speakeasy / Segredos', scale: [220.00, 261.63, 293.66, 311.13, 329.63, 392.00], bpm: 102, lead: 'sine', bass: 'triangle', perc: 'swing' },
  W4: { name: 'Dark Fantasy', scale: [196.00, 233.08, 261.63, 277.18, 349.23, 392.00], bpm: 96, lead: 'sawtooth', bass: 'triangle', perc: 'gothic' },
  W5: { name: 'Reino Medieval', scale: [293.66, 329.63, 369.99, 440.00, 493.88, 587.33], bpm: 116, lead: 'triangle', bass: 'sine', perc: 'martial' },
  W6: { name: 'Vaporwave Las Vegas', scale: [246.94, 293.66, 329.63, 392.00, 440.00, 493.88], bpm: 124, lead: 'square', bass: 'sawtooth', perc: 'synthwave' },
  W7: { name: 'Natal NY Futurista', scale: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25], bpm: 114, lead: 'sine', bass: 'triangle', perc: 'chime' },
  FINAL: { name: 'Núcleo da Eternidade', scale: [220.00, 233.08, 293.66, 329.63, 415.30, 440.00], bpm: 136, lead: 'sawtooth', bass: 'sawtooth', perc: 'cosmic' }
});

export const BOSS_MUSICAL_IDENTITIES = Object.freeze({
  boss_w1_guardian: { scale: [261.63, 277.18, 349.23, 392.00, 466.16], bpm: 136, lead: 'sawtooth', bass: 'sawtooth' },
  boss_w2_guardian: { scale: [293.66, 311.13, 369.99, 440.00, 466.16], bpm: 132, lead: 'triangle', bass: 'sawtooth' },
  boss_w3_guardian: { scale: [220.00, 261.63, 311.13, 329.63, 392.00], bpm: 128, lead: 'square', bass: 'triangle' },
  boss_w4_guardian: { scale: [196.00, 207.65, 261.63, 293.66, 349.23], bpm: 126, lead: 'sawtooth', bass: 'sawtooth' },
  boss_w5_guardian: { scale: [293.66, 349.23, 392.00, 440.00, 523.25], bpm: 138, lead: 'triangle', bass: 'sawtooth' },
  boss_w6_guardian: { scale: [246.94, 293.66, 369.99, 440.00, 493.88], bpm: 142, lead: 'square', bass: 'sawtooth' },
  boss_w7_guardian: { scale: [261.63, 311.13, 392.00, 440.00, 523.25], bpm: 134, lead: 'triangle', bass: 'sawtooth' },
  boss_final_architect: { scale: [220.00, 233.08, 293.66, 349.23, 415.30, 440.00], bpm: 148, lead: 'sawtooth', bass: 'sawtooth' }
});

export class AdaptiveMusicEngine {
  constructor() {
    this.ctx = null;
    this.output = null;
    this.worldId = 'W1';
    this.bossId = null;
    this.bossPhase = 1;
    this.layers = {
      atmosphere: 0.35,
      explore: 0.45,
      tension: 0.0,
      combat: 0.0,
      secret: 0.0,
      narrative: 0.0
    };
    this._timer = null;
    this._step = 0;
    this._active = false;
    this._paused = false;
  }

  attach(ctx, destinationGain) {
    this.ctx = ctx;
    this.output = destinationGain;
  }

  start({ worldId = 'W1', bossId = null } = {}) {
    this.worldId = WORLD_MUSICAL_IDENTITIES[worldId] ? worldId : 'W1';
    this.bossId = bossId && BOSS_MUSICAL_IDENTITIES[bossId] ? bossId : null;
    this.bossPhase = 1;
    this._step = 0;
    this._active = true;
    this._paused = false;
    this._restartLoop();
  }

  stop() {
    this._active = false;
    this._paused = false;
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
  }

  // Segundo plano (aba oculta / app minimizado no Android): para o timer sem perder o estado musical.
  // AudioManager.suspend() chama este método; sem ele, _handleSuspend() lançava TypeError e o jogo não pausava.
  pause() {
    this._paused = true;
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
  }

  resume() {
    if (!this._paused) return;
    this._paused = false;
    if (this._active) this._restartLoop();
  }

  setContext({ combat = 0, tension = 0, secret = 0, narrative = 0, bossPhase = 1 } = {}) {
    const clamp01 = (v) => Math.max(0, Math.min(1, Number(v) || 0));
    this.layers.combat = clamp01(combat);
    this.layers.tension = clamp01(tension);
    this.layers.secret = clamp01(secret);
    this.layers.narrative = clamp01(narrative);
    this.layers.explore = Math.max(0.15, 1.0 - this.layers.combat * 0.55 - this.layers.narrative * 0.45);
    if (bossPhase !== this.bossPhase && this.bossId) {
      this.bossPhase = Math.max(1, Math.min(3, Number(bossPhase) || 1));
      this._restartLoop();
    }
  }

  getActiveProfile() {
    if (this.bossId && BOSS_MUSICAL_IDENTITIES[this.bossId]) {
      return BOSS_MUSICAL_IDENTITIES[this.bossId];
    }
    return WORLD_MUSICAL_IDENTITIES[this.worldId] || WORLD_MUSICAL_IDENTITIES.W1;
  }

  _restartLoop() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
    if (!this._active || this._paused) return;
    const profile = this.getActiveProfile();
    const phaseBoost = this.bossId ? (1 + (this.bossPhase - 1) * 0.09) : 1.0;
    const stepMs = Math.max(115, Math.round((60000 / (profile.bpm * phaseBoost)) * 0.5));
    this._timer = setInterval(() => this._tick(), stepMs);
  }

  _tick() {
    if (!this._active || !this.ctx || !this.output || this.ctx.state !== 'running') return;
    const profile = this.getActiveProfile();
    const scale = profile.scale;
    const step = this._step++;
    const now = this.ctx.currentTime;

    // 1. Camada de combate/percussão & baixo pulsante (entra suavemente quando há inimigos ou chefe)
    if (this.layers.combat > 0.12 || this.bossId) {
      const intensity = this.bossId ? Math.max(0.55, this.layers.combat) : this.layers.combat;
      if (step % 2 === 0) {
        const bassIdx = (step >> 1) % scale.length;
        this._tone(scale[bassIdx] * 0.5, 0.16, profile.bass || 'sawtooth', 0.09 * intensity, now);
      }
      if (step % 4 === 0 || (this.bossPhase >= 2 && step % 2 === 1)) {
        // Pulso percussivo sintético leve
        this._percHit(now, (step % 4 === 0 ? 115 : 210), 0.06 * intensity);
      }
    }

    // 2. Camada de tensão rítmica (subterrâneo, vida baixa ou aproximação de perigo)
    if (this.layers.tension > 0.18 && step % 4 === 2) {
      this._tone(scale[0] * 0.75, 0.22, 'triangle', 0.05 * this.layers.tension, now);
    }

    // 3. Camada de área secreta (arpejo cristalino agudo)
    if (this.layers.secret > 0.15 && step % 2 === 0) {
      const note = scale[(step >> 1) % scale.length] * 2;
      this._tone(note, 0.18, 'sine', 0.055 * this.layers.secret, now);
    }

    // 4. Camada narrativa suave (diálogos/cutscenes)
    if (this.layers.narrative > 0.2 && step % 4 === 0) {
      const note = scale[(step >> 2) % scale.length];
      this._tone(note, 0.36, 'sine', 0.06 * this.layers.narrative, now);
    }
  }

  _tone(freq, dur, type, vol, now) {
    if (vol <= 0.004) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(this.output);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) { console.warn('[AdaptiveMusicEngine] Falha tratada:', _?.message || _); }
  }

  _percHit(now, startFreq, vol) {
    if (vol <= 0.004) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.075);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(this.output);
      osc.start(now);
      osc.stop(now + 0.09);
    } catch (_) { console.warn('[AdaptiveMusicEngine] Falha tratada:', _?.message || _); }
  }
}
