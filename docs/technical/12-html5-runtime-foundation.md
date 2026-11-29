# Fundação de runtime HTML5 — especificação implementada

## Escopo
Primeira fatia executável Canvas 2D com movimento, combate básico e inimigo de teste. Não declara vertical slice completa.

## Clock, loop e input
FixedStepClock usa passo 1/60 s, delta máximo 100 ms e até cinco updates por frame. GameLoop separa update/render. InputState mantém held actions e press edges por ação; Player consome jump/Dash e a Pistola Crono consome attack, impedindo que um subsistema apague o evento de outro. BrowserInput suporta teclado, Pointer Events, multitouch e cleanup de lifecycle.

## Física e player
AABB swept axis-separated resolve paredes, teto, chão e one-way; testes cobrem deslocamento rápido contra paredes finas e projéteis substepados. Player usa aceleração/desaceleração, controle aéreo, gravidade ascendente/descendente, jump cut, jump buffer, coyote time e Dash com cooldown. Valores numéricos recuperados do protótipo anterior são provisórios. Um pulo aéreo adicional está implementado conforme o blueprint aprovado W1-L1 — Despertar entre Ruínas. Não foram adicionados wall-jump nem saltos aéreos adicionais.

## Saúde e combate
HealthComponent não conhece UI ou origem do dano. Player possui três pontos de vida provisórios, invulnerabilidade temporária, knockback e estado de derrota. Pistola Crono usa cooldown 0,30 s, buffer de ataque 0,16 s, dano 1, velocidade 720 px/s e lifetime 1,4 s; todos são valores históricos provisórios. Projéteis atingem inimigos e são bloqueados por terreno sólido.

## Inimigo de teste
Patrulheiro Cybercore provisório: velocidade 70 px/s, faixa de patrulha 120 px, dano de contato 1 e vida 3. Não representa arquétipo final nem design canônico.

## Renderização e controles
Canvas usa viewport lógico 960×540, DPR limitado a 2, câmera horizontal, HUD de vida/arma e placeholders. Teclado: A/←, D/→, Espaço/W/↑, Shift/K, J/F/Enter. Touch: esquerda, direita, PULAR, DASH e ATIRAR.

## Restrições de design
Apenas Pistola Crono foi prototipada. A bíblia expandida define Tríplice Prisma e Laser Nexo como propostas e exige justificativa de progressão/contrato antes da implementação. Nenhum valor é balanceamento final.

## Testes
Vitest cobre clock, input, player, AABB, saúde, Pistola Crono, projéteis e patrulheiro. Teste visual/browser e Android físico permanecem gates separados.


## Dados de fase
A área de teste é definida em `cybercore-prototype.js`, validada por `phase-schema.js` e registrada por `phase-registry.js`. O ID e o tipo `prototype` impedem confundi-la com a fase canônica W1-P1. O registry retorna definições congeladas e rejeita IDs duplicados.


## Checkpoints e respawn
A definição da área de teste inclui um checkpoint de protótipo. CheckpointManager ativa o ponto ao detectar overlap com BOLT, fornece spawn de respawn para a ação de retry e pode ser reiniciado ao reiniciar a área. O checkpoint ativo é integrado ao CampaignProgress/SaveSystem e pode ser restaurado no load quando o backend persiste; a conclusão da fase limpa o checkpoint ativo. A validação real em browser/WebView ainda está pendente.


## Double jump
O blueprint aprovado W1-L1 especifica explicitamente pulo duplo. O controlador implementa exatamente um salto aéreo adicional, preservado após o salto do chão e restaurado ao aterrissar. Não foram inferidos wall-jump ou saltos aéreos adicionais. Tuning permanece provisório.


## W1-L1 blockout e morte por queda
O runtime carrega `W1-L1` a partir de `w1-l1-blockout.js`, com quatro segmentos, pequenas lacunas, seção vertical curta, um inimigo patrulheiro genérico em posição opcional e checkpoint no abrigo. Geometria, IDs de checkpoint e parâmetros do inimigo são provisórios. Queda abaixo de `deathY` força derrota; retry usa o último checkpoint em memória. O gatilho de sinal de NEXO e a interação one-shot placeholder estão implementados; a ativação do abrigo conclui W1-L1. Diálogo/cutscene, conteúdo final da interação, segredo diagnóstico e validação visual permanecem pendentes. Este estado é blockout, não validação final da fase.


## Gatilho narrativo de NEXO
W1-L1 contém um trigger one-shot para o evento `nexo-fragmented-signal`. O NarrativeTriggerSystem detecta overlap, registra o ID como disparado e atualiza o status com “Sinal fragmentado de NEXO detectado.” O renderer indica visualmente o trigger antes do disparo. O evento é persistido como flag de campanha e restaurado como já disparado ao carregar o save. Isso implementa somente o evento: diálogo, retrato, voz, cutscene e sequência completa de orientação continuam pendentes.


