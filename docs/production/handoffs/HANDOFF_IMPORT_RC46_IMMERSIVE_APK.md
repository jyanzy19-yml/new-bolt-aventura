# Handoff — Importação do jogo rc46 (Gemini) + APK em modo imersivo

```text
TASK ID: IMPORT-RC46-IMMERSIVE-APK
PRIMARY WRITER: Claude Code (por instrução explícita do usuário/product owner)
REVIEWER: ChatGPT (read-only, a definir pelo usuário)
BASE COMMIT: 9396cf4 (HEAD de agent/claude/import-rc29-android-apk; main continua em 27c3407)
BRANCH: agent/claude/import-rc46-immersive-apk  (empilhada sobre a branch do rc29, que ainda não foi integrada)
OBJECTIVE: Substituir o rc29 em bolt-aventura/ pelo rc46 (evoluído pelo Gemini), corrigir bugs encontrados na auditoria e
  gerar APK debug com barra de status e barra de navegação do Android ocultas.
IN SCOPE: bolt-aventura/** (mesma pasta da tarefa IMPORT-RC29-ANDROID-APK, que este trabalho SUPERSEDE),
  .github/workflows/{android-apk,bolt-game-ci}.yml, este handoff, COLLABORATION_STATE.md, CONTINUITY.md.
FORBIDDEN / RESERVED PATHS: scaffold da raiz, canon/bíblias em docs/game-design/**, MASTER_DIRECTIVE.md, CLAUDE.md, AGENTS.md.
CONFLITO DE PROPRIEDADE: a tarefa IMPORT-RC29-ANDROID-APK (mesmos paths) ainda está aberta. Esta branch parte dela; integrar
  primeiro a branch do rc29 e depois esta, OU integrar somente esta (contém tudo da anterior).
ACCEPTANCE CRITERIA:
  1. npm test sem falhas e sem travar; validadores e auditorias sem erro; smoke em Chromium OK.
  2. APK debug gerado pelo workflow, com MainActivity ocultando status bar + navigation bar.
  3. Nenhuma alteração fora dos paths acima.
```

## Auditoria do pacote rc46 (código de terceiro tratado como não confiável)

Sem chamadas de rede além de `fetch` local de assets, sem `eval`/`new Function`, sem segredos. Correções do rc29 (GameLoop/CombatSystem), smoke e playbot preservados.
O pacote **não passava nos próprios testes**: 3 falhas + 1 travamento do `npm test`.

## Mudanças do Claude sobre o rc46 original

| Arquivo | Problema | Correção |
|---|---|---|
| `src/audio/AdaptiveMusicEngine.js` | **Bug real.** `AudioManager.suspend()` chama `adaptive.pause()`, que não existia → TypeError a cada app em segundo plano; o jogo não pausava e o intervalo de música continuava vivo (travava o `npm test`). | Adicionados `pause()` e `resume()`. |
| `src/app/Game.js` | **Bug real.** O diálogo de introdução (1ª entrada de cada mundo, intro de chefe, chefe final) era aguardado dentro da transição; o overlay de carregamento (z-index 40) só era escondido depois, ficando por cima do diálogo (z-index 25) e bloqueando "Pular". | Diálogo é aberto depois da transição (`pendingDialogue`). |
| `scripts/smoke.mjs` | — | Nova checagem: overlay de carregamento não pode ficar visível sobre o jogo/diálogo. |
| `tests/unit/architectureGovernance.test.js` | mock de DOM sem `addEventListener` | mock completado |
| `tests/unit/nexoTutorialAndAndroid.test.js` | `document` inexistente no Node | stub restaurado no `finally` |
| `tests/unit/narrativeAndBossDialogues.test.js` | esperava 4 painéis; abertura agora tem 6 | esperado = 6 |
| `tests/unit/rc39Hardening.test.js` | comparava objeto de cache mutável reutilizado | compara cópia do texto |
| `src/core/AppLifecycle.js` | **Bug real (congelamento ~5 s, reportado pelo usuário).** `window blur/focus` eram tratados como suspensão. Em WebView Android o `blur` dispara espuriamente; com `audio.suspend()` corrigido, isso pausava o jogo (`state=paused`) e o `focus` só reativava o loop: mundo parado, tela ainda animando. Antes o TypeError em `suspend()` mascarava isso. | Só `visibilitychange`/`pagehide`/`pageshow` suspendem/retomam. |
| `src/core/ImmersiveAndroid.js` | Pedia `requestFullscreen` + `orientation.lock` a cada toque dentro do WebView (fonte provável dos `blur` espúrios). | No-op quando `Capacitor.isNativePlatform()`; só atua em navegador/PWA. |
| `tests/unit/lifecycleNoSpuriousPause.test.js` | — | Novo: regressão de blur/focus e do no-op nativo. |
| `package.json` | `playwright` (devDep) ausente, necessário ao smoke no CI | readicionado `^1.49.0` |
| `.github/workflows/android-apk.yml` | — | Novo passo "Immersive fullscreen": tema `windowFullscreen` + `MainActivity` com `WindowInsetsControllerCompat.hide(systemBars)`, `BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE`, reaplicado em `onResume`/`onWindowFocusChanged`, e cutout `SHORT_EDGES`. |

