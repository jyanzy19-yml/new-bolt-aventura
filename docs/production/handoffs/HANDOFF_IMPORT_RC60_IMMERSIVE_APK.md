# Handoff — Importação do jogo rc60 (Gemini) + APK em modo imersivo

```text
TASK ID: IMPORT-RC60-IMMERSIVE-APK
PRIMARY WRITER: Claude Code (por instrução explícita do usuário/product owner)
REVIEWER: ChatGPT (read-only, a definir pelo usuário)
BASE COMMIT: 68c654b (HEAD de agent/claude/import-rc46-immersive-apk; main continua em 27c3407)
BRANCH: agent/claude/import-rc60-immersive-apk  (empilhada sobre rc46 → rc29; nenhuma delas integrada à main)
OBJECTIVE: Substituir bolt-aventura/ pelo rc60 (Gemini), preservando correções anteriores do Claude, corrigir o que a
  auditoria encontrar e gerar APK debug com barra de status e de navegação ocultas.
IN SCOPE: bolt-aventura/**, este handoff, COLLABORATION_STATE.md, CONTINUITY.md (workflows inalterados: já aplicam o modo imersivo).
FORBIDDEN / RESERVED PATHS: scaffold da raiz, canon/bíblias, MASTER_DIRECTIVE.md, CLAUDE.md, AGENTS.md.
CONFLITO DE PROPRIEDADE: mesmos paths das tarefas IMPORT-RC29 / IMPORT-RC46 (abertas, superseded). Integrar somente esta branch.
```

## Auditoria do pacote rc60 (código de terceiro, tratado como não confiável)
Sem rede além de `fetch` local, sem `eval`, sem segredos. Correções anteriores do Claude preservadas pelo Gemini (EnemyBase `this.def`,
AdaptiveMusicEngine.pause/resume, AppLifecycle sem blur, ImmersiveAndroid no-op nativo, intro após overlay, auditoria de arte).
O Gemini corrigiu por conta própria o `safeY` do construtor de `BoltController` (que existia no rc54 e impedia o jogo de iniciar).

## Mudanças do Claude sobre o rc60 original
| Arquivo | Problema | Correção |
|---|---|---|
| `src/rendering/WorldArt.js` | **Fatal.** `const dir` declarado duas vezes (plataforma `conveyor`) → SyntaxError no módulo; o renderer importa WorldArt, então **o jogo não iniciava (tela preta)**. Já existia no rc54. | Removida a declaração duplicada. |
| `tests/unit/allModulesImport.test.js` | Nada garantia que todos os módulos carregam. | Novo: importa todo módulo de `src/` (exceto dados de fase e `main.js`). |
| `tests/unit/rc50EnemyMultiFrameAnim.test.js` | `vx=110` > 1,35× a velocidade do arquétipo (68) → "dash" por design | usa `enemy.def.speed` |
| `tests/unit/touchMultitouch.test.js` | mock sem `querySelector` | mock completado |
| `tests/unit/rc52BossMultiFrameAnim.test.js` | mock de ctx sem `fill` | mock completado |
| `scripts/smoke.mjs` | Falso negativo no CI ("jogador não se moveu via controles touch"): esperas fixas; em máquina lenta o diálogo ainda estava ativo e a simulação pausada. | Esperas por condição (overlay de carregamento escondido, estado `playing`). Validado sob carga de 6 navegadores paralelos. |
| `docs/LEVEL_INVENTORY.md` | desatualizado | regenerado (`gen_inventory.mjs`) |

## Verificação local (sandbox Node 22 / Chromium headless)
- `npm test`: 124/124. `validate_project.py`: 0 erros (42/42 fases, 90 PNGs, 38 WAVs). `audit_assets.py`: 0 erros/0 avisos. `audit_architecture.py`: OK. `gen_inventory --check`: OK.
- `smoke --quick` em Chromium: OK (rodando isolado; sob carga paralela de 6 navegadores deu falso negativo de "jogador não se moveu").
- Fuzz com toques reais nos botões (pular/dash/tiro/NEXO/arma/INT), 60 s cada, W1-L1, W1-L2, W3-L3, W4-L2, W5-L4, W7-L5: 0 erros de frame, 0 travamentos.

## Não validado / riscos
- Aparelho físico (barras ocultas, FPS, memória, toque real): **não testado**; APK é debug.
- `npm run build` (Vite) não executado localmente (sem Vite); coberto pelo CI.
- Playbot completo (44 fases) não reexecutado no rc60. Sem `package-lock.json`.
- Conteúdo/arte novos do Gemini (mundo de seleção, skins, abertura de 6 painéis, atlas) não revisados quanto a canon.
- Observação não alterada: `Camera2D.update` zera `zoom/_focusTimer` no `else` do shake (provável resíduo de merge).

NEXT OWNER: usuário (instalar APK e testar) → ChatGPT (review read-only).
