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
import { PhaseManager } from './campaign/phase-manager.js';
import { CYBERCORE_PROTOTYPE_PHASE } from './campaign/phases/cybercore-prototype.js';
import { W1_L1_BLOCKOUT } from './campaign/phases/w1-l1-blockout.js';
import { CheckpointManager } from './campaign/checkpoint-manager.js';
import { NarrativeTriggerSystem } from './narrative/narrative-trigger-system.js';
import { InteractionSystem } from './gameplay/interaction-system.js';
import { TutorialSystem } from './gameplay/tutorial-system.js';
import { SaveSystem } from './persistence/save-system.js';
import { CampaignProgress } from './persistence/campaign-progress.js';
import { DialogueSystem } from './narrative/dialogue-system.js';
import { W1_L1_NEXO_SIGNAL_DIALOGUE } from './narrative/dialogues/w1-l1-nexo-signal.js';
import { clampNormalizedControlCenter, TouchControlLayout } from './input/touch-control-layout.js';
import { VirtualJoystick } from './input/virtual-joystick.js';
import { CosmeticSystem } from './progression/cosmetic-system.js';
import { AudioSystem } from './audio/audio-system.js';

const audioSystem = new AudioSystem();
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
          <button class="primary-button" data-command="continue">INICIAR W1-L1</button>
          <button class="secondary-button" data-command="new-game">NOVO JOGO</button>
          <button class="secondary-button" data-command="controls">PERSONALIZAR CONTROLES</button>
          <button class="secondary-button" data-command="cosmetics">APARÊNCIA</button>
          <button class="secondary-button" data-command="audio">ÁUDIO</button>
          <small>W1-L1 blockout · geometria e balanceamento provisórios</small>
        </div>
      </div>
      <div class="tutorial-hint is-hidden" data-tutorial-hint role="status" aria-live="polite"></div>
      <div class="screen-overlay is-hidden" data-screen="dialogue">
        <div class="menu-panel compact-panel dialogue-panel" role="dialog" aria-modal="true" aria-labelledby="dialogue-speaker">
          <p class="eyebrow" data-dialogue-speaker id="dialogue-speaker">NEXO</p>
          <p class="dialogue-line" data-dialogue-line aria-live="polite" aria-atomic="true"></p>
          <button class="primary-button" data-command="dialogue-advance">CONTINUAR</button>
          <button class="secondary-button" data-command="dialogue-skip">PULAR DIÁLOGO</button>
        </div>
      </div>
      <div class="screen-overlay is-hidden" data-screen="controls">
        <div class="menu-panel controls-editor-panel">
          <h2>PERSONALIZAR CONTROLES</h2>
          <p>Arraste os botões para ajustar a posição na tela.</p>
          <label class="control-setting">Tamanho
            <input type="range" data-control-size min="0.85" max="1.4" step="0.05" value="1">
          </label>
          <label class="control-setting">Opacidade
            <input type="range" data-control-opacity min="0.35" max="1" step="0.05" value="0.82">
          </label>
          <button class="secondary-button" data-command="controls-reset">RESTAURAR PADRÃO</button>
          <button class="primary-button" data-command="controls-save">SALVAR CONTROLES</button>
          <button class="secondary-button" data-command="controls-back">VOLTAR</button>
        </div>
      </div>
      <div class="screen-overlay is-hidden" data-screen="cosmetics">
        <div class="menu-panel cosmetics-panel">
          <h2>APARÊNCIA DE BOLT</h2>
          <p>Paletas provisórias. As artes finais das skins serão integradas posteriormente.</p>
          <div class="cosmetics-grid" data-cosmetics-grid></div>
          <button class="secondary-button" data-command="cosmetics-back">VOLTAR</button>
        </div>
      </div>
      <div class="screen-overlay is-hidden" data-screen="audio">
        <div class="menu-panel audio-panel">
          <h2>ÁUDIO</h2>
          <label class="audio-setting">Volume geral
            <input type="range" data-audio-master min="0" max="1" step="0.05" value="0.8">
          </label>
          <label class="audio-setting">Efeitos sonoros
            <input type="range" data-audio-sfx min="0" max="1" step="0.05" value="0.8">
          </label>
          <button class="secondary-button" data-command="audio-toggle">DESATIVAR ÁUDIO</button>
          <button class="secondary-button" data-command="audio-back">VOLTAR</button>
          <small>Os efeitos atuais são sintetizados pelo Web Audio API; trilha musical ainda não integrada.</small>
        </div>
      </div>
      <div class="game-topbar">
        <span class="game-label">CYBERCORE / W1-L1 — DESPERTAR ENTRE RUÍNAS</span>
        <button class="pause-button" data-command="pause" aria-label="Pausar jogo">Ⅱ</button>
      </div>
      <div class="screen-overlay is-hidden" data-screen="pause">
        <div class="menu-panel compact-panel">
          <h2>PAUSADO</h2>
          <button class="primary-button" data-command="resume">CONTINUAR</button>
          <button class="secondary-button" data-command="restart">REINICIAR TESTE</button>
        </div>
      </div>
      <div class="screen-overlay is-hidden" data-screen="complete">
        <div class="menu-panel compact-panel">
          <h2>FASE CONCLUÍDA</h2>
          <p>O primeiro ponto de sincronização de Cybercore foi ativado.</p>
          <button class="primary-button" data-command="replay-phase">REJOGAR W1-L1</button>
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
          <div class="virtual-joystick" data-joystick data-layout-control="joystick" role="application" aria-label="Joystick virtual de movimento">
            <div class="joystick-base"><div class="joystick-knob"></div></div>
          </div>
        </div>
        <div class="action-pad">
          <button data-action="attack" data-layout-control="attack" aria-label="Atacar">ATIRAR</button>
          <button data-action="interact" data-layout-control="interact" aria-label="Interagir">INTERAGIR</button>
          <button data-action="dash" data-layout-control="dash" aria-label="Dash">DASH</button>
          <button data-action="jump" data-layout-control="jump" aria-label="Pular">PULAR</button>
        </div>
      </div>
    </section>
    <p class="runtime-status" role="status" aria-live="polite">Aguardando início.</p>
  </main>
