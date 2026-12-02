# ADR-006 — Independência entre Zoom Cinemático e Screen Shake em Camera2D

- **Status:** Aceito
- **Decisão:** O reset de zoom no ramo `else` do shake não era intencional e permanece removido. Zoom moderado (`baseZoom`) e foco cinemático em chefes evoluem independentemente do `shakeOffset`.