Observação: o `src/core/ImmersiveAndroid.js` do Gemini só chama plugins Capacitor `StatusBar`/`NavigationBar` que **não estão instalados**, portanto não ocultava nada; a ocultação real agora é nativa.

## Riscos conhecidos / não validado
- Ocultação das barras **não testada em aparelho físico** (só gerada no build). Com o gesto de borda as barras reaparecem por instantes e são ocultadas de novo (comportamento padrão do Android; não é possível bloquear o gesto do sistema).
- Abertura com 6 painéis sobre 4 imagens (`cutscene_opening_0..3`) é conteúdo do Gemini: **confirmar com o usuário** (canon/arte).
- Sem `package-lock.json`; APK de debug (assinatura debug); sem medição de FPS; playbot completo não reexecutado no rc46.
- Verificação local (Node 22 sandbox): `npm test` 94/94, validate_project, audit_assets, audit_architecture, gen_inventory --check, smoke --quick: OK. `npm run build` (Vite) não rodado localmente (sem Vite instalado) — coberto pelo CI.

NEXT OWNER: usuário (instalar APK e testar em aparelho) → ChatGPT (review read-only).

## Evidências (GitHub Actions, commit `30ba227`)

| Verificação | Resultado | Referência |
|---|---|---|
| BOLT game CI (testes, validadores, auditoria de arte/arquitetura, inventário, build Vite, smoke Chromium `--quick`) | **success** | run 46530394080 |
| Android APK (debug), incl. passo "Immersive fullscreen" | **success** — artefato `bolt-aventura-debug-apk` (26.909.884 bytes) | run 46530394057 |
| Web CI (scaffold da raiz) | **success** | run 46530394121 |

Não executado: instalação do APK em aparelho físico (portanto a ocultação das barras é verificada só por build, não por observação).

**Congelamento (correção 2):** reproduzido em Chromium (blur isolado → `paused`) e corrigido (permanece `playing`); varredura de todas as 44 fases visitando cada tipo de inimigo/chefe: 0 erros de frame. Causa em aparelho físico não confirmada por observação direta. Observação não alterada: `Camera2D.update` zera `zoom/_focusTimer` no `else` do shake (provável resíduo de merge do Gemini; efeito visual a avaliar).

## Correção 3 — congelamento real (reportado com print, W1-L1)

| Arquivo | Problema | Correção |
|---|---|---|
| `src/gameplay/enemies/EnemyBase.js` (l. 51, 317, 361) | **Causa do congelamento.** `def.passive`/`def.role` sem `this.` → `ReferenceError: def is not defined` em `EnemyEntity.update` (estados `alert` e `recover`) e em `resetToHome()` (ao reaparecer). A exceção estoura dentro de `Game._update` **todo frame**; tudo depois do loop de inimigos deixa de rodar (câmera, HUD, interações) enquanto o jogador (atualizado antes) ainda anda: "a tela congela mas ele ainda se mexe". `GameLoop` engole o erro e segue. | `this.def` nos 3 pontos. |
| `tests/unit/enemyStateMachineNoThrow.test.js` | Nenhum teste exercitava a máquina de estados dos inimigos. | Novo: todos os arquétipos passam por patrulha→alerta→ataque→recuperação + `resetToHome`; falha se o bug for reintroduzido (verificado). |
| `assets/sprites/world-props.png` | **Arte.** 27,6% da área era caixa preta opaca atrás dos props (os dois objetos do print). `audit_assets.py` não pegava: layout de folha desconhecido. | `--fix-black-box` aplicado (original em backup fora do pacote; props conferidos visualmente) e auditoria agora cobre qualquer folha de sprite (fallback 1×1). **Arte alterada: confirmar versão com o usuário.** |

Como foi achado: fuzz com toques reais nos botões da tela (pular/dash/tiro/NEXO/arma/INT) detectando simulação parada; o erro apareceu no console como `[GameLoop] erro no frame`. Após a correção: fuzz em W1-L1, W1-L2 (mesma semente que falhava), W2-L3, W3-L4, W4-L5 sem erro nem stall; `npm test` 97/97; smoke OK. O smoke passava com o bug porque não cobre combate prolongado.
