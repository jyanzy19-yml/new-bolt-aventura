// Motor de Expressões Vocais Exclusivas de BOLT (9 identidades sonoras distintas, uma por skin).
// Usa síntese formântica Web Audio leve (zero assets pesados) com anti-repetição, cooldown e pausa em diálogos.
export const SKIN_VOICE_PROFILES = Object.freeze({
  bolt_original:           { name: 'Cristalino Otimista',  baseHz: 460, formantHz: 1220, wave: 'triangle', vibHz: 6,  bend: 1.32, label: '“Hup!” / “Yah!”' },
  skin_w1_cybercore:       { name: 'Digital Modulado',     baseHz: 520, formantHz: 1580, wave: 'square',   vibHz: 14, bend: 1.38, label: '“Tchup!” / “Over-up!”' },
  skin_w2_egito:           { name: 'Ressonância Solar',    baseHz: 340, formantHz: 940,  wave: 'triangle', vibHz: 4,  bend: 1.24, label: '“Haa!” / “Sobe!”' },
  skin_w3_segredos:        { name: 'Noir Sussurrado',      baseHz: 295, formantHz: 820,  wave: 'sine',     vibHz: 3,  bend: 1.18, label: '“Hmph!” / “Tch-up!”' },
  skin_w4_dark:            { name: 'Elmo Obsidiana',       baseHz: 235, formantHz: 680,  wave: 'sawtooth', vibHz: 5,  bend: 1.22, label: '“Rrah!” / “Krah!”' },
  skin_w5_medieval:        { name: 'Heroico Dourado',      baseHz: 390, formantHz: 1120, wave: 'triangle', vibHz: 6,  bend: 1.35, label: '“Avante!” / “Hup-yah!”' },
  skin_w6_vaporwave:       { name: 'Vocoder Synth',        baseHz: 560, formantHz: 1740, wave: 'sawtooth', vibHz: 11, bend: 1.44, label: '“Woop!” / “Zing-hop!”' },
  skin_w7_natal:           { name: 'Harmônico Acolhedor',  baseHz: 430, formantHz: 1320, wave: 'sine',     vibHz: 5,  bend: 1.28, label: '“Hop!” / “Tup-lá!”' },
  skin_legendary_eternity: { name: 'Coro Astral Duplo',    baseHz: 490, formantHz: 1480, wave: 'triangle', vibHz: 7,  bend: 1.40, label: '“Ascend!” / “Flux!”', harmonicPair: true }
});

export class BoltVoiceEngine {
  constructor() {
    this.ctx = null;
    this.output = null;
    this.dialogueMuted = false;
    this._lastVoiceAt = 0;
    this._lastVariant = new Map();
  }

  attach(ctx, destinationGain) {
    this.ctx = ctx;
    this.output = destinationGain;
  }

  setDialogueMuted(muted) {
    this.dialogueMuted = Boolean(muted);
  }

  getProfile(skinId) {
    return SKIN_VOICE_PROFILES[skinId] || SKIN_VOICE_PROFILES.bolt_original;
  }

  play(skinId = 'bolt_original', eventType = 'jump', { force = false } = {}) {
    if (this.dialogueMuted && !force) return false;
    if (!this.ctx || !this.output || this.ctx.state !== 'running') return false;

    const now = this.ctx.currentTime;
    const minCooldown = (eventType === 'jump' || eventType === 'double_jump' || eventType === 'wall_jump') ? 0.55 : 0.9;
    if (!force && now - this._lastVoiceAt < minCooldown) return false;
    this._lastVoiceAt = now;

    const prof = this.getProfile(skinId);
    const prevIdx = this._lastVariant.get(eventType) ?? -1;
    const variantIdx = (prevIdx + 1 + Math.floor(Math.random() * 2)) % 3;
    this._lastVariant.set(eventType, variantIdx);
    const varPitch = [0.96, 1.0, 1.06][variantIdx];

    let startHz = prof.baseHz * varPitch;
    let endHz = startHz * prof.bend;
    let dur = 0.11;
    let vol = 0.24;

    if (eventType === 'double_jump') {
      startHz *= 1.15;
      endHz = startHz * (prof.bend + 0.12);
      dur = 0.13;
    } else if (eventType === 'wall_jump') {
      startHz *= 1.08;
      endHz = startHz * (prof.bend + 0.16);
      dur = 0.12;
    } else if (eventType === 'hurt') {
      startHz *= 0.88;
      endHz = startHz * 0.62;
      dur = 0.15;
      vol = 0.28;
    } else if (eventType === 'victory' || eventType === 'secret') {
      startHz *= 1.05;
      endHz = startHz * 1.48;
      dur = 0.22;
      vol = 0.28;
    } else if (eventType === 'land') {
      startHz *= 0.78;
      endHz = startHz * 0.68;
      dur = 0.08;
      vol = 0.16;
    }

    try {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter?.();
      const gain = this.ctx.createGain();

      osc.type = prof.wave;
      osc.frequency.setValueAtTime(startHz, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(80, endHz), now + dur);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      if (filter) {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(prof.formantHz, now);
        filter.Q.setValueAtTime(2.2, now);
        osc.connect(filter);
        filter.connect(gain);
      } else {
        osc.connect(gain);
      }
      gain.connect(this.output);
      osc.start(now);
      osc.stop(now + dur + 0.02);

      // Camada harmônica dupla exclusiva da 9ª skin (Unidade Infinita)
      if (prof.harmonicPair) {
        const osc2 = this.ctx.createOscillator();
        const g2 = this.ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(startHz * 1.5, now);
        osc2.frequency.exponentialRampToValueAtTime(Math.max(120, endHz * 1.5), now + dur + 0.04);
        g2.gain.setValueAtTime(0.001, now);
        g2.gain.linearRampToValueAtTime(vol * 0.45, now + 0.02);
        g2.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.04);
        osc2.connect(g2);
        g2.connect(this.output);
        osc2.start(now);
        osc2.stop(now + dur + 0.06);
      }
      return true;
    } catch (_) {
      return false;
    }
  }
}
