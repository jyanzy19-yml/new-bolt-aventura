import { GAME_STATES } from '../core/constants.js';

export class PauseController {
  constructor(game) {
    this.game = game;
    this._suspended = false;
  }

  getPauseRunStats() {
    const g = this.game;
    return {
      elapsedSec: g.elapsedLevelTime,
      parTimeSec: g.currentLevel?.par_time_sec || 75,
      crystals: g.collectibles.crystalsCollectedInSession,
      secretsFound: g.collectibles.collectedSecretsInSession?.size || 0,
      totalSecrets: g.currentLevel?.secrets?.length || 0,
      stageRelicFound: Boolean(g.relicScanner?.stageRelic?.collected),
      muted: Boolean(g.settingsStore?.values?.muted),
      hasCheckpoint: Boolean(g.progress.state.active_checkpoint_id)
    };
  }

  togglePause() {
    const g = this.game;
    if (g.state === GAME_STATES.PLAYING) {
      g.state = GAME_STATES.PAUSED;
      g.combat.setAutoFire(false, g.events);
      g.input.clearAllState();
      g.touchControls.resetAll();
      g.ui.setTouchVisible(false);
      g.ui.renderPauseMenu(g.currentLevel, this.getPauseRunStats());
    } else if (g.state === GAME_STATES.PAUSED) {
      this.resumeGameplay();
    }
  }

  resumeGameplay() {
    const g = this.game;
    if (!g.currentLevel) return;
    g.ui.hideScreens();
    g.input.clearAllState();
    g.touchControls.resetAll();
    g.state = GAME_STATES.PLAYING;
    g.ui.setTouchVisible(g._shouldShowTouchControls());
    g.loop.resetClock();
  }

  handleSuspend() {
    const g = this.game;
    if (this._suspended) return;
    this._suspended = true;
    g.input.clearAllState();
    g.touchControls.resetAll();
    g.audio.suspend();
    if (g.state === GAME_STATES.PLAYING) {
      this.togglePause();
    }
    g.loop.setPaused(true);
    if (g.progress?.hasSavedCampaign?.() || g.currentLevel) {
      Promise.resolve(g.progress.persist?.()).catch((err) => console.warn('[PauseController] Falha assíncrona:', err?.message || err));
    }
  }

  handleResume() {
    const g = this.game;
    this._suspended = false;
    g.input.clearAllState();
    g.touchControls.resetAll();
    g.audio.resume();
    g.loop.setPaused(false);
    g.loop.resetClock();
  }
}
