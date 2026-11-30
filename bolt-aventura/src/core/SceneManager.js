export class SceneManager {
  constructor({ onShowLoading, onHideLoading, onLoadingProgress, onError }) {
    this.onShowLoading = onShowLoading;
    this.onHideLoading = onHideLoading;
    this.onLoadingProgress = onLoadingProgress;
    this.onError = onError;
    this._transitioning = false;
    this.currentSceneId = null;
  }

  get isTransitioning() {
    return this._transitioning;
  }

  async transition(sceneId, loaderFn) {
    if (this._transitioning) {
      return { skipped: true, reason: 'concurrent_transition_blocked' };
    }
    this._transitioning = true;
    this.onShowLoading?.(`Carregando ${sceneId}...`);
    try {
      const result = await loaderFn((ratio, label) => {
        this.onLoadingProgress?.(ratio, label);
      });
      this.currentSceneId = sceneId;
      return { ok: true, result };
    } catch (error) {
      this.onError?.(error);
      return { ok: false, error };
    } finally {
      this._transitioning = false;
      this.onHideLoading?.();
    }
  }
}
