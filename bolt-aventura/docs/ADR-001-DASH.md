# ADR-001 — Preservação Obrigatória da Mecânica Dash

- **Status:** APROVADO (Canon / Requisito Permanente)
- **Decisão:** O Dash de BOLT permanece no núcleo da movimentação, centralizado em `src/config/BalanceConfig.js` (`dashSpeed: 640`, `dashDurationSec: 0.17`, `dashCooldownSec: 0.62`, `dashBufferSec: 0.12`), acessível via teclado (`Shift`/`K`/`X`) e botão touch dedicado (`DASH`) com `ActionBuffer`.
- **Restrições:** Não remover, não substituir por habilidade genérica e não introduzir voo, parry, wall jump ou stomp jump sem autorização explícita do usuário.
