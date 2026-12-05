const SETTINGS_KEY = 'bolt_aventura_settings_v1';

export const DEFAULT_SETTINGS = Object.freeze({
  masterVolume: 0.75,
  musicVolume: 0.55,
  sfxVolume: 0.85,
  uiSfxVolume: 0.85,
  voiceVolume: 0.80,
  muted: false,
  touchScale: 1.0,
  touchOpacity: 0.64,
  forceShowTouch: false,
  leftHandedTouch: false,
  touchCustomLayout: null,
  hapticsEnabled: true,
  adaptiveQuality: true,
  graphicsQuality: 'ultra',
  joystickDeadzone: 0.14,
  maxDpr: 2,
  reduceEffects: false,
  highContrastTelegraphs: false,
  batterySaver30fps: false,
  showPerfHud: false,
  uiScale: 1.0,
  uiOpacity: 0.92,
  subtitlesEnabled: true,
  speedrunTimer: false,
  menuTheme: 'diorama_refugio',
  qaUnlockAllLevels: false
});

export class SettingsStore {
  constructor() {
    this.values = { ...DEFAULT_SETTINGS, touchCustomLayout: null };
  }

  load() {
    try {
      if (typeof localStorage === 'undefined') return this.values;
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return this.values;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        this.values = { ...DEFAULT_SETTINGS, ...parsed };
      }
    } catch (err) {
      console.warn('[SettingsStore] Falha ao carregar configurações:', err?.message || err);
      this.values = { ...DEFAULT_SETTINGS };
    }
    return this.values;
  }

  update(patch) {
    this.values = { ...this.values, ...patch };
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.values));
      }
    } catch (err) {
      console.warn('[SettingsStore] Falha ao persistir configurações:', err?.message || err);
    }
    return this.values;
  }

  reset() {
    return this.update({ ...DEFAULT_SETTINGS, touchCustomLayout: null });
  }
}
