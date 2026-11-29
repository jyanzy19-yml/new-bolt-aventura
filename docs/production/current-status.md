# Estado técnico atual — BOLT · AVENTURA

**Data:** 2026-11-29  
**Baseline main:** 27c34070a9ee1746076a1ca034833a577858b306.  
**Branch:** agent/chatgpt/html5-runtime-foundation.  
**Último commit de runtime:** f8b9371e759e8389d4c0fc7c6b09c60531dc6fb6.  
**PR:** #171, draft, aberta e não integrada.  
**Stack ativa:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Capacitor ainda não integrado.

## Baseline observado
- Shell inicial sem gameplay; package.json usa Node >=22, Vite 6, Vitest 3, ESLint 9 e Prettier 3.
- Árvore contém documentação histórica Godot, que não orienta a implementação ativa.
- CI do repositório executa lint, testes e build em branches agent/** e PRs para main.

## Implementado na branch
- Fixed-step clock e GameLoop separados de renderização.
- InputState com press edges persistentes; teclado e Pointer Events com tracking de múltiplos ponteiros e cleanup de lifecycle.
- Player protótipo com movimento, jump buffer, coyote time e Dash.
- AABB axis-separated: colisão lateral, teto, chão e plataformas one-way.
- Dash interrompido por parede sólida.
- Canvas 2D com viewport lógico 960×540, DPR limitado a 2 e câmera horizontal.
- Menu, pausa, reinício e controles touch.
- Placeholders vetoriais; nenhum asset final integrado.

## Evidências e limites
- Node.js v22.16.0: node --check em todos os módulos criados e smoke tests de clock/input/jump/Dash/AABB: PASS.
- GitHub Actions Web CI e documentação no commit f8b9371e759e8389d4c0fc7c6b09c60531dc6fb6: SUCCESS (lint, testes unitários, build de produção e validação documental).
- CodeQL para o último commit ainda deve ser confirmado.
- npm test/lint/build não executados localmente; CI executou esses comandos com dependências instaladas.
- Sem browser automation/playtest visual, Android WebView, APK, toque físico, FPS sustentado ou medição de memória.

## Próximos riscos
1. Confirmar CodeQL e revisar o diff.
2. Adicionar testes para corner cases de colisão, coyote time e jump buffer em aterrissagem.
3. Implementar camera bounds, queda/morte e respawn/checkpoints.
4. Separar dados de fase do bootstrap e iniciar a primeira vertical slice.
5. Integrar assets somente após aprovação visual.
6. Capacitor, barras Android e lifecycle nativo exigem implementação e validação em aparelho.
