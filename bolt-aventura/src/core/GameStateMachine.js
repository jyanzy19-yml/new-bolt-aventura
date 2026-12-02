import { GAME_STATES } from './constants.js';

/**
 * Explicit allowed transitions for macro game states.
 * Prevents stuck states (e.g., DIALOGUE without active overlay) and documents valid flows.
 */
export const ALLOWED_STATE_TRANSITIONS = Object.freeze({
  [GAME_STATES.BOOT]:     Object.freeze([GAME_STATES.MENU, GAME_STATES.LOADING, GAME_STATES.CUTSCENE]),
  [GAME_STATES.MENU]:     Object.freeze([GAME_STATES.MENU, GAME_STATES.CUTSCENE, GAME_STATES.LOADING, GAME_STATES.CREDITS, GAME_STATES.PLAYING]),
  [GAME_STATES.CUTSCENE]: Object.freeze([GAME_STATES.MENU, GAME_STATES.LOADING, GAME_STATES.CREDITS, GAME_STATES.PLAYING]),
  [GAME_STATES.LOADING]:  Object.freeze([GAME_STATES.PLAYING, GAME_STATES.MENU, GAME_STATES.DIALOGUE]),
  [GAME_STATES.PLAYING]:  Object.freeze([GAME_STATES.PAUSED, GAME_STATES.DIALOGUE, GAME_STATES.VICTORY, GAME_STATES.DEFEAT, GAME_STATES.LOADING, GAME_STATES.MENU, GAME_STATES.CUTSCENE]),
  [GAME_STATES.PAUSED]:   Object.freeze([GAME_STATES.PLAYING, GAME_STATES.LOADING, GAME_STATES.MENU, GAME_STATES.DIALOGUE]),
  [GAME_STATES.DIALOGUE]: Object.freeze([GAME_STATES.PLAYING, GAME_STATES.PAUSED, GAME_STATES.VICTORY, GAME_STATES.DEFEAT, GAME_STATES.MENU, GAME_STATES.LOADING, GAME_STATES.CUTSCENE]),
  [GAME_STATES.VICTORY]:  Object.freeze([GAME_STATES.LOADING, GAME_STATES.MENU, GAME_STATES.CUTSCENE, GAME_STATES.CREDITS]),
  [GAME_STATES.DEFEAT]:   Object.freeze([GAME_STATES.PLAYING, GAME_STATES.LOADING, GAME_STATES.MENU]),
  [GAME_STATES.CREDITS]:  Object.freeze([GAME_STATES.MENU, GAME_STATES.LOADING])
});

export function canTransitionState(from, to) {
  if (from === to) return true;
  const allowed = ALLOWED_STATE_TRANSITIONS[from];
  return Array.isArray(allowed) ? allowed.includes(to) : false;
}

export class GameStateMachine {
  constructor(initialState = GAME_STATES.BOOT) {
    this.current = initialState;
    this.previous = null;
    this.invalidTransitions = [];
  }

  transition(nextState, { force = false } = {}) {
    if (!nextState) return false;
    if (nextState === this.current) return true;
    const valid = canTransitionState(this.current, nextState);
    if (!valid && !force) {
      this.invalidTransitions.push({ from: this.current, to: nextState });
      if (this.invalidTransitions.length > 20) this.invalidTransitions.shift();
    }
    this.previous = this.current;
    this.current = nextState;
    return valid;
  }

  reconcile({ dialogueActive = false, hasLevel = false } = {}) {
    if (this.current === GAME_STATES.DIALOGUE && !dialogueActive) {
      this.transition(hasLevel ? GAME_STATES.PLAYING : GAME_STATES.MENU, { force: true });
      return true;
    }
    return false;
  }
}
