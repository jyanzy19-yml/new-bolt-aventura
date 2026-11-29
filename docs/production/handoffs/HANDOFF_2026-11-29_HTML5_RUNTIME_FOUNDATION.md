# Handoff — Fundação interativa HTML5

**Task ID:** BOLT-HTML5-RUNTIME-001  
**Primary writer:** ChatGPT  
**Reviewer / next owner:** Claude Code (revisão read-only inicial); ChatGPT retoma integração após revisão  
**Base commit:** 27c34070a9ee1746076a1ca034833a577858b306  
**Branch:** agent/chatgpt/html5-runtime-foundation
**Latest code/test commit:** 5a3234f9a0732b539f0526fb0ec7ea926019dd3d

## Entrega
- Clock fixo com catch-up limitado e contabilização de tempo descartado.
- Game loop com update/render separados e start/stop idempotentes.
- Input com held actions, press edges persistentes, teclado, Pointer Events, multitouch e cleanup.
- Player placeholder com movimento, jump buffer, coyote time, Dash e pouso básico.
- Renderer Canvas 2D com backing store responsivo, DPR cap, câmera horizontal e placeholders.
- Menu, pausa, retomada, reinício e controles touch.
- Testes Vitest para clock, input e player.
- Documentação técnica, plano de 26 etapas, estado e changelog atualizados.

## Arquivos alterados
README.md; AGENTS.md; src/main.js; src/styles.css; src/core/fixed-step-clock.js; src/input/input-state.js; src/engine/game-loop.js; src/gameplay/player.js; src/rendering/canvas-renderer.js; tests/core/fixed-step-clock.test.js; tests/gameplay/player.test.js; tests/input/input-state.test.js; docs/production/26-stage-execution-plan.md; docs/production/current-status.md; docs/production/CHANGELOG.md; docs/production/handoffs/HANDOFF_2026-11-29_HTML5_RUNTIME_FOUNDATION.md; docs/technical/00-architecture-principles.md; docs/technical/09-current-architecture-map.md; docs/technical/12-html5-runtime-foundation.md.

## Validação realmente executada
- Node.js v22.16.0.
- node --check em todos os módulos JS criados: PASS.
- Smoke tests nativos Node para timestep/catch-up e salto do player: PASS.
- npm test, npm run lint e npm run build: NÃO EXECUTADOS localmente. Dependências não instaladas e DNS indisponível para clonar o repo; CI GitHub deve executar a validação completa após push.

## Riscos e limites
- Colisão cobre somente pouso vertical em plataformas horizontais.
- Sem browser automation ou playtest visual.
- Sem Android/WebView, Capacitor, APK, toque físico, FPS, memória ou lifecycle físico.
- Player/cenário são placeholders procedurais; nenhum asset final foi integrado.
- Campanha, armas, inimigos, chefes, NPCs, narrativa, persistência e áudio ainda não estão implementados nesta unidade.

## Próximas ações
1. Revisar diff e resultado CI.
2. Corrigir regressões de lint/test/build.
3. Implementar colisões laterais, teto e one-way com testes determinísticos.
4. Adicionar camera bounds, morte/respawn e checkpoints.
5. Continuar a sequência de 26 etapas sem marcar etapas completas apenas por existência de arquivos.
6. Não integrar arte final antes da aprovação explícita da versão exata.


