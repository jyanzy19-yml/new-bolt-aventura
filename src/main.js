import './styles.css';
import { BrowserInput, InputState } from './input/input-state.js';
import { GameLoop } from './engine/game-loop.js';
import { CanvasRenderer } from './rendering/canvas-renderer.js';
import { createPlayer, updatePlayer } from './gameplay/player.js';

const root = document.querySelector('#app');
if (!root) throw new Error('Elemento raiz #app não encontrado.');
root.innerHTML = `
  <main class="game-shell" aria-label="BOLT · AVENTURA">
    <section class="game-stage" aria-label="Área de jogo">
      <canvas class="game-canvas" aria-label="Protótipo jogável de plataforma"></canvas>
      <div class="screen-overlay" data-screen="menu">
        <div class="menu-panel">
          <p class="eyebrow">UMA AVENTURA TEMPORAL</p>
          <h1>BOLT <span>·</span> AVENTURA</h1>
          <p>O sinal despertou. Sua jornada começa em Cybercore.</p>
          <button class="primary-button" data-command="start">INICIAR PROTÓTIPO</button>
          <small>Fundação de gameplay · versão experimental</small>
        </div>
      </div>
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
      <div class="touch-controls" aria-label="Controles de toque">
        <div class="movement-pad">
          <button data-action="left" aria-label="Mover para esquerda">◀</button>
          <button data-action="right" aria-label="Mover para direita">▶</button>
        </div>
        <div class="action-pad">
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
const inputState = new InputState();
const input = new BrowserInput(root, inputState);
const renderer = new CanvasRenderer(canvas);
const world = { platforms: [
  { x: 0, y: 420, width: 760, height: 80, kind: 'ground' },
  { x: 850, y: 420, width: 520, height: 80, kind: 'ground' },
  { x: 280, y: 330, width: 130, height: 18, oneWay: true },
  { x: 520, y: 270, width: 150, height: 18, oneWay: true },
  { x: 760, y: 350, width: 100, height: 18, oneWay: true },
  { x: 1030, y: 300, width: 160, height: 18, oneWay: true },
] };
let player = createPlayer(80, 374);
let paused = true;
let started = false;
const menu = root.querySelector('[data-screen="menu"]');
const pauseScreen = root.querySelector('[data-screen="pause"]');
function resetPlayer() { player = createPlayer(80, 374); }
function showPause(value) {
  paused = value;
  pauseScreen.classList.toggle('is-hidden', !value);
  status.textContent = value ? 'Jogo pausado.' : 'Explorando Cybercore.';
  if (value) input.clear();
}
const loop = new GameLoop({
  update: (delta) => { if (!paused) updatePlayer(player, delta, inputState, world.platforms); },
  render: (_alpha, elapsed) => renderer.render(player, world.platforms, elapsed),
});
function startGame() {
  started = true; paused = false;
  menu.classList.add('is-hidden'); pauseScreen.classList.add('is-hidden');
  status.textContent = 'Explorando Cybercore. Use as setas ou os controles na tela.';
  input.clear(); loop.start();
}
root.addEventListener('click', (event) => {
  const command = event.target.closest('[data-command]')?.dataset.command;
  if (!command) return;
  if (command === 'start') startGame();
  if (command === 'pause' && started) showPause(true);
  if (command === 'resume' && started) showPause(false);
  if (command === 'restart' && started) { resetPlayer(); showPause(false); }
});
window.addEventListener('keydown', (event) => {
  if ((event.code === 'Escape' || event.code === 'KeyP') && started) {
    event.preventDefault(); showPause(!paused);
  }
});
renderer.render(player, world.platforms, 0);
window.addEventListener('pagehide', () => {
  loop.stop(); input.dispose(); renderer.dispose();
}, { once: true });
