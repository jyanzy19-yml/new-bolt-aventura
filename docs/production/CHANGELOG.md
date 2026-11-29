# Changelog — BOLT · AVENTURA

## 2026-11-29 — Fundação interativa Canvas 2D
- Substituído o shell estático por protótipo interativo com menu, pausa e reinício.
- Adicionado clock em passo fixo com delta/catch-up limitados.
- Adicionado input com press edges, teclado, Pointer Events, multitouch e cleanup.
- Adicionado player com movimento, jump buffer/coyote time e Dash.
- Adicionado renderer Canvas 2D com viewport lógico 960×540, DPR limitado e câmera horizontal.
- Adicionada resolução AABB por eixo para paredes, teto, chão e plataformas one-way.
- Dash agora é interrompido por colisão com parede.
- Adicionados testes Vitest para clock, input, movimento e colisões.
- Atualizados README, contrato de agentes, plano de 26 etapas, status, handoff e mapas técnicos.
- Limites: sem campanha, save, combate, áudio, Capacitor, APK ou validação física.


## 2026-11-29 — Combate básico e vida
- Implementado HealthComponent reutilizável e saúde provisória de BOLT.
- Recuperados parâmetros provisórios históricos para aceleração, salto, Dash, vida, dano e Pistola Crono; nenhum foi declarado balanceamento final.
- Implementada Pistola Crono com attack buffer, cooldown, projétil, colisão com inimigos e bloqueio por terreno sólido.
- Adicionado patrulheiro de Cybercore como protótipo de teste, sem canonizar o arquétipo.
- Adicionado overlay de derrota/retry e HUD provisória de vida/arma.
- Tríplice Prisma e Laser Nexo continuam propostas; sem implementação antes de contrato e justificativa de progressão.

## 2026-11-29 — Dados de fase e colisão swept
- Extraída a área de teste Cybercore para definição declarativa, schema validator e PhaseRegistry imutável.
- Implementada colisão AABB swept por eixo para evitar tunneling em paredes finas.
- Projéteis usam substeps e verificam terreno/alvos ao longo do trajeto.
- Testes ampliados para colisões rápidas e registro de fases.

## 2026-11-29 — Checkpoint e respawn
- Adicionado checkpoint de teste em dados declarativos da área Cybercore.
- Implementado CheckpointManager com ativação automática, respawn e reset para início.
- Retry após derrota reaparece no checkpoint ativo; reinício manual limpa checkpoint.
- Estado ainda não persistido; SaveSystem HTML5 permanece etapa separada.

## 2026-11-29 — Double jump aprovado por W1-L1
- Implementado um pulo aéreo adicional, preservado após o salto do chão e restaurado no pouso.
- Testes cobrem salto do chão → pulo aéreo → bloqueio do terceiro salto e reset no pouso.
- A decisão segue o blueprint aprovado W1-L1; wall-jump e outros saltos não foram inferidos.

## 2026-11-29 — W1-L1 blockout ativo
- Adicionado blockout declarativo W1-L1 com quatro segmentos, seção vertical curta, encontro opcional placeholder e checkpoint no abrigo.
- Runtime passa a carregar W1-L1 em vez da sala de teste genérica.
- Adicionado limite de queda e derrota forçada; retry reaparece no checkpoint ativo.
- Geometria, inimigo e ID do checkpoint permanecem provisórios; NEXO, interação, segredo e narrativa final pendentes.

## 2026-11-29 — Trigger narrativo de NEXO
- Implementado NarrativeTriggerSystem one-shot e zona de sinal fragmentado em W1-L1.
- Renderer indica a zona antes da ativação; status anuncia o sinal após overlap.
- Diálogo, cutscene, voz e orientação narrativa completa permanecem pendentes.

## 2026-11-29 — Tutorial e interação W1-L1
- Adicionado TutorialSystem com cinco prompts progressivos para movimento, interação, salto, altura variável e pulo duplo.
- Adicionado InteractionSystem one-shot, ação E e botão touch INTERAGIR.
- Âncora de interação marcada como placeholder não canônico; conteúdo final continua pendente.
- Testes ampliados para tutorial, interação e isolamento de press edges.


