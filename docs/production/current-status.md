# Estado técnico atual — BOLT · AVENTURA

**Data:** 2026-11-29  
**Baseline main:** 27c34070a9ee1746076a1ca034833a577858b306.  
**Branch:** agent/chatgpt/html5-runtime-foundation.  
**Último commit de runtime:** 5a3234f9a0732b539f0526fb0ec7ea926019dd3d.  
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
- Canvas usa viewport lógico 960×540 para preservar coordenadas do mundo em telas móveis.
- Canvas 2D com viewport lógico 960×540, DPR limitado a 2 e câmera horizontal.
- Menu, pausa, reinício e controles touch.
- Placeholders vetoriais; nenhum asset final integrado.

## Evidências e limites
- Node.js v22.16.0: node --check e smoke tests de clock/input/jump/Dash/AABB, coyote time e jump buffer: PASS.
- GitHub Actions Web CI, validação documental e CodeQL no commit d0fab68761bb0f0cc01da09f64b3d5a02d14582c: SUCCESS.
- O commit 5a3234f9a0732b539f0526fb0ec7ea926019dd3d adiciona testes de coyote time e jump buffer; CI desse commit está em execução.
- npm test/lint/build não executados localmente; CI executou esses comandos com dependências instaladas.
- Sem browser automation/playtest visual, Android WebView, APK, toque físico, FPS sustentado ou medição de memória.

## Próximos riscos
1. Confirmar CodeQL e revisar o diff.
2. Adicionar testes para corner cases de colisão, coyote time e jump buffer em aterrissagem.
3. Implementar camera bounds, queda/morte e respawn/checkpoints.
4. Separar dados de fase do bootstrap e iniciar a primeira vertical slice.
5. Integrar assets somente após aprovação visual.
6. Capacitor, barras Android e lifecycle nativo exigem implementação e validação em aparelho.
