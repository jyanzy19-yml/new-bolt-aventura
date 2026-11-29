# Changelog — BOLT · AVENTURA

## 2026-11-29 — Fundação interativa Canvas 2D
- Substituído o shell estático por protótipo interativo com menu, pausa e reinício.
- Adicionado clock em passo fixo com delta/catch-up limitados.
- Adicionado input com press edges, teclado, Pointer Events, multitouch e cleanup.
- Adicionado player com movimento, jump buffer/coyote time e Dash.
- Adicionado renderer Canvas 2D com viewport lógico 960×540, DPR limitado e câmera horizontal.
- Adicionada resolução AABB por eixo para paredes, teto, chão e plataformas one-way.
- Dash agora é interrompido por colisão com parede.
- Adicionados testes Vitest para clock, input, movimento e colisões.
- Atualizados README, contrato de agentes, plano de 26 etapas, status, handoff e mapas técnicos.
- Limites: sem campanha, save, combate, áudio, Capacitor, APK ou validação física.