## 2026-11-29 — Persistência de campanha HTML5
- Adicionado SaveSystem com envelope versionado, IndexedDB, fallback localStorage, recuperação por backup e adapter in-memory para testes.
- Adicionado CampaignProgress com schema de domínio, sanitização, preservação de campos de outros domínios e importação não destrutiva da chave legada RC27.
- Integrados Continue/Novo Jogo, checkpoint persistente, sinal narrativo, interação one-shot e conclusão do tutorial ao runtime W1-L1.
- Adicionada restauração de checkpoint, flags de eventos e estado do tutorial na inicialização.
- Serializadas gravações concorrentes para que snapshots e backups mantenham a ordem de confirmação.
- Testes cobrem round-trip, migração, backup, fallback, ausência de backend, concorrência e compatibilidade de campanha.
- Limite: testes unitários e CI não substituem validação real de IndexedDB em browser/WebView nem teste Android físico.


## 2026-11-29 — Progressão transacional de fases
- CampaignProgress agora valida o ID contra a ordem de fases registrada antes de concluir uma fase.
- A conclusão desbloqueia apenas a próxima fase realmente registrada; a última fase não é desbloqueada como sucessora de si mesma.
- IDs desconhecidos são recusados sem mutar o progresso.
- Novo Jogo redefine apenas o domínio da campanha e preserva configurações e outros domínios do estado raiz.
- Adicionados testes de progressão, idempotência, última fase, IDs desconhecidos e preservação de configurações.


## 2026-11-29 — Gerenciamento inicial de fases
- Criado PhaseManager para ativação de fases registradas, bloqueio de IDs desconhecidos/indisponíveis e consulta da ordem de campanha sem incluir salas QA.
- Integrado ao bootstrap W1-L1 e à fonte de ordem usada pelo CampaignProgress.
- Adicionados testes para ativação, bloqueio, fallback sem mutação, ordem de campanha e desativação.
- Limite: ainda não executa carregamento assíncrono de assets, transição visual ou descarte de bundles.


## 2026-11-29 — Reconciliação dos backends de save
- SaveSystem agora compara as cópias em IndexedDB e localStorage, selecionando o envelope válido mais recente em vez de aceitar cegamente a primeira leitura.
- Versões futuras têm precedência sobre cópias antigas para evitar downgrade silencioso de dados.
- Testes cobrem divergência de timestamps, fallback válido após corrupção e preservação de schema futuro.


## 2026-11-29 — Conclusão jogável de W1-L1
- Ativar o ponto de sincronização no abrigo agora conclui a fase e persiste o nível concluído.
- Adicionada tela de conclusão com opção de rejogar W1-L1; a UI não oferece W1-L2 enquanto essa fase não estiver registrada.
- O fluxo limpa o checkpoint ativo ao concluir e preserva o estado salvo anterior por backup.
- Critério baseado na ficha de design W1-L1; validação visual e Android ainda pendentes.

- Ao reabrir um save cuja fase atual já foi concluída, o runtime restaura a tela de conclusão e oferece replay em vez de iniciar silenciosamente a fase como se estivesse incompleta.


## 2026-11-29 — Transição transacional de fases
- PhaseManager recebeu API assíncrona com preparação injetável e descarte de recursos, mantendo a fase atual ativa até o destino estar pronto.
- Adicionados cancelamento lógico, invalidação de destinos desconhecidos, descarte de resultados superados, preservação da fase ativa em falha e descarte de recursos anteriores após commit.
- Testes cobrem falha de preparação, cancelamento, concorrência e limpeza de recursos.
- Limite: o runtime W1-L1 ainda usa ativação imediata; AssetLoader e transição visual não estão conectados.


## 2026-11-29 — Reconciliação de progresso com fases adicionadas
- CampaignProgress agora compara níveis concluídos com a ordem atual do PhaseRegistry ao carregar um save.
- Quando uma fase concluída passa a ter uma sucessora real registrada em uma versão futura do jogo, a sucessora é desbloqueada e o progresso avança sem exigir reset do save.
- IDs desconhecidos permanecem preservados e não geram desbloqueios inferidos.
- Testes cobrem save legado concluído, sucessora adicionada e IDs não registrados.


