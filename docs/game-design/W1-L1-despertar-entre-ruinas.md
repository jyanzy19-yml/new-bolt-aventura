# W1-L1 — Despertar entre Ruínas

**ID persistente:** `W1-L1`  
**Mundo:** W1 — Cybercore  
**Fragmento do mundo:** Origem  
**Tipo:** fase de campanha  
**Estado:** DESIGN CONSOLIDADO · BLOCKOUT, GATILHO DE SINAL, TUTORIAL E INTERAÇÃO PLACEHOLDER IMPLEMENTADOS · VALIDAÇÃO VISUAL PENDENTE  
**Fonte primária:** `EXPANDED-42-LEVEL-CAMPAIGN-BLUEPRINT.md`  
**Normas complementares:** `05-level-design-standard.md`, `01-narrative-bible.md`, `02-world-bible.md`, `04-gameplay-systems.md`

## 1. Função no arco

W1-L1 é o despertar jogável de BOLT em Cybercore. A fase deve introduzir o protagonista, ensinar a gramática básica de movimento e interação e conduzir o jogador das ruínas iniciais até o primeiro abrigo de manutenção. É um tutorial orgânico: a aprendizagem acontece em espaços seguros antes de habilidades serem combinadas em desafios.

A fase **não** deve ser confundida com a área técnica `cybercore-prototype` já usada para testar runtime, colisão e combate. Essa área é protótipo de engenharia e não conta como W1-L1.

## 2. Estrutura e percurso aprovados

- **Estrutura geral:** percurso horizontal com pequenas elevações e uma seção vertical curta.
- **Sequência obrigatória de espaços:** câmara de despertar → corredor desmoronado → pátio aberto → abrigo de manutenção.
- **Conclusão:** alcançar o abrigo e ativar o primeiro ponto de sincronização.
- **Ritmo:** introduzir cada ação isoladamente em ambiente seguro; depois combinar movimento e saltos sem ocultar as aterrissagens.

Dimensões, coordenadas, duração-alvo, velocidade dos obstáculos e geometria exata permanecem valores de blockout a validar por playtest. Não devem ser promovidos a canon antes da medição.

## 3. Habilidades ensinadas

| Habilidade | Requisito de aprendizagem | Critério de legibilidade |
|---|---|---|
| Movimento horizontal | Apresentar aceleração e deslocamento em área sem risco | Espaço amplo, chão contínuo e resposta clara ao input |
| Salto | Introduzir impulso e aterrissagem | Plataforma larga e zona de pouso visível |
| Altura variável | Permitir perceber a diferença entre pressionar e soltar o botão de salto | Obstáculo seguro com altura suficiente para comparar trajetórias |
| Pulo duplo | Ensinar um salto aéreo adicional após o salto do chão | Sequência com aterrissagens previsíveis e sem exigir precisão extrema |
| Interação | Apresentar um objeto/contexto interativo | Objeto destacado; tipo de interação e conteúdo ainda a definir |

A presença do pulo duplo é explícita no blueprint aprovado de W1-L1. O controlador HTML5 atual implementa um único pulo aéreo adicional. Não inferir wall-jump, wall-slide ou saltos aéreos adicionais a partir desta exigência.

## 4. Inimigo e combate

- **Inimigo previsto:** unidade de manutenção defeituosa, introduzida isoladamente.
- **Dificuldade:** primeiro confronto opcional ou leve; não pode bloquear a compreensão do tutorial.
- **Comportamento, telegraphs, saúde, dano, velocidade e resposta a armas:** especificação detalhada pendente.
- O patrulheiro usado na área técnica atual é um placeholder de teste e não deve ser declarado como a unidade canônica desta fase.

A fase não deve exigir domínio de armas ainda não ensinadas. O sistema Pistola Crono existe como protótipo, mas o encontro W1-L1 precisa de contrato próprio antes de ser tratado como conteúdo final.

## 5. Narrativa

- BOLT desperta sem memória.
- NEXO emite um sinal fragmentado e orienta a saída.
- A sequência deve comunicar descoberta e orientação sem longos blocos de exposição.
- Texto exato, IDs de diálogo, voz, duração, efeitos sonoros e condições de replay permanecem pendentes de especificação narrativa.
- Não revelar nesta fase informações posteriores que a Bíblia Narrativa reserva para outros momentos.

## 6. Segredo

Um compartimento de diagnóstico opcional sugere que BOLT não é um robô comum.

O tipo de recompensa, conteúdo exato do registro, flag persistente e localização precisa ainda não estão definidos. O segredo não pode bloquear a rota principal nem antecipar revelações não aprovadas.

## 7. Checkpoint e progressão

O primeiro ponto de sincronização fica no abrigo de manutenção. O blockout HTML5 utiliza atualmente `cybercore_w1_l1_sync_checkpoint` como ID técnico persistido; ele permanece provisório até validação final, e qualquer renomeação exige migração. A ativação do ponto conclui W1-L1 e registra o ID `W1-L1`; W1-L2 só pode ser desbloqueada quando estiver registrada e executável.

## 8. Critérios de aceitação do blockout