`;

const stage = root.querySelector('.game-stage');
const canvas = root.querySelector('.game-canvas');
const status = root.querySelector('.runtime-status');
const tutorialHint = root.querySelector('[data-tutorial-hint]');
const inputState = new InputState();
const input = new BrowserInput(root, inputState);
const touchLayout = new TouchControlLayout();
const renderer = new CanvasRenderer(canvas);
const phaseRegistry = createPhaseRegistry([CYBERCORE_PROTOTYPE_PHASE, W1_L1_BLOCKOUT]);
const phaseManager = new PhaseManager(phaseRegistry);
const initialPhaseActivation = phaseManager.activate('W1-L1');
if (!initialPhaseActivation.ok) throw new Error(`Unable to activate initial phase: ${initialPhaseActivation.reason}`);
const activePhase = initialPhaseActivation.phase;
const checkpointManager = new CheckpointManager(activePhase);
const narrativeTriggerSystem = new NarrativeTriggerSystem(activePhase.narrativeTriggers);
const dialogueSystem = new DialogueSystem([W1_L1_NEXO_SIGNAL_DIALOGUE]);
const interactionSystem = new InteractionSystem(activePhase.interactables);
const tutorialSystem = new TutorialSystem(activePhase.tutorialPrompts);
const campaignProgress = new CampaignProgress(new SaveSystem(), () => phaseManager.getPhaseOrder());
const cosmeticSystem = new CosmeticSystem(campaignProgress);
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
let phaseCompleted = false;
const menu = root.querySelector('[data-screen="menu"]');
const pauseScreen = root.querySelector('[data-screen="pause"]');
const defeatScreen = root.querySelector('[data-screen="defeat"]');
const completeScreen = root.querySelector('[data-screen="complete"]');
const dialogueScreen = root.querySelector('[data-screen="dialogue"]');
const controlsScreen = root.querySelector('[data-screen="controls"]');
const touchControls = root.querySelector('.touch-controls');
const joystick = new VirtualJoystick(touchControls.querySelector('[data-joystick]'), inputState);
const controlSizeInput = root.querySelector('[data-control-size]');
const controlOpacityInput = root.querySelector('[data-control-opacity]');
const cosmeticsScreen = root.querySelector('[data-screen="cosmetics"]');
const cosmeticsGrid = root.querySelector('[data-cosmetics-grid]');
const audioScreen = root.querySelector('[data-screen="audio"]');
const audioMasterInput = root.querySelector('[data-audio-master]');
const audioSfxInput = root.querySelector('[data-audio-sfx]');
const audioToggleButton = root.querySelector('[data-command="audio-toggle"]');
const dialogueSpeaker = root.querySelector('[data-dialogue-speaker]');
const dialogueLine = root.querySelector('[data-dialogue-line]');

let controlsEditorActive = false;
let draggingControl = null;
let draggingPointerId = null;

function applyTouchLayout() {
  const snapshot = touchLayout.getSnapshot();
  stage.style.setProperty('--control-size', String(snapshot.size));
  stage.style.setProperty('--control-opacity', String(snapshot.opacity));
  const stageBounds = stage.getBoundingClientRect();
  for (const control of touchControls.querySelectorAll('[data-layout-control]')) {
    const action = control.dataset.layoutControl;
    const position = snapshot.positions[action];
    if (!position) continue;
    const controlBounds = control.getBoundingClientRect();
    const center = clampNormalizedControlCenter(
      position.x, position.y, controlBounds.width, controlBounds.height,
      stageBounds.width, stageBounds.height,
    );
    touchLayout.setPosition(action, center.x, center.y);
    control.style.setProperty('--control-x', `${center.x * 100}%`);
    control.style.setProperty('--control-y', `${center.y * 100}%`);
  }
}

function syncControlEditorInputs() {
  const snapshot = touchLayout.getSnapshot();
  controlSizeInput.value = String(snapshot.size);
  controlOpacityInput.value = String(snapshot.opacity);
}

function openControlsEditor() {
  controlsEditorActive = true;
  paused = true;
  menu.classList.add('is-hidden');
  controlsScreen.classList.remove('is-hidden');
  stage.classList.add('controls-editor-active');
  input.setEnabled(false);
  joystick.setEnabled(false);
  syncControlEditorInputs();
  applyTouchLayout();
  status.textContent = 'Arraste cada botão; salve para manter o layout neste dispositivo.';
}

function closeControlsEditor(saveChanges) {
  if (saveChanges && !touchLayout.save()) {
    status.textContent = 'Não foi possível salvar o layout neste dispositivo. As alterações continuam abertas para edição.';
    return false;
  }
  if (!saveChanges) touchLayout.reload();
  controlsEditorActive = false;
  draggingControl = null;
  draggingPointerId = null;
  controlsScreen.classList.add('is-hidden');
  stage.classList.remove('controls-editor-active');
  input.setEnabled(true);
  joystick.setEnabled(true);
  applyTouchLayout();
  menu.classList.remove('is-hidden');
  status.textContent = saveChanges ? 'Layout de controles salvo.' : 'Edição descartada.';
  return true;
}

controlSizeInput.addEventListener('input', () => {
  touchLayout.setSize(Number(controlSizeInput.value));
  applyTouchLayout();
});
controlOpacityInput.addEventListener('input', () => {
  touchLayout.setOpacity(Number(controlOpacityInput.value));
  applyTouchLayout();
});

touchControls.addEventListener('pointerdown', (event) => {
  if (!controlsEditorActive) return;
  const control = event.target.closest('[data-layout-control]');
  if (!control) return;
  event.preventDefault();
  draggingControl = control.dataset.layoutControl;
  draggingPointerId = event.pointerId;
  control.setPointerCapture?.(event.pointerId);
});
touchControls.addEventListener('pointermove', (event) => {
  if (!controlsEditorActive || draggingPointerId !== event.pointerId || !draggingControl) return;
  const bounds = stage.getBoundingClientRect();
  const control = touchControls.querySelector(`[data-layout-control="${draggingControl}"]`);
  if (!control || bounds.width <= 0 || bounds.height <= 0) return;
  const controlBounds = control.getBoundingClientRect();
  const center = clampNormalizedControlCenter(
    (event.clientX - bounds.left) / bounds.width,
    (event.clientY - bounds.top) / bounds.height,
    controlBounds.width, controlBounds.height, bounds.width, bounds.height,
  );
  touchLayout.setPosition(draggingControl, center.x, center.y);
  applyTouchLayout();
});
function finishControlDrag(event) {
  if (draggingPointerId !== event.pointerId) return;
  draggingControl = null;
  draggingPointerId = null;
}
touchControls.addEventListener('pointerup', finishControlDrag);
touchControls.addEventListener('pointercancel', finishControlDrag);
touchControls.addEventListener('lostpointercapture', finishControlDrag);
applyTouchLayout();
window.addEventListener('resize', applyTouchLayout);

let progressWritable = false;

async function initializeCampaignProgress() {
  try {
    await campaignProgress.load();
    const state = campaignProgress.state;
    const loadMeta = campaignProgress.lastLoadMeta;
    const hasStoredSave = loadMeta.source !== 'default';
    const phaseAvailable = state.current_level_id === activePhase.id;
    phaseCompleted = phaseAvailable && state.completed_level_ids.includes(activePhase.id);
    progressWritable = phaseAvailable && !(loadMeta.source === 'default' && loadMeta.warnings.length > 0);
    const newlyUnlockedCosmetics = cosmeticSystem.refreshUnlocks();
    applySelectedCosmetic();
    if (newlyUnlockedCosmetics.length > 0 && progressWritable) await persistCampaignProgress();

    if (phaseAvailable) {
      if (state.active_checkpoint_id && checkpointManager.restoreCheckpoint(state.active_checkpoint_id)) {
        const spawn = checkpointManager.getRespawnPoint();
        player = createPlayer(spawn.x, spawn.y);
        applySelectedCosmetic();
      }
      if (state.narrative_flags.w1_l1_nexo_signal_seen) {
        narrativeTriggerSystem.markFired('w1-l1-nexo-fragmented-signal-01');
      }
      if (state.narrative_flags.w1_l1_interaction_anchor_used) {
        interactionSystem.markUsed('w1-l1-interaction-anchor-01');
      }
      if (state.tutorial_completed) {
        tutorialSystem.markAllSeen();
        tutorialHint.classList.add('is-hidden');
      }
    }

    const continueButton = root.querySelector('[data-command="continue"]');
    if (hasStoredSave && phaseAvailable && phaseCompleted) continueButton.textContent = 'REJOGAR W1-L1';
    else if (hasStoredSave && phaseAvailable) continueButton.textContent = 'CONTINUAR';
    else if (hasStoredSave) continueButton.textContent = `ABRIR W1-L1 (SAVE ${state.current_level_id} PRESERVADO)`;
    else continueButton.textContent = loadMeta.warnings.length ? 'INICIAR W1-L1 (SEM SAVE)' : 'INICIAR W1-L1';

    if (loadMeta.recovered) status.textContent = 'Progresso recuperado do backup.';
    else if (hasStoredSave && !phaseAvailable) {
      status.textContent = `Save de ${state.current_level_id} detectado. W1-L1 será aberto sem sobrescrever esse progresso.`;
    } else if (loadMeta.warnings.length) {
      status.textContent = 'Aviso: não foi possível validar o save anterior. A sessão pode continuar sem sobrescrever dados legados.';
    }
  } catch {
    progressWritable = false;
    status.textContent = 'Não foi possível carregar o progresso. A sessão pode iniciar sem persistência.';
    const continueButton = root.querySelector('[data-command="continue"]');
    continueButton.textContent = 'INICIAR W1-L1 (SEM SAVE)';
  }
}

const saveLoadPromise = initializeCampaignProgress();

async function persistCampaignProgress() {
  if (!progressWritable) return false;
  try {
    await campaignProgress.persist();
    return true;
  } catch {
    progressWritable = false;
    status.textContent = 'Não foi possível salvar neste dispositivo. O gameplay continuará sem persistência.';
    return false;
  }
}

function syncAudioSettings() {
  const settings = audioSystem.getSettings();
  audioMasterInput.value = String(settings.masterVolume);
  audioSfxInput.value = String(settings.sfxVolume);
  audioToggleButton.textContent = settings.enabled ? 'DESATIVAR ÁUDIO' : 'ATIVAR ÁUDIO';
}

function openAudioSettings() {
  menu.classList.add('is-hidden');
  audioScreen.classList.remove('is-hidden');
  syncAudioSettings();
}

function closeAudioSettings() {
  audioScreen.classList.add('is-hidden');
  menu.classList.remove('is-hidden');
}

audioMasterInput.addEventListener('input', () => {
  audioSystem.setMasterVolume(Number(audioMasterInput.value));
  status.textContent = audioSystem.lastSettingsSaved ? 'Volume geral salvo.' : 'Volume alterado nesta sessão; armazenamento indisponível.';
  audioSystem.playSfx('ui');
});
audioSfxInput.addEventListener('input', () => {
  audioSystem.setSfxVolume(Number(audioSfxInput.value));
  status.textContent = audioSystem.lastSettingsSaved ? 'Volume de efeitos salvo.' : 'Volume alterado nesta sessão; armazenamento indisponível.';
  audioSystem.playSfx('ui');
});

root.addEventListener('pointerdown', () => { void audioSystem.unlock(); }, { passive: true });
window.addEventListener('keydown', () => { void audioSystem.unlock(); }, { passive: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) void audioSystem.suspend();
});

function applySelectedCosmetic() {
  if (player) player.cosmeticPalette = cosmeticSystem.getSelectedPalette();
}

function renderCosmetics() {
  cosmeticsGrid.replaceChildren();
  for (const item of cosmeticSystem.getCatalog()) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `cosmetic-card${item.selected ? ' is-selected' : ''}`;
    card.dataset.command = 'select-cosmetic';
    card.dataset.cosmeticId = item.id;
    card.disabled = !item.unlocked;
    const swatch = document.createElement('span');
    swatch.className = 'cosmetic-swatch';
    swatch.style.setProperty('--skin-body', item.palette.body);
    swatch.style.setProperty('--skin-head', item.palette.head);
    swatch.style.setProperty('--skin-core', item.palette.core);
    const name = document.createElement('strong');
    name.textContent = item.name;
    const requirement = document.createElement('small');
    requirement.textContent = item.unlocked ? (item.selected ? 'EQUIPADA' : 'DESBLOQUEADA') : item.unlockLabel;
    card.append(swatch, name, requirement);
    cosmeticsGrid.append(card);
  }
}

function openCosmeticsScreen() {
  menu.classList.add('is-hidden');
  cosmeticsScreen.classList.remove('is-hidden');
  renderCosmetics();
}

function closeCosmeticsScreen() {
  cosmeticsScreen.classList.add('is-hidden');
  menu.classList.remove('is-hidden');
}

function updateDialoguePresentation() {
  const line = dialogueSystem.getCurrentLine();
  if (line) dialogueLine.textContent = line.text;
}

function beginDialogue(dialogueId) {
  const result = dialogueSystem.start(dialogueId);
  if (!result.ok) return false;
  audioSystem.playSfx('dialogue');
  dialogueSpeaker.textContent = result.dialogue.speakerName;
  updateDialoguePresentation();
  dialogueScreen.classList.remove('is-hidden');
  stage.classList.add('dialogue-active');
  paused = true;
  joystick.cancel();
  input.clear();
  status.textContent = `${result.dialogue.speakerName} está tentando se comunicar.`;
  return true;
}

async function finishDialogue(result) {
  dialogueScreen.classList.add('is-hidden');
  stage.classList.remove('dialogue-active');
  if (progressWritable) {
    campaignProgress.setFlag('w1_l1_nexo_signal_seen', true);
  }
  const saved = await persistCampaignProgress();
  paused = false;
  joystick.cancel();
  input.clear();
  status.textContent = saved
    ? (result.skipped ? 'Comunicação de NEXO registrada.' : 'Mensagem de NEXO recebida.')
    : 'Mensagem recebida nesta sessão; o save não está disponível.';
}

function advanceDialogue() {
  const result = dialogueSystem.advance();
  if (!result) return;
  if (result.completed) {
    void finishDialogue(result);
    return;
  }
  updateDialoguePresentation();
}

function resetSession({ resetCheckpoint = false, resetNarrative = false } = {}) {
  joystick.cancel();
  if (resetCheckpoint) {
    checkpointManager.reset();
    if (progressWritable) campaignProgress.setActiveCheckpoint(activePhase.id, null);
  }
  if (resetNarrative) {
    dialogueSystem.cancel();
    joystick.cancel();
    dialogueScreen.classList.add('is-hidden');
    stage.classList.remove('dialogue-active');
    narrativeTriggerSystem.reset();
    interactionSystem.reset();
    tutorialSystem.reset();
    if (progressWritable) {
      campaignProgress.setFlag('w1_l1_nexo_signal_seen', false);
      campaignProgress.setFlag('w1_l1_interaction_anchor_used', false);
      campaignProgress.setTutorialCompleted(false);
    }
    tutorialHint.classList.add('is-hidden');
    tutorialHint.textContent = '';
  }
  const spawn = checkpointManager.getRespawnPoint();
  player = createPlayer(spawn.x, spawn.y);
  applySelectedCosmetic();
  enemies = createEnemyRoster();
  projectiles = [];
  pistol = createChronoPistol();
  defeatShown = false;
  phaseCompleted = false;
  defeatScreen.classList.add('is-hidden');
  completeScreen.classList.add('is-hidden');
  if (progressWritable && (resetCheckpoint || resetNarrative)) void persistCampaignProgress();
}

async function completeActivePhase() {
  if (phaseCompleted) return;
  phaseCompleted = true;
  paused = true;
  joystick.cancel();
  input.clear();
  let nextLevelId = null;
  if (progressWritable) {
    const result = campaignProgress.completeLevel(activePhase.id);
    nextLevelId = result.nextLevelId;
  }
  const saved = await persistCampaignProgress();
  audioSystem.playSfx('complete');
  completeScreen.classList.remove('is-hidden');
  status.textContent = saved
    ? (nextLevelId ? `W1-L1 concluída. Próxima fase desbloqueada: ${nextLevelId}.` : 'W1-L1 concluída e progresso salvo. A próxima fase ainda não está disponível neste protótipo.')
    : 'W1-L1 concluída nesta sessão. O progresso não pôde ser salvo neste dispositivo.';
}

function showPause(value) {
  if (phaseCompleted || defeatShown || dialogueSystem.isActive()) return;
  paused = value;
  if (value) joystick.cancel();
  pauseScreen.classList.toggle('is-hidden', !value);
  status.textContent = value ? 'Jogo pausado.' : 'Explorando Cybercore.';
  if (value) input.clear();
}

const loop = new GameLoop({
  update: (delta) => {
    if (dialogueSystem.isActive()) {
      const dialogueResult = dialogueSystem.update(inputState);
      if (dialogueResult?.completed) void finishDialogue(dialogueResult);
      else if (dialogueResult) updateDialoguePresentation();
      return;
    }
    if (paused) return;
    const jumpWasPressed = inputState.wasPressed('jump');
  const dashWasActive = player.dashRemaining > 0;
  updatePlayer(player, delta, inputState, world.platforms);
  if (jumpWasPressed && player.vy < 0 && player.jumpBufferRemaining === 0 && player.state === 'RISING') audioSystem.playSfx('jump');
  if (!dashWasActive && player.dashRemaining > 0) audioSystem.playSfx('dash');
    const tutorialPrompt = tutorialSystem.update(player);
    if (tutorialPrompt) {
      tutorialHint.textContent = tutorialPrompt.text;
      tutorialHint.classList.remove('is-hidden');
      if (tutorialPrompt.id === 'tutorial-double-jump' && progressWritable) {
        campaignProgress.setTutorialCompleted(true);
        void persistCampaignProgress();
      }
    }
    if (player.y > (activePhase.bounds.deathY ?? activePhase.bounds.height + 100) && defeatPlayer(player)) audioSystem.playSfx('defeat');
    const narrativeEvent = narrativeTriggerSystem.update(player);
    if (narrativeEvent?.event === 'nexo-fragmented-signal') {
      beginDialogue('dialogue-w1-l1-nexo-signal');
    }
    const interactionEvent = interactionSystem.update(player, inputState);
    if (interactionEvent) {
      audioSystem.playSfx('ui');
      status.textContent = 'Interação registrada. Conteúdo deste ponto ainda é provisório.';
      if (progressWritable) { campaignProgress.setFlag('w1_l1_interaction_anchor_used', true); void persistCampaignProgress(); }
    }
    const activatedCheckpoint = checkpointManager.update(player);
    if (activatedCheckpoint) {
      audioSystem.playSfx('checkpoint');
      if (progressWritable) {
        campaignProgress.setActiveCheckpoint(activePhase.id, activatedCheckpoint.id);
        void persistCampaignProgress().then((saved) => {
          if (saved) status.textContent = 'Checkpoint ativado e progresso salvo.';
        });
      } else status.textContent = 'Checkpoint ativado nesta sessão; save anterior foi preservado sem alterações.';

      // The W1-L1 blueprint defines the first synchronization point as its completion gate.
      if (!phaseCompleted) void completeActivePhase();
    }
    for (const enemy of enemies) updatePatrolEnemy(enemy, delta);
    for (const enemy of enemies) {
      if (enemy.active && intersectsAabb(player, enemy)) {
        const direction = player.x + player.width / 2 < enemy.x + enemy.width / 2 ? -1 : 1;
        if (takePlayerDamage(player, enemy.contactDamage, direction)) {
          audioSystem.playSfx('hit');
          if (player.defeated) audioSystem.playSfx('defeat');
        }
      }
    }
    if (updateChronoPistol(pistol, delta, inputState, player, projectiles)) audioSystem.playSfx('shoot');
    for (const projectile of projectiles) {
      updateChronoProjectile(projectile, delta, enemies, world.width, world.platforms);
    }
    projectiles = projectiles.filter((projectile) => projectile.active);
    if (player.defeated && !defeatShown) {
      defeatShown = true;
      paused = true;
      joystick.cancel();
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

async function startGame() {
  const audioUnlock = audioSystem.unlock();
  await saveLoadPromise;
  await audioUnlock;
  started = true;
  paused = false;
  menu.classList.add('is-hidden');
  pauseScreen.classList.add('is-hidden');
  audioSystem.playSfx('ui');
  if (phaseCompleted) {
    paused = true;
    completeScreen.classList.remove('is-hidden');
    status.textContent = 'W1-L1 já foi concluída neste save. Você pode rejogar a fase.';
  } else {
    status.textContent = progressWritable
      ? 'W1-L1: mova-se, interaja, pule e experimente o pulo duplo.'
      : 'W1-L1 em modo de teste; save de outra fase permanece preservado.';
  }
  joystick.cancel();
  input.clear();
  loop.start();
}

root.addEventListener('click', async (event) => {
  const command = event.target.closest('[data-command]')?.dataset.command;
  if (!command) return;
  if (command === 'continue') await startGame();
  if (command === 'controls') openControlsEditor();
  if (command === 'controls-reset' && controlsEditorActive) {
    touchLayout.reset();
    syncControlEditorInputs();
    applyTouchLayout();
    status.textContent = 'Layout padrão restaurado; pressione SALVAR para confirmar.';
  }
  if (command === 'controls-save' && controlsEditorActive) closeControlsEditor(true);
  if (command === 'controls-back' && controlsEditorActive) closeControlsEditor(false);
  if (command === 'cosmetics') {
    await saveLoadPromise;
    openCosmeticsScreen();
  }
  if (command === 'cosmetics-back') closeCosmeticsScreen();
  if (command === 'audio') openAudioSettings();
  if (command === 'audio-back') closeAudioSettings();
  if (command === 'audio-toggle') {
    audioSystem.setEnabled(!audioSystem.getSettings().enabled);
    syncAudioSettings();
    status.textContent = audioSystem.lastSettingsSaved ? 'Preferência de áudio atualizada.' : 'Preferência aplicada nesta sessão; armazenamento indisponível.';
    audioSystem.playSfx('ui');
  }
  if (command === 'select-cosmetic') {
    const card = event.target.closest('[data-cosmetic-id]');
    const cosmeticId = card?.dataset.cosmeticId;
    if (cosmeticSystem.select(cosmeticId)) {
      applySelectedCosmetic();
      renderCosmetics();
      if (progressWritable) {
        void persistCampaignProgress().then((saved) => {
          status.textContent = saved ? 'Aparência selecionada e salva.' : 'Aparência aplicada nesta sessão; não foi possível salvar.';
        });
      } else status.textContent = 'Aparência aplicada nesta sessão; save de outra fase foi preservado.';
    }
  }
  if (command === 'dialogue-advance' && dialogueSystem.isActive()) advanceDialogue();
  if (command === 'dialogue-skip' && dialogueSystem.isActive()) {
    const result = dialogueSystem.skip();
    if (result) void finishDialogue(result);
  }
  if (command === 'new-game') {
    await saveLoadPromise;
    try {
      await campaignProgress.resetNewGame();
      progressWritable = true;
    } catch {
      progressWritable = false;
      status.textContent = 'Novo jogo iniciado em memória; armazenamento indisponível.';
    }
    resetSession({ resetCheckpoint: true, resetNarrative: true });
    await startGame();
  }
  if (command === 'pause' && started && !defeatShown && !phaseCompleted) showPause(true);
  if (command === 'resume' && started) showPause(false);
  if (command === 'restart' && started) {
    resetSession({ resetCheckpoint: true, resetNarrative: true });
    showPause(false);
  }
  if (command === 'replay-phase' && started) {
    resetSession({ resetCheckpoint: true, resetNarrative: true });
    phaseCompleted = false;
    completeScreen.classList.add('is-hidden');
    paused = false;
    status.textContent = 'Reiniciando W1-L1.';
  }
  if (command === 'retry' && started) {
    resetSession();
    paused = false;
    status.textContent = 'Tentando novamente no último checkpoint.';
  }
});

window.addEventListener('keydown', (event) => {
  if ((event.code === 'Escape' || event.code === 'KeyP') && started && !defeatShown && !phaseCompleted && !dialogueSystem.isActive()) {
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
  joystick.dispose();
  input.dispose();
  void audioSystem.dispose();
  renderer.dispose();
}, { once: true });
