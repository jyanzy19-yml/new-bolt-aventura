# Mapa atual de arquitetura — runtime HTML5

**Snapshot:** 2026-11-29, commit de trabalho f8b9371e759e8389d4c0fc7c6b09c60531dc6fb6.  
**Stack:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Android paisagem/touch-first; Capacitor não integrado.

## Fluxo implementado
```mermaid
flowchart TD
  HTML[index.html / #app] --> MAIN[src/main.js]
  MAIN --> INPUT[BrowserInput / InputState]
  MAIN --> LOOP[GameLoop]
  LOOP --> CLOCK[FixedStepClock]
  LOOP --> SIM[updatePlayer]
  SIM --> COLLISION[moveAndCollide / AABB]
  LOOP --> DRAW[CanvasRenderer]
  SIM --> PLAYER[Player state]
  PLAYER --> DRAW
  DRAW --> CANVAS[Canvas 2D]
```

## Módulos
| Módulo | Arquivo | Responsabilidade |
|---|---|---|
| Bootstrap | src/main.js | Menu, canvas, pausa, mundo de teste |
| Clock | src/core/fixed-step-clock.js | Passo fixo, delta limitado e catch-up |
| Input | src/input/input-state.js | Press edges, teclado, Pointer Events e cleanup |
| Loop | src/engine/game-loop.js | Updates em ticks e render |
| Player | src/gameplay/player.js | Movimento, salto buffer/coyote, Dash e estados de colisão |
| Physics | src/physics/aabb.js | AABB, resolução por eixo, paredes, teto, chão e one-way |
| Renderer | src/rendering/canvas-renderer.js | Canvas, viewport lógico 960×540, DPR limitado, câmera e placeholders |
| Styles | src/styles.css | Shell responsivo, safe areas CSS e controles touch |

## Limites
- AABB ainda é um primeiro resolvedor para retângulos axis-aligned; slopes, moving platforms, hazards e broadphase não estão implementados.
- Câmera horizontal simples, sem bounds de fase.
- Player/cenário são placeholders, não arte final.
- Não há seleção de fases, HUD de campanha, inventário, áudio ou save.
- Há somente uma área de teste; as 42 fases continuam planejadas.

## Não implementado nesta unidade
Inimigos/chefes, combate/armas, NPCs, cutscenes, fragmentos, progressão, SaveSystem HTML5, carregamento de assets, Web Audio, Capacitor, APK e validação física.

## Regra de evolução
Adicionar sistemas por contrato e testes. Não mover gameplay para DOM, não acoplar regras ao Canvas, não adicionar estado persistente sem schema/migração e não integrar arte final sem aprovação explícita.
