# ADR-0007 — SaveSystem HTML5, CampaignProgress e compatibilidade de saves

- **Status:** ADOTADA PARA IMPLEMENTAÇÃO · validação em browser/Android pendente
- **Data:** 2026-11-29
- **Escopo:** persistência HTML5, recuperação, migração e integração do checkpoint W1-L1.
- **Stack:** JavaScript ES Modules, IndexedDB e localStorage fallback.

## Contexto

A direção Godot foi descartada. O contrato de domínio aprovado em ADR-0004 continua útil, mas suas referências físicas a Dictionary/filesystem não descrevem a implementação HTML5. O pacote histórico RC27 contém um SaveSystem HTML5 com IndexedDB, fallback localStorage, envelope versionado e backup. Há também saves potenciais usando os identificadores de armazenamento desse pacote; não se deve apagá-los nem substituí-los sem migração.

## Decisão

1. **Separação de domínio e armazenamento:** CampaignProgress permanece independente do backend. SaveSystem é genérico e não conhece regras de fase.
2. **Contrato de domínio:** `campaign_id='main'`, `schema_version=1`, `current_level_id`, `active_checkpoint_id` e `completed_level_ids`. Campos adicionais já presentes em saves antigos são preservados.
3. **Envelope físico:** `schemaVersion=2`, `savedAt` e `data`. A versão do envelope não substitui a versão de domínio CampaignProgress.
4. **Backend primário:** IndexedDB database `bolt_aventura_db`, versão 1, object store `saves`.
5. **Fallback/backup:** localStorage com prefixo `bolt_aventura_save_v1_`; backup por chave `<key>_backup`.
6. **Identificadores legados preservados:** chave `campaign_progress` e backup `campaign_progress_backup`, usados pelo RC27. A importação não apaga essas chaves.
7. **Root state:** a chave `game_state` guarda um objeto raiz com `campaign_progress` e espaço para outros domínios. Atualizar progresso não pode remover configurações ou outros dados.
8. **Migração legada:** quando `game_state` não existe, tentar carregar `campaign_progress` e seu backup. Se válido, importar para `game_state`, preservando a chave legada original.
9. **Compatibilidade de níveis:** IDs de fases desconhecidas são preservados. O blockout W1-L1 não pode sobrescrever progresso de W1-L2 ou fases futuras ainda não implementadas.
10. **Checkpoint:** ativação persiste `current_level_id` + `active_checkpoint_id`. Na reentrada, restaurar o ponto sem disparar novamente o evento de ativação.
11. **Falha de armazenamento:** não bloqueia o gameplay; registrar warning/status e nunca declarar que o save foi confirmado se todos os backends falharem.
12. **Novo jogo:** só pode resetar CampaignProgress após ação explícita do jogador; outros domínios do root state devem ser preservados.
13. **Recuperação:** se o primário estiver corrompido, validar backup antes de restaurar; não sobrescrever backup válido com conteúdo inválido.
14. **Migrações incompatíveis:** incrementar a versão correspondente e adicionar teste determinístico.
15. **Concorrência de escrita:** serializar operações de save em uma fila por instância; o backup deve representar o último estado válido confirmado antes da gravação atual.
16. **Reconciliação de backends:** ler IndexedDB e localStorage; selecionar o envelope válido de maior schema e, dentro da mesma versão, o timestamp mais recente. Uma cópia futura não pode ser escondida por uma cópia antiga.
17. **Evolução do catálogo:** ao carregar saves antigos, reconciliar níveis concluídos com o PhaseRegistry atual; desbloquear somente sucessores registrados e avançar automaticamente apenas quando o nível atual estiver concluído e sem checkpoint ativo. Preservar IDs desconhecidos.

## Consequências

- O sistema pode importar saves RC27 sem excluir a origem.
- O schema mínimo de campanha continua v1; o envelope de armazenamento permanece v2.
- O estado do checkpoint pode sobreviver a fechamento/reabertura quando o backend do dispositivo estiver disponível.
- O build atual só reconhece W1-L1 como fase executável; saves de fases futuras são preservados e não podem ser sobrescritos pelo blockout.
- Testes unitários com adapter in-memory não substituem validação real de IndexedDB, localStorage, WebView ou Android físico.

## Critérios de validação

- Round-trip de envelope.
- Migração envelope v1 → v2.
- Importação da chave legada RC27 sem remoção da origem.
- Recuperação de backup após corrupção primária.
- Fallback localStorage quando IndexedDB não está disponível.
- Preservação de campos de outros domínios em `game_state`.
- Restauração de checkpoint sem reemitir trigger.
- Falha de save não bloqueia o jogo e não é reportada como sucesso.
