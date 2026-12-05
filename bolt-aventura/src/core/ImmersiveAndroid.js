// Gerenciador de Tela Cheia Imersiva e Orientação Paisagem exclusivo para Android (Capacitor + Web APIs)
export class ImmersiveAndroid {
  constructor() {
    this._attached = false;
    this._reassertTimer = null;
    this._boundGesture = () => {
      this.enforceImmersive();
    };
    this._boundFullscreenChange = () => {
      if (typeof document !== 'undefined' && !document.fullscreenElement) {
        this._scheduleReassert();
      }
      this._hideSystemBarsNative();
    };
  }

  // Dentro do app Android (Capacitor) a orientação e as barras do sistema são controladas pela MainActivity nativa
  // (sensorLandscape + WindowInsetsController). Pedir fullscreen HTML/orientation.lock a cada toque dentro do WebView é
  // redundante e disparava blur/fullscreenchange espúrios. Aqui só atuamos em navegador/PWA.
  static isNativeApp(win = typeof window !== 'undefined' ? window : null) {
    try { return !!win?.Capacitor?.isNativePlatform?.(); } catch (_) { return false; }
  }

  attach(win = window, doc = document) {
    if (this._attached || !win || !doc) return;
    if (ImmersiveAndroid.isNativeApp(win)) return;
    this._win = win;
    this._doc = doc;
    win.addEventListener('pointerdown', this._boundGesture, { passive: true });
    doc.addEventListener('fullscreenchange', this._boundFullscreenChange);
    this._attached = true;
    this.enforceImmersive();
  }

  detach() {
    if (!this._attached) return;
    if (this._reassertTimer) {
      clearTimeout(this._reassertTimer);
      this._reassertTimer = null;
    }
    this._win?.removeEventListener('pointerdown', this._boundGesture);
    this._doc?.removeEventListener('fullscreenchange', this._boundFullscreenChange);
    this._attached = false;
  }

  async enforceImmersive() {
    this._lockLandscape();
    await this._hideSystemBarsNative();
    await this._requestWebFullscreen();
  }

  _scheduleReassert() {
    if (this._reassertTimer) clearTimeout(this._reassertTimer);
    this._reassertTimer = setTimeout(() => {
      this._hideSystemBarsNative();
    }, 350);
  }

  _lockLandscape() {
    try {
      if (typeof screen !== 'undefined' && screen.orientation?.lock) {
        screen.orientation.lock('landscape').catch((err) => console.warn('[ImmersiveAndroid] Falha assíncrona:', err?.message || err));
      }
    } catch (_) { console.warn('[ImmersiveAndroid] Falha tratada:', _?.message || _); }
  }

  async _hideSystemBarsNative() {
    try {
      const cap = typeof window !== 'undefined' ? window.Capacitor : null;
      const plugins = cap?.Plugins;
      if (!plugins) return;
      if (plugins.StatusBar?.hide) {
        await plugins.StatusBar.hide().catch((err) => console.warn('[ImmersiveAndroid] Falha assíncrona:', err?.message || err));
      }
      if (plugins.StatusBar?.setOverlaysWebView) {
        await plugins.StatusBar.setOverlaysWebView({ overlay: true }).catch((err) => console.warn('[ImmersiveAndroid] Falha assíncrona:', err?.message || err));
      }
      if (plugins.NavigationBar?.hide) {
        await plugins.NavigationBar.hide().catch((err) => console.warn('[ImmersiveAndroid] Falha assíncrona:', err?.message || err));
      }
      if (plugins.SystemBars?.hide) {
        await plugins.SystemBars.hide().catch((err) => console.warn('[ImmersiveAndroid] Falha assíncrona:', err?.message || err));
      }
    } catch (_) { console.warn('[ImmersiveAndroid] Falha tratada:', _?.message || _); }
  }

  async _requestWebFullscreen() {
    try {
      if (typeof document === 'undefined') return;
      const el = document.documentElement;
      if (!document.fullscreenElement && el?.requestFullscreen) {
        await el.requestFullscreen({ navigationUI: 'hide' }).catch((err) => console.warn('[ImmersiveAndroid] Falha assíncrona:', err?.message || err));
      }
    } catch (_) { console.warn('[ImmersiveAndroid] Falha tratada:', _?.message || _); }
  }
}
