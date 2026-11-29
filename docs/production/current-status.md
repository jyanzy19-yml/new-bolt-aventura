# Estado técnico atual — BOLT · AVENTURA

> **Snapshot autoritativo — 29/11/2026, PR #171, head em evolução:** a persistência HTML5 já foi implementada e integrada ao protótipo W1-L1. As afirmações históricas abaixo que dizem “sem SaveSystem”, “checkpoint in-memory” ou “sem persistência” descrevem snapshots anteriores e não o estado mais recente. Evidência mais recente: consulte o handoff incremental e os checks da cabeça atual da PR.


**Data:** 2026-11-29  
**Baseline main:** 27c34070a9ee1746076a1ca034833a577858b306.  
**Branch:** agent/chatgpt/html5-runtime-foundation.  
**Stack ativa:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Capacitor ainda não integrado.  
**Estado:** W1-L1 está em blockout HTML5 jogável; ainda não é vertical slice validada, build Android ou release.

## Baseline observado
- Runtime HTML5/Canvas 2D e blockout W1-L1 ativos; package.json usa Node >=22, Vite 6, Vitest 3, ESLint 9 e Prettier 3.
- Documentação técnica antiga Godot foi marcada como histórica e não orienta implementação ativa.
- CI do repositório executa lint, testes e build em branches agent/** e PRs para main.

## Implementado na branch
- Fixed-step clock, GameLoop e input por ações com edges independentes por sistema.
- Teclado e Pointer Events com multitouch e cleanup de lifecycle.
- Player com aceleração/desaceleração, controle aéreo, salto variável, um pulo aéreo adicional, jump buffer, coyote time, Dash com cooldown e colisões AABB swept.
- Saúde do player, invulnerabilidade provisória, knockback, derrota e retry da área de teste.
- Pistola Crono com cooldown, attack buffer e projéteis com dano/lifetime.
- Inimigo patrulheiro provisório de Cybercore com vida, patrulha e dano de contato.
- Projéteis colidem com inimigos e terreno sólido; Dash é interrompido por parede.
- Input consome press edges por ação, evitando perda de ataque/interação no mesmo tick.
- InteractionSystem one-shot com âncora de interação provisória em W1-L1; teclado E e botão touch.
- TutorialSystem com cinco prompts progressivos: movimento, interação, salto, altura variável e pulo duplo.
- Canvas 2D com viewport lógico 960×540, DPR limitado, câmera horizontal, HUD e placeholders.
- Menu, pausa, retry por checkpoint, morte por queda e controles touch para mover, pular, Dash e atacar.
- W1-L1 blockout ativo no runtime com quatro segmentos, seção vertical curta, encontro opcional placeholder, checkpoint de abrigo, limite de queda e gatilho one-shot do sinal fragmentado de NEXO.

## Proveniência e status de balanceamento
Valores da Pistola Crono, vida do player, invulnerabilidade, knockback, movimento e inimigo foram recuperados do protótipo histórico e continuam **PROVISÓRIOS**, não balanceamento final. Tríplice Prisma e Laser Nexo permanecem propostas; a bíblia expandida determina não implementá-las antes de justificativa de progressão e contrato de balanceamento. Um pulo aéreo adicional está implementado conforme exigência explícita do blueprint aprovado W1-L1; wall-jump não foi inferido.

## Evidências e limites
- GitHub Actions Web CI #46275299580: SUCCESS — lint, 37 testes Vitest em 8 arquivos, build de produção e upload do artefato no commit 8b6731f0e439dfeae95f581144b8be508f17e3be.
- Validação documental #46275305915: SUCCESS; CodeQL #46275305872: SUCCESS no mesmo commit.
- Commit 67082a543fc0c084451580d921a637690054a9c2: Web CI e documentação SUCCESS; CodeQL estava em execução.
- Commit 1ab6db109171c6a80fb8be986a9dfecbd0243937 apresentou falha de lint por referência prematura ao CheckpointManager; integração foi corrigida no commit 7fabc07c8dfef5a4d333924e08572ae9f1d4eb36.
- GitHub Actions Web CI #46275763107: SUCCESS — lint, 41/41 testes em 9 arquivos, build de produção e upload do artefato.
- Documentação #46275763192: SUCCESS. CodeQL #46275763100 ainda em execução.
- Sem browser automation/playtest visual, Android WebView, APK, toque físico, FPS sustentado ou medição de memória.
- Inimigo é protótipo de teste, não arquétipo canônico.
- Sem campanha integrada, SaveSystem HTML5, áudio ou Capacitor. Checkpoint é apenas in-memory e não sobrevive ao fechamento do app.

## Próximos riscos
1. Confirmar CI e corrigir regressões.
2. Testar colisão de projéteis em cantos, múltiplos alvos, pausa e limites de instâncias.
3. Completar dano/respawn e checkpoints persistentes.
4. Criar vertical slice Cybercore e separar dados da fase do bootstrap.
5. Integrar assets somente após aprovação visual.

- GitHub Actions Web CI #46276076411: SUCCESS — lint, 43/43 testes em 9 arquivos, build de produção e upload do artefato no commit `27c7beb3223e940b7a371f5bf5b7fe56202326ff`.
- Documentação #46276076430: SUCCESS. CodeQL #46276076406 ainda em execução.

- CodeQL #46276583838 estava em execução no momento do registro; validar a cabeça mais recente antes de merge.
- O blockout W1-L1 ainda não passou por browser automation, playtest visual ou validação de controles físicos Android.


## Incremento de persistência — PR #171
- SaveSystem HTML5 implementado com envelope v2, IndexedDB primário, localStorage fallback, backup validado, migração e proteção para ambientes sem storage global.
- CampaignProgress implementado com schema de domínio v1 e root state `game_state`; importação da chave RC27 `campaign_progress` sem apagar a origem.
- Runtime W1-L1 integrado a Continue/Novo Jogo, checkpoint persistente, flags de trigger/interação e conclusão dos prompts de tutorial.
- Restauração do checkpoint e dos eventos one-shot ao carregar o save; saves de fases ainda não disponíveis são preservados sem gravação pelo blockout W1-L1.
- Gravações concorrentes do SaveSystem agora são serializadas; backup representa o estado imediatamente anterior confirmado.
- Testes no commit anterior à serialização: 67/67; lint, build, CodeQL e validação documental aprovados. A serialização acrescentou teste de concorrência e aguarda CI da nova cabeça.
- Não foi executado browser automation, teste real de IndexedDB em WebView, APK, aparelho físico, medição de FPS ou memória.


## Progressão de fases — complemento de persistência
- `CampaignProgress.completeLevel()` agora recusa IDs ausentes do registro, evita desbloqueio de si mesmo ao concluir a última fase e desbloqueia somente a próxima fase registrada.
- `resetNewGame()` foi coberto por teste de preservação de configurações e outros domínios do root state.
- Os testes correspondentes foram adicionados; resultado da CI da nova cabeça será registrado após execução.


## Etapa 11 — gerenciamento de fases (incremento)
- PhaseManager implementado e integrado ao bootstrap: a fase inicial precisa existir no PhaseRegistry; fases de QA são excluídas da ordem de campanha.
- Ativação pode receber política `isUnlocked`; IDs inexistentes ou bloqueados não substituem a fase ativa.
- Testes específicos adicionados; CI da cabeça com este incremento será a evidência final.
- Ainda pendente: carregamento assíncrono de assets, transição visual, rollback de recursos e troca de fase em runtime.


## Integridade entre backends
- A leitura do SaveSystem compara IndexedDB e localStorage; envelopes válidos são ordenados por versão de schema e timestamp, evitando leitura de cópia obsoleta quando um backend falha parcialmente.
- Um envelope de versão futura não é mascarado por cópia antiga do outro backend.
- Testes unitários adicionados; a execução CI da cabeça atual determinará a validação de código.


## Conclusão de W1-L1 — incremento runtime
- A ativação do checkpoint no abrigo conclui W1-L1, atualiza `completed_level_ids`, limpa checkpoint ativo e persiste o estado.
- A tela de conclusão permite rejogar W1-L1. Próxima fase só será apresentada quando registrada no PhaseRegistry; atualmente W1-L2 não está presente nesta branch.
- Testes de domínio CampaignProgress cobrem desbloqueio, última fase, IDs desconhecidos e preservação de root state; CI de runtime da cabeça resultante será registrada.
- Não há validação visual/browser ou Android físico.

- A inicialização reconhece W1-L1 já concluída no save e restaura a tela de conclusão com opção de replay; evita apresentar uma sessão concluída como progresso novo.


## PhaseManager — transições transacionais
- API `transitionTo()` implementada com preparação de destino, gate de desbloqueio, cancelamento lógico, proteção contra corridas e descarte de recursos antigos/superados.
- A fase ativa só é substituída após preparação bem-sucedida; falhas mantêm a fase anterior.
- O bootstrap W1-L1 ainda usa ativação imediata; o pipeline de assets e a apresentação visual da transição continuam pendentes.
- Testes e CI desta unidade serão registrados no handoff após validação.


## Compatibilidade de saves com expansão da campanha
- CampaignProgress reconcilia `completed_level_ids` com o PhaseRegistry atual durante o load.
- Uma fase concluída pode avançar para a sucessora quando ela for adicionada em versão futura; a operação é persistida e não requer Novo Jogo.
- IDs de fase desconhecidos continuam preservados e não geram sucessores fictícios.
- Testes de reconciliação adicionados; CI da cabeça atual pendente.


## Snapshot técnico mais recente — 29/11/2026
- Head atual desta unidade: `16c14c9a85c9f2f4f0dbd3141cc6f4c87803b61c`.
- Web CI de push: SUCCESS; validação documental: SUCCESS. CodeQL e Web CI da execução PR estavam em andamento na última consulta.
- Suite reportada no commit imediatamente anterior: 86/86 testes; lint e build passaram. A cabeça atual adiciona apenas documentação de reconciliação e aguarda conclusão dos checks.
- W1-L1: blockout, interação/tutorial placeholder, sinal persistido, checkpoint persistente e gate de conclusão/replay implementados. Diálogo/cutscene e segredo diagnóstico continuam pendentes.
- SaveSystem: envelope v2, IndexedDB/localStorage reconciliados, fila de gravação, backup, migração e importação legada não destrutiva; validação em WebView/Android ainda pendente.
- PhaseManager: ativação e API de transição transacional assíncrona com callbacks de preparação/liberação; o bootstrap usa ativação imediata, sem AssetLoader ou fade conectado.


## Narrativa W1-L1 — diálogo de NEXO
- DialogueSystem e overlay integrados ao trigger de sinal fragmentado.
- Linha aprovada de NEXO registrada com IDs estáveis; avanço por INTERAGIR/CONTINUAR e skip funcional.
- A simulação é pausada durante o diálogo; a flag de sinal é persistida ao concluir/pular, não ao iniciar.
- Testes unitários do sequenciador adicionados; validação visual/browser e assets de retrato/voz continuam pendentes.


## Menu e controles touch — incremento
- Menu ganhou acesso ao editor de controles touch.
- Layout versionado armazena posições normalizadas de cada botão, tamanho e opacidade em LocalStorage separado do save de campanha.
- Editor oferece arraste, ajuste de escala/opacidade, restaurar padrão, salvar e voltar descartando alterações.
- Input de gameplay é desativado/limpo durante edição.
- Joystick analógico/knob, configurações gerais e validação física continuam pendentes.

- InputState agora mantém referências de fontes independentes; joystick, teclado e múltiplos ponteiros podem coexistir sem liberar ações uns dos outros.

- Editor calcula limites dinâmicos de posição com base no tamanho real do controle e do stage; os controles permanecem dentro da área visível mesmo em telas estreitas e com escala aumentada.

- Layout touch é recalculado em resize, mantendo joystick e botões dentro do stage após mudanças de viewport.


## Validação e input touch — snapshot 29/11/2026
- Head: `f477563d1f9069c04de65f292694e09cfc8d584b`.
- Web CI #46296190551: SUCCESS — lint, **108/108 testes**, build de produção e upload do artefato.
- Validação documental #46296190691: SUCCESS.
- CodeQL #46296190533: em execução na última consulta.
- Editor touch com layout versionado, arraste, size/opacity, reset/save/back, joystick virtual e clamp dinâmico de área.
- InputState rastreia fontes independentes; joystick, teclado e multitouch não liberam ações de outras fontes.


## Progressão cosmética — incremento
- Catálogo de nove paletas implementado: uma inicial, sete vinculadas aos fragmentos e uma recompensa pós-jogo do Arquiteto.
- Menu de aparência permite selecionar cosméticos desbloqueados; seleção é persistida no CampaignProgress.
- CanvasRenderer aplica a paleta ao Bolt em runtime; nomes e cores continuam provisórios e não representam arte final.
- Desbloqueios são atualizados ao carregar progresso; a integração com eventos reais de coleta de fragmentos ainda depende do sistema de fragmentos.


## Áudio — incremento HTML5
- AudioSystem implementado com Web Audio API, inicialização por gesto do usuário, ganhos master/SFX e efeitos procedurais.
- Efeitos integrados a salto, dash, tiro, dano, derrota, checkpoint, diálogo, conclusão e UI.
- Menu de áudio oferece volume geral, volume de efeitos e ativar/desativar; preferências são armazenadas fora do progresso de campanha.
- Contexto suspenso quando o app/documento fica oculto; próxima interação tenta reativar.
- Trilha musical, assets gravados, mixagem e validação auditiva em Android continuam pendentes.


## Capacitor Android — validação candidata
- Repositório não tinha dependências Capacitor, `capacitor.config` nem diretório `android/`.
- Stack candidata verificada na documentação oficial: Capacitor 8; Node 22+; Android Studio 2025.2.1+; SDK API 24+; Android 16/API36 é a plataforma estável atual documentada.
- NPM mostra `@capacitor/core`, `@capacitor/cli` e `@capacitor/android` 8.6.3 como versões estáveis latest em 29/11/2026.
- Adicionado spike de CI com instalação temporária, geração nativa, sync, patch de orientação paisagem e build debug. Não adotar dependências permanentes nem commitar `android/` antes do resultado.
- App ID candidato `com.boltaventura.game` reaproveita o baseline RC27, mas precisa de confirmação antes de publicação.


## Validação Android — resultado do spike (29/11/2026)
- Capacitor Android validation spike #46298010997: SUCCESS.
- Build comprovado: npm web build → instalação temporária Capacitor 8.6.3 → cap add android → cap sync android → patch de orientação paisagem → Gradle assembleDebug → upload de APK.
- Artifact: `bolt-aventura-capacitor-debug-bfc027ee7e1f0bed59152506955c589636bf3aed` (3.85 MB; expira em 06/12/2026).
- Web CI #46298011022: SUCCESS; validação documental #46298011064: SUCCESS; CodeQL #46298010958: SUCCESS.
- Ainda não é integração permanente: package.json/package-lock não declaram Capacitor e o diretório android não foi versionado. Teste em aparelho real e confirmação do appId continuam necessários.
