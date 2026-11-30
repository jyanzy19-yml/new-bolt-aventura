export const TUTORIAL_STEPS = Object.freeze([
  {
    id: 'step_1_move',
    number: 1,
    title: 'ETAPA 1/7 · MOVIMENTAÇÃO',
    gateId: 'tut_gate_1',
    highlightActions: ['left', 'right'],
    bubble: 'Olá, BOLT! Use ◀ e ▶ na tela para atravessar o corredor de calibração.',
    guideOffset: { x: 85, y: -38 },
    expression: 'happy'
  },
  {
    id: 'step_2_jump',
    number: 2,
    title: 'ETAPA 2/7 · PULO',
    gateId: 'tut_gate_2',
    highlightActions: ['jump'],
    bubble: 'Plataforma elevada à frente! Toque em PULO para subir no degrau.',
    guideOffset: { x: 75, y: -56 },
    expression: 'tilt_right'
  },
  {
    id: 'step_3_double_jump',
    number: 3,
    title: 'ETAPA 3/7 · PULO DUPLO E WALL JUMP',
    gateId: 'tut_gate_3',
    highlightActions: ['jump'],
    bubble: 'Vão largo! Use Pulo Duplo no ar ou encoste em paredes marcadas e toque em PULO para Wall Jump!',
    guideOffset: { x: 95, y: -64 },
    expression: 'fly_right'
  },
  {
    id: 'step_4_obstacles',
    number: 4,
    title: 'ETAPA 4/7 · OBSTÁCULOS E DASH',
    gateId: 'tut_gate_4',
    highlightActions: ['dash'],
    bubble: 'Cuidado com o laser! Espere abrir e toque em DASH para cruzar rápido.',
    guideOffset: { x: 90, y: -42 },
    expression: 'dash_trail'
  },
  {
    id: 'step_5_combat',
    number: 5,
    title: 'ETAPA 5/7 · COMBATE E TOGGLE FIRE',
    gateId: 'tut_gate_5',
    highlightActions: ['shoot', 'weapon'],
    bubble: 'Toque uma vez em TIRO para ativar o Disparo Contínuo (toque de novo para desligar) e use ARMA para alternar!',
    guideOffset: { x: -46, y: -44 },
    expression: 'alert_smile'
  },
  {
    id: 'step_6_nexo',
    number: 6,
    title: 'ETAPA 6/7 · 3 HABILIDADES DE NEXO',
    gateId: 'tut_gate_6',
    highlightActions: ['nexo'],
    bubble: 'Toque em NEXO para usar Pulso EMP, Escudo de Fase ou Sobrecarga Crono (alterne no HUD)!',
    guideOffset: { x: 70, y: -42 },
    expression: 'energy_field'
  },
  {
    id: 'step_7_complete',
    number: 7,
    title: 'ETAPA 7/7 · CONCLUSÃO',
    gateId: null,
    highlightActions: ['right'],
    bubble: 'Excelente, BOLT! Calibração concluída. Atravesse o Portal para iniciar a jornada!',
    guideOffset: { x: 68, y: -40 },
    expression: 'cheer'
  }
]);

export class TutorialDirector {
  constructor() {
    this.active = false;
    this.stepIndex = 0;
    this.completed = false;
    this._startX = 0;
    this.metrics = {
      movedPx: 0,
      jumped: false,
      doubleJumped: false,
      wallJumped: false,
      dashed: false,
      fired: false,
      enemyDefeated: false,
      nexoPulsed: false
    };
  }

  start(level, player, nexo, physics, interactions, touchControls) {
    this.active = Boolean(level && level.level_id === 'TUTORIAL');
    this.stepIndex = 0;
    this.completed = false;
    this._startX = player?.x || 64;
    this.metrics = {
      movedPx: 0,
      jumped: false,
      doubleJumped: false,
      wallJumped: false,
      dashed: false,
      fired: false,
      enemyDefeated: false,
      nexoPulsed: false
    };

    if (!this.active) {
      touchControls?.setHighlightedActions?.([]);
      nexo?.setGuideTarget?.(null);
      return;
    }

    for (const gate of physics?.energyGates || []) {
      if (gate.isTutorialControlled) {
        gate.isOpen = false;
        gate.telegraphing = false;
      }
    }
    if (interactions?.goalPortal) {
      interactions.goalPortal.unlocked = false;
    }

    this._applyStepState(player, nexo, touchControls);
  }

