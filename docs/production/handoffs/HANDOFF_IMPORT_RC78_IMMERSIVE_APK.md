# Handoff — Importação do jogo rc78 (Gemini · expansão W4 Dark Fantasy) + APK imersivo

```text
TASK ID: IMPORT-RC78-IMMERSIVE-APK
PRIMARY WRITER: Claude Code (por instrução explícita do usuário/product owner)
REVIEWER: ChatGPT (read-only, a definir pelo usuário)
BASE COMMIT: b1a2f1d… → HEAD de agent/claude/import-rc73-immersive-apk (stack: rc29 → rc46 → rc60 → rc63 → rc73 → rc78); main continua em 27c3407
BRANCH: agent/claude/import-rc78-immersive-apk
OBJECTIVE: Substituir bolt-aventura/ pelo rc78 (2 zips, 553 arquivos, SHA-256 conferidos), corrigir o que a auditoria achar, manter workflows/APK imersivo.
IN SCOPE: bolt-aventura/**, este handoff, COLLABORATION_STATE.md, CONTINUITY.md. Workflows inalterados.
CONFLITO DE PROPRIEDADE: mesmos paths das tarefas IMPORT-RC29…RC73 (superseded). Integrar somente esta branch.
```

## Pacote rc78 (código de terceiro, não confiável)
Sem `eval`, sem rede além de assets locais, `capacitor.config.json` idêntico ao rc73. Correções anteriores preservadas (EnemyBase, AdaptiveMusicEngine, LevelFlow/pendingDialogue, AppLifecycle, ImmersiveAndroid, painel "LIBERAR TODO O CONTEÚDO" no lugar de Acessibilidade).

## Defeitos REAIS encontrados no código do Gemini e corrigidos (o rc78 original não passava: 31 arquivos de teste falhavam)
| Arquivo | Defeito | Correção |
|---|---|---|
| `src/rendering/CanvasRenderer.js` | `w4WorldSystems`/`w4SubBosses` usados sem declarar → ReferenceError a cada quadro de render | declarados na desestruturação |
| `src/gameplay/enemies/BossSystem.js` | `delayedTrigger` usado no ctor sem parâmetro (chefe MALAKOR) | 5º parâmetro `{ delayedTrigger }` |
| `src/gameplay/enemies/DarkFantasySubBossSystem.js` | `health.damage()` inexistente | `takeDamage(...).dealt` |
| `src/save/CampaignProgress.js` + `src/core/constants.js` | `getWorldBossLevelId`/`isWorldBossLevelId` não definidas; `totalBestiary` fixo em 56 | funções criadas (W4→W4-L9, demais L6); total derivado de `ENEMY_ARCHETYPES` (79) |
| `src/gameplay/world/EcosystemSystem.js` | `wid` indefinido | `this.worldId` |
| `src/audio/AudioManager.js` | `mySeq` usado antes de declarar (TDZ) no upgrade tardio da música WAV; erro engolido pelo `.catch` → música ficava procedural | `upgradeSeq` |
| `src/rendering/CinematicDirector.js` | letterbox zerada todo quadro durante `fragmentShowcase` | só zera sem showcase |
| `src/app/WorldDomainRegistry.js` | auditoria exigia 6 fases em todos os mundos | W4 = 9 |
| `scripts/level-architect.mjs` | reescreveria `world4.js` (apagaria os 9 níveis manuais) | W4 pulado |
| `src/levels/data/world4.js` | W4-L1 salto 110 px (oneway→sólido) impossível; W4-L6 salto 120 px impossível; W4-L3..L8 com checkpoints abaixo de 1/1800 px | W4-L1 y 1110→1130; W4-L6 y 1200→1235 (+4 cristais); +1 checkpoint em W4-L3..L8 (validados por `checkLevelReachability`) |
| `eslint.config.mjs`, 4 vars não usadas | lint falhava | `indexedDB` global; vars removidas/prefixadas |

Testes atualizados por mudança intencional do Gemini (não eram bugs): contagens 47 níveis / 79 arquétipos / W4=9 fases / 18 portas, props `df_*`, pontes por bioma, `fragmentShowcase`, estrutura de pastas `assets/dark_fantasy`, limite de tamanho do `skin_w4_dark.png`; teste de alcançabilidade ampliado para W4-L6..L8 e teste físico ignora pads de bounce/plataformas móveis (cobertos por `LevelReach`); teste de vigília inicializa timers.

## Verificação local (Node 22 / Chromium headless)
- `npm test`: **180/180**. `eslint`: 0. `validate_project.py` 0 erros; `audit_assets.py` 0/0; `audit_architecture.py` OK; `check_identifiers` 0 erros; `gen_inventory --check` OK.
- `smoke --quick`: OK (55,5 s). Fuzz de toque real (60 s): W4-L1, L3, L5, L7, L9, W1-L1; (30 s): W4-L2, L4, L6, L8 → 0 erros, 0 travamentos.

## Atenção do product owner
- `skin_w4_dark.png` foi refeita pelo Gemini (corpo do BOLT com visual dark fantasy; CHANGELOG diz "remake"); o cavaleiro escuro antigo sumiu. Decisão visual a confirmar.
- `totalChests` (35) e pesos de `overallPct` em `CampaignProgress` não acompanham os 54 baús atuais (W4 tem até 3/fase) nem a conclusão por 45 fases: % de conclusão é aproximado.
- UI/prompts ainda podem dizer "42 fases"; o jogo tem 45 de campanha + tutorial + final = 47.
- `npm run lint` usa `npx eslint` sem versão fixada nem lockfile; `playwright` fixado em 1.49.0. Sem `package-lock.json`.

## Não validado
Aparelho físico (barras ocultas, FPS, memória, toque), `npm run build` (Vite) só no CI, `scripts/soak.mjs` e playbot completo (47 fases) não executados, jogabilidade real das 9 fases de W4 por humano (fuzz só prova ausência de erro/travamento, não fluxo até o chefe).

NEXT OWNER: usuário (instalar APK e jogar W4) → ChatGPT (review read-only).
