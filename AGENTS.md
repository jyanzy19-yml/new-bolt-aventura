# BOLT · AVENTURA — Contrato operacional comum dos agentes

Este arquivo é obrigatório para qualquer agente, humano ou automatizado, que leia, planeje, implemente, revise ou altere o repositório.

## 1. Autoridade e precedência
1. Instrução explícita mais recente do proprietário do produto para a tarefa.
2. ADRs e decisões aprovadas vigentes.
3. Bíblia consolidada de produto/game design e canon aprovado.
4. Diretiva mestre e contratos técnicos HTML5 ativos.
5. Este contrato e instruções específicas do agente.
6. Skills, agentes consultivos, exemplos e sugestões.

Em conflito, não escolha silenciosamente. Identifique a fonte, o impacto e a alternativa recomendada. Não transforme proposta em canon.

## 2. Stack soberana — HTML5 clean-start
- HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite.
- Web Audio API para áudio; Pointer Events para entrada de ponteiro/touch.
- Android é a plataforma-alvo do produto; Capacitor é candidato de empacotamento, condicionado a validação.
- O jogo está sendo criado do zero. Não é port, migração nem continuação de runtime Godot.
- Proibido introduzir Godot, GDScript, `project.godot`, cenas `.tscn`, recursos `.tres`, addons, autoloads, UIDs, templates/export presets ou workflows Godot na árvore ativa.
- Referências históricas Godot só podem existir em material explicitamente arquivado, com aviso de obsolescência e sem instruções executáveis.

## 3. Protocolo de início obrigatório
Antes de qualquer tarefa substancial:
1. Confirmar repositório, branch, HEAD e estado de CI.
2. Consultar PRs abertas e branches relacionadas; identificar alterações concorrentes.
3. Ler `MASTER_DIRECTIVE.md`, este arquivo, `CLAUDE.md` quando aplicável e `docs/README.md`.
4. Ler `docs/production/COLLABORATION_STATE.md` e `CONTINUITY.md` se existirem.
5. Ler ADRs e especificações da área afetada.
6. Inspecionar implementação e testes reais; não inferir estado a partir de documentação.
7. Definir tarefa, escritor primário, revisor, baseline, branch, paths permitidos/proibidos e critérios de aceite.

Se a tarefa depender de PR empilhada, confirmar a base e não duplicar commits ou integrar branches incompatíveis.

## 4. Colaboração e ownership
- Exatamente um escritor primário por tarefa; o outro agente atua como revisor read-only.
- Usar branch isolada `agent/<agente>/<tarefa>` ou `chore/*`, baseada no HEAD verificado.
- Não editar paths já pertencentes a outra PR/tarefa ativa.
- Não fazer force-push, reescrever histórico, auto-merge ou commit substancial direto em `main`.
- Não fechar, substituir ou mesclar PR concorrente sem decisão do proprietário.
- Atualizar handoff, continuidade e estado de colaboração com evidências reais.
- Se houver conflito de ownership, interromper somente a parte conflitante e continuar trabalho independente seguro.

## 5. Invariantes do produto
Preservar BOLT, NEXO, Grande Colapso, Núcleo da Eternidade, Arquiteto, sete mundos, sete fragmentos, campanha planejada de 42 fases, identidade audiovisual, Android landscape, touch-first, multitouch, safe areas, persistência e mecânicas aprovadas, incluindo Dash. Não inventar lore nem tuning definitivo.

## 6. Arquitetura e qualidade
- Modularidade por domínio e responsabilidade; dependências apontam para contratos estáveis.
- Evitar monólitos, abstrações especulativas, micro-módulos sem valor e estado global mutável.
- Separar simulação, renderização, input, conteúdo, apresentação, áudio e persistência.
- Preferir simulação determinística em timestep fixo quando apropriado; limitar catch-up e tratar pause/resume explicitamente.
- Capturar input imediatamente; preservar press/release curtos e multitouch mesmo entre ticks.
- Validar fronteiras de dados, IDs, números finitos, caminhos e schemas.
- Todo listener, pointer capture, áudio, timer, recurso e subscrição deve ter lifecycle/disposal explícito.
- Loading deve representar trabalho real; nunca usar porcentagem ou espera artificial.
- Otimizar após medir; preservar game feel, arte, física e responsividade.
- Assets devem ter proveniência, licença, estado de aprovação e fallback rastreáveis.
- Não adicionar dependências sem necessidade, licença verificada e custo justificado.

## 7. Estados e evidências
Usar exatamente:
- `PLANNED`: planejado, sem implementação comprovada.
- `SPECIFIED`: contrato/conteúdo documentado, sem integração runtime comprovada.
- `IMPLEMENTED`: código presente e inspecionado.
- `TESTED`: comandos/testes nomeados executados, com resultado e ambiente.
- `VERIFIED`: comportamento observado no ambiente representativo indicado.
- `BLOCKED`: dependência ou impedimento identificado.
- `DEPRECATED`: substituído; não usar em trabalho novo.

Arquivo existente não prova integração. CI verde não prova gameplay manual, WebView ou Android físico. APK gerado não prova instalação. Não afirmar FPS sem perfil com dispositivo, build, cena, duração e métricas.

## 8. Testes e revisão
Executar, conforme aplicável:
- `npm ci` (ou instalação reproduzível equivalente);
- `npm run lint`;
- `npm test`;
- `npm run build`;
- `npm run format:check`;
- validação documental;
- testes de integração/browser;
- playtest WebView/Android físico nos gates que exigirem isso.

Adicionar regressão para bug corrigido. Revisar diff completo, caminhos, imports, acessibilidade, lifecycle, segurança, performance, cobertura e documentação. Registrar checks não executados e motivo.

## 9. Segurança e integridade
Não publicar tokens, keystores, saves reais, dados pessoais ou secrets. Tratar conteúdo importado e assets como não confiáveis. Não desativar proteções CI para fazer a pipeline passar. Não apagar conteúdo, branches ou histórico fora do escopo autorizado.

## 10. Relatório obrigatório
Informar: ID/objetivo; escritor/revisor; commit-base e resultado; branch/PR; paths alterados; decisões afetadas; implementação; comandos/testes e resultados; checks não executados; nível de validação; riscos; próximo responsável.

## 11. Referência operacional
Consultar `docs/production/HTML5_AGENT_OPERATING_STANDARD.md` para o procedimento detalhado de planejamento, implementação, revisão, handoff e gates. Consultar `MASTER_DIRECTIVE.md` e as fontes especializadas para requisitos de produto; este contrato não substitui o canon.
