# Handoff — Importação do jogo rc63 (Gemini) + APK em modo imersivo

```text
TASK ID: IMPORT-RC63-IMMERSIVE-APK
PRIMARY WRITER: Claude Code (por instrução explícita do usuário/product owner)
REVIEWER: ChatGPT (read-only, a definir pelo usuário)
BASE COMMIT: 798021b (HEAD de agent/claude/import-rc60-immersive-apk; main continua em 27c3407)
BRANCH: agent/claude/import-rc63-immersive-apk  (empilhada sobre rc60 → rc46 → rc29; nenhuma integrada à main)
OBJECTIVE: Substituir bolt-aventura/ pelo rc63 (Gemini), manter correções anteriores, corrigir o que a auditoria achar,
  gerar APK debug com barra de status e de navegação ocultas.
IN SCOPE: bolt-aventura/**, este handoff, COLLABORATION_STATE.md, CONTINUITY.md (workflows inalterados).
FORBIDDEN / RESERVED PATHS: scaffold da raiz, canon/bíblias, MASTER_DIRECTIVE.md, CLAUDE.md, AGENTS.md.
CONFLITO DE PROPRIEDADE: mesmos paths das tarefas IMPORT-RC29/RC46/RC60 (abertas, superseded). Integrar somente esta branch.
```

## Auditoria do pacote rc63 (código de terceiro, não confiável)
Sem rede além de `fetch` local, sem `eval`, sem segredos; `capacitor.config.json` inalterado. Todas as correções anteriores do Claude
foram preservadas (inclusive `WorldArt.js`, `allModulesImport`, `enemyStateMachineNoThrow`, `lifecycleNoSpuriousPause`, smoke por condição).
Sintaxe: todos os `.js/.mjs` passam em `node --check`.

## Mudanças do Claude sobre o rc63 original (somente testes/docs; nenhum código de jogo alterado)
| Arquivo | Problema | Correção |
|---|---|---|
| `tests/unit/rc53ObjectsAndPngConversion.test.js` | Esperava frame de 64 px com imagem falsa de 512×384; desde o rc62 o frame vem da largura real/colunas, com inset anti-vazamento de 0,5 px e faixas verticais por linha de plataforma. | imagem falsa 384×384; expectativas com inset 0,5 e `PLATFORM_ROW_BANDS` |
| `tests/unit/rc60Fix3UnlockAllButton.test.js` | Texto do botão agora em MAIÚSCULAS | comparação sem diferenciar caixa |
| `docs/LEVEL_INVENTORY.md` | desatualizado | regenerado |

## Verificação local (sandbox Node 22 / Chromium headless)
- `npm test`: 132/132. `validate_project.py`: 0 erros (42/42 fases, 91 PNGs, 38 WAVs). `audit_assets.py`: 0 erros/0 avisos. `audit_architecture.py` OK. `gen_inventory --check` OK.
- `smoke --quick` (Chromium, isolado): OK.
- Fuzz de toques reais nos botões, 60 s cada, W1-L1, W2-L2, W3-L3, W4-L2, W5-L4, W6-L3: 0 erros de frame, 0 travamentos.

## Atenção do product owner
- **Novo recurso do Gemini:** botão "Liberar Mundos, Fases e Skins" em Configurações desbloqueia todo o conteúdo (7 mundos, 44 fases, 9 skins) com persistência e reversível ("Tudo liberado · Restaurar"). Cheat de acesso total: decidir se fica no build final (afeta progressão/salvamento).
- Conteúdo/arte novos do Gemini não revisados quanto ao canon.

## Não validado / riscos
- Aparelho físico (barras ocultas, FPS, memória, toque real); APK é debug. `npm run build` (Vite) só no CI. Playbot completo das 44 fases não reexecutado. Sem `package-lock.json`.

NEXT OWNER: usuário (instalar APK e testar) → ChatGPT (review read-only).
