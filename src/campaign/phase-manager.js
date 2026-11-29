/**
 * Owns the active phase definition and coordinates transactional phase changes.
 * Asset preparation is injected so the campaign layer does not depend on a
 * particular image/audio loader or browser resource API.
 */
export class PhaseManager {
  constructor(registry, { preparePhase = async (phase) => phase, disposePhase = async () => {} } = {}) {
    if (!registry || typeof registry.get !== 'function' || typeof registry.list !== 'function') {
      throw new TypeError('PhaseManager requires a valid PhaseRegistry.');
    }
    if (typeof preparePhase !== 'function' || typeof disposePhase !== 'function') {
      throw new TypeError('PhaseManager preparePhase and disposePhase must be functions.');
    }
    this.registry = registry;
    this.preparePhase = preparePhase;
    this.disposePhase = disposePhase;
    this.activePhase = null;
    this.activeResources = null;
    this.pendingPhaseId = null;
    this.transitionToken = 0;
  }

  activate(phaseId, { isUnlocked = () => true } = {}) {
    const nextPhase = this.registry.get(phaseId);
    if (!nextPhase) return { ok: false, reason: 'unknown_phase', phase: null };
    if (!isUnlocked(phaseId, nextPhase)) return { ok: false, reason: 'locked_phase', phase: null };
    if (this.activeResources !== null) {
      return { ok: false, reason: 'resources_managed_async', phase: null };
    }

    this.cancelTransition();
    const previousPhase = this.activePhase;
    this.activePhase = nextPhase;
    return { ok: true, phase: nextPhase, previousPhase };
  }

  async transitionTo(phaseId, { isUnlocked = () => true } = {}) {
    const token = ++this.transitionToken;
    this.pendingPhaseId = null;
    const nextPhase = this.registry.get(phaseId);
    if (!nextPhase) return { ok: false, reason: 'unknown_phase', phase: null };
    this.pendingPhaseId = phaseId;

    let allowed;
    try {
      allowed = await isUnlocked(phaseId, nextPhase);
    } catch (error) {
      if (token === this.transitionToken) this.pendingPhaseId = null;
      return { ok: false, reason: 'unlock_check_failed', phase: null, error };
    }
    if (token !== this.transitionToken) return { ok: false, reason: 'superseded', phase: null };
    if (!allowed) {
      this.pendingPhaseId = null;
      return { ok: false, reason: 'locked_phase', phase: null };
    }

    let preparedResources;
    try {
      preparedResources = await this.preparePhase(nextPhase);
    } catch (error) {
      if (token === this.transitionToken) this.pendingPhaseId = null;
      return { ok: false, reason: token === this.transitionToken ? 'prepare_failed' : 'superseded', phase: null, error };
    }

    if (token !== this.transitionToken) {
      if (preparedResources !== null && preparedResources !== undefined) {
        try { await this.disposePhase(preparedResources, nextPhase); } catch { /* stale resources are best-effort disposed */ }
      }
      return { ok: false, reason: 'superseded', phase: null };
    }

    const previousPhase = this.activePhase;
    const previousResources = this.activeResources;
    this.activePhase = nextPhase;
    this.activeResources = preparedResources ?? null;
    this.pendingPhaseId = null;

    let disposeError = null;
    if (previousResources !== null && previousResources !== this.activeResources) {
      try { await this.disposePhase(previousResources, previousPhase); } catch (error) { disposeError = error; }
    }
    return { ok: true, phase: nextPhase, resources: this.activeResources, previousPhase, disposeError };
  }

  cancelTransition() {
    if (this.pendingPhaseId === null) return false;
    this.transitionToken += 1;
    this.pendingPhaseId = null;
    return true;
  }

  async deactivate() {
    this.cancelTransition();
    const previousPhase = this.activePhase;
    const previousResources = this.activeResources;
    this.activePhase = null;
    this.activeResources = null;
    if (previousResources !== null) await this.disposePhase(previousResources, previousPhase);
    return previousPhase;
  }

  getActivePhase() {
    return this.activePhase;
  }

  getPhaseOrder({ includePrototypes = false } = {}) {
    return this.registry.list()
      .filter((phase) => includePrototypes || phase.type !== 'prototype')
      .map((phase) => phase.id);
  }
}
