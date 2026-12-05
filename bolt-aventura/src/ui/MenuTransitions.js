/**
 * Biblioteca Reutilizável de Transições Cinematográficas — BOLT · AVENTURA (`1.0.0-rc94`).
 * 10 transições leves GPU-accelerated (respeitam `reduceEffects` e desempenho Android):
 * - dimensional_dissolve, energy_pulse, holo_scan, fragment_burst, panel_slide,
 *   camera_zoom, motion_blur, cinema_fade, portal_warp, particle_sweep
 */
export const MENU_TRANSITIONS = Object.freeze({
  DIMENSIONAL_DISSOLVE: 'dimensional_dissolve',
  ENERGY_PULSE:         'energy_pulse',
  HOLO_SCAN:            'holo_scan',
  FRAGMENT_BURST:       'fragment_burst',
  PANEL_SLIDE:          'panel_slide',
  CAMERA_ZOOM:          'camera_zoom',
  MOTION_BLUR:          'motion_blur',
  CINEMA_FADE:          'cinema_fade',
  PORTAL_WARP:          'portal_warp',
  PARTICLE_SWEEP:       'particle_sweep'
});

const ALL_CLS = Object.values(MENU_TRANSITIONS).map((k) => `fx-tr-${k}`);
let _activeTimer = null;

export function applyMenuTransition(screenLayerEl, type = MENU_TRANSITIONS.DIMENSIONAL_DISSOLVE, { reduceEffects = false, accentColor = '#00e5ff', durationMs = 240 } = {}) {
  if (!screenLayerEl || reduceEffects) return;
  const safeType = Object.values(MENU_TRANSITIONS).includes(type) ? type : MENU_TRANSITIONS.DIMENSIONAL_DISSOLVE;
  screenLayerEl.classList.remove(...ALL_CLS);
  screenLayerEl.style?.setProperty?.('--tr-accent', accentColor);
  screenLayerEl.style?.setProperty?.('--tr-ms', `${Math.max(120, Math.min(360, durationMs))}ms`);
  // Force clean reflow when in browser DOM
  if (typeof screenLayerEl.offsetWidth === 'number') {
    void screenLayerEl.offsetWidth;
  }
  screenLayerEl.classList.add(`fx-tr-${safeType}`);
  if (_activeTimer) clearTimeout(_activeTimer);
  _activeTimer = setTimeout(() => {
    screenLayerEl.classList.remove(`fx-tr-${safeType}`);
    _activeTimer = null;
  }, Math.max(140, Math.min(420, durationMs + 60)));
}