  get currentStep() {
    if (!this.active) return null;
    return TUTORIAL_STEPS[this.stepIndex] || TUTORIAL_STEPS[TUTORIAL_STEPS.length - 1];
  }

  recordEvent(eventName, payload = {}) {
    if (!this.active) return;
    if (eventName === 'player:jump') {
      if (payload.double) this.metrics.doubleJumped = true;
      else this.metrics.jumped = true;
    } else if (eventName === 'player:wallJump') {
      this.metrics.wallJumped = true;
    } else if (eventName === 'player:dash') {
      this.metrics.dashed = true;
    } else if (eventName === 'combat:fire') {
      this.metrics.fired = true;
    } else if (eventName === 'enemy:killed') {
      this.metrics.enemyDefeated = true;
    } else if (eventName === 'nexo:pulse') {
      this.metrics.nexoPulsed = true;
    }
  }

  update(dt, { player, enemies, physics, interactions, nexo, touchControls, events }) {
    if (!this.active || !player) return;

    this.metrics.movedPx = Math.max(this.metrics.movedPx, Math.abs(player.x - this._startX));

    const step = this.currentStep;
    if (step && nexo) {
      const off = step.guideOffset || { x: 64, y: -38 };
      nexo.setGuideTarget({
        x: Math.min(3040, player.x + off.x),
        y: Math.max(90, player.y + off.y)
      });
    }

    let stepSatisfied = false;
    switch (this.stepIndex) {
      case 0:
        stepSatisfied = this.metrics.movedPx >= 140 && player.x >= 355;
        break;
      case 1:
        stepSatisfied = this.metrics.jumped && player.x >= 575 && (player.y + player.h) <= 395;
        break;
      case 2:
        stepSatisfied = (this.metrics.doubleJumped || this.metrics.wallJumped) && player.x >= 1180 && (player.y + player.h) <= 385;
        break;
      case 3:
        stepSatisfied = this.metrics.dashed && player.x >= 1760;
        break;
      case 4: {
        const allEnemiesDead = (enemies || []).length === 0 || (enemies || []).every((e) => e.dead);
        stepSatisfied = (this.metrics.enemyDefeated || allEnemiesDead) && this.metrics.fired;
        break;
      }
      case 5:
        stepSatisfied = this.metrics.nexoPulsed && player.x >= 2460;
        break;
      case 6:
        this.completed = true;
        if (interactions?.goalPortal) {
          interactions.goalPortal.unlocked = true;
        }
        break;
    }

    if (stepSatisfied && this.stepIndex < TUTORIAL_STEPS.length - 1) {
      this._advanceStep(player, physics, interactions, nexo, touchControls, events);
    }
  }

  _advanceStep(player, physics, interactions, nexo, touchControls, events) {
    const completedStep = this.currentStep;
    if (completedStep?.gateId && physics?.energyGates) {
      const gate = physics.energyGates.find((g) => g.id === completedStep.gateId);
      if (gate) {
        gate.isOpen = true;
        events?.emit('tutorial:stepComplete', {
          stepIndex: this.stepIndex,
          stepId: completedStep.id,
          gateX: gate.x + gate.w * 0.5,
          gateY: gate.y + gate.h * 0.5
        });
      }
    }

    this.stepIndex++;
    if (this.stepIndex === TUTORIAL_STEPS.length - 1) {
      this.completed = true;
      if (interactions?.goalPortal) {
        interactions.goalPortal.unlocked = true;
      }
    }
    this._applyStepState(player, nexo, touchControls);
  }

  _applyStepState(player, nexo, touchControls) {
    const step = this.currentStep;
    if (!step) return;
    touchControls?.setHighlightedActions?.(step.highlightActions || []);
    nexo?.say?.(step.bubble, {
      durationSec: 0,
      stepLabel: step.title,
      expression: step.expression || 'happy'
    });
  }
}
