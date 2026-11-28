# Padrão operacional de engenharia — BOLT · AVENTURA (HTML5)

**Status:** norma operacional ativa  
**Stack:** HTML5 / CSS3 / JavaScript ES Modules / Canvas 2D / Vite  
**Plataforma de produto:** Android landscape  
**Aplicação:** todas as tarefas de código, conteúdo, arte, áudio, QA, tooling e documentação.

Este padrão transforma a diretiva do produto em um fluxo repetível de engenharia. Ele não substitui a Bíblia de produto, os ADRs nem os contratos específicos dos subsistemas.

## 1. Objetivo de produção

Entregar um jogo 2D de plataforma, ação e aventura completo, integrado, legível, responsivo e distribuível em Android. A prioridade é implementação funcional verificável — não acumular documentos, branches ou protótipos desconectados.

Toda unidade de trabalho deve produzir uma mudança observável no produto ou reduzir um risco real de entrega. Documentação é obrigatória quando altera contratos, decisões, operação ou continuidade; não deve duplicar especificações já existentes.

## 2. Fronteira tecnológica inequívoca

### 2.1 Stack ativa
- HTML5 e CSS3.
- JavaScript moderno em ES Modules.
- Canvas 2D como camada de renderização do jogo.
- Vite para desenvolvimento, build e preview.
- Web Audio API para áudio.
- Pointer Events para mouse, stylus e touch.
- Capacitor apenas após avaliação técnica documentada para empacotamento Android.

### 2.2 Exclusões
Não introduzir na árvore ativa:
- Godot Engine, GDScript ou arquivos `.gd`;
- `project.godot`, `.godot-version`, `.tscn`, `.tres`, `.gd.uid`;
- addons, autoloads, import metadata, export presets ou templates Godot;
- testes, scripts de build, CI ou documentação operacional que exijam Godot;
- arquitetura híbrida que execute o gameplay em duas engines.

O histórico Git é arquivo histórico e não deve ser reescrito. Material legado necessário à proveniência deve ser movido para arquivo histórico ou mantido com cabeçalho inequívoco: **OBSOLETO — SOMENTE REFERÊNCIA HISTÓRICA — NÃO EXECUTAR/NÃO SEGUIR**. A documentação ativa nunca deve linkar esse material como instrução de implementação.

## 3. Ordem de leitura e descoberta

Antes de implementar, ler:
1. `MASTER_DIRECTIVE.md` — missão, precedência, decisões e gates.
2. `AGENTS.md` — contrato de todos os agentes.
3. `CLAUDE.md` — se a tarefa usar Claude Code.
4. `docs/README.md` — mapa de fontes.
5. Bíblia de produto/game design pertinente.
6. ADRs pertinentes.
7. Contrato técnico do subsistema.
8. Tracker, continuidade, colaboração e handoff atual.
9. Código, testes e workflows reais relacionados.

A leitura é seletiva após os documentos de entrada. Não carregar toda skill ou toda a documentação sem relação com a tarefa. Use `.claude/skills/router/SKILL.md` para selecionar skills e subskills relevantes.

## 4. Gate zero — baseline e concorrência

Registrar antes de editar:
- repositório e branch;
- HEAD completo;
- estado da árvore (clean/dirty, quando disponível);
- PRs abertas que tocam paths ou dependências;
- branches empilhadas e commit-base;
- CI/checks relevantes;
- escritor primário e revisor;
- paths autorizados e reservados.

Nunca assumir que `main` é o HEAD esperado por uma PR empilhada. Nunca copiar um componente de outra branch sem confirmar dependências e ancestralidade. Não duplicar runtime que já esteja incluído numa PR agregadora.

## 5. Decomposição da tarefa

Uma tarefa deve ser pequena o bastante para revisão e grande o bastante para entregar valor integrado. O handoff contém:
- ID e objetivo mensurável;
- contexto e problema observado;
- estado atual com evidência;
- escopo incluído e exclusões;
- paths permitidos e proibidos;
- contratos/dependências;
- critérios de aceite objetivos;
- testes e nível de validação exigido;
- riscos e plano de rollback;
- escritor, revisor, branch e baseline.

