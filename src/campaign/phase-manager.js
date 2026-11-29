/**
 * Owns the active phase definition and guards phase activation.
 * Asset preparation and asynchronous scene transitions are deliberately separate
 * until the asset loader is introduced; this manager never mutates registry data.
 */
export class PhaseManager {
  constructor(registry) {
    if (!registry || typeof registry.get !== 'function' || typeof registry.list !== 'function') {
      throw new TypeError('PhaseManager requires a valid PhaseRegistry.');
    }
    this.registry = registry;
    this.activePhase = null;
  }

  activate(phaseId, { isUnlocked = () => true } = {}) {
    const nextPhase = this.registry.get(phaseId);
    if (!nextPhase) return { ok: false, reason: 'unknown_phase', phase: null };
    if (!isUnlocked(phaseId, nextPhase)) return { ok: false, reason: 'locked_phase', phase: null };

    const previousPhase = this.activePhase;
    this.activePhase = nextPhase;
    return { ok: true, phase: nextPhase, previousPhase };
  }

  deactivate() {
    const previousPhase = this.activePhase;
    this.activePhase = null;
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
