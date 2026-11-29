# Mapa atual de arquitetura — runtime HTML5

**Snapshot:** 2026-11-29, baseline main 27c34070a9ee1746076a1ca034833a577858b306 e unidade de trabalho registrada no handoff.  
**Stack:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Android paisagem/touch-first; Capacitor não integrado.

## Fluxo implementado
```mermaid
flowchart TD
  HTML[index.html / #app] --> MAIN[src/main.js]
  MAIN --> INPUT[BrowserInput / InputState]
  MAIN --> LOOP[GameLoop]
  LOOP --> CLOCK[FixedStepClock]
  LOOP --> SIM[updatePlayer]
  LOOP --> DRAW[CanvasRenderer]
  SIM --> PLAYER[Player state]
  PLAYER --> DRAW
  DRAW --> CANVAS[Canvas 2D]
```

## Módulos
| Módulo | Arquivo | Responsabilidade |
|---|---|---|
| Bootstrap | src/main.js | Monta menu, canvas, pausa, mundo de teste |
| Clock | src/core/fixed-step-clock.js | Passo fixo, delta limitado e catch-up |
| Input | src/input/input-state.js | Ações, press edges, teclado, Pointer Events e cleanup |
| Loop | src/engine/game-loop.js | Atualização em ticks e renderização |
| Player | src/gameplay/player.js | Movimento, salto buffer/coyote, Dash e pouso básico |
| Renderer | src/rendering/canvas-renderer.js | Canvas, DPR limitado, resize, câmera e placeholders |
| Styles | src/styles.css | Shell responsivo, safe areas CSS e controles touch |

## Limites
- Colisão cobre somente pouso vertical em superfícies horizontais.
- Câmera simples, sem bounds de fase.
- Player e cenário são placeholders, não arte final.
- Menu/pausa funcionam no protótipo; não há seleção de fases, HUD de campanha, inventário, áudio ou save.
- Há somente uma área de teste; as 42 fases continuam planejadas.

## Não implementado nesta unidade
Inimigos/chefes, combate/armas, NPCs, cutscenes, fragmentos, progressão, SaveSystem HTML5, carregamento de assets, Web Audio, Capacitor, APK e validação física.

## Regra de evolução
Adicionar sistemas por contrato e testes. Não mover gameplay para DOM, não acoplar regras ao Canvas, não adicionar estado persistente sem schema/migração e não integrar arte final sem aprovação explícita.
