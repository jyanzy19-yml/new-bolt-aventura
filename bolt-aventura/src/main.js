import { Game } from './app/Game.js';

function collectDom() {
  return {
    canvas: document.getElementById('game-canvas'),
    hudLayer: document.getElementById('hud-layer'),
    touchLayer: document.getElementById('touch-layer'),
    screenLayer: document.getElementById('screen-layer'),
    loadingLayer: document.getElementById('loading-layer'),
    loadingStatus: document.getElementById('loading-status'),
    loadingFill: document.getElementById('loading-fill'),
    loadingPercent: document.getElementById('loading-percent'),
    loadingTip: document.getElementById('loading-tip'),
    loadingRetryBtn: document.getElementById('btn-loading-retry'),
    orientationGuard: document.getElementById('orientation-guard'),
    dismissOrientationBtn: document.getElementById('btn-dismiss-orientation'),
    boltPortrait: document.getElementById('hud-bolt-portrait'),
    hpFill: document.getElementById('hud-hp-fill'),
    hpText: document.getElementById('hud-hp-text'),
    shieldPill: document.getElementById('hud-shield-pill'),
    dashFill: document.getElementById('hud-dash-fill'),
    weaponSlot0: document.getElementById('hud-weapon-slot-0'),
    weaponSlot1: document.getElementById('hud-weapon-slot-1'),
    weaponSlot2: document.getElementById('hud-weapon-slot-2'),
    weaponPill: document.getElementById('hud-weapon-pill'),
    weaponName: document.getElementById('hud-weapon-name'),
    autofirePill: document.getElementById('hud-autofire-pill'),
    autofireLabel: document.getElementById('hud-autofire-label'),
    nexoPill: document.getElementById('hud-nexo-pill'),
    nexoLabel: document.getElementById('hud-nexo-label'),
    touchShootBtn: document.getElementById('btn-touch-shoot'),
    touchDashBtn: document.getElementById('btn-touch-dash'),
    touchNexoBtn: document.getElementById('btn-touch-nexo'),
    lowHpVignette: document.getElementById('low-hp-vignette'),
    fragmentsCount: document.getElementById('hud-fragments-count'),
    crystalsCount: document.getElementById('hud-crystals-count'),
    secretsCount: document.getElementById('hud-secrets-count'),
    keyPill: document.getElementById('hud-key-pill'),
    weatherPill: document.getElementById('hud-weather-pill'),
    weatherIcon: document.getElementById('hud-weather-icon'),
    weatherLabel: document.getElementById('hud-weather-label'),
    levelTitle: document.getElementById('hud-level-title'),
    objective: document.getElementById('hud-objective'),
    levelProgressWrap: document.getElementById('hud-level-progress-wrap'),
    levelProgressFill: document.getElementById('hud-level-progress-fill'),
    bossBar: document.getElementById('hud-boss-bar'),
    bossName: document.getElementById('hud-boss-name'),
    bossFill: document.getElementById('hud-boss-fill'),
    perfBadge: document.getElementById('hud-perf-badge'),
    muteBtn: document.getElementById('btn-hud-mute'),
    fullscreenBtn: document.getElementById('btn-hud-fullscreen'),
    pauseBtn: document.getElementById('btn-hud-pause'),
    hudToast: document.getElementById('hud-toast'),
    interactHint: document.getElementById('hud-interact-hint'),
    dialogueLayer: document.getElementById('dialogue-layer'),
    dialogueSpeaker: document.getElementById('dialogue-speaker'),
    dialogueTag: document.getElementById('dialogue-tag'),
    dialogueText: document.getElementById('dialogue-text'),
    dialogueNextBtn: document.getElementById('btn-dialogue-next'),
    dialogueSkipBtn: document.getElementById('btn-dialogue-skip'),
    cutsceneLayer: document.getElementById('cutscene-layer'),
    cutsceneTitle: document.getElementById('cutscene-title'),
    cutsceneSpeaker: document.getElementById('cutscene-speaker'),
    cutscenePortrait: document.getElementById('cutscene-portrait'),
    cutsceneCounter: document.getElementById('cutscene-counter'),
    cutsceneCanvas: document.getElementById('cutscene-art-canvas'),
    cutsceneCaption: document.getElementById('cutscene-caption'),
    cutsceneNextBtn: document.getElementById('btn-cutscene-next'),
    cutsceneSkipBtn: document.getElementById('btn-cutscene-skip')
  };
}

window.addEventListener('DOMContentLoaded', () => {
  const game = new Game(collectDom());
  window.__BOLT_GAME__ = game;
  window.addEventListener('error', (ev) => {
    console.error('[BOLT Runtime Error]', ev.error || ev.message);
  });
  window.addEventListener('unhandledrejection', (ev) => {
    console.error('[BOLT Async Rejection]', ev.reason);
  });

  game.boot().catch((err) => {
    console.error('[BOLT Boot Failure]', err);
    const status = document.getElementById('loading-status');
    if (status) status.textContent = 'Falha ao inicializar. Recarregue a página para tentar novamente.';
  });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((err) => console.warn('[main] Falha assíncrona:', err?.message || err));
  }
});
