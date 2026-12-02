# ADR-007 — Proteção do Botão de Desbloqueio Total atrás de Flag QA

- **Status:** Aceito
- **Decisão:** O botão `#btn-unlock-all-content` só é renderizado quando `qaAvailable === true` (`?qa=1` ou `window.__BOLT_QA__ = true`), ficando ausente em builds de release.
