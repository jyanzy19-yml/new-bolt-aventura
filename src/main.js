import './styles.css';
import { BrowserInput, InputState } from './input/input-state.js';
import { GameLoop } from './engine/game-loop.js';
import { CanvasRenderer } from './rendering/canvas-renderer.js';
import { createPlayer, updatePlayer, takePlayerDamage, defeatPlayer } from './gameplay/player.js';
import { createChronoPistol, updateChronoPistol } from './combat/chrono-pistol.js';
import { updateChronoProjectile } from './combat/chrono-projectile.js';
import { createPatrolEnemy, updatePatrolEnemy } from './entities/patrol-enemy.js';
import { intersectsAabb } from './physics/aabb.js';
import { createPhaseRegistry } from './campaign/phase-registry.js';
import { CYBERCORE_PROTOTYPE_PHASE } from './campaign/phases/cybercore-prototype.js';
import { W1_L1_BLOCKOUT } from './campaign/phases/w1-l1-blockout.js';
import { CheckpointManager } from './campaign/checkpoint-manager.js';
import { NarrativeTriggerSystem } from './narrative/narrative-trigger-system.js';
import { InteractionSystem } from './gameplay/interaction-system.js';
import { TutorialSystem } from './gameplay/tutorial-system.js';

const root = document.querySelector('#app');
if (!root) throw new Error('Elemento raiz #app não encontrado.');
root.innerHTML = `
  <main class="game-shell" aria-label="BOLT · AVENTURA">
    <section class="game-stage" aria-label="Área de jogo">
      <canvas class="game-canvas" aria-label="Protótipo jogável de plataforma e combate"></canvas>
      <div class="screen-overlay" data-screen="menu">
        <div class="menu-panel">
          <p class="eyebrow">UMA AVENTURA TEMPORAL</p>
          <h1>BOLT <span>·</span> AVENTURA</h1>
          <p>O sinal despertou. Sua jornada começa em Cybercore.</p>
          <button class="primary-button" data-command="start">INICIAR PROTÓTIPO</button>
          <small>W1-L1 blockout · geometria e balanceamento provisórios</small>
        </div>
      </div>
      <div class="tutorial-hint is-hidden" data-tutorial-hint role="status" aria-live="polite"></div>
      <div class="game-topbar">
        <span class="game-label">CYBERCORE / ÁREA DE TESTE</span>
        <button class="pause-button" data-command="pause" aria-label="Pausar jogo">Ⅱ</button>
      </div>
      <div class="screen-overlay is-hidden" data-screen="pause">
        <div class="menu-panel compact-panel">
          <h2>PAUSADO</h2>
          <button class="primary-button" data-command="resume">CONTINUAR</button>
          <button class="secondary-button" data-command="restart">REINICIAR TESTE</button>
        </div>
      </div>
      <div class="screen-overlay is-hidden" data-screen="defeat">
        <div class="menu-panel compact-panel">
          <h2>BOLT DERROTADO</h2>
          <p>Reinicie a área de teste para tentar novamente.</p>
          <button class="primary-button" data-command="retry">TENTAR NOVAMENTE</button>
        </div>
      </div>
      <div class="touch-controls" aria-label="Controles de toque">
        <div class="movement-pad">
          <button data-action="left" aria-label="Mover para esquerda">◀</button>
          <button data-action="right" aria-label="Mover para direita">▶</button>
        </div>
        <div class="action-pad">
          <button data-action="attack" aria-label="Atacar">ATIRAR</button>
          <button data-action="interact" aria-label="Interagir">INTERAGIR</button>
          <button data-action="dash" aria-label="Dash">DASH</button>
          <button data-action="jump" aria-label="Pular">PULAR</button>
        </div>
      </div>
    </section>
    <p class="runtime-status" role="status" aria-live="polite">Aguardando início.</p>
  </main>
`;

const canvas = root.querySelector('.game-canvas');
const status = root.querySelector('.runtime-status');
const tutorialHint = root.querySelector('[data-tutorial-hint]');
const inputState = new InputState();
const input = new BrowserInput(root, inputState);
const renderer = new CanvasRenderer(canvas);
const phaseRegistry = createPhaseRegistry([CYBERCORE_PROTOTYPE_PHASE, W1_L1_BLOCKOUT]);
const activePhase = phaseRegistry.get('W1-L1');
const checkpointManager = new CheckpointManager(activePhase);
const narrativeTriggerSystem = new NarrativeTriggerSystem(activePhase.narrativeTriggers);
const interactionSystem = new InteractionSystem(activePhase.interactables);
const tutorialSystem = new TutorialSystem(activePhase.tutorialPrompts);
const world = { width: activePhase.bounds.width, platforms: activePhase.platforms };

function createEnemyRoster() {
  return activePhase.enemySpawns.map((spawn) => {
    if (spawn.type !== 'cybercore-patrol-prototype') {
      throw new Error(`Unsupported prototype enemy type: ${spawn.type}`);
    }
    return createPatrolEnemy(spawn.x, spawn.y, {
      id: spawn.id, speed: spawn.speed, patrolDistance: spawn.patrolDistance,
      contactDamage: spawn.contactDamage, maxHealth: spawn.maxHealth,
    });
  });
}

