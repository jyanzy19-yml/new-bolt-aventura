# BOLT · AVENTURA — ADENDO DE ATUALIZAÇÃO TECNOLÓGICA E OPERACIONAL
## Versão 1.1 — Stack HTML5 / JavaScript / Canvas 2D

**Finalidade:** atualizar a diretiva técnica aplicável ao dossiê original sem apagar ou falsificar seu histórico.  
**Decisão atual do usuário:** o jogo deve ser criado em HTML5, CSS3, JavaScript e Canvas 2D.  
**Ambiente de implementação:** ambiente próprio do Gemini; não há dependência de acesso ao GitHub do usuário.

---

## 1. O que este adendo altera

O dossiê original `BOLT-AVENTURA-DOSSIE-MESTRE-CONTEXTO(2)(1).md` registra uma versão anterior do projeto baseada em Godot 4.7.2/GDScript e descreve um repositório GitHub, cenas `.tscn`, scripts `.gd`, workflows e um snapshot de implementação. Esse registro deve permanecer preservado como histórico documental.

Para a tarefa atual, o usuário determinou expressamente uma nova implementação em HTML5. Assim:

- **Stack obrigatória atual:** HTML5, CSS3, JavaScript moderno e HTML5 Canvas 2D.
- **Módulos:** JavaScript ES Modules.
- **Áudio:** Web Audio API, com fallback e gerenciamento de recursos.
- **Persistência web:** IndexedDB ou LocalStorage, com versionamento, validação e recuperação.
- **Ferramentas:** Vite ou ferramenta equivalente pode ser usada para desenvolvimento/build; não é uma engine e não deve assumir o papel do runtime do jogo.
- **Empacotamento Android:** avaliar Capacitor ou solução equivalente compatível com WebView, somente se disponível e necessário para gerar pacote Android.
- **Não utilizar:** Godot, GDScript, Unity, Unreal, Phaser, Pixi ou outra engine/framework de jogo como substituto do Canvas 2D. Bibliotecas utilitárias pequenas podem ser justificadas, mas o runtime e a renderização principal devem permanecer próprios em JavaScript + Canvas 2D.

A escolha HTML5 é uma atualização explícita de tecnologia. Não deve ser apresentada como se já estivesse no dossiê original ou como se o repositório antigo já contivesse uma versão HTML5.

## 2. O que permanece válido no dossiê original

Permanecem como referência de produto, salvo instrução mais recente em contrário:

- identidade e premissa do BOLT · AVENTURA;
- personagens, mundo narrativo e canon;
- campanha de sete mundos e 42 fases;
- seis fases por mundo;
- guardião/chefe na sexta fase de cada mundo;
- sete fragmentos e progressão da campanha;
- requisitos de level design e boss design;
- movimento, salto, pulo duplo, coyote time e jump buffer;
- **Dash, cuja aprovação está explicitamente registrada na seção 4.3 do dossiê original e no ADR-001-DASH**;
- combate e arsenal conforme as especificações de gameplay;
- inimigos com arquétipos funcionalmente distintos;
- checkpoints, salvamento e progressão;
- tutorial, NPCs, diálogos, menus, HUD, cutscenes e créditos;
- Android em paisagem, touch prioritário e multitouch;
- requisitos de safe area, lifecycle, carregamento e transições;
- metas de performance para dispositivos Android modestos;
- disciplina de QA, evidências e distinção entre implementado e validado.

Não remover uma mecânica aprovada apenas porque a implementação anterior usava outra tecnologia.

## 3. Estado do repositório antigo: não presumir disponibilidade

O snapshot de 26/11/2026 no dossiê descreve uma base Godot parcial, com cenas e scripts, blockouts W1-L1/W1-L2, sistemas iniciais e validações históricas. Esse snapshot não é o código-fonte da nova implementação HTML5.

O Gemini:

- não deve afirmar que abriu ou inspecionou o repositório;
- não deve presumir que possui arquivos `.gd`, `.tscn`, assets ou testes antigos;
- não deve tentar executar Godot;
- não deve copiar caminhos antigos como se fossem a estrutura atual;
- pode usar o snapshot apenas como histórico de escopo e maturidade, identificando claramente o que ainda precisa ser reimplementado;
- deve criar uma base HTML5 própria e funcional no seu ambiente.

Nenhuma funcionalidade do jogo deve ser classificada como implementada na nova base até existir código HTML5 correspondente e evidência de execução.

## 4. Arquitetura HTML5 recomendada

A estrutura deve ser modular, mas sem fragmentação excessiva. Uma base possível:

