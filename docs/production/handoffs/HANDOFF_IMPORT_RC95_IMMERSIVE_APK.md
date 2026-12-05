# Handoff — Importação do jogo rc95 (Gemini · menus completos, BOLT canônico) + APK imersivo

```text
TASK ID: IMPORT-RC95-IMMERSIVE-APK
PRIMARY WRITER: Claude Code (por instrução explícita do usuário/product owner)
REVIEWER: ChatGPT (read-only, a definir pelo usuário)
BASE COMMIT: 5df40b9 (HEAD de agent/claude/import-rc78-immersive-apk; stack rc29 → rc46 → rc60 → rc63 → rc73 → rc78 → rc95); main continua em 27c3407
BRANCH: agent/claude/import-rc95-immersive-apk
OBJECTIVE: Substituir bolt-aventura/ pelo rc95 (2 zips), corrigir o que a auditoria achar, manter workflows/APK imersivo.
IN SCOPE: bolt-aventura/**, este handoff, COLLABORATION_STATE.md, CONTINUITY.md. Workflows inalterados.
CONFLITO DE PROPRIEDADE: mesmos paths das tarefas IMPORT-RC29…RC78 (superseded). Integrar somente esta branch.
```

## Pacote rc95 (código de terceiro, não confiável)
Sem `eval`/`new Function`/rede além de assets locais; `capacitor.config.json` idêntico ao rc78. O rc95 original **não carregava**: `UIManager.js` tinha SyntaxError e 30+ testes falhavam; vários defeitos já corrigidos em rc78/rc91 voltaram.

## Defeitos REAIS encontrados e corrigidos
| Arquivo | Defeito | Correção |
|---|---|---|
| `src/ui/UIManager.js` | bloco legado após `return;` em `renderWorldStages` redeclarava `activeWorld` → **SyntaxError, o jogo inteiro não carregava** | bloco morto removido |
| `styles/layout.css` | card da cutscene (arte 700 px de largura → ~394 px de altura) estourava telas de 390 px: botões Pular/Próximo fora da tela em celular paisagem | card limitado a `100dvh`, arte `object-fit: contain`, regras para `max-height: 520px` (medido em 844×390, 740×360, 932×430) |
| `src/save/CampaignProgress.js` | `addChronoCrystals` inexistente (Hub Ecos, eventos W4, relíquias) | alias de `addCrystals` |
| `src/config/EcosHubData.js` (novo), `EcosHubLevel.js`, `EcosHubController.js` | `ECOS_HUB_SECTORS`/`ECOS_HUB_LEVEL_ID` indefinidos e dependência gameplay→levels (quebrava o DAG) | dados movidos para `config/` com re-export |
| `src/ui/HubScreens.js`, `CanvasRenderer.js`, `Game.js` | `RELICS_48` sem import; `progressState`/`relicScanner` não repassados ao render | imports e parâmetros |
| `src/levels/data/world4/l3.js` | arquétipo inexistente `w4_dwarven_automaton_golem` (2 inimigos) | `w4_dwarven_golem` |
| `src/gameplay/world/EcosHubController.js` | Hub com 1 NPC em save novo (cap prometia ≥3) | mínimo de 3 NPCs |
| `src/worlds/dark_fantasy/DarkFantasyPropPlacer.js` | regras de bioma não cobriam alberia/oniria/drakoria (props inválidos) | biomas adicionados |
| `src/ui/HudController.js`, `MenuTransitions.js` | acesso a `.style` sem guarda | optional chaining |
| `scripts/validate_project.py` | não reconhecia `export { A, B }` | parser de listas de export |
| `scripts/smoke.mjs` | não pulava cutscene de chegada; esperava arte 640 px (arquivos são 480 px) | pula cutscene; 480 px |

Testes atualizados por mudança intencional do Gemini (não eram bugs): 12 fases em W4, 84 arquétipos, 6 sub-chefes (Grimvold agora em W4-L11), 96 cutscenes, mapa de portais no lugar da grade 3×2, sol em vez de lua em W4-L1, rótulo "ULTRA · 2.0x DPR", props `df_*`, L12 (arena de chefe) sem NPCs ambientes.

## Verificação local (Node 22 / Chromium headless)
- `npm test`: **233/233**. `eslint`: 0. `validate_project.py` 0 erros; `audit_assets.py` 0/0; `audit_architecture.py` OK; `check_identifiers` 0 erros; `gen_inventory --check` OK.
- `smoke --quick`: exit 0. Fuzz de toque real (25 s): W1-L1, W4-L6, W4-L12, W7-L6 → 0 erros, 0 travamentos.
- **NÃO validado**: aparelho físico Android, FPS/frame-time em dispositivo, instalação do APK.

## Pendências / atenção do product owner
- 8 cutscenes `cutscene_ecos_hub_*` estão no manifest mas **nenhum código as reproduz** ainda (teste libera o prefixo).
- `skin_w4_dark` refeita pelo Gemini (decisão visual a confirmar); `totalChests`/`overallPct` aproximados; texto "42 fases" desatualizado; sem `package-lock.json` no pacote do jogo.
- Opções de acessibilidade visual foram removidas na tela de Configurações (para dar lugar a "Liberar todo o conteúdo"); posso recolocá-las em outro lugar.
- Causa do erro de instalação do APK relatado antes continua não confirmada (modelo/versão do Android não informados).
