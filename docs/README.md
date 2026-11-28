# BOLT · AVENTURA — Índice de documentação

A stack ativa é HTML5/CSS3, JavaScript ES Modules, Canvas 2D e Vite. O produto é destinado a Android em paisagem; Web Audio API e Pointer Events sustentam áudio e input. Capacitor permanece candidato sujeito a validação.

## Entradas normativas
- [Diretiva mestre](../MASTER_DIRECTIVE.md) — missão, precedência, canon, tecnologia e gates.
- [Contrato comum dos agentes](../AGENTS.md) — regras de autoridade, ownership, segurança e evidência.
- [Instruções Claude Code](../CLAUDE.md) — operação específica do Claude.
- [Contexto consolidado HTML5](PROJECT_CONTEXT_HTML5.md) — produto e requisitos sob a decisão clean-start.
- [Estado de colaboração](production/COLLABORATION_STATE.md).
- [Continuidade](production/CONTINUITY.md).
- [Inventário de limpeza](production/REPOSITORY_CLEANUP_2026-11-28.md).

## Fontes de produto e game design
Consulte `game-design/` para canon narrativo, personagens, mundos, campanha, gameplay, arte, áudio e UX. Não inventar nomes, sequência, motivações ou revelações ausentes nas fontes aprovadas.

## Arquitetura e contratos
Consulte `architecture/`, `technical/`, `assets/` e `performance/` para contratos técnicos. Antes de reutilizar material histórico, confira se ele corresponde à stack HTML5. Nenhum documento Godot deve ser tratado como instrução executável.

## Primeira vertical slice
- [W1-L1 — Despertar entre Ruínas](production/W1-L1-PLAYABLE-IMPLEMENTATION.md) — estado da implementação, percurso, mecânicas, QA e limitações.
- [W1-L2 — Ruas sem Sinal](production/W1-L2-COMBAT-PACKAGE.md) — pacote de combate, inimigos, objetivos, checkpoints e limitações.
- [Plano Mestre de Produção — 32 etapas](production/32-stage-production-plan.md) — sequência operacional vigente; verificar HEAD e trackers para o estado de cada etapa.

## Skills, agentes e comandos
- `.claude/skills/router/SKILL.md` — seleção de skills por tarefa.
- `.claude/skills/` — especializações HTML5, Canvas, gameplay, mobile, assets, QA e CI.
- `.claude/agents/` — revisores consultivos read-only.
- `.claude/commands/` — continuidade, handoff, auditoria e revisão.

## Produção e QA
- `production/` — roadmap, ownership, handoffs, decisões, continuidade, rastreabilidade e gates.
- `qa/` — matriz de testes, templates e evidências.
- `release/` — planejamento e critérios de distribuição Android.

## Regra de evidência
Documentação não comprova funcionalidade. Diferencie planejado, especificado, implementado, testado e verificado. Blockout não é fase final; placeholder não é asset aprovado; CI não é playtest físico; APK exportado não é instalação.