```text
bolt-aventura/
├── index.html
├── package.json
├── vite.config.js                 # se Vite for adotado
├── README.md
├── src/
│   ├── main.js                    # bootstrap
│   ├── core/
│   │   ├── Game.js
│   │   ├── GameLoop.js
│   │   ├── StateMachine.js
│   │   ├── EventBus.js
│   │   ├── AssetManager.js
│   │   ├── SceneManager.js
│   │   ├── SaveManager.js
│   │   └── PerformanceMonitor.js
│   ├── rendering/
│   │   ├── CanvasRenderer.js
│   │   ├── Camera2D.js
│   │   ├── Viewport.js
│   │   ├── Sprite.js
│   │   ├── AnimationController.js
│   │   ├── Parallax.js
│   │   └── Effects.js
│   ├── input/
│   │   ├── InputManager.js
│   │   ├── TouchManager.js
│   │   ├── VirtualControls.js
│   │   └── InputBuffer.js
│   ├── entities/
│   │   ├── player/
│   │   ├── enemies/
│   │   ├── bosses/
│   │   ├── projectiles/
│   │   ├── npcs/
│   │   └── interactables/
│   ├── gameplay/
│   │   ├── physics/
│   │   ├── combat/
│   │   ├── abilities/
│   │   ├── collectibles/
│   │   ├── checkpoints/
│   │   └── progression/
│   ├── levels/
│   │   ├── LevelLoader.js
│   │   ├── LevelSchema.js
│   │   ├── worlds/
│   │   └── data/
│   ├── ui/
│   │   ├── screens/
│   │   ├── hud/
│   │   ├── menus/
│   │   └── components/
│   ├── audio/
│   │   ├── AudioManager.js
│   │   └── audio-manifest.js
│   ├── narrative/
│   │   ├── DialogueManager.js
│   │   ├── CutsceneManager.js
│   │   └── NarrativeFlags.js
│   └── config/
│       ├── game-config.js
│       └── balance-config.js
├── assets/
│   ├── sprites/
│   ├── backgrounds/
│   ├── tiles/
│   ├── ui/
│   ├── audio/
│   └── fonts/
├── data/
│   ├── campaign/
│   ├── enemies/
│   ├── bosses/
│   ├── items/
│   └── dialogue/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── smoke/
├── scripts/
│   ├── build-android.*
│   └── validation.*
└── docs/
    ├── architecture.md
    ├── gameplay.md
    ├── level-catalog.md
    ├── qa-matrix.md
    └── production-status.md
```

A estrutura acima é uma referência, não uma obrigação de criar dezenas de arquivos vazios. Crie módulos reais quando houver responsabilidade concreta. Evite um `game.js` monolítico e evite microarquivos artificiais.

## 5. Contratos técnicos obrigatórios

### 5.1 Game loop

- Usar `requestAnimationFrame`.
- Separar atualização lógica e renderização.
- Usar timestep fixo para física, com accumulator e limite de catch-up.
- Evitar espiral da morte após frames longos.
- Limitar `deltaTime` de retomada após suspensão.
- Renderizar interpolado quando apropriado.
- Não depender de FPS variável para física determinística.

### 5.2 Canvas e viewport

- Canvas com resolução lógica controlada e escalonamento para a viewport.
- Preservar proporção e enquadramento em diferentes telas.
- Usar `devicePixelRatio` com limite configurável para evitar backing store excessivo.
- Recalcular layout em resize/orientação sem alterar hitboxes de forma inesperada.
- Manter HUD e controles em camadas separadas do mundo.
- Aplicar safe areas CSS com `env(safe-area-inset-*)` quando o container permitir.
- A política de imersão e barras do sistema deve ser tratada como requisito de wrapper Android; não prometer ocultação total em todo aparelho/navegador.

### 5.3 Input touch/multitouch

- Usar Pointer Events com `pointerId`.
- Suportar movimento + salto + Dash simultaneamente.
- Implementar captura/liberação de ponteiros e cancelamento.
- Tratar `pointercancel`, `lostpointercapture`, `visibilitychange`, `blur`, `pagehide` e retomada.
- Limpar estados presos ao perder foco ou trocar de fase.
- Manter buffer de ações críticas para pequenos atrasos.
- Não usar um único booleano global para múltiplos dedos.
- Usar `touch-action: none` apenas na área de jogo/controles, sem bloquear desnecessariamente o restante da página.
- Hit areas devem ser generosas e independentes do tamanho visual do ícone.

### 5.4 Física e movimento