## 2026-11-29 — Reconciliação documental W1-L1
- Atualizados contratos técnicos e ficha de fase para distinguir o que já persiste (checkpoint ativo, evento de sinal, interação one-shot e conclusão do tutorial) do que permanece pendente (histórico individual de prompts, diálogo/cutscene e segredo diagnóstico).
- Removidas afirmações antigas de que o SaveSystem ou a persistência de checkpoint ainda não existiam, mantendo-as apenas como histórico quando aplicável.


## 2026-11-29 — Diálogo inicial de NEXO
- Criado DialogueSystem com IDs estáveis de diálogo/linha, avanço, skip, validação de conteúdo e consumo de press edge.
- O trigger de sinal em W1-L1 abre overlay de NEXO, pausa a simulação e aceita teclado/touch ou controles de interface.
- A linha aprovada “Finalmente encontrei você. Ainda existe uma possibilidade de restaurar tudo.” foi registrada na bíblia narrativa e integrada.
- A flag de sinal é persistida somente após concluir ou pular o diálogo; encerramento prematuro não marca a fala como vista.
- Retrato, voz, animação e cutscene continuam pendentes.


## 2026-11-29 — Editor de layout dos controles touch
- Adicionado TouchControlLayout com schema versionado, posições normalizadas por ação, tamanho e opacidade.
- Menu agora abre editor que permite arrastar botões, ajustar tamanho/opacidade, restaurar padrão, salvar ou descartar alterações.
- BrowserInput é desativado durante a edição para evitar ações de gameplay fantasma.
- Dados são salvos separadamente da campanha em LocalStorage; leitura corrompida/indisponível retorna defaults e falha de escrita é comunicada.
- Joystick analógico/knob não faz parte deste incremento; o layout atual edita botões discretos.

- InputState passou a rastrear fontes independentes por ação; multitouch, teclado e joystick não liberam uns aos outros por engano.

- Posições do joystick e botões agora são limitadas pelas dimensões reais do alvo e do stage, evitando que controles grandes sejam parcialmente arrastados para fora de telas estreitas.

- Reaplicação automática do layout em resize, com novo clamp para viewport e dimensões dos controles.


## 2026-11-29 — Catálogo de nove cosméticos
- Criado catálogo com nove paletas: original, sete vinculadas aos fragmentos dos mundos e uma pós-jogo do Arquiteto.
- CosmeticSystem valida seleção, desbloqueia paletas conforme fragments/architect_defeated e persiste seleção via CampaignProgress.
- CanvasRenderer aplica paleta selecionada ao corpo, cabeça, olho, núcleo e pés de Bolt.
- Menu ganhou tela de aparência com nove cards, requisitos de desbloqueio e seleção.
- Nomes e cores são provisórios; arte/sprites finais e integração com pickups de fragmento permanecem pendentes.


## 2026-11-29 — Fundação de áudio Web Audio
- Criado AudioSystem com AudioContext lazy/unlock por gesto do usuário, ganhos master/SFX e presets procedurais.
- Efeitos ligados a salto, dash, disparo, dano, derrota, checkpoint, diálogo, conclusão e UI.
- Menu ganhou tela de áudio com volume geral, volume de efeitos e mute; preferências persistem em chave LocalStorage própria.
- Contexto é suspenso quando o documento fica oculto e tenta retomar no próximo gesto.
- Sem trilha musical, samples gravados ou mixagem final; os tons são placeholders.


## 2026-11-29 — Spike de validação Capacitor Android
- Adicionado `capacitor.config.json` candidato com `webDir=dist`, scheme HTTPS, cleartext/mixed content desabilitados e appId reaproveitado do baseline RC27, ainda provisório.
- Workflow isolado instala temporariamente Capacitor 8.6.3, gera o projeto Android, sincroniza o bundle, força orientação paisagem e compila APK debug.
- O spike não modifica package.json/package-lock nem versiona `android/`; a adoção permanente depende do resultado do CI e de teste em aparelho físico.

- Spike Capacitor 8.6.3 concluiu build APK debug no CI (#46298010997); artefato temporário gerado. Integração permanente e validação física continuam pendentes.