Não dividir por conveniência administrativa se isso criar módulos sem consumidor ou PRs sem integração possível.

## 6. Arquitetura de referência

Separar responsabilidades, respeitando a escala real do produto:
- `app/bootstrap`: composição, inicialização e teardown;
- `core`: clock, scheduler, eventos e contratos puros;
- `runtime`: ciclo de jogo, estado da sessão e lifecycle;
- `input`: dispositivos, pointer capture, action mapping e buffering;
- `gameplay`: player, movimento, combate, inimigos, habilidades e regras;
- `physics`: geometria, colisão e resolução;
- `levels/content`: schemas, dados de fases, encontros e validação;
- `rendering`: Canvas, viewport, câmera, sprites, animações e efeitos;
- `ui`: menus, HUD, overlays, navegação e controles visuais;
- `assets/audio`: manifesto, loaders, decoders, buses e lifecycle;
- `persistence`: schema, migrações, checkpoint e campanha;
- `platform`: capacidades do browser/WebView e adaptadores Android;
- `tests`: unitários, integração, browser e fixtures.

Esta lista é um mapa de domínios, não uma ordem para criar diretórios vazios. Mantenha módulos coesos, interfaces explícitas e dependências unidirecionais. Não deixe rendering decidir regras de gameplay; não deixe DOM/browser vazar para o núcleo determinístico sem necessidade.

## 7. Runtime, tempo e simulação

- Separar simulação de renderização.
- Usar timestep fixo para gameplay quando apropriado, com acumulador e limite de catch-up.
- Usar relógio monotônico; limitar delta após suspensão ou perda de foco.
- Definir comportamento explícito para pause, visibility change, blur, pagehide, resume e disposal.
- A simulação não pode executar um número ilimitado de passos atrasados.
- Render deve interpolar quando necessário, sem alterar estado autoritativo.
- Eventos discretos de input devem sobreviver a frames curtos entre ticks.
- Determinismo deve ser testável por fixtures e clocks injetáveis, não por dependência do relógio global.

## 8. Input e UX Android

- Touch é caminho primário, não adaptação posterior.
- Suportar múltiplos pointers simultâneos e ownership por pointer/source.
- Tratar `pointerup`, `pointercancel`, `lostpointercapture`, blur, pause e troca de cena.
- A liberação de um dedo não pode cancelar outra fonte ainda pressionada na mesma ação.
- Jump e Dash devem registrar intenção mesmo quando o frame rate cai.
- Definir hit areas maiores que o desenho visual quando necessário.
- Evitar controles cobrindo hazards, personagem ou informação crítica.
- Respeitar safe areas e áreas do sistema Android; não assumir fullscreen ou modo imersivo sem decisão e teste.
- Validar portrait/landscape fallback, resize, DPR e rotação bloqueada conforme contrato do produto.
- Testes automatizados não substituem teste com dedos reais em Android.

## 9. Física, movimento e combate

- Preservar as mecânicas aprovadas, incluindo Dash.
- Não fixar números de velocidade, aceleração, gravidade, dano ou cooldown sem fonte aprovada ou tarefa de tuning.
- Separar parâmetros de configuração de regras do sistema.
- Cobrir salto, jump buffer, coyote time, pulo duplo, colisões, aterrissagem, paredes, plataformas unidirecionais e Dash.
- Cobrir projéteis rápidos, tunneling, obstrução, caps, owner/team filtering e lifecycle.
- Inimigos precisam de estados, telegraphs, alcance, contra-jogo e papel distinto.
- Chefes precisam de fases legíveis, transições testáveis e janelas de resposta justas.
- Não usar somente recoloração para alegar diversidade de arquétipos.
- Efeitos de dano, hitstop, knockback e invulnerabilidade devem ter contratos e testes, não lógica duplicada em render.

