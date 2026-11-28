# Atualização documental — Bíblia Mestre HTML5 v2.0

**Data:** 2026-11-28  
**Escritor primário:** ChatGPT  
**Revisor:** pendente  
**Branch:** `agent/chatgpt/master-bible-html5-v2`  
**Base:** `main` no início da tarefa  
**Escopo:** sincronização documental da decisão HTML5 e centralização dos requisitos.

## Entregáveis

- Bíblia Mestre HTML5 v2.0 em `docs/game-design/BOLT_MASTER_BIBLE_HTML5_V2.md`.
- ADR-0006 de adoção documental.
- Atualização dos pontos de entrada para que agentes encontrem a Bíblia.
- Atualização do contexto HTML5 para referenciar a fonte consolidada.

## Limites explícitos

Esta entrega é uma atualização documental. Não altera runtime, gameplay, assets, fases, APK ou integração Android. Não declara a campanha concluída. As PRs de runtime/W1-L1 e combate existentes devem ser revisadas separadamente, respeitando seus escopos e evitando integração duplicada.

## Verificação exigida

- Confirmar links e paths.
- Revisar diff e consistência de stack.
- Executar validador documental e CI da PR.
- Registrar resultados reais; não presumir validação por ausência de erro na edição.

## Próxima tarefa sugerida

Após integração desta documentação, atribuir uma única tarefa de integração de gameplay com branch e paths delimitados, tomando como baseline a PR W1-L1 escolhida pelo Product Owner. Não mesclar simultaneamente branches agregadoras e componentes que contenham o mesmo runtime.


## Reconciliação operacional — 28/11/2026

Durante a revisão cruzada foi identificada uma divergência: a Bíblia HTML5 apontava para o workflow histórico de 26 etapas, enquanto `MASTER_DIRECTIVE.md` promovia o plano de 32 etapas; este último ainda continha instruções executáveis de Godot. A mesma branch foi atualizada para fechar a contradição:

- `docs/production/32-stage-production-plan.md` agora usa HTML5/CSS3/JavaScript ES Modules/Canvas 2D/Vite e descreve a integração Android como decisão técnica sujeita a validação, sem assumir Capacitor como escolha já aprovada.
- Referências de Godot/GDScript, autoloads, presets/import settings e validação headless específica da engine foram removidas da orientação operacional.
- `docs/game-design/BOLT_MASTER_BIBLE_HTML5_V2.md`, seção 11, declara o plano de 32 etapas como sequência operacional vigente.
- `docs/production/26_STAGE_WORKFLOW.md` foi marcado como referência histórica/crosswalk não operacional.
- O plano de 32 etapas mantém os 32 IDs, oito fases de produção, pipeline de arte com aprovação, gates, Definition of Done e matriz de rastreabilidade; os estados concretos continuam dependentes dos trackers/HEAD atuais.

**Validação desta atualização:** revisão estática dos três documentos e conferência de links/paths realizada. Web CI e validação documental foram disparados para o HEAD atualizado; CodeQL ainda estava em execução no momento deste registro. Não há validação de gameplay ou Android físico associada a esta alteração documental.
