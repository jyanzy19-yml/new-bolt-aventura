export class AppLifecycle {
  constructor({ onSuspend, onResume, onResize, onOrientationChange }) {
    this.onSuspend = onSuspend;
    this.onResume = onResume;
    this.onResize = onResize;
    this.onOrientationChange = onOrientationChange;
    this._bound = {};
    this._attached = false;
  }

  attach(win = window, doc = document) {
    if (this._attached) return;
    this._win = win;
    this._doc = doc;

    this._bound.visibility = () => {
      if (doc.hidden) {
        this.onSuspend?.('visibilitychange');
      } else {
        this.onResume?.('visibilitychange');
      }
    };
    // NÃO tratar window blur/focus como suspensão: em WebView Android eles disparam espuriamente (fullscreen, barras do
    // sistema, teclado) e pausavam o jogo no meio da fase, congelando o mundo. Só visibilitychange/pagehide/pageshow contam.
    this._bound.pagehide = () => this.onSuspend?.('pagehide');
    this._bound.pageshow = () => this.onResume?.('pageshow');
    this._bound.resize = () => {
      this.onResize?.();
      this.onOrientationChange?.(win.innerWidth >= win.innerHeight);
    };

    doc.addEventListener('visibilitychange', this._bound.visibility);
    win.addEventListener('pagehide', this._bound.pagehide);
    win.addEventListener('pageshow', this._bound.pageshow);
    win.addEventListener('resize', this._bound.resize);
    win.addEventListener('orientationchange', this._bound.resize);
    this._attached = true;
  }

  detach() {
    if (!this._attached) return;
    this._doc.removeEventListener('visibilitychange', this._bound.visibility);
    this._win.removeEventListener('pagehide', this._bound.pagehide);
    this._win.removeEventListener('pageshow', this._bound.pageshow);
    this._win.removeEventListener('resize', this._bound.resize);
    this._win.removeEventListener('orientationchange', this._bound.resize);
    this._attached = false;
  }
}