let player = createPlayer(activePhase.playerSpawn.x, activePhase.playerSpawn.y);
let enemies = createEnemyRoster();
let projectiles = [];
let pistol = createChronoPistol();
let paused = true;
let started = false;
let defeatShown = false;
const menu = root.querySelector('[data-screen="menu"]');
const pauseScreen = root.querySelector('[data-screen="pause"]');
const defeatScreen = root.querySelector('[data-screen="defeat"]');

function resetSession({ resetCheckpoint = false, resetNarrative = false } = {}) {
  if (resetCheckpoint) checkpointManager.reset();
  if (resetNarrative) {
    narrativeTriggerSystem.reset();
    interactionSystem.reset();
    tutorialSystem.reset();
    tutorialHint.classList.add('is-hidden');
    tutorialHint.textContent = '';
  }
  const spawn = checkpointManager.getRespawnPoint();
  player = createPlayer(spawn.x, spawn.y);
  enemies = createEnemyRoster();
  projectiles = [];
  pistol = createChronoPistol();
  defeatShown = false;
  defeatScreen.classList.add('is-hidden');
}

function showPause(value) {
  paused = value;
  pauseScreen.classList.toggle('is-hidden', !value);
  status.textContent = value ? 'Jogo pausado.' : 'Explorando Cybercore.';
  if (value) input.clear();
}

const loop = new GameLoop({
  update: (delta) => {
    if (paused) return;
    updatePlayer(player, delta, inputState, world.platforms);
    const tutorialPrompt = tutorialSystem.update(player);
    if (tutorialPrompt) {
      tutorialHint.textContent = tutorialPrompt.text;
      tutorialHint.classList.remove('is-hidden');
    }
    if (player.y > (activePhase.bounds.deathY ?? activePhase.bounds.height + 100)) defeatPlayer(player);
    const narrativeEvent = narrativeTriggerSystem.update(player);
    if (narrativeEvent?.event === 'nexo-fragmented-signal') status.textContent = 'Sinal fragmentado de NEXO detectado.';
    const interactionEvent = interactionSystem.update(player, inputState);
    if (interactionEvent) status.textContent = 'Interação registrada. Conteúdo deste ponto ainda é provisório.';
    const activatedCheckpoint = checkpointManager.update(player);
    if (activatedCheckpoint) {
      status.textContent = 'Checkpoint ativado. O respawn está disponível nesta sessão.';
    }
    for (const enemy of enemies) updatePatrolEnemy(enemy, delta);
    for (const enemy of enemies) {
      if (enemy.active && intersectsAabb(player, enemy)) {
        const direction = player.x + player.width / 2 < enemy.x + enemy.width / 2 ? -1 : 1;
        takePlayerDamage(player, enemy.contactDamage, direction);
      }
    }
    updateChronoPistol(pistol, delta, inputState, player, projectiles);
    for (const projectile of projectiles) {
      updateChronoProjectile(projectile, delta, enemies, world.width, world.platforms);
    }
    projectiles = projectiles.filter((projectile) => projectile.active);
    if (player.defeated && !defeatShown) {
      defeatShown = true;
      paused = true;
      input.clear();
      defeatScreen.classList.remove('is-hidden');
      status.textContent = 'BOLT foi derrotado. Tente novamente no último checkpoint.';
    }
  },
  render: (_alpha, elapsed) => renderer.render(player, world.platforms, elapsed, {
    enemies,
    projectiles,
    worldWidth: world.width,
    checkpoints: activePhase.checkpoints,
    activeCheckpointId: checkpointManager.activeCheckpointId,
    narrativeTriggers: activePhase.narrativeTriggers,
    firedNarrativeTriggerIds: narrativeTriggerSystem.firedIds,
    interactables: activePhase.interactables,
    usedInteractableIds: interactionSystem.usedIds,
  }),
});

function startGame() {
  started = true;
  paused = false;
  menu.classList.add('is-hidden');
  pauseScreen.classList.add('is-hidden');
  status.textContent = 'Explore Cybercore: mova, pule, use Dash e teste a Pistola Crono.';
  input.clear();
  loop.start();
}

root.addEventListener('click', (event) => {
  const command = event.target.closest('[data-command]')?.dataset.command;
  if (!command) return;
  if (command === 'start') startGame();
  if (command === 'pause' && started && !defeatShown) showPause(true);
  if (command === 'resume' && started) showPause(false);
  if (command === 'restart' && started) {
    resetSession({ resetCheckpoint: true, resetNarrative: true });
    showPause(false);
  }
  if (command === 'retry' && started) {
    resetSession();
    paused = false;
    status.textContent = 'Tentando novamente no último checkpoint.';
  }
});

window.addEventListener('keydown', (event) => {
  if ((event.code === 'Escape' || event.code === 'KeyP') && started && !defeatShown) {
    event.preventDefault();
    showPause(!paused);
  }
});

renderer.render(player, world.platforms, 0, {
  enemies,
  projectiles,
  worldWidth: world.width,
  checkpoints: activePhase.checkpoints,
  activeCheckpointId: checkpointManager.activeCheckpointId,
  narrativeTriggers: activePhase.narrativeTriggers,
  firedNarrativeTriggerIds: narrativeTriggerSystem.firedIds,
  interactables: activePhase.interactables,
  usedInteractableIds: interactionSystem.usedIds,
});
window.addEventListener('pagehide', () => {
  loop.stop();
  input.dispose();
  renderer.dispose();
}, { once: true });
