// Sistema de vínculo emocional e conversas contextuais entre BOLT e NEXO (RC86 — História Expandida).
// Evolui conforme a campanha (0..7 fragmentos) com controle rigoroso de frequência anti-spam.
const WORLD_ENTRY_BANTER = Object.freeze({
  W1: [
    'Sensores sincronizados em Cybercore! Os técnicos ainda mantêm as feiras de energia acesas sob a chuva neon!',
    'Essas ruínas parecem familiares, BOLT... há ecos da nossa antiga oficina por toda parte.'
  ],
  W2: [
    'Cuidado para não entrar areia solar nas suas engrenagens, BOLT! Os escribas guardam memórias raras aqui.',
    'Os anéis turquesa sobre as pirâmides estão ativos — esse lugar guarda pistas de antes dos sete segundos.'
  ],
  W3: [
    'Os relógios de Speakeasy pararam às 23h59... olhe o monotrilho passando lá atrás no nevoeiro!',
    'Se ouvir sussurros nos mercados noturnos, pode ser um informante com pistas sobre o Arquiteto.'
  ],
  W4: [
    'Fique perto de mim, BOLT. Se a névoa de Malakor fechar, eu aumento minha luz como as lanternas de Eldoria!',
    'Doze reinos resistindo sob o eclipse... ainda bem que estamos juntos nessa travessia.'
  ],
  W5: [
    'Que pôr do sol incrível! Os moradores já falam sobre o “viajante azul” pelas muralhas!',
    'Muralhas douradas, grifos no céu e molas solares — prepare o pulo duplo!'
  ],
  W6: [
    'Ok, meus sensores quase cegaram com tanto neon... mas sob as miragens existe uma música verdadeira!',
    'Olhe os peixes holográficos saltando no fundo! Só não se distraia nas plataformas reais.'
  ],
  W7: [
    'Neve, aurora boreal e barracas de chocolate quente... chegamos tão longe juntos, BOLT.',
    'Meus arquivos antigos estão voltando, parceiro! Sinto a presença de Lira perto do Observatório.'
  ],
  FINAL: [
    'Chegamos ao Núcleo da Eternidade, BOLT. Aconteça o que acontecer, os sete mundos estão conosco!'
  ]
});

const LOW_HP_CONCERN = Object.freeze([
  'BOLT, sua integridade está baixa! Procure uma célula de energia ou ative meu Escudo de Fase!',
  'Ei, cuidado! Eu ergui um escudo por você no Colapso e não vou te perder agora — recupere energia!'
]);

const COMBO_PRAISE = Object.freeze([
  'Que sincronia! Ressonância perfeita entre nós dois!',
  'Uau! Lira ficaria orgulhosa desse movimento, BOLT!',
  'Improviso e coragem — o Arquiteto não consegue calcular essa dupla!'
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

  update(dt, { player, nexo, worldId: _worldId, fragmentsCount = 0 }) {
    if (this.cooldown > 0) this.cooldown = Math.max(0, this.cooldown - dt);
    if (this.rapidKillTimer > 0) {
      this.rapidKillTimer = Math.max(0, this.rapidKillTimer - dt);
      if (this.rapidKillTimer === 0) this.rapidKillCount = 0;
    }

    if (!player || !nexo || player.health.dead) return;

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

  onRelicScanned(relic, nexo) {
    if (!nexo || !relic?.name) return;
    const msg = `Escaneando ${relic.name} (${relic.origin || relic.worldId})... Registro salvo na memória!`;
    this._speak(nexo, msg, { durationSec: 3.4, expression: 'happy', cooldownSec: 6 });
  }

  _speak(nexo, text, { durationSec = 3.2, expression = 'happy', cooldownSec = 10 } = {}) {
    nexo.say(text, { durationSec, stepLabel: 'NEXO', expression });
    this.cooldown = cooldownSec;
  }
}
