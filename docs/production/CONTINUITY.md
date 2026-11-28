# BOLT · AVENTURA — Continuity Log

## Snapshot operacional — 2026-11-28 (HTML5)

- **Stack ativa:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Godot/GDScript e artefatos anteriores são históricos, não normativos.
- **Main HEAD:** `27c34070a9ee1746076a1ca034833a577858b306`. O GitHub permanece como fonte de verdade; confirmar refs antes de cada nova edição.
- **PR #164 — Bíblia Mestre/plano de 32 etapas:** HEAD `fdc15d0efd0634ea51640c23d79a2593b4a6e5f7`; Web CI, validação documental e CodeQL SUCCESS. Aberta, não mesclada.
- **PR #167 — governança HTML5:** HEAD `9db9774e0b558329d7951069540e87025a5b023c`; Web CI, validação documental e CodeQL SUCCESS. Aberta, não mesclada.
- **PR #165 — vertical slice Cybercore:** HEAD `0dfbbfb17acf87fdf24ab64076531222dbb62b1f`; Web CI, documentação e CodeQL SUCCESS. Inclui runtime Canvas, W1-L1, combate e W1-L2. W1-L1/W1-L2 continuam blockouts e tuning provisório; CI não comprova playtest browser nem Android.
- **PR #166 — variante alternativa W1-L1:** HEAD `82eb6e9c2c41950c297e61c212caa8bfe1b207be`; Web CI falhou no ESLint por `events` não utilizada em `scripts/levels/validate-level-package.js:539`; testes/build não executados após lint. Incompatível com o layout de W1-L1 escolhido em #165; aguarda correção e decisão explícita.
- **PR #168 — persistência HTML5 (empilhada sobre #165):** branch `agent/chatgpt/cybercore-persistent-progression`; base `agent/chatgpt/w1-l2-combat-integration`. HEAD atual da PR #168: `1c1ab77c5beb996fff6523921bf0494bc4336edb`; Web CI, documentação e CodeQL SUCCESS. O commit de código validado `a4351cf719dfa258683b80d86a24640db807a754` contém CampaignSession, Novo Jogo/Continuar, persistência W1-L1→W1-L2, checkpoint W1-L2 e 196 testes aprovados. A PR permanece aberta e empilhada sobre #165.
- **PR #169 — loading HTML5 (empilhada sobre #168):** branch `agent/chatgpt/html5-loading-overlay`; HEAD `20800d320c9255c3e4e2c4e356c1ccd98b8433f9`; Web CI, documentação e CodeQL SUCCESS. O commit de código `6d8ba7246d21b530f487b318369bd06015740f1e` passou 27 arquivos/201 testes, lint e build. Browser real, WebView e Android físico permanecem gates manuais.
- **PR #170 — proposta de direção de arte (empilhada sobre #169):** branch `agent/chatgpt/art-direction-proposal`; HEAD `3d3d9e83348d29456ad349a5f76c662f0e77a00d`. Web CI e documentação SUCCESS; CodeQL em execução. O documento compara três direções 2D e registra decisões pendentes; não altera canon nem integra assets.
- **PRs abertas:** #164, #165, #166, #167, #168, #169 e #170. Nenhuma foi mesclada. A cadeia de runtime é #165 → #168 → #169; #170 é proposta documental empilhada sobre #169. Não integrar PR empilhada diretamente em `main` antes da sua base.
- **Documentação operacional:** `stage-status.md` e `implementation-tracker.md` foram reconciliados para apresentar a stack HTML5 ativa e classificar o ledger Godot como histórico não normativo.
- **Persistência:** o envelope versionado e CampaignSaveStore já existiam; #168 conecta o domínio CampaignProgress ao menu e aos marcos de campanha. O escopo atual cobre somente W1-L1/W1-L2, não as 42 fases.
- **Limites de evidência:** nenhuma validação browser manual, WebView, Android físico, FPS, memória, temperatura, lifecycle OEM ou encerramento forçado é alegada. CI L2 e testes DOM mockados não substituem essas etapas.

## Próximas ações verificáveis

1. CI automatizada de #168 e #169 está verde nos HEADs registrados; preservar essa evidência e executar o playtest visual/manual da vertical slice.
2. Revisar o diff de #169, especialmente overlay, cancelamento pré-bootstrap, erro/retry e cleanup; depois revisar a cadeia de persistência #168.
3. Executar playtest browser manual da jornada menu → W1-L1 → conclusão → W1-L2 → combate → checkpoint → derrota/respawn → conclusão/replay.
4. Validar multitouch, pausa, blur, visibilitychange, resize, disposal e save/load em WebView/Android físico; registrar aparelho, build, passos e medições.
5. Após autorização explícita, integrar #167 → #164 → #165 → #168 → #169. Depois do merge de cada base, retargetar a PR empilhada seguinte e executar CI final novamente.
6. Não iniciar W1-L3 sobre uma base de gameplay que ainda não tenha passado pelo playtest manual e aceite da vertical slice.
7. Aguardar decisão explícita do usuário sobre ART-DIR-001 antes de iniciar concept art, spritesheets ou qualquer integração visual; depois avançar para o guia técnico de assets.

## Registro histórico — BOLT-001 W1-L1 (snapshot anterior à integração de W1-L2)

- **Primary writer:** ChatGPT. **Branch:** agent/chatgpt/w1-l1-production-playable.
- **Base:** PR #161, commit 3ef82158aa45c21af51e2eea793b0ebbdfc44570. A PR #161 é uma integração agregada ainda aberta; contém o runtime HTML5, input multitouch, física, câmera e uma fixture de debug.
- Implementação criada nesta branch: dados reais de conteúdo W1-L1 em src/levels/w1-l1.js; runtime de objetivos/segredo/patrulha/sincronização; renderer vetorial de blockout; boot/menu de início, pause/resume e controles touch de movimento, salto, Dash e interação; testes específicos de dados e runtime.
- O conteúdo respeita o percurso da fonte de campanha: câmara de despertar → corredor desmoronado → pátio aberto → abrigo de manutenção. A ativação do primeiro ponto de sincronização conclui W1-L1.
- **Status histórico:** implementação submetida à validação CI; blockout jogável pretendido, não arte final. Sem áudio final, save persistente, W1-L2, combate ou validação Android física naquela unidade.
- **Não confundir:** PR #161 continua sendo uma dependência histórica da branch e a main não recebeu automaticamente aqueles arquivos. A integração agregada posterior em #165 concentra o runtime, W1-L1, combate e W1-L2; evitar mesclar componentes #145–#158 em duplicidade.
- Próxima ação histórica: executar lint, Vitest, Vite build e revisão de diff após abrir PR; corrigir falhas observadas. Depois, avançar para integração de combate/feedback e W1-L2, sem declarar campanha completa.
