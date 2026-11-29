# Estado técnico atual — BOLT · AVENTURA

**Data:** 2026-11-29  
**Baseline auditado:** main em 27c34070a9ee1746076a1ca034833a577858b306.  
**Branch de trabalho:** agent/chatgpt/html5-runtime-foundation.  
**Tecnologia ativa:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Capacitor segue condicionado à validação do runtime web.  
**Estado:** protótipo interativo inicial; não é vertical slice de produção nem release.

## Baseline observado
- README descrevia um shell inicial, sem gameplay, APK ou validação física.
- package.json usa Node.js >=22, Vite 6, Vitest 3, ESLint 9 e Prettier 3.
- Código executável inicial continha bootstrap visual, CSS, uma função matemática e um teste unitário.
- A árvore conserva documentação técnica histórica de Godot; ela não deve orientar a implementação ativa.
- .github/workflows/ci.yml executa lint, testes e build em branches agent/**, chore/**, feat/** e fix/** e em pull requests para main.

## Entrega desta unidade
- Game loop com simulação em passo fixo, delta limitado e catch-up máximo.
- Estado de input com edges persistentes até o tick de simulação.
- Teclado e Pointer Events, tracking de múltiplos ponteiros e limpeza em blur/visibility/pointercancel.
- Player placeholder com movimento horizontal, salto com buffer/coyote time, Dash e pouso básico em plataformas.
- Canvas 2D responsivo, DPR limitado a 2 e câmera horizontal simples.
- Menu de início, pausa, reinício e controles touch de teste.
- Placeholders vetoriais procedurais; nenhum asset final integrado.

## Evidências e limites
- GitHub Actions Web CI #46273761359 no commit `39d5576a27e3a185d6184728b08f69cb01d0fef1`: SUCCESS em lint, unit tests e production build.
- Node.js v22.16.0 disponível.
- node --check em todos os módulos JavaScript criados: aprovado.
- Smoke test nativo Node para timestep, limite de catch-up e salto: aprovado.
- npm test, npm run lint e npm run build não executados localmente: dependências não instaladas e DNS indisponível para clonar o repositório. CI do GitHub deve fornecer a validação completa após push.
- Sem browser automation/playtest, Android WebView, APK, toque físico, FPS sustentado ou medição de memória.

## Próximos riscos
1. Validar runtime no CI e browser.
2. Completar colisões laterais, teto, one-way, hazards e plataformas móveis.
3. Refinar estados e game feel do player.
4. Adicionar camera bounds, morte/respawn e checkpoints.
5. Integrar assets somente após aprovação visual.
6. Capacitor e barras Android exigem implementação e validação nativa.
