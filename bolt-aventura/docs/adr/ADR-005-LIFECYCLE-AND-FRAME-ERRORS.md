# ADR-005 — Ciclo de Vida Android e Política de Erros de Frame

- **Status:** Aceito
- **Decisão:** Apenas `visibilitychange`/`pagehide`/`pageshow` suspendem/retomam (`PauseController.js` + `progress.persist()`). `GameLoop` registra `frameErrorCount` e os últimos 20 erros com stack; `smoke.mjs` e `soak.mjs` falham se `frameErrorCount > 0`.
