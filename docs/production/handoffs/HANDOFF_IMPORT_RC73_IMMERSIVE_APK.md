# Handoff — Importação do jogo rc73 (Gemini) + APK em modo imersivo

```text
TASK ID: IMPORT-RC73-IMMERSIVE-APK
PRIMARY WRITER: Claude Code (por instrução explícita do usuário/product owner)
REVIEWER: ChatGPT (read-only, a definir pelo usuário)
BASE COMMIT: 11dadfa (HEAD de agent/claude/import-rc63-immersive-apk; main continua em 27c3407)
BRANCH: agent/claude/import-rc73-immersive-apk  (empilhada sobre rc63 → rc60 → rc46 → rc29; nenhuma integrada à main)
OBJECTIVE: Substituir bolt-aventura/ pelo rc73 (Gemini; substitui o rc65 que nunca foi importado), manter correções anteriores,
  corrigir o que a auditoria achar, gerar APK debug com barra de status e de navegação ocultas.
IN SCOPE: bolt-aventura/**, este handoff, COLLABORATION_STATE.md, CONTINUITY.md (workflows inalterados).
FORBIDDEN / RESERVED PATHS: scaffold da raiz, canon/bíblias, MASTER_DIRECTIVE.md, CLAUDE.md, AGENTS.md.
CONFLITO DE PROPRIEDADE: mesmos paths das tarefas IMPORT-RC29/RC46/RC60/RC63 (abertas, superseded). Integrar somente esta branch.
```

## Auditoria do pacote rc73 (código de terceiro, não confiável)
Sem rede além de `fetch` local, sem `eval`, sem segredos; `capacitor.config.json` inalterado. Correções anteriores preservadas
(EnemyBase, AdaptiveMusicEngine, pendingDialogue — agora em `src/app/LevelFlow.js`, AppLifecycle, ImmersiveAndroid, WorldArt, smoke por condição).
Novidades do Gemini: `LevelFlow.js`, `CHANGELOG.md`, `eslint.config.mjs`, `scripts/soak.mjs`.

## Mudanças do Claude sobre o rc73 original (somente scripts/testes/docs; nenhum código de jogo alterado)
| Arquivo | Problema | Correção |
|---|---|---|
| `scripts/soak.mjs` | string com quebra de linha literal (SyntaxError; script não rodava) | `'\\nSOAK OK…'` |
| `scripts/gen_inventory.mjs` | `rows.join()` com quebra literal (SyntaxError) | `join('\\n')` |
| `tests/unit/combatAccessibilityAndAudio.test.js` | stub de `adaptive.stop` impedia limpar o timer → `npm test` travava indefinidamente | stub chama o `stop` real |
| `tests/unit/finalPolishAndUiParity.test.js` | W1 iniciava música adaptativa sem parar → processo não encerrava | `audio.stopMusic()` no fim |
| `tests/unit/holographicMenusOverhaul.test.js` | stub de `document` sem `add/removeEventListener` | stub completado |
| `docs/LEVEL_INVENTORY.md` | regenerado | — |
| `src/ui/SettingsAndUtilityViews.js` (+2 testes) | **Pedido do usuário:** botão "Liberar Mundos, Fases e Skins" estava oculto fora do modo `?qa=1` | painel dourado agora sempre visível em Configurações (toggle QA continua só em `?qa=1`); testes atualizados |

## Verificação local (sandbox Node 22 / Chromium headless)
- `npm test`: 153/153 (antes das correções travava). `validate_project.py`: 0 erros. `audit_assets.py`: 0/0. `audit_architecture.py` OK. `gen_inventory --check` OK.
- `smoke --quick` (Chromium, isolado): OK (56,7 s).
- Fuzz de toques reais, 60 s cada, W1-L1, W2-L2, W3-L3, W4-L2, W5-L4, W6-L3 (em paralelo): 0 erros de frame, 0 travamentos.

## Atenção do product owner
- Botão "Liberar Mundos, Fases e Skins" agora fica sempre visível em Configurações (decisão do usuário).
- Abertura com 6 painéis sobre 4 imagens; UI diz "42 fases" mas há 44 fases. Conteúdo/arte do Gemini não revisados quanto ao canon.

## Não validado / riscos
- Aparelho físico (barras ocultas, FPS, memória, toque real); APK é debug. `npm run build` (Vite) só no CI. `scripts/soak.mjs` do Gemini e playbot completo (44 fases) não executados. Sem `package-lock.json`.

NEXT OWNER: usuário (instalar APK e testar) → ChatGPT (review read-only).

## Atualização — instalação do APK falhou no aparelho ("problema no arquivo")
Usuário autorizou `contents: write`. `android-apk.yml`: passo de verificação (`unzip -t`, `apksigner verify`, `aapt badging`) e publicação do `.apk` direto em Releases (`apk-latest`, prerelease, com SHA-256), evitando o zip de artefato. Causa raiz não confirmada (suspeita: download/extração incompleto). Não validado em aparelho.

## Atualização — Configurações
Pedido do usuário: painel "ACESSIBILIDADE VISUAL" removido da tela de Configurações; "LIBERAR TODO O CONTEÚDO" ocupa seu lugar (antes ficava cortado na base). Os valores salvos `reduceEffects`/`highContrastTelegraphs` são preservados ao salvar (sem UI para alterá-los). Verificado por captura Chromium 844×390 e 740×360: botão dentro da tela. Não validado em aparelho.