## Tutorial e interação W1-L1
TutorialSystem exibe cinco prompts progressivos a partir de triggerX: movimento, interação, salto, altura variável e pulo duplo. InteractionSystem recebe a ação `interact` (E no teclado e botão touch), detecta overlap e dispara uma vez a âncora genérica marcada `canonical:false`. A âncora one-shot tem flag persistente e é restaurada como usada ao carregar o save. Objeto definitivo, resultado, texto narrativo e recompensa continuam placeholders pendentes.


## Gerenciamento de fase
PhaseRegistry valida e congela definições. PhaseManager seleciona fase registrada, aplica gate de desbloqueio e expõe a ordem de campanha sem fases de QA. Para transições com recursos, `transitionTo()` prepara o destino antes de substituir a fase ativa, preserva a fase anterior se a preparação falhar, descarta recursos de pedidos cancelados/superados e libera recursos anteriores após commit. `preparePhase` e `disposePhase` são injetados; o manager não depende de APIs de imagem/áudio. O bootstrap atual usa `activate('W1-L1')`; loader de assets e transição visual ainda não estão conectados.


## Diálogo inicial de NEXO
O trigger de sinal de W1-L1 inicia `DialogueSystem` com a fala aprovada de NEXO. O overlay pausa o gameplay; o avanço ocorre por ação lógica `interact` (incluindo botão touch) ou botão CONTINUAR. PULAR conclui o mesmo evento e grava a mesma flag narrativa. A flag só é persistida após concluir/pular, permitindo replay se o app fechar antes. Retrato, voz, cutscene e o tutorial de robô mensageiro permanecem pendentes.


## Editor de controles touch
`TouchControlLayout` mantém posições normalizadas por ação, escala e opacidade em um schema independente da campanha. O menu oferece edição por arraste, sliders de tamanho/opacidade, restaurar padrão, salvar e voltar sem salvar. A leitura é tolerante a JSON corrompido/versão desconhecida e cai para defaults; falha de escrita é comunicada sem afirmar persistência. Durante a edição, BrowserInput é desativado e limpo para impedir input de gameplay fantasma. O layout atual reposiciona botões discretos; joystick analógico e knob não fazem parte desta entrega.


## Input multi-origem
InputState mantém referências por origem (tecla física, ponteiro e joystick) para cada ação. Uma ação só deixa de estar held quando todas as origens que a pressionaram liberarem. Isso evita que soltar o joystick cancele uma tecla ainda pressionada, ou que um pointerup libere outro dedo ainda segurando o mesmo botão. Press edge é emitido apenas na transição global de não pressionado para pressionado.


O editor também calcula limites dinâmicos a partir do tamanho real de cada controle e do viewport lógico do stage; o centro do alvo é limitado para manter o controle dentro da área visível ao redimensionar ou arrastar em telas pequenas.


## Cosméticos e paletas de Bolt
O catálogo contém nove IDs estáveis: uma paleta padrão, sete paletas associadas aos fragmentos dos mundos e uma paleta pós-jogo condicionada à derrota do Arquiteto. `CosmeticSystem` lê e atualiza `unlocked_cosmetics`/`selected_cosmetic` dentro de CampaignProgress; seleção é persistida no mesmo root state da campanha. O CanvasRenderer consome a paleta selecionada ao desenhar o player. Os nomes e cores são placeholders de produção; não substituem sprites/skins finais. Os IDs de fragmento são chaves técnicas estáveis e devem ser alinhados ao sistema definitivo de coleta.


## Áudio HTML5
`AudioSystem` cria AudioContext somente após gesto do usuário, conecta oscilador/envelope a ganhos master e SFX, aplica presets procedurais para UI, salto, dash, disparo, dano, derrota, checkpoint, diálogo e conclusão. Preferências de áudio usam chave LocalStorage própria, separadas do save de campanha. Ao ocultar o documento, o contexto é suspenso; o próximo gesto tenta desbloqueá-lo novamente. Não há trilha musical, samples gravados ou assets de áudio nesta etapa; os tons são placeholders de gameplay e precisam de direção sonora final.


## Capacitor — spike de validação, não adoção
O repositório ainda não declara Capacitor em `package.json` nem mantém `android/`. Foi adicionado um `capacitor.config.json` candidato e um workflow isolado que instala temporariamente `@capacitor/core`, `@capacitor/cli` e `@capacitor/android` 8.6.3, gera o projeto Android em CI, sincroniza `dist`, aplica orientação paisagem e tenta compilar APK debug. O workflow não altera package.json/package-lock nem commita o projeto nativo. Só após build verde, revisão do appId e teste em aparelho real deve-se adotar a integração e versionar `android/`.