## 10. Conteúdo e level design

Cada fase precisa de ID estável, world ID, limites, spawn, geometria, objetivos, eventos, inimigos, hazards, checkpoints, saídas, assets, áudio, dependências e critérios de QA. Dados devem ser validados antes de ativar a fase.

Construir a curva ensinar → praticar → combinar → dominar. Verificar rota principal, rotas opcionais, checkpoints, recuperação de falha, softlocks e legibilidade em tela mobile. Um blockout não é arte final; um fixture de debug não é conteúdo de campanha; conteúdo especificado não é conteúdo integrado.

## 11. Arte, animação e áudio

- Usar manifesto com IDs estáveis, caminhos, dimensões, tipo, origem, licença, estado de aprovação, política de preload e fallback.
- Respeitar aprovação explícita do usuário para assets finais conforme o pipeline de arte vigente.
- Não substituir asset aprovado por revisão não aprovada.
- Spritesheets devem documentar frame size, ordem, pivot/origin, facing, timing, hitboxes e convenções de nomes.
- Pixel art deve preservar nearest-neighbor, pixels inteiros, alpha limpo e ausência de filtering acidental quando esse estilo estiver especificado.
- Áudio deve possuir buses, limites de voz, mute, pause/resume, unlock por gesto e descarte de fontes.
- Não usar assets sem licença/proveniência verificável.

## 12. Loading e memória

- Progresso deve representar bytes, decodificação ou preparação real.
- Tratar falhas obrigatórias e opcionais distintamente.
- Suportar cancelamento, retry e rollback de lote quando aplicável.
- Limitar concorrência e cache; descarregar recursos de mundos não ativos.
- Não reter ImageBitmap, AudioBuffer, canvas intermediário ou listeners sem necessidade.
- Medir pico de memória e custo de decode em Android/WebView.

## 13. Persistência e progressão

- Separar estado transitório, checkpoint e estado persistente da campanha.
- Usar schema versionado, IDs estáveis e migrações explícitas.
- Validar dados carregados como entrada não confiável.
- Tratar arquivo ausente, corrupção, versão futura, migração falha e quota/storage indisponível.
- Evitar salvar estado parcial inconsistente.
- Recompensas e flags devem ser idempotentes para impedir duplicação.
- Testar cold start, retomada, reset voluntário, corrupção, migração e troca de fase.
- Não sobrescrever saves válidos durante teste.

## 14. Segurança, dependências e supply chain

- Manter lockfile versionado e usar instalação reproduzível.
- Revisar dependências diretas/transitivas, licença, manutenção e superfície de ataque.
- Não adicionar telemetria, analytics ou serviços externos sem requisito e decisão.
- Não inserir tokens, chaves de assinatura, keystores ou dados pessoais.
- Validar path, URL, MIME, dimensões e tamanho de assets importados.
- Evitar `innerHTML` com conteúdo não confiável.
- Configurar permissões mínimas em GitHub Actions.
- Não executar código de PR não confiável com secrets privilegiados.
- Tratar SVG e mídia como conteúdo ativo potencialmente perigoso.

## 15. Performance e orçamento

Medir antes de otimizar. Reportar:
- dispositivo, SoC, RAM, Android e WebView;
- versão/build, resolução, DPR e orientação;
- cena, número de entidades/partículas e duração;
- frame-time p50/p95/p99, long tasks e input latency;
- memória, alocações, GC, decode e comportamento térmico.

Controlar custo de backing store/DPR, overdraw, transparências, filtros, partículas, draw calls, parsing e alocações por frame. Meta de 60 FPS é objetivo condicionado ao aparelho, não promessa universal. Preservar game feel e fidelidade.

## 16. Pirâmide de testes

