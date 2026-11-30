# Handoff — Importação do jogo HTML5 rc29 e pipeline de APK debug

```text
TASK ID: IMPORT-RC29-ANDROID-APK
PRIMARY WRITER: Claude Code (por instrução explícita do usuário/product owner)
REVIEWER: ChatGPT (read-only, a definir pelo usuário)
BASE COMMIT: 27c34070a9ee1746076a1ca034833a577858b306 (main)
BRANCH: agent/claude/import-rc29-android-apk
OBJECTIVE: Colocar o jogo HTML5 existente do usuário (BOLT · AVENTURA 1.0.0-rc29) no repositório, de forma
  jogável, e preparar a geração de APK debug via GitHub Actions + build web publicável.
IN SCOPE: pasta nova bolt-aventura/ (jogo completo); .github/workflows/{bolt-game-ci,android-apk,pages}.yml;
  este handoff; atualização de COLLABORATION_STATE.md e CONTINUITY.md.
ALLOWED PATHS: bolt-aventura/**, .github/workflows/{bolt-game-ci,android-apk,pages}.yml, docs/production/handoffs/HANDOFF_IMPORT_RC29_ANDROID_APK.md,
  docs/production/COLLABORATION_STATE.md, docs/production/CONTINUITY.md
FORBIDDEN / RESERVED PATHS: scaffold da raiz (src/, tests/, vite.config.js, package.json, ci.yml, codeql.yml, docs-validation.yml;
  eslint.config.js só com a EXCEÇÃO de 1 linha: `bolt-aventura/**` em `ignores`, necessária porque `eslint .` da raiz varria o jogo e quebrava o Web CI), canon e bíblias em docs/game-design/**, MASTER_DIRECTIVE.md, CLAUDE.md, AGENTS.md.
DEPENDENCIES: nenhuma (nenhum PR aberto tocando estes paths no momento da criação).
ACCEPTANCE CRITERIA:
  1. bolt-aventura/ roda com `python3 -m http.server` ou `npm run dev` (jogável no navegador).
  2. Workflow "BOLT game CI" verde (testes, validador, auditoria de arte, inventário, build Vite, smoke em Chromium).
  3. Workflow "Android APK (debug)" produz o artefato bolt-aventura-debug-apk (app-debug.apk).
  4. Scaffold da raiz e CI existente inalterados, exceto a linha de `ignores` em eslint.config.js; Web CI continua verde.
REQUIRED TESTS: ver resultados reais na seção "Evidências" do PR (nada é afirmado sem execução).
KNOWN RISKS:
  - DECISÃO DE PRODUTO PENDENTE: a diretiva fala em "clean-start / do zero", e este jogo é um código preexistente do usuário
    importado como está. Mantido isolado em bolt-aventura/ justamente para não decidir isso por ele (MASTER_DIRECTIVE §8).
  - Arte: 13 folhas de sprites (chefes e inimigos W3–W7) tiveram o fundo preto opaco removido (derivado de arte já fornecida).
    Exige confirmação do usuário da versão exata (regra de aprovação de assets).
  - Sem package-lock.json (sem acesso ao registry no ambiente de autoria): CI usa `npm install`. Gerar lockfile e migrar para `npm ci`.
  - APK debug: assinatura de debug, ícone/splash padrão do Capacitor, sem validação em aparelho físico, sem medição de FPS.
  - Workflows novos não puderam ser executados localmente (sem rede); validados apenas por sintaxe YAML até a 1ª execução no GitHub.
DELIVERABLE / PR: branch acima → PR para main (o usuário integra).
NEXT OWNER: usuário (revisar/integrar) → depois playtest em Android físico.
```

## Evidências (execuções reais no GitHub Actions, branch `agent/claude/import-rc29-android-apk`)

| Verificação | Commit | Resultado | Referência |
|---|---|---|---|
| BOLT game CI — `npm test` (37 casos), validador, auditoria de arte, inventário, `npm run build` (Vite), smoke Chromium `--quick` | `2226a89` | **success** | run 46401758625 |
| Android APK (debug) — `npx cap add android`, orientação landscape, `cap sync`, `gradlew assembleDebug`, upload | `2226a89` | **success** (artefato `bolt-aventura-debug-apk`, 20.255.684 bytes) | run 46401758623 |
| Web CI (scaffold da raiz) | `2226a89` | **failure** — `eslint .` varria `bolt-aventura/` | run 46401758622 |
| Web CI (scaffold da raiz) | `f5e98c3` | **success** após ignorar `bolt-aventura/**` | — |

**Não executado / não validado:** instalação e execução do APK em aparelho físico Android; FPS/desempenho; toque/multitouch reais;
`pages.yml` (só roda na `main`/manual); build de release/AAB e assinatura; lockfile. O APK é de **debug** (assinatura de debug, ícone/splash padrão do Capacitor).