## Resultado no GitHub
- Implementation commit: `39d5576a27e3a185d6184728b08f69cb01d0fef1`.
- Draft PR: [#171](https://github.com/jyanzy19-yml/new-bolt-aventura/pull/171), base `main`, head `agent/chatgpt/html5-runtime-foundation`.
- GitHub Actions Web CI run [#46273761359](https://github.com/jyanzy19-yml/new-bolt-aventura/actions/runs/46273761359): SUCCESS; lint, unit tests, production build and artifact upload all successful.
- PR remains open and unmerged; review required before integration.


## Incremento de física — commit f8b9371e759e8389d4c0fc7c6b09c60531dc6fb6
- Implementada resolução AABB por eixo, incluindo paredes, teto, chão e one-way.
- Adicionados testes de regressão para colisão lateral, teto, aterrissagem, passagem ascendente em one-way e interrupção do Dash em parede.
- Canvas atualizado para viewport lógico 960×540, evitando que coordenadas de mundo ultrapassem o viewport em tamanhos móveis comuns.
- CI Web e validação documental no commit de física: SUCCESS; CodeQL pendente no momento deste registro.


## Incremento subsequente — física e movimentação
- Commit `f8b9371e759e8389d4c0fc7c6b09c60531dc6fb6`: `src/physics/aabb.js`, player atualizado, testes de colisão e Canvas com viewport lógico 960×540.
- Commit `5a3234f9a0732b539f0526fb0ec7ea926019dd3d`: regressões de coyote time e jump buffer ao aterrissar.
- Smoke tests locais para parede, teto, chão, one-way, Dash, coyote e buffer: PASS.
- Web CI e documentação no commit `d0fab68761bb0f0cc01da09f64b3d5a02d14582c`: SUCCESS. CI do commit de testes mais recente deve ser confirmado.


## Incremento de combate — branch agent/chatgpt/html5-runtime-foundation
- Adicionados HealthComponent, Pistola Crono, ChronoProjectile e patrulheiro Cybercore de teste.
- Player atualizado com parâmetros provisórios históricos: aceleração, controle aéreo, jump cut, Dash cooldown, vida, invulnerabilidade e knockback.
- InputState agora consome press edges por ação, permitindo movimento + ataque no mesmo tick.
- Integrados HUD, ATIRAR touch, derrota e retry; projéteis colidem com inimigos e terreno sólido.
- Tríplice Prisma/Laser Nexo permanecem propostas conforme a bíblia expandida; pulo duplo não foi ativado sem aprovação inequívoca no build HTML5.
- Testes Vitest adicionados para saúde, arma, projéteis, patrulha e regressões de movimento.


## Entrega de combate e revisão CI — commit d16cf9ae698f4141cb7134688df9709a45ac4532
- Pistola Crono, projéteis, HealthComponent, patrulheiro provisório e integração touch/teclado adicionados.
- Player atualizado com aceleração, salto variável, buffer/coyote, Dash cooldown, vida e dano.
- CI Web #46275000400: SUCCESS — lint, 35/35 testes Vitest, build de produção e upload de artefato.
- Validação documental #46275000466: SUCCESS.
- Uma execução anterior falhou por expectativa incorreta no teste de patrulha (tempo de deslocamento insuficiente); teste corrigido para atravessar o intervalo completo e nova execução passou. Nenhuma falha de produto permaneceu nessa execução.
- CodeQL #46275000439 estava em execução; confirmar antes de integrar.


## Incremento de robustez e dados de fase — commit `67082a543fc0c084451580d921a637690054a9c2`
- AABB agora usa detecção de cruzamento por eixo para impedir tunneling em paredes/ceilings/floors finos; projéteis usam substeps de até 4 px.
- Área de teste extraída para `CYBERCORE_PROTOTYPE_PHASE`, schema validator e registry imutável; explicitamente não é a fase canônica W1-P1.
- Testes de colisão de alta velocidade e registry adicionados.
- Último CI comprovadamente verde antes deste incremento: commit `8b6731f0e439dfeae95f581144b8be508f17e3be`, 37/37 testes, lint, build, docs validation e CodeQL SUCCESS. CI do commit 67082 ainda pendente.


## Checkpoint e respawn — commit 1ab6db109171c6a80fb8be986a9dfecbd0243937
- Área de teste extraída para dados declarativos com schema/registry e um checkpoint explicitamente provisório.
- CheckpointManager ativa por overlap, define spawn de retry e limpa estado quando a área é reiniciada.
- Retry após derrota usa checkpoint ativo; reinício manual volta ao spawn inicial.
- Checkpoint permanece somente em memória; SaveSystem e persistência continuam pendentes.
- Último CI verde antes deste commit: 8b6731f0e439dfeae95f581144b8be508f17e3be, 37/37 testes, lint, build, docs e CodeQL SUCCESS. CI do commit 1ab ainda pendente.


## Correção de integração do checkpoint — commit 7fabc07c8dfef5a4d333924e08572ae9f1d4eb36
- Corrigida a integração do CheckpointManager no bootstrap: declaração, atualização por overlap, estado visual, retry no checkpoint e reinício no spawn inicial.
- CI Web #46275763107: SUCCESS — lint, 41/41 testes em 9 arquivos, build de produção e upload.
- Documentação #46275763192: SUCCESS.
- CodeQL #46275763100: em execução no momento do handoff.


## Double jump e CI — commit 27c7beb3223e940b7a371f5bf5b7fe56202326ff
- W1-L1 — Despertar entre Ruínas exige pulo duplo no blueprint aprovado; implementado exatamente um pulo aéreo adicional.
- O salto do chão preserva o pulo aéreo; o pulo aéreo é consumido uma vez e restaurado ao aterrissar.
- CI Web #46276076411: SUCCESS — lint, 43/43 testes em 9 arquivos, build de produção e upload.
- Documentação #46276076430: SUCCESS; CodeQL #46276076406 pendente.


## W1-L1 blockout e limite de queda — commit 6d6c574d33a608fb1ab61b72a684ffd04a3d8f8f
- Runtime agora carrega W1-L1 com quatro segmentos, seção vertical, encontro patrulheiro opcional placeholder e checkpoint no abrigo.
- O jogador morre ao cruzar deathY; retry usa checkpoint ativo. Reinício manual limpa checkpoint.
- Web CI #46276583825: SUCCESS — lint, 47/47 testes em 10 arquivos, build e upload.
- Documentação #46276583828: SUCCESS. CodeQL #46276583838 ainda estava em execução.
- Blockout ainda sem validação visual/browser ou Android físico; triggers narrativos, interação, segredo e assets pendentes.


## Trigger de NEXO e W1-L1 ativo — commit 06baeb7c60cf288039d03b76095edc4c63345ecd
- Corrigido o bootstrap para registrar o blockout W1-L1 e selecioná-lo como fase ativa; a sala cybercore-prototype permanece apenas como fixture de engenharia.
- Patrulheiro opcional usa parâmetros de blockout sem ser canonizado como arquétipo final.
- NarrativeTriggerSystem dispara uma vez o evento nexo-fragmented-signal, com marcador visual e status; diálogo/cutscene continuam pendentes.
- Web CI #46276930580: SUCCESS — lint, 49/49 testes em 11 arquivos, build e upload.
- Documentação #46276930582: SUCCESS; CodeQL #46276930572 em execução.


## Tutorial e interação — commit 3310cb8a2148cca5b966316f5a957be20b27d664
- TutorialSystem apresenta cinco prompts progressivos conforme o avanço horizontal em W1-L1.
- InteractionSystem aciona uma âncora genérica one-shot por E/touch; o objeto/conteúdo é placeholder não canônico.
- Web CI #46277379535: SUCCESS — lint, 55/55 testes em 13 arquivos, build e upload.
- Documentação #46277379544: SUCCESS; CodeQL #46277379518 em execução.


## Persistência HTML5 — incremento ChatGPT (29/11/2026)
- SaveSystem em `src/persistence/save-system.js`: envelope v2, IndexedDB `bolt_aventura_db/saves`, fallback localStorage prefixado, backup, validação, migração e guarda de acesso global em contextos restritos.
- Gravações `save()` serializadas por fila para evitar que eventos próximos concorram e sobrescrevam a cadeia de backup.
- CampaignProgress em `src/persistence/campaign-progress.js`: schema v1, root state `game_state`, preservação de campos desconhecidos, migração da chave RC27 `campaign_progress` sem remoção da fonte.
- Runtime integra carregar/continuar, Novo Jogo, persistência de checkpoint, flags de narrativa/interação e tutorial W1-L1. Saves com nível ainda não executável são mantidos intactos e não recebem escrita do blockout.
- Testes adicionados para round-trip, migração, backup, fallback, storage indisponível, concorrência e compatibilidade.
- Último commit validado antes do teste de concorrência: `30cc371845ec7e71f4428f60b867887383de2b7e`; Web CI, CodeQL e validação documental SUCCESS; Web CI reportou 67 testes.
- Commit atual deste incremento adiciona serialização de saves e teste correspondente; confirmar CI da nova cabeça antes de considerar a unidade concluída.
- Sem browser automation, teste IndexedDB real em WebView, APK, aparelho Android físico, FPS ou memória.


## Complemento — integridade da progressão (29/11/2026)
- Corrigido `CampaignProgress.completeLevel()`: ID fora da ordem registrada não altera o estado; fase final não é marcada como sua própria próxima fase; a próxima fase só é desbloqueada quando existe no registry.
- Coberta idempotência de conclusão e preservação de configurações/estado não relacionado durante Novo Jogo.
- Testes de regressão adicionados em `tests/persistence/campaign-progress.test.js`.
- Aguardar Web CI, CodeQL e validação documental da cabeça resultante.


## Etapa 11 — gerenciamento inicial de fases (29/11/2026)
- Criado `PhaseManager` e integrado ao bootstrap de W1-L1; a fase ativa vem de uma ativação validada do PhaseRegistry.
- CampaignProgress agora obtém ordem de campanha do PhaseManager, excluindo definições `type=prototype` por padrão.
- Testes cobrem fase válida, ID desconhecido, fase bloqueada, ordem sem QA e desativação.
- Limite deliberado: este incremento não declara concluído o loading assíncrono de assets nem a transição de cenas; essas dependem do pipeline de recursos e serão implementadas em etapa subsequente.


## Integridade de leitura entre backends — 29/11/2026
- `readRaw()` agora consulta IndexedDB e localStorage e reconcilia as duas cópias por versão do envelope e timestamp.
- Cópia válida prevalece sobre cópia corrompida; versão futura prevalece sobre envelope antigo para evitar downgrade silencioso.
- Testes adicionados para divergência, corrupção e schema futuro.


## W1-L1 — gate de conclusão no abrigo (29/11/2026)
- O checkpoint definido no abrigo agora é o gate de conclusão do blockout, conforme a ficha de design W1-L1.
- Na ativação: CampaignProgress conclui W1-L1, limpa checkpoint ativo, tenta persistir e apresenta overlay de conclusão.
- A tela oferece replay. Não há CTA para W1-L2 porque ela não está registrada nesta unidade; PhaseManager/CampaignProgress não inventam fases.
- Testes de CampaignProgress cobrem progressão e última fase. A interação visual do overlay ainda depende de browser playtest.

- A inicialização também restaura o estado de conclusão de W1-L1 a partir de `completed_level_ids`; o menu identifica o replay e o runtime reabre o overlay de conclusão após reinicialização.


## PhaseManager — transição transacional (29/11/2026)
- `PhaseManager.transitionTo()` prepara o destino via callback injetável antes de trocar a fase ativa.
- Falha de preparação mantém fase anterior; cancelamento/destino superado descarta o recurso preparado; troca concluída libera recursos anteriores.
- Pedidos concorrentes são protegidos por token; destino desconhecido invalida pedido pendente anterior.
- Testes adicionados para sucesso, falha, cancelamento, corrida concorrente, bloqueio e descarte.
- Limite: o bootstrap atual ainda chama `activate('W1-L1')`; AssetLoader, progress overlay e transição visual permanecem pendentes.


## Migração de progressão para expansão futura da campanha (29/11/2026)
- `CampaignProgress.reconcileProgression()` cruza fases concluídas com a ordem fornecida pelo PhaseManager.
- Quando uma sucessora passa a existir em uma versão posterior, desbloqueia-a e avança o nível atual se a fase atual já estava concluída e não há checkpoint ativo.
- IDs desconhecidos não são removidos nem usados para inferir progressão.
- Testes adicionados para migração de save concluído e proteção contra IDs não registrados.


## Snapshot de validação — cabeça 16c14c9a
- Web CI push #46294674407: SUCCESS.
- Validação documental #46294679470: SUCCESS.
- Suite no commit anterior #283018c: 86/86 testes, lint e build SUCCESS.
- CodeQL #46294679464 e Web CI PR #46294679445 estavam em andamento na última consulta; confirmar antes de integração.
- Documentação de runtime reconciliada para refletir persistência de checkpoint, flag de sinal, flag de interação e conclusão de W1-L1. Diálogo/cutscene e validação visual/Android permanecem pendentes.


## Narrativa W1-L1 — diálogo inicial de NEXO (29/11/2026)
- Implementado `DialogueSystem` com validação de diálogos/linhas, IDs estáveis, avanço, skip, cancelamento e consumo da ação INTERAGIR.
- Criado `W1_L1_NEXO_SIGNAL_DIALOGUE` com a linha aprovada “Finalmente encontrei você. Ainda existe uma possibilidade de restaurar tudo.”
- Trigger inicia overlay e pausa gameplay; botão INTERAGIR touch, CONTINUAR e PULAR funcionam como entradas de diálogo.
- A flag de sinal só é persistida ao concluir/pular, permitindo repetição se a sessão for encerrada antes da conclusão.
- Testes adicionados; browser playtest, retrato, voz e cutscene permanecem pendentes.


## Editor de controles touch — incremento (29/11/2026)
- Criado `TouchControlLayout` com schema v1, coordenadas normalizadas, tamanho, opacidade, sanitização e fallback seguro.
- Menu apresenta editor com arraste individual dos seis botões, sliders de tamanho/opacidade, reset, save e back que descarta alterações.
- `BrowserInput.setEnabled(false)` limpa estados e bloqueia teclado/touch durante a edição; é reativado ao retornar ao menu.
- Persistência é independente de CampaignProgress, usando chave localStorage `bolt_aventura_touch_layout_v1`.
- Limite: botões discretos são reposicionáveis; joystick analógico e knob móvel não estão implementados nesta entrega.

- InputState agora rastreia fontes independentes por ação (teclas, pointer IDs e joystick); liberar uma fonte não cancela outra ainda ativa. Testes cobrem coexistência de teclado e joystick.

- O clamp de posição do editor considera dimensões reais do alvo e do stage, preservando os controles dentro da área visível após aumento de escala ou em telas estreitas.

- O layout é reaplicado em resize e os centros são recalculados com clamp dinâmico para a dimensão atual do stage.


## Validação consolidada — 29/11/2026
- Head com joystick/editor touch e clamp de resize: `f477563d1f9069c04de65f292694e09cfc8d584b`.
- Web CI #46296190551: SUCCESS — lint, 108/108 testes, build e artefato.
- Documentação #46296190691: SUCCESS.
- CodeQL #46296190533: em execução na última consulta.
- O CI anterior #46296115614 também confirmou 108/108 testes e CodeQL SUCCESS para o commit b59d3ea; a cabeça f477 adicionou resize e documentação.


## Cosméticos — catálogo e seleção (29/11/2026)
- Criados `cosmetic-catalog.js` e `CosmeticSystem`, com nove IDs estáveis: padrão, sete skins vinculadas aos fragmentos e uma recompensa pós-jogo.
- Menu ganhou tela de aparência com cards, swatches, estado bloqueado/desbloqueado/equipado e requisito de cada paleta.
- Seleção atualiza `selected_cosmetic` em CampaignProgress e persiste no root state; desbloqueios são reconciliados no load.
- CanvasRenderer desenha Bolt usando palette body/head/eye/core/feet.
- Limites: paletas e nomes provisórios, sem spritesheets/arte final; coleta de fragmentos ainda não conectada ao desbloqueio.


## Áudio Web Audio — fundação (29/11/2026)
- Criado `AudioSystem` com lazy unlock, fallback sem Web Audio, master gain, SFX gain, envelopes e presets de tons procedurais.
- Eventos W1-L1 conectados: jump, dash, shoot, hit, defeat, checkpoint, diálogo, complete e UI.
- Menu de áudio permite master volume, SFX volume e mute; preferências persistem em `bolt_aventura_audio_settings_v1`.
- AudioContext suspenso em visibilitychange hidden; próxima interação chama unlock/resume.
- Limites: sem música, samples, áudio espacial, mixagem, ducking ou teste auditivo Android; presets atuais são placeholders.


## Capacitor Android — spike de validação (29/11/2026)
- Confirmado no repositório: ausência de `@capacitor/*`, `capacitor.config` e `android/`; Vite usa `base: './'`, build em `dist` e `index.html` contém `head`.
- Criado `capacitor.config.json` candidato com appId `com.boltaventura.game` (baseline RC27, provisório), appName, webDir, scheme HTTPS e mixed/cleartext desabilitados.
- Criado workflow isolado para instalar temporariamente Capacitor 8.6.3, gerar projeto Android, sincronizar, aplicar orientação paisagem e compilar APK debug.
- O spike não salva dependências em package.json/package-lock e não comita o diretório android gerado; resultado do CI e teste em aparelho real ainda necessários.


## Resultado do spike Android (29/11/2026)
- Workflow #46298010997: SUCCESS — Capacitor 8.6.3 instalado temporariamente; geração do projeto, sync, orientação paisagem, Gradle assembleDebug e upload do APK concluídos.
- Artifact debug: `bolt-aventura-capacitor-debug-bfc027ee7e1f0bed59152506955c589636bf3aed`, 3.85 MB, expira em 06/12/2026.
- Web CI #46298011022, docs #46298011064 e CodeQL #46298010958: SUCCESS.
- Adoção permanente permanece bloqueada até teste de WebView/armazenamento/áudio/multitouch em dispositivo real e confirmação do package ID.