- A rota segue a sequência de quatro espaços aprovada.
- Cada habilidade é ensinada em área segura antes de ser combinada.
- O salto variável e o pulo duplo são compreensíveis sem depender de texto longo.
- Todas as aterrissagens obrigatórias são visíveis e justas em proporções de tela Android paisagem.
- A unidade de manutenção é isolada, opcional/leve e não representa arquétipo final sem aprovação.
- O sinal de NEXO conduz o jogador sem revelar conteúdo fora de hora.
- O compartimento de diagnóstico é opcional e não bloqueia progresso.
- O abrigo contém o primeiro ponto de sincronização com ID persistente estável.
- Não há softlock, morte inevitável ou dependência de arma/mecânica ainda não ensinada.
- O blockout passa por testes determinísticos e playtest visual antes de receber status VALIDADO.

## 9. Dependências de produção

- PlayerController HTML5 com aceleração, salto variável, pulo duplo, coyote/buffer e input touch.
- Sistema de interação e triggers narrativos.
- Sistema de checkpoint integrado ao CampaignProgress/SaveSystem.
- Pipeline de dados de fase e carregamento.
- Contrato final da unidade de manutenção defeituosa.
- Arte, animação, áudio e textos aprovados.

## 10. Pendências explícitas

1. Geometria, coordenadas e duração-alvo do percurso.
2. Texto/forma de comunicação do sinal de NEXO.
3. Contrato de interação do objeto tutorial.
4. Comportamento e parâmetros do inimigo de manutenção.
5. Conteúdo e recompensa do compartimento de diagnóstico.
6. ID persistente do ponto de sincronização.
7. Orçamento de encontros/objetos e critérios de desempenho medidos.

**Regra de status:** esta ficha consolida a intenção de design; não declara W1-L1 implementada. O blockout HTML5, a integração narrativa, o checkpoint persistente e a validação visual ainda são entregas futuras.


## 11. Estado de implementação HTML5 — 2026-11-29
- Dados em `src/campaign/phases/w1-l1-blockout.js`; o runtime carrega este blockout como W1-L1.
- Quatro segmentos e a seção vertical curta estão representados por geometria AABB provisória; medidas não são canon nem foram calibradas por playtest.
- Um patrulheiro genérico aparece em rota superior opcional com parâmetros reduzidos de protótipo. Não é ainda a unidade de manutenção defeituosa final.
- O checkpoint no abrigo usa o ID técnico provisório `cybercore_w1_l1_sync_checkpoint`, com respawn restaurável via CampaignProgress/SaveSystem.
- A ativação do checkpoint aciona a conclusão de W1-L1, grava o nível concluído e mostra a tela de fase concluída; o protótipo não anuncia W1-L2 enquanto ela não estiver registrada.
- Limite de queda leva à derrota e o retry retorna ao checkpoint ativo.
- **Pendentes:** diálogo/cutscene de NEXO, conteúdo final da interação, compartimento diagnóstico, contrato final do inimigo, assets e validação visual/touch Android.


## 12. Gatilho de NEXO
O blockout possui o evento one-shot `nexo-fragmented-signal`, ativado quando BOLT atravessa a zona de sinal. O evento inicia a linha aprovada de NEXO: “Finalmente encontrei você. Ainda existe uma possibilidade de restaurar tudo.” O diálogo usa IDs estáveis e pode ser avançado por INTERAGIR ou pelos botões de interface; pular o diálogo aplica a mesma flag de conclusão. Retrato, voz, cutscene e orientação completa continuam pendentes.


## 13. Tutorial e interação placeholder
- TutorialSystem apresenta prompts de movimento, interação, salto, altura variável e pulo duplo por zonas de progresso.
- InteractionSystem usa uma âncora genérica de teste na câmara inicial, ativada por E ou botão INTERAGIR, uma vez por execução da fase.
- A âncora está marcada como não canônica e seu conteúdo está pendente; ela não define ainda terminal, NPC, recompensa ou diálogo.
- A conclusão global do tutorial e o uso da âncora de interação são persistidos; a lista individual de prompts antes da conclusão ainda não é armazenada.


## 14. Integração de conclusão e persistência — 2026-11-29
- O abrigo de manutenção é o gate de conclusão do blockout: ao ativar o checkpoint, W1-L1 é marcada como concluída.
- CampaignProgress grava `completed_level_ids`, limpa o checkpoint ativo e encaminha para a próxima fase somente se ela existir na ordem registrada.
- Como W1-L2 não está registrada no PhaseRegistry desta unidade, a UI informa que a próxima fase ainda não está disponível e oferece rejogar W1-L1.
- A tela de conclusão e o fluxo de replay estão implementados no runtime; validação visual/browser/Android continua pendente.
- O ID de checkpoint atual ainda é técnico/provisório; renomeação futura exige migração de save.

- Se o jogador reabrir o jogo após concluir W1-L1, o save mantém o status concluído e a UI oferece rejogar a fase; a tela não é perdida no reinício do app.


## 15. Diálogo inicial de NEXO — implementação HTML5
- ID do diálogo: `dialogue-w1-l1-nexo-signal`.
- ID da linha: `nexo-w1-l1-signal-001`.
- Falante: NEXO.
- Texto aprovado: “Finalmente encontrei você. Ainda existe uma possibilidade de restaurar tudo.”
- O DialogueSystem apresenta a linha em overlay, pausa a simulação, permite avançar por INTERAGIR/CONTINUAR e permite pular.
- A flag `w1_l1_nexo_signal_seen` é persistida somente após concluir ou pular; se o app for encerrado antes, o trigger pode ser apresentado novamente.
- Retrato, voz, animação, cutscene e sequência de tutorial por robô mensageiro ainda não estão implementados.
