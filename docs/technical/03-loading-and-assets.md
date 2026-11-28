# Especificação técnica — loading, assets e transições HTML5

**Stack normativa:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite.  
**Estado:** loading de bootstrap integrado para W1-L1/W1-L2; pipeline de assets externos ainda não implementado.  
**Substitui:** instruções específicas de Godot/ResourceLoader anteriormente registradas neste arquivo.

## 1. Objetivo

Evitar travamentos perceptíveis durante o jogo, controlar a inicialização/transição de fases e tornar falhas de carregamento recuperáveis. A interface nunca deve simular progresso inexistente nem introduzir espera artificial.

## 2. Estado real do runtime

- O entrypoint `src/main.js` compõe a aplicação e os runtimes W1-L1/W1-L2.
- Os dados de fase atuais são módulos JavaScript importados estaticamente; não existe nesta slice um catálogo de sprites, texturas, música ou SFX externos sendo decodificados durante a transição.
- `LoadingOverlay` em `src/ui/loading-overlay.js` fornece estado acessível de preparação, cancelamento antes do bootstrap síncrono, falha, retry e retorno ao menu.
- `src/main.js` usa `bootInProgress` como gate single-flight; pedidos repetidos de boot/transição são rejeitados até sucesso, cancelamento ou falha.
- O overlay usa um elemento `progress` indeterminado sem atributo `value`. Nenhuma porcentagem é inventada.
- O bootstrap cede uma frame visível por duas callbacks `requestAnimationFrame` antes de construir os sistemas síncronos da fase. Isso permite que o overlay seja pintado; não impõe duração mínima artificial nem simula trabalho.
- `activeDispose`, `TouchControls.dispose()`, `InputManager.dispose()` e `LevelRuntime.unload()` fazem parte do ciclo de encerramento da fase; transições devem encerrar a fase anterior antes de iniciar a próxima.

## 3. Contrato de loading

1. Montar a tela de destino e bloquear a interação de gameplay.
2. Apresentar o estado de preparação com mensagem textual e progresso indeterminado enquanto não existir trabalho mensurável.
3. Não exibir porcentagem até haver tarefas reais com pesos/bytes/itens concluídos verificáveis.
4. Se o usuário cancelar antes do bootstrap síncrono, descartar o overlay e retornar ao menu sem criar a fase.
5. Em falha, manter o erro visível e oferecer retry ou retorno ao menu.
6. Em sucesso, remover o overlay, montar/ativar controles e iniciar o loop.
7. Não iniciar loops concorrentes nem manter controles da fase anterior.
8. A interface deve usar `role`, `aria-live` e `aria-busy`; safe areas são respeitadas no layout.

## 4. Pipeline de assets — não implementado

Quando assets externos forem introduzidos, cada item deverá possuir ID estável e manifesto com:

- caminho, tipo e formato;
- dimensões ou duração;
- mundo/fase/sistema consumidor;
- proveniência, licença e atribuição;
- política de preload e fallback;
- dependências;
- tamanho comprimido e estimativa de memória decodificada;
- estado: placeholder, revisão, aprovado ou integrado.

Separar recursos críticos de boot, recursos obrigatórios de mundo/fase e recursos opcionais. Validar paths ausentes, IDs duplicados, formatos incompatíveis, referências órfãs e assets sem licença/proveniência.

## 5. Carregamento assíncrono futuro

Quando houver fetch, decode, parse ou prewarm assíncrono:

- representar cada tarefa real com estado pendente/concluída/falha/cancelada;
- agregar progresso somente a partir de trabalho medido;
- usar cancelamento cooperativo com `AbortController` quando a API permitir;
- manter um único proprietário da transição e rejeitar solicitações concorrentes;
- oferecer retry com política definida e fallback quando existir;
- liberar referências e bitmaps/buffers decodificados ao sair do mundo, sem invalidar recursos compartilhados;
- tratar quota, falha de rede, formato inválido e memória insuficiente;
- testar cold/warm start, rede/armazenamento lento, recurso ausente/corrompido e transições repetidas.

O bootstrap atual é síncrono depois do primeiro paint; portanto, o cancelamento é possível antes do início dessa construção, não durante um bloco síncrono já em execução. Não declarar cancelamento de I/O que ainda não existe.

## 6. Áudio — não implementado

Web Audio deverá desbloquear/resumir o `AudioContext` a partir de gesto válido do usuário. Definir buses master/music/SFX, limites e prioridades de vozes, mute/volume, pausa/background, cleanup e limites de nós/buffers. Não criar fontes de áudio em loop sem ownership.

## 7. Memória e validação

Medir quando o pipeline de assets existir:

- tempo de bootstrap e transição;
- tempo de fetch/parse/decode;
- frame time antes/depois e p95/p99;
- memória comprimida/decodificada;
- alocações e GC;
- recursos residentes por mundo/fase;
- repetição de transições e encerramento da aplicação.

Registrar commit, build, navegador/WebView, aparelho, versão Android, resolução, DPR, duração e condições do teste. CI e DOM mockado não comprovam frame pacing, RSS, GPU ou lifecycle OEM.

## 8. Cobertura automatizada atual

- `tests/ui/loading-overlay.test.js`: progresso indeterminado, sem porcentagem inventada; cancelamento; falha/retry/retorno ao menu; remoção no sucesso.
- `tests/integration/main-flow.test.js`: composição do menu, boot assíncrono W1-L1/W1-L2, cancelamento pré-bootstrap e rejeição de solicitação duplicada com DOM controlado.
- Testes não substituem inspeção visual do overlay em navegador real, WebView e Android físico.

## 9. Próximos gates

1. Confirmar CI do loading overlay e da integração de fluxo.
2. Executar playtest visual browser de boot, cancelamento, falha e retry.
3. Validar safe areas, leitura, orientação e input lock em Android/WebView.
4. Introduzir manifesto e preload somente quando houver assets externos reais.
5. Integrar Web Audio em unidade separada com ownership/lifecycle e testes.