- Colisões AABB ou solução própria consistente para plataformas 2D.
- Separar velocidade, aceleração, gravidade e resolução de colisão.
- Evitar tunneling em velocidades altas por meio de substeps ou swept collision onde necessário.
- Implementar chão, teto, paredes, plataformas unidirecionais e plataformas móveis de modo previsível.
- Implementar corrida, salto, pulo duplo, coyote time, jump buffer e variável de altura conforme tuning definido.
- Preservar Dash aprovado e implementar seu contrato de entrada, duração, velocidade, cooldown/recarga e interação com colisões conforme os documentos de gameplay/ADR; não inventar tuning final sem especificação.
- Não adicionar habilidades não aprovadas.

### 5.5 Persistência

- Criar schema versionado.
- Validar tipos e conteúdo na leitura.
- Tratar JSON corrompido e dados incompletos.
- Usar escrita atômica lógica quando possível e backup/recuperação.
- Persistir IDs estáveis, nunca nomes de exibição como chaves primárias.
- Separar dados de campanha, configurações e estado transitório.
- Não gravar a cada frame.

### 5.6 Asset loading

- Manifesto explícito de assets.
- Pré-carregamento de recursos essenciais.
- Loading real baseado em progresso real.
- Não inventar percentuais.
- Evitar carregar todos os assets de todos os mundos simultaneamente.
- Liberar referências de fases anteriores.
- Tratar falhas de carregamento sem tela preta ou softlock.

### 5.7 Áudio

- Gerenciador central de música e SFX.
- Respeitar políticas de autoplay do navegador/WebView; iniciar áudio após gesto válido.
- Controle de volume, mute e transições.
- Evitar criar AudioNodes por frame.
- Desconectar e liberar recursos quando apropriado.

## 6. Mecânicas aprovadas e limites

- Movimento lateral responsivo.
- Salto e pulo duplo.
- Coyote time e jump buffer.
- Dash: aprovado no dossiê original; preservar.
- Combate com armas conforme a bíblia de gameplay.
- Arsenal de três armas descrito no contexto do projeto: Pistola, Tríplice e Laser. Consultar especificação de gameplay para tuning e comportamento definitivo.
- Progressão, checkpoints, colecionáveis e interações conforme escopo aprovado.

Não remover sistemas aprovados por conveniência técnica. Não acrescentar voo, parry, wall jump, stomp jump ou outras habilidades sem aprovação explícita e fonte documental.

## 7. Android e distribuição

A experiência principal é Android landscape. Uma versão web de desenvolvimento pode ser usada para testar rapidamente, mas não substitui a entrega Android.

- Avaliar empacotamento via Capacitor ou mecanismo equivalente.
- Confirmar compatibilidade de APIs e versões disponíveis no ambiente.
- Implementar ciclo de vida, pausa, retomada e persistência.
- Verificar orientação landscape e viewport.
- Verificar safe areas e barras do sistema em WebView.
- Configurar ícone, nome, splash e permissões mínimas.
- Gerar APK debug quando toolchain disponível.
- Gerar AAB/release somente quando signing/configuração estiverem disponíveis e autorizados.
- Não inventar keystore, credenciais ou assinatura.
- Não afirmar instalação ou teste físico sem evidência de aparelho real.

## 8. Política de assets e autoria

Use assets originais produzidos no ambiente, formas Canvas, SVGs próprios, sprites originais ou recursos com licença compatível. Não copiar sprites, música, personagens, logos ou materiais protegidos de outros jogos. Mantenha manifesto de origem/licença. Placeholders devem ser identificados e não podem ser chamados de arte final.

Se houver ferramentas de geração visual, use-as para produzir assets consistentes e depois integre-os ao projeto; não entregue apenas imagens soltas.

## 9. Critérios de aceitação da nova base

Uma funcionalidade só pode ser marcada como implementada quando estiver conectada ao fluxo do jogo. Só pode ser marcada como validada quando houver evidência de teste.

Classificações obrigatórias:
- planejado;
- em implementação;
- implementado;
- testado automaticamente;
- validado manualmente em navegador;
- validado em Android empacotado;
- validado em dispositivo físico;
- bloqueado;
- provisório.

O snapshot Godot antigo nunca pode ser usado como evidência de que a implementação HTML5 está pronta.

---

## 10. Declaração de atualização

Este adendo não reescreve a história do repositório nem afirma que a migração já foi executada. Ele registra a decisão atual de construir uma nova implementação do BOLT · AVENTURA em HTML5/JavaScript/Canvas 2D no ambiente próprio do Gemini, preservando o canon e os requisitos de produto do dossiê original.
