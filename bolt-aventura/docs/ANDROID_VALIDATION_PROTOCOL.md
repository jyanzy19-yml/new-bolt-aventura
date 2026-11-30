# Protocolo de Validação Física Android — BOLT · AVENTURA (V5.2)

**Hardware de referência:** Android com ~4 GB de RAM, SoC classe MediaTek Helio G99 ou inferior, tela em orientação paisagem.

| Caso de Teste | Procedimento no Aparelho Físico | Critério de Aprovação | Status Atual |
|---|---|---|---|
| A1 — Multitouch simultâneo | Segurar Direita + tocar Pulo + Pulo Duplo + Dash + Tiro simultaneamente | Nenhuma ação perdida ou travada; deslize `◀` ↔ `▶` fluido | `PENDING_PHYSICAL_DEVICE` |
| A2 — Interrupção & Lifecycle | Receber notificação, alternar app, bloquear/desbloquear tela durante salto/Dash | Input limpo na retomada, pausa automática, sem salto físico gigante | `PENDING_PHYSICAL_DEVICE` |
| A3 — Safe Areas & Fullscreen | Testar em aparelho com notch/punch-hole e barra de gestos + botão `⛶` | HUD e botões touch respeitam `env(safe-area-inset-*)` sem corte | `PENDING_PHYSICAL_DEVICE` |
| A4 — Desempenho & Modo Eco | Ativar Telemetria em Configurações e jogar W1-L4, W4-L5, W6-L5 e FINAL-ARCHITECT por 15 min | Registrar `p50/p95/p99`, `DC`, `heapMb` e ativação do `[ECO]` se `p95 > 26ms` | `PENDING_PHYSICAL_DEVICE` |
| A5 — Evicção de Bundles de Mundo | Trocar de W1 → W2 → W4 → W7 observando memória no Chrome DevTools remoto | Bundles anteriores liberados via `disposeLevelCache()`, sem vazamento progressivo | `PENDING_PHYSICAL_DEVICE` |
| A6 — Áudio WebView & Haptics | Testar desbloqueio de áudio no primeiro toque, troca de música por mundo e vibração | Sem falha de autoplay, sem clip/estouro, crossfade suave | `PENDING_PHYSICAL_DEVICE` |
| A7 — Persistência Cold Start | Ativar checkpoint, concluir fase, fechar completamente o app e reabrir | Progresso, Ranks, Cristais, Arquivo e Configurações restaurados | `PENDING_PHYSICAL_DEVICE` |
