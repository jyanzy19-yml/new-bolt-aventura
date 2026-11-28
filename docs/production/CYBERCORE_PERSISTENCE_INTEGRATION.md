# Cybercore — integração de progresso persistente

**Estado:** implementação submetida à CI; validação browser, WebView e Android físico pendente.  
**Escopo:** integração do domínio de campanha existente ao fluxo executável W1-L1 → W1-L2.  
**Stack:** HTML5, JavaScript ES Modules, Canvas 2D e Vite.

## 1. Autoridade e reutilização

A integração reutiliza os módulos já existentes em `src/persistence/`:

- `CampaignProgress`: estado de domínio, IDs estáveis, desbloqueios, conclusões e checkpoints.
- `CampaignSaveStore`: armazenamento versionado com dois slots, leitura de confirmação e recuperação.
- `save-envelope`: validação do envelope e dos dados JSON.

`CampaignSession` é a nova camada de orquestração entre esses módulos e o runtime. Não cria um segundo formato de save nem altera o schema do envelope.

## 2. Fluxo de menu

- **Novo Jogo:** cria uma campanha limpa e grava o primeiro marco. A ação explícita permite substituir um save corrompido; um schema futuro desconhecido continua protegido.
- **Continuar:** só aparece quando existe progresso válido e o destino salvo pertence ao conjunto realmente implementado: `w1-l1` ou `w1-l2`.
- Um ID de fase desconhecido não é convertido silenciosamente em W1-L1 nem apresentado como fase jogável.
- Se o armazenamento não estiver disponível, a sessão de gameplay ainda pode iniciar, mas o menu informa que a persistência não está ativa.

## 3. Marcos persistidos

| Evento | Alteração de domínio | Momento da gravação |
|---|---|---|
| Novo Jogo | estado inicial Cybercore/W1-L1 | ação explícita do usuário |
| Entrada em W1-L1 ou W1-L2 | destino atual da campanha | entrada/transição de fase |
| Conclusão W1-L1 | W1-L1 concluída; W1-L2 desbloqueada e definida como destino | uma vez ao concluir |
| Checkpoint W1-L2 | ID e posição de retorno do checkpoint mais recente | somente quando o ID muda |
| Conclusão W1-L2 | W1-L2 concluída; checkpoint ativo limpo; destino continua W1-L2 | uma vez ao concluir |

Não há gravação no caminho por frame. O runtime não salva posição arbitrária, inimigos, projéteis, cooldowns, vida transitória ou estado completo de combate.

## 4. Restauração de W1-L2

O runtime aceita um checkpoint inicial opcional. O ID persistido é resolvido contra os checkpoints declarados em W1-L2; IDs desconhecidos e posições fora dos limites falham de forma explícita. A posição restaurada é usada tanto para o spawn inicial quanto para o alvo de respawn subsequente.

Quando o jogador alcança um checkpoint posterior, o domínio atualiza o ID e a posição uma única vez. Reentrar na fase com o mesmo checkpoint não o reativa nem gera gravações redundantes.

## 5. Política de falhas e integridade

- Falha de escrita não interrompe o loop de gameplay; o estado em memória continua utilizável e a sessão registra o erro.
- Dados corrompidos não são substituídos automaticamente. A substituição exige a ação Novo Jogo.
- Envelope com versão futura não é sobrescrito, mesmo após selecionar Novo Jogo; o runtime preserva esse arquivo e informa a limitação.
- Envelope válido com domínio de campanha inválido é classificado como corrompido e aguarda decisão explícita.
- O armazenamento mantém a estratégia de dois slots e recuperação já implementada. A camada de sessão não apaga manualmente slots nem manipula chaves internas.

## 6. Cobertura automatizada adicionada

- round-trip de Novo Jogo e retomada;
- conclusão W1-L1 e desbloqueio W1-L2;
- persistência e idempotência de checkpoints;
- restauração de checkpoint persistido no runtime W1-L2;
- rejeição de IDs de checkpoint desconhecidos;
- proteção de save corrompido e de schema futuro;
- domínio inválido;
- falha de armazenamento sem bloquear o estado em memória;
- rejeição de fases fora da slice Cybercore atual.

## 7. Limites de validação

A CI pode validar contratos e regressões automatizadas, mas não comprova:

- persistência real após encerramento forçado em Android;
- comportamento de quota/permissões do WebView em fabricantes distintos;
- migração entre versões futuras do schema;
- recuperação de sessão após atualização/instalação;
- UX visual do menu e do aviso de integridade em diferentes resoluções;
- playthrough completo W1-L1 → W1-L2 em navegador ou aparelho.

Esses itens permanecem gates separados. Esta integração não declara Save/Continue global para os sete mundos nem para as 42 fases.
