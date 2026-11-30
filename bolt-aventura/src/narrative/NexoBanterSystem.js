// Sistema de vínculo emocional e conversas contextuais entre BOLT e NEXO.
// Evolui conforme a campanha (0..7 fragmentos) com controle rigoroso de frequência anti-spam.
const WORLD_ENTRY_BANTER = Object.freeze({
  W1: [
    'Sensores sincronizados em Cybercore! Fique de olho nos drones de carga lá no alto.',
    'Essas ruínas parecem silenciosas, mas ainda há vida nos circuitos ao redor.'
  ],
  W2: [
    'Cuidado para não entrar areia solar nas suas engrenagens, BOLT!',
    'Os feixes entre as pirâmides estão ativos — esse lugar é grandioso.'
  ],
  W3: [
    'Clima de mistério em Speakeasy... olhe o monotrilho passando lá atrás!',
    'Se ouvir sussurros nos telhados, pode ser um informante com pista boa.'
  ],
  W4: [
    'Fique perto de mim, BOLT. Se a névoa fechar, eu aumento minha luz!',
    'Esse lugar dá um friozinho nos circuitos... ainda bem que estamos juntos.'
  ],
  W5: [
    'Que pôr do sol incrível! Até as andorinhas douradas voltaram a voar.',
    'Muralhas altas e molas solares — prepare o pulo duplo!'
  ],
  W6: [
    'Ok, meus sensores quase cegaram com tanto neon... mas admito que tem estilo!',
    'Olhe os peixes holográficos saltando no fundo! Só não se distraia nas plataformas.'
  ],
  W7: [
    'Neve, aurora boreal e arranha-céus... chegamos tão longe juntos, BOLT.',
    'Sinto o Núcleo da Eternidade pulsando perto. Vamos com calma no gelo!'
  ],
  FINAL: [
    'Chegamos, BOLT. Aconteça o que acontecer lá dentro, eu protejo a sua retaguarda!'
  ]
});

const LOW_HP_CONCERN = Object.freeze([
  'BOLT, sua integridade está baixa! Procure uma célula de energia ou ative meu Escudo de Fase!',
  'Ei, cuidado! Não quero perder meu melhor parceiro agora — recupere energia!'
]);

const COMBO_PRAISE = Object.freeze([
  'Que sincronia! Ressonância perfeita entre nós dois!',
  'Uau! Você viu esse movimento, BOLT?! Impecável!',
  'Nossa, o Arquiteto não tem a menor chance contra essa dupla!'
]);

const BOND_MILESTONES = Object.freeze([
  { minFrags: 0, stage: 'Curiosidade', tone: 'cautious' },
  { minFrags: 2, stage: 'Cumplicidade', tone: 'playful' },
  { minFrags: 5, stage: 'Confiança Profunda', tone: 'protective' },
  { minFrags: 7, stage: 'Vínculo Inquebrável', tone: 'resolute' }
]);

export class NexoBanterSystem {
  constructor() {
    this.cooldown = 0;
    this.lowHpWarned = false;
    this.rapidKillCount = 0;
    this.rapidKillTimer = 0;
    this._spokenKeys = new Set();
  }

  resetForLevel() {
    this.cooldown = 2.0;
    this.lowHpWarned = false;
    this.rapidKillCount = 0;
    this.rapidKillTimer = 0;
  }

  getBondStage(fragmentsCount = 0) {
    let active = BOND_MILESTONES[0];
    for (const m of BOND_MILESTONES) {
      if (fragmentsCount >= m.minFrags) active = m;
    }
    return active;
  }

  update(dt, { player, nexo, worldId, fragmentsCount = 0 }) {
    if (this.cooldown > 0) this.cooldown = Math.max(0, this.cooldown - dt);
    if (this.rapidKillTimer > 0) {
      this.rapidKillTimer = Math.max(0, this.rapidKillTimer - dt);
      if (this.rapidKillTimer === 0) this.rapidKillCount = 0;
    }

    if (!player || !nexo || player.health.dead) return;

    // Preocupação genuína de NEXO quando HP cai abaixo de 30%
    if (player.health.ratio <= 0.30 && !this.lowHpWarned && this.cooldown <= 0 && !nexo.speech) {
      this.lowHpWarned = true;
      const line = LOW_HP_CONCERN[fragmentsCount >= 3 ? 1 : 0];
      this._speak(nexo, line, { durationSec: 3.4, expression: 'surprised', cooldownSec: 12 });
    } else if (player.health.ratio > 0.65) {
      this.lowHpWarned = false;
    }
  }

  onEnterWorld(worldId, nexo, fragmentsCount = 0) {
    if (!nexo || !worldId) return;
    const key = `entry_${worldId}`;
    if (this._spokenKeys.has(key)) return;
    this._spokenKeys.add(key);
    const pool = WORLD_ENTRY_BANTER[worldId] || WORLD_ENTRY_BANTER.W1;
    const line = pool[fragmentsCount % pool.length];
    this._speak(nexo, line, { durationSec: 3.6, expression: 'happy', cooldownSec: 10 });
  }

  onEnemyDefeated(nexo) {
    this.rapidKillCount++;
    this.rapidKillTimer = 4.2;
    if (this.rapidKillCount >= 3 && this.cooldown <= 0 && nexo && !nexo.speech) {
      this.rapidKillCount = 0;
      const line = COMBO_PRAISE[Math.floor(Math.random() * COMBO_PRAISE.length)];
      this._speak(nexo, line, { durationSec: 2.8, expression: 'cheer', cooldownSec: 14 });
    }
  }

  onSynergyTriggered(kind, nexo) {
    if (!nexo || this.cooldown > 0 || nexo.speech) return;
    const map = {
      resonance: 'Ressonância EMP + Laser! Essa combinação é devastadora!',
      impulse: 'Disparo de Impulso pós-Dash! Adorei o ritmo, BOLT!',
      counter_pulse: 'Escudo de Fase devolveu o impacto! Estou de olho em você!'
    };
    const msg = map[kind];
    if (msg) {
      this._speak(nexo, msg, { durationSec: 2.6, expression: 'cheer', cooldownSec: 11 });
    }
  }

  onSetPieceStarted(label, nexo) {
    if (!nexo || !label) return;
    this._speak(nexo, label, { durationSec: 3.5, expression: 'alert_smile', cooldownSec: 8 });
  }

  onHiddenStoryFound(story, nexo) {
    if (!nexo || !story?.nexoLine) return;
    this._speak(nexo, story.nexoLine, { durationSec: 4.0, expression: 'calm', cooldownSec: 6 });
  }

  _speak(nexo, text, { durationSec = 3.2, expression = 'happy', cooldownSec = 10 } = {}) {
    nexo.say(text, { durationSec, stepLabel: 'NEXO', expression });
    this.cooldown = cooldownSec;
  }
}
