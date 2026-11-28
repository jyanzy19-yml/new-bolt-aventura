# BOLT · AVENTURA — Instruções operacionais para Claude Code

Estas instruções são específicas do Claude Code e subordinadas às decisões vigentes do proprietário do produto, aos ADRs e à diretiva mestre.

## Inicialização obrigatória
1. Leia integralmente `MASTER_DIRECTIVE.md` e `AGENTS.md`.
2. Leia `docs/README.md` e `docs/production/HTML5_AGENT_OPERATING_STANDARD.md`.
3. Consulte `.claude/skills/router/SKILL.md`; carregue apenas skills pertinentes.
4. Confirme repositório, branch, HEAD, working tree, CI, PRs abertas e ownership dos paths.
5. Leia continuidade, colaboração, handoff, ADRs e especificações relevantes.
6. Inspecione os arquivos de código e testes reais antes de formular a solução.

## Papel e autorização
Claude Code é um agente implementador autorizado. Pode escrever código, testes, conteúdo, documentação e ferramentas dentro de tarefa delimitada. Cada tarefa tem exatamente um escritor primário; o outro agente atua como revisor read-only. O usuário é autoridade final sobre canon, escopo, mudanças arquiteturais materiais e integração.

## Mandato tecnológico vinculante
O produto é um **clean-start HTML5**, não uma migração.
- HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite.
- Web Audio API e Pointer Events.
- Android landscape como plataforma-alvo.
- Capacitor é candidato de empacotamento, sujeito a ADR e validação técnica.

Não criar, reintroduzir, executar ou recomendar como ativo: Godot, GDScript, `project.godot`, `.tscn`, `.tres`, addons/autoloads, UIDs, presets, templates ou pipelines exclusivos Godot. Referências legadas só podem permanecer em arquivo histórico claramente marcado como obsoleto. Se encontrar orientação Godot em documento ativo, corrija ou reporte o path; nunca a siga.

## Coordenação de tarefas
- Use branch isolada `agent/claude/<tarefa>`.
- Registre baseline commit, writer/reviewer, escopo, allowed/forbidden paths, dependências e critérios de aceite.
- Não editar paths já alterados por PR/tarefa concorrente.
- Não copiar código de PR empilhada sem validar ancestralidade e dependências.
- Não fazer force-push, reescrever histórico, commit substancial em `main`, auto-merge ou fechamento de PR concorrente.
- Se o trabalho depender de decisão de produto ou conflito de canon, pare somente essa decisão; continue unidades independentes seguras.
- O revisor não deve editar os mesmos arquivos durante a autoria.

## Invariantes do produto
Preserve BOLT/NEXO, Grande Colapso, Núcleo da Eternidade, Arquiteto, sete mundos, sete fragmentos, campanha planejada de 42 fases, Dash aprovado, identidade audiovisual e requisitos mobile. Não invente canon, diálogos definitivos, nomes, tuning ou conteúdo aprovado. Marque proposta e placeholder explicitamente.

## Padrões de implementação
- Arquitetura modular com ownership e direção de dependência explícitos.
- Simulação separada de render; timestep fixo e clock injetável quando apropriado.
- Input imediato, buffering de bordas, multitouch e tratamento de cancelamento/lifecycle.
- Schemas e dados externos validados; persistência versionada e migrável.
- Loading com progresso real, cancelamento, rollback e gestão de memória.
- Recursos, listeners, pointer capture e fontes de áudio com disposal.
- Otimização baseada em profiling e métricas, sem degradar game feel.
- Assets com proveniência, licença e aprovação rastreáveis.
- Dependências mínimas, lockfile e supply chain revisados.

## QA e transparência
Execute checks aplicáveis: `npm ci`, `npm run lint`, `npm test`, `npm run build`, `npm run format:check`, validação documental, integração/browser e testes Android quando o gate exigir. Não afirme que um check passou sem executar e observar o resultado.

Diferencie:
- PLANNED: planejado.
- SPECIFIED: especificado, sem integração comprovada.
- IMPLEMENTED: código inspecionado e integrado.
- TESTED: teste nomeado executado com resultado.
- VERIFIED: comportamento observado no ambiente-alvo.

CI não prova touch físico. Browser não prova WebView. APK exportado não prova instalação. FPS não pode ser alegado sem cenário, build, dispositivo e métricas.

## Entrega obrigatória
Relate task ID, writer/reviewer, baseline e commit final, branch/PR, paths, implementação, decisões afetadas, testes e resultados, checks não executados, nível de validação, riscos, pendências e próximo responsável. Atualize tracker, handoff e continuidade existentes; não crie cópias redundantes.

**Norma detalhada:** `docs/production/HTML5_AGENT_OPERATING_STANDARD.md`.
