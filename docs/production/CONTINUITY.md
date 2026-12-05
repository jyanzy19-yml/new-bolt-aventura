# BOLT · AVENTURA — Continuity Log

## Snapshot — 2026-12-03 (Claude Code · IMPORT-RC78-IMMERSIVE-APK)

- Branch `agent/claude/import-rc78-immersive-apk`: `bolt-aventura/` = **rc78** (Gemini; W4 Dark Fantasy com 9 fases; 47 níveis). O pacote original tinha bugs de runtime (renderer, chefe, áudio, save, física de 2 saltos, checkpoints) — corrigidos e documentados no handoff. `npm test` 180/180, lint/validadores OK, smoke e fuzz de toque OK.
- `scripts/level-architect.mjs` agora pula W4 (level design manual). APK debug via CI (imersivo nativo + release `apk-latest`); não validado em aparelho.

## Snapshot — 2026-12-02 (Claude Code · IMPORT-RC73-IMMERSIVE-APK)

- Branch `agent/claude/import-rc73-immersive-apk`: `bolt-aventura/` = **rc73** (Gemini; substitui rc65). Corrigidos 2 scripts com SyntaxError (`soak.mjs`, `gen_inventory.mjs`) e 3 testes (2 vazavam timer e travavam `npm test`). `npm test` 153/153; smoke e fuzz de toque OK em Chromium.
- APK debug com modo imersivo nativo via CI; não validado em aparelho. Pendências: cheat "liberar tudo", lockfile, soak/playbot completo, playtest em Android real.

## Snapshot — 2026-12-02 (Claude Code · IMPORT-RC63-IMMERSIVE-APK)

- Branch `agent/claude/import-rc63-immersive-apk`: `bolt-aventura/` = **rc63** (Gemini); só testes/inventário ajustados (2 testes defasados). `npm test` 132/132; smoke e fuzz de toque OK em Chromium.
- Novo no rc63: botão "liberar tudo" em Configurações (cheat de acesso total) — decisão do product owner pendente.
- APK debug com modo imersivo nativo (status + navegação ocultas) via CI; não validado em aparelho.

## Snapshot — 2026-12-01 (Claude Code · IMPORT-RC60-IMMERSIVE-APK)

- Branch `agent/claude/import-rc60-immersive-apk`: `bolt-aventura/` = **rc60** (Gemini) + correções do Claude. Corrigido erro de sintaxe em `WorldArt.js` (jogo não iniciava) e 3 testes defasados; novo teste que importa todos os módulos. `npm test` 124/124; smoke e fuzz de toque OK em Chromium.
- APK debug com modo imersivo nativo (status + navegação ocultas) gerado pelo CI; não validado em aparelho.
- Pendências: playtest em Android real, lockfile, revisão de canon/arte do conteúdo novo do Gemini, playbot completo no rc60.

## Snapshot — 2026-11-30 (Claude Code · IMPORT-RC46-IMMERSIVE-APK)

- Branch `agent/claude/import-rc46-immersive-apk` (empilhada sobre o rc29): `bolt-aventura/` agora contém o **rc46** (Gemini) com correções do Claude: `AdaptiveMusicEngine.pause/resume` (crash ao ir para segundo plano), diálogo de introdução coberto pelo overlay de carregamento, 3 testes defasados; `npm test` 94/94.
- `android-apk.yml` agora aplica modo imersivo nativo (status bar + navigation bar ocultas). Não validado em aparelho físico.
- Pendências: confirmar abertura de 6 painéis (conteúdo do Gemini), lockfile, playtest em Android real, decisão clean-start vs. jogo isolado.

## Snapshot — 2026-11-30 (Claude Code · IMPORT-RC29-ANDROID-APK)

- Branch `agent/claude/import-rc29-android-apk` (base `27c3407`): o jogo HTML5 preexistente do usuário (**1.0.0-rc29**, 44 fases, 37 testes `node:test`, smoke em Chromium, playbot) foi importado **isolado** em `bolt-aventura/`. O scaffold da raiz e o CI existente não foram alterados.
- Novos workflows: `bolt-game-ci.yml` (testes/validadores/build/smoke), `android-apk.yml` (APK debug via Capacitor 6 + Gradle), `pages.yml` (jogar no navegador; só na `main`/manual; exige habilitar Pages → GitHub Actions).
- Conflito de direção registrado, NÃO resolvido por Claude: a diretiva pede "do zero"; o usuário pediu para colocar este jogo no repositório. Decisão do usuário: manter isolado em `bolt-aventura/` ou promover à raiz.
- Estado real de validação: ver evidências no PR. Nenhum APK foi instalado/testado em aparelho físico; sem medição de FPS.
- Pendências: `package-lock.json` (gerar com acesso ao registry), confirmação de arte alterada (13 folhas), ícone/splash próprios, assinatura release/AAB, playtest em Android real.

## Snapshot — 2026-11-28

- Stack soberana: HTML5, CSS3, JavaScript ES Modules, Canvas 2D, Vite, Web Audio API e Pointer Events.
- Produto criado do zero; não é port nem migração Godot.
- PR #120 integrada à main: metadados das Skills/catálogos corrigidos; documentação validada com sucesso.
- PR #117 (fundação Vite/ES Modules) foi marcada ready, mas precisa de reconciliação com a main após a integração da PR #120.
- Branch ativa de consolidação/limpeza: `chore/html5-runtime-cleanup`.
- Inventário recursivo do baseline: 417 arquivos versionados; 169 paths classificados como remoção por serem artefatos exclusivos da antiga implementação Godot. O histórico Git permanece preservado.
- Canon, bíblias de design, conteúdo narrativo, planos e handoffs históricos foram mantidos.
- `scripts/validate_project_docs.py` permanece porque valida documentação; testes JavaScript do scaffold permanecem. Testes GDScript foram removidos da árvore ativa.
- Nenhum gameplay HTML5, vertical slice, APK Capacitor ou teste em Android físico é declarado concluído.

- 2026-12-05: rc95 importado em `agent/claude/import-rc95-immersive-apk` (npm test 233/233, smoke e fuzz OK; sem validação em aparelho). Ver handoff IMPORT_RC95.

## Próximas ações verificáveis

1. Concluir PR de consolidação e limpeza após CI integral.
2. Gerar e commitar `package-lock.json` em ambiente com acesso ao registry; migrar CI para `npm ci`.
3. Executar lint, Vitest, build Vite, validador documental e CodeQL no commit integrado.
4. Implementar a primeira vertical slice com contratos e testes.
5. Validar browser, Android WebView e dispositivo físico separadamente.
