// Motor de Sound Design Ambiental Posicional (vento, água, circuitos, portais, subsolo, segredos).
export class SoundscapeEngine {
  constructor() {
    this.ctx = null;
    this.output = null;
    this._cooldowns = new Map();
  }

  attach(ctx, destinationGain) {
    this.ctx = ctx;
    this.output = destinationGain;
  }

  triggerCue(cueType, { distance = 0, maxDist = 480 } = {}) {
    if (!this.ctx || !this.output || this.ctx.state !== 'running') return false;
    if (distance > maxDist) return false;
    const now = this.ctx.currentTime;
    const prev = this._cooldowns.get(cueType) || 0;
    if (now - prev < 1.35) return false;
    this._cooldowns.set(cueType, now);

    const atten = Math.max(0.12, 1 - distance / maxDist);
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      if (cueType === 'portal_hum') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(196, now);
        osc.frequency.linearRampToValueAtTime(246.94, now + 0.45);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.055 * atten, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      } else if (cueType === 'secret_shimmer') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(784, now);
        osc.frequency.exponentialRampToValueAtTime(1174, now + 0.28);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.05 * atten, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      } else if (cueType === 'subterranean_drip') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.14);
        gain.gain.setValueAtTime(0.045 * atten, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      } else {
        // circuit_pulse / wind_gust
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(cueType === 'circuit_pulse' ? 420 : 140, now);
        osc.frequency.exponentialRampToValueAtTime(cueType === 'circuit_pulse' ? 540 : 95, now + 0.25);
        gain.gain.setValueAtTime(0.035 * atten, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      }
      osc.connect(gain);
      gain.connect(this.output);
      osc.start(now);
      osc.stop(now + 0.6);
      return true;
    } catch (_) {
      return false;
    }
  }
}