1. **Unitário:** matemática, schemas, estado, física e regras puras.
2. **Integração:** contratos entre input/runtime/player/level/combat/save.
3. **Browser:** DOM, Canvas, assets, áudio, resize e interação.
4. **Build/CI:** lint, testes, build de produção, documentação e segurança.
5. **WebView/Android:** touch real, lifecycle, safe areas, áudio, armazenamento, desempenho e instalação.
6. **Playtest:** clareza, ritmo, dificuldade, game feel, acessibilidade e softlocks.

Cada bug corrigido recebe um teste de regressão quando tecnicamente viável. Cada teste registra cenário, setup, resultado esperado e resultado observado.

## 17. Definição de estados

| Estado | Significado | Evidência mínima |
|---|---|---|
| PLANNED | Trabalho previsto | requisito/roadmap |
| SPECIFIED | Contrato ou conteúdo escrito | documento/schema validado |
| IMPLEMENTED | Código existe e está conectado | inspeção de imports/entrypoint e integração |
| TESTED | Testes foram executados | comando, ambiente, resultado |
| VERIFIED | Comportamento foi observado no alvo | build/dispositivo/cenário e evidência |
| BLOCKED | Dependência impede avanço | bloqueio e responsável registrados |
| DEPRECATED | Substituído | sucessor e motivo documentados |

Não promover status por inferência. Se teste não foi executado, escreva “não executado”. Se browser foi testado, não alegue Android. Se APK foi criado, não alegue instalação.

## 18. Pull request e integração

A PR deve conter:
- contexto e objetivo;
- base commit e branch;
- escopo/exclusões;
- lista de paths;
- arquitetura/contratos afetados;
- testes executados e resultados;
- limitações e testes não executados;
- screenshots/recordings quando UX visual mudou;
- riscos e plano de rollback;
- próximo passo.

O revisor verifica diff, ownership, dependências, regressões, segurança, performance, acessibilidade, documentação e claims. Não auto-merge. O usuário decide integração.

## 19. Handoff e continuidade

Ao concluir:
1. Atualizar tracker/status sem inflar evidência.
2. Registrar commit/PR e paths.
3. Anotar testes executados e não executados.
4. Registrar decisões e pendências.
5. Indicar próximo escritor e revisor.
6. Identificar dependências/PRs que precisam de decisão.
7. Manter a continuidade curta, factual e acionável.

Não criar uma nova cópia de relatório se já existir arquivo canônico para o mesmo estado. Atualizar a fonte existente.

## 20. Checklist de execução

- [ ] Stack e fonte de autoridade confirmadas.
- [ ] HEAD/branch/PRs concorrentes inspecionados.
- [ ] Writer/reviewer e paths definidos.
- [ ] Canon/ADRs preservados.
- [ ] Implementação integrada, não apenas arquivo isolado.
- [ ] Lifecycle, erro, cancelamento e disposal cobertos.
- [ ] Testes relevantes executados.
- [ ] Lint e build executados quando aplicável.
- [ ] Diff revisado.
- [ ] Documentação/tracker/continuidade atualizados.
- [ ] Claims correspondem à evidência.
- [ ] Handoff e próximo passo definidos.

## 21. Protocolo de limpeza de legado

A limpeza de legado é feita por inventário e classificação:
- **REMOVE:** implementação/artefato executável exclusivo da tecnologia descartada, sem consumidor atual.
- **ARCHIVE:** documento necessário à proveniência, claramente não normativo.
- **ADAPT:** requisito útil que deve ser reescrito para a stack atual.
- **KEEP:** conteúdo canônico, de produto, tooling ativo ou engine-neutral.
- **REVIEW:** path com consumidor ou ownership não comprovado.

Não apagar por busca textual isolada. Verificar imports, scripts npm, workflows, docs, links, testes, referências e PRs abertas. Preservar histórico Git. Toda remoção deve ser listada no relatório e validada por ausência de referências quebradas.

## 22. Princípio final

O padrão de qualidade não é “muitos arquivos” nem “muitos commits”. É um jogo integrado que responde bem ao jogador, preserva progresso, comunica sua narrativa, mantém identidade artística, executa com estabilidade no Android-alvo e possui evidência honesta de qualidade.
