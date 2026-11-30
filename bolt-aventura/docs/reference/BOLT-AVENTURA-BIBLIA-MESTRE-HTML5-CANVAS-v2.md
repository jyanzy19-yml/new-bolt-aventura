# BOLT · AVENTURA
# DOSSIÊ MESTRE DE CONTEXTO, BÍBLIA TÉCNICA E ENGENHARIA DE PRODUÇÃO
## Documento de referência integral para continuidade do desenvolvimento por agentes de engenharia de jogos 2D

**Identificador:** BOLT-MASTER-CONTEXT  
**Versão documental:** 2.0 — atualização de plataforma e arquitetura  
**Data de consolidação:** 28 de novembro de 2026  
**Projeto:** BOLT · AVENTURA  
**Repositório de referência:** `jyanzy19-yml/new-bolt-aventura`  
**URL:** https://github.com/jyanzy19-yml/new-bolt-aventura  
**Tecnologia:** HTML5 + CSS3 + JavaScript
**Renderização:** Canvas 2D
**Engine de jogos:** nenhuma  
**Linguagem:** JavaScript  
**Gênero:** plataforma, ação e aventura 2D  
**Plataforma de produto:** aplicação HTML5 mobile-first; empacotamento Android opcional  
**Orientação:** paisagem (landscape)  
**Público deste documento:** engenheiros de gameplay, arquitetos de software, technical designers, level designers, artistas técnicos, especialistas em UX, QA engineers, engenheiros de performance mobile e agentes de desenvolvimento.

---

# 0. PROPÓSITO, ESCOPO E REGIME DE AUTORIDADE

Este documento constitui uma camada de contexto consolidado para orientar a compreensão, análise, manutenção e evolução de BOLT · AVENTURA. Seu propósito é reduzir perda de contexto entre sessões, impedir regressões arquiteturais, preservar decisões aprovadas e fornecer a um agente de desenvolvimento uma visão sistêmica do produto e do repositório.

Este documento não substitui os arquivos especializados do GitHub. Ele funciona como um mapa de alto nível, um dossiê de continuidade e um índice técnico interpretativo. Quando houver diferença entre este documento e o estado real do repositório, prevalecem o estado verificável do código, os registros de decisão aprovados e a hierarquia estabelecida em `MASTER_DIRECTIVE.md`.

O projeto deve ser tratado como um produto de software interativo de longo prazo, não como um protótipo descartável. A missão é entregar uma aventura 2D completa, coesa, jogável, tecnicamente sustentável em HTML5/Canvas 2D e utilizável em Android.

## 0.0. Atualização tecnológica normativa — 28/11/2026

A partir desta versão, a stack oficial de implementação está definida como **HTML5 + CSS3 + JavaScript + Canvas 2D**, sem engine de jogos. Todas as instruções anteriores deste documento que mandavam preservar Godot 4.7.2, GDScript, `project.godot`, cenas `.tscn`, scripts `.gd`, export presets Godot ou workflows específicos dessa engine estão **revogadas para o desenvolvimento vigente**. Elas permanecem apenas como histórico de uma etapa anterior do projeto.

O termo “HTML” neste documento significa aplicação web construída com HTML5, CSS3 e JavaScript; não significa concentrar o jogo inteiro em marcação HTML estática. A lógica deve ser JavaScript modular e o mundo do jogo deve ser renderizado prioritariamente em Canvas 2D. Vite pode ser usado como ferramenta de build, mas não é engine. PWA e Capacitor são opções de distribuição, não engines.

Esta atualização altera a tecnologia e a arquitetura de implementação, não o canon narrativo, os mundos, a campanha, as mecânicas aprovadas ou os requisitos de qualidade. O Dash continua aprovado e deve ser preservado.

## 0.1. Princípio de evidência

Toda informação relevante deve ser classificada em uma das seguintes categorias:

- **CANON APROVADO:** informação narrativa, criativa ou de produto confirmada pelo usuário ou registrada como decisão aprovada.
- **REQUISITO:** obrigação técnica, de experiência, plataforma, qualidade ou produção.
- **IMPLEMENTADO:** comportamento ou estrutura existente no projeto executável, confirmado por inspeção de cenas, scripts, configurações ou recursos.
- **VALIDADO:** comportamento aprovado por teste reproduzível, com ambiente, versão, execução e resultado documentados.
- **PROPOSTA:** alternativa criativa ou técnica ainda não aprovada como canon.
- **PROVISÓRIO:** conteúdo implementado para viabilizar desenvolvimento, mas sujeito a revisão de balanceamento, apresentação ou conteúdo.
- **A DEFINIR:** lacuna que não deve ser preenchida por suposição quando a decisão alterar canon, arquitetura, escopo ou experiência aprovada.
- **PENDENTE:** trabalho reconhecido que ainda não foi concluído.
- **DESCARTADO:** decisão ou proposta rejeitada; não reintroduzir sem autorização.

É proibido transformar a presença de um arquivo em prova de funcionalidade. Uma cena pode existir sem estar integrada ao fluxo principal; um script pode existir sem ser instanciado; um teste estrutural pode passar sem comprovar qualidade visual; uma exportação de APK pode ocorrer sem que o aplicativo tenha sido instalado em aparelho físico.

## 0.2. Hierarquia de autoridade

Em caso de conflito, aplicar a seguinte ordem:

1. Instrução explícita mais recente do usuário para a tarefa atual.
2. Decisões aprovadas e registradas em `docs/decisions/` e ADRs.
3. Canon consolidado nas bíblias de `docs/game-design/`.
4. Requisitos e contratos técnicos aprovados em `docs/technical/`.
5. `MASTER_DIRECTIVE.md`, `CLAUDE.md`, `AGENTS.md` e diretivas operacionais.
6. Roadmap, tracker, QA e documentos de produção.
7. Propostas, skills, exemplos externos e recomendações de agentes.

Nenhum agente consultivo, skill, arquivo importado, biblioteca externa ou sugestão automática tem autoridade para substituir uma decisão do usuário.

## 0.3. Fontes de verdade do repositório

O agente deve consultar os arquivos originais antes de executar tarefas substanciais:

- `MASTER_DIRECTIVE.md`: missão, hierarquia, fontes de verdade e regras de execução.
- `CLAUDE.md`: orientação operacional para Claude Code e agentes compatíveis.
- `AGENTS.md`: instruções gerais de agentes, segurança, workflow e continuidade.
- `docs/README.md`: índice documental.
- `docs/decisions/`: decisões arquiteturais e de produto.
- `docs/game-design/`: bíblias de game design.
- `docs/technical/`: especificações técnicas.
- `docs/production/`: roadmap, status, continuidade, tracker, gates e colaboração.
- `docs/qa/`: matriz de testes e critérios de validação.
- `.claude/skills/`: skills especializadas.
- `.claude/agents/`: revisores consultivos read-only.
- `.claude/commands/`: comandos operacionais.

A leitura deste dossiê nunca elimina a obrigação de consultar a documentação específica da tarefa.

---

# 1. IDENTIDADE E VISÃO DO PRODUTO

## 1.1. Identidade

**BOLT · AVENTURA** é um jogo original 2D de plataforma, ação e aventura, concebido para uma experiência mobile Android em orientação paisagem. O produto combina exploração lateral, movimentação de precisão, combate, progressão por mundos, narrativa de ficção científica, personagens robóticos, desafios ambientais, encontros com chefes e uma estrutura de campanha de longa duração.

A direção tecnológica vigente é HTML5, CSS3, JavaScript e Canvas 2D, sem utilização de engine de jogos. Este dossiê passa a orientar a construção e evolução dessa implementação web/mobile. Registros históricos sobre uma fundação anterior em Godot descrevem um estado legado e não constituem instruções técnicas vigentes. A implementação HTML deve ser criada e organizada como projeto próprio, sem presumir que cenas, scripts ou recursos de uma engine estejam disponíveis.

## 1.2. Objetivo final

Entregar uma experiência completa com:

- campanha narrativa fechada;
- sete mundos distintos;
- 42 fases planejadas, seis por mundo;
- cinco fases de progressão/exploração e uma sexta fase de guardião/fragmento/transição por mundo, conforme o blueprint aprovado;
- inimigos com arquétipos e comportamentos relevantes;
- NPCs funcionais;
- chefes com padrões legíveis, fases e contra-jogo;
- movimentação precisa e consistente;
- Dash preservado como mecânica aprovada;
- combate e arsenal conforme as especificações;
- tutorial integrado ao gameplay;
- cutscenes, diálogos e eventos narrativos;
- checkpoints e progressão persistente;
- menus, HUD, configurações, pausa, vitória, derrota e créditos;
- áudio, música, feedback visual e identidade artística;
- suporte robusto a touch e multitouch;
- carregamento e transições confiáveis;
- exportação Android, instalação e validação em dispositivos reais.

A meta de produção não é apenas obter um APK. O APK deve conter uma campanha funcional, com conteúdo suficiente, qualidade visual consistente, controles confiáveis e sistemas integrados.

## 1.3. Plataforma e restrições

- Plataforma primária: navegador Android moderno, em orientação paisagem.
- Aplicação web mobile-first construída em HTML5, CSS3 e JavaScript.
- Renderização principal do gameplay: Canvas 2D.
- Empacotamento Android por PWA/Capacitor pode ser avaliado, mas não é requisito para iniciar o desenvolvimento.
- Não utilizar engine de jogos.
- Orientação: paisagem.
- Entrada: touch prioritário, com suporte a teclado apenas como conveniência de desenvolvimento quando aplicável.
- Hardware de referência: Android com aproximadamente 4 GB de RAM e MediaTek Helio G99 ou inferior.
- Meta de desempenho: estabilidade próxima de 60 FPS quando o dispositivo, a temperatura, a cena e a carga permitirem.
- Não prometer 60 FPS universal.
- Preservar qualidade visual, física, resposta dos controles e conteúdo durante otimizações, salvo decisão específica.

## 1.4. Pilares de experiência

1. **Controle responsivo:** o jogador deve confiar na resposta de movimento, salto, Dash e ações essenciais.
2. **Legibilidade:** perigos, inimigos, projéteis, plataformas e telegraphs devem ser compreensíveis.
3. **Progressão significativa:** cada mundo deve introduzir, combinar e aprofundar vocabulário de gameplay.
4. **Identidade por mundo:** cenário, paleta, áudio, arquitetura, inimigos, obstáculos e ritmo não podem ser meras trocas cosméticas.
5. **Integração narrativa:** a história deve avançar por eventos, ambientes, personagens e consequências.
6. **Qualidade mobile:** HUD, touch targets, multitouch, safe areas, lifecycle e performance devem ser tratados como requisitos centrais.
7. **Confiabilidade:** checkpoints, salvamento, carregamento e retomada devem proteger o progresso.
8. **Produção rastreável:** cada requisito deve ter implementação, teste e estado explícitos.

---

# 2. UNIVERSO NARRATIVO E CANON

## 2.1. Premissa central aprovada

A história acompanha BOLT, um robô que desperta em um mundo destruído. Nesse cenário, ele encontra uma máquina temporal chamada NEXO, que se une a ele. A partir dessa união, BOLT passa a atravessar diferentes eras e mundos para recuperar sete fragmentos associados ao equilíbrio dos universos.

A campanha está ligada ao Grande Colapso, ao Núcleo da Eternidade, à união entre BOLT e NEXO e ao mistério dos fragmentos. A recuperação dos sete fragmentos é necessária para restaurar o equilíbrio entre os universos.

O antagonista central registrado nas bíblias é o Arquiteto. A natureza completa de sua participação, motivações, revelações e caracterização deve ser obtida diretamente das fontes narrativas aprovadas, sem improvisação apresentada como canon.

## 2.2. Elementos narrativos que devem permanecer coerentes

- BOLT é o protagonista robótico.
- NEXO é a máquina temporal que se une a BOLT.
- O Grande Colapso é um evento central da história.
- O Núcleo da Eternidade está relacionado à estrutura temporal/cósmica da narrativa.
- Existem sete mundos.
- Existem sete fragmentos ligados ao equilíbrio dos universos.
- Cada mundo culmina em um encontro de guardião/chefe associado à progressão do fragmento.
- O Arquiteto integra o núcleo da mitologia narrativa.
- A campanha deve ter início, desenvolvimento, clímax e conclusão.

Não inventar nomes próprios de guardiões quando as fontes aprovadas usam títulos descritivos. Não criar revelações, relações, diálogos definitivos ou motivações como se já estivessem aprovados quando os documentos mantêm esses pontos como pendentes.

## 2.3. Tratamento de lacunas narrativas

O projeto distingue canon de conteúdo provisório. Lacunas secundárias podem receber propostas temporárias, desde que identificadas como provisórias e isoladas para revisão. Lacunas que alterem o significado do Grande Colapso, a identidade de BOLT/NEXO, a ordem dos mundos, a natureza dos fragmentos ou o desfecho exigem consulta à fonte aprovada e, se necessário, decisão do usuário.

A narrativa deve ser implementável. Diálogos, cutscenes, flags, eventos, objetivos e consequências precisam ter contratos de dados e comportamento definidos. Não construir uma história apenas em texto desconectado do jogo.

## 2.4. Estrutura narrativa e progressão

A sequência macro deve respeitar a Bíblia dos Mundos e o blueprint de 42 fases. O fluxo geral envolve:

1. apresentação do colapso e do estado do universo;
2. despertar de BOLT;
3. descoberta e união com NEXO;
4. tutorial contextualizado;
5. entrada na campanha;
6. exploração progressiva dos sete mundos;
7. aquisição dos fragmentos;
8. revelações e escalada dramática;
9. confronto de clímax;
10. resolução e conclusão.

Os detalhes de cada ato, cena e mundo devem ser lidos em:
- `docs/game-design/01-narrative-bible.md`;
- `docs/game-design/02-world-bible.md`;
- `docs/game-design/03-character-bible.md`;
- `docs/game-design/EXPANDED-NARRATIVE-DOSSIER.md`;
- `docs/game-design/EXPANDED-42-LEVEL-CAMPAIGN-BLUEPRINT.md`.

## 2.5. Cutscenes, diálogos e NPCs

Cutscenes devem ter função dramática ou contextual clara. Devem ser puláveis e, quando apropriado, revisáveis. A abertura já possui um storyboard funcional de quatro páginas registrado no histórico de produção, mas isso não deve ser confundido com uma cinemática final animada.

NPCs precisam ter finalidade de gameplay, narrativa ou orientação. Um NPC não deve ser considerado funcional apenas por possuir sprite ou caixa de diálogo. A implementação pode exigir:
- identificação estável;
- área de interação;
- estados de disponibilidade;
- diálogos e ramificações;
- flags narrativas;
- condições de progressão;
- resposta visual/sonora;
- persistência de eventos quando necessária.

O robô mensageiro usado no tutorial foi descrito como provisório; não inferir que sua personalidade, nome ou história estejam canonizados.

---

# 3. CAMPANHA, MUNDOS E LEVEL DESIGN

## 3.1. Escala de campanha

O escopo macro aprovado é de sete mundos e 42 fases. A estrutura de produção prevê seis fases por mundo, com progressão/exploração nas primeiras cinco e encontro culminante de guardião/fragmento na sexta, conforme o blueprint.

Meta mínima documentada: cinco arquétipos de inimigo significativamente distintos por mundo. Essa meta não deve ser atendida por simples alteração de cor ou valores numéricos. Arquétipos devem diferir em comportamento, papel de combate, leitura, mobilidade, alcance, vulnerabilidades ou interação com o espaço.

## 3.2. Identidade de mundo

Cada mundo deve ter:
- identidade visual própria;
- paleta e iluminação coerentes;
- arquitetura ambiental específica;
- vocabulário de plataformas e obstáculos;
- hazards e interações;
- ritmo e curva de dificuldade;
- identidade sonora;
- inimigos e encontros adequados;
- NPCs ou elementos narrativos quando previstos;
- segredos e recompensas;
- chefe/guardião com linguagem própria;
- conexão narrativa com o fragmento correspondente.

Não produzir sete mundos que sejam o mesmo conjunto de plataformas com paletas diferentes.

## 3.3. Padrão de construção de fase

Cada fase deve ser documentada por uma matriz rastreável contendo, no mínimo:

- `world_id`;
- `level_id`;
- função narrativa;
- objetivo primário;
- objetivos secundários;
- mecânicas introduzidas;
- mecânicas combinadas;
- inimigos e arquétipos;
- hazards;
- checkpoints;
- itens e segredos;
- eventos e flags;
- assets necessários;
- áudio e música;
- curva de dificuldade;
- critérios de conclusão;
- critérios de QA;
- dependências;
- estado de produção.

A fase deve possuir fluxo espacial, ritmo, leitura e variação. O jogador precisa aprender, experimentar, dominar e combinar mecânicas. O level design deve evitar dificuldade baseada apenas em punição, surpresa injusta ou precisão incompatível com touch.

## 3.4. Boss design

Cada chefe deve apresentar:
- identidade temática vinculada ao mundo;
- arena e composição espacial próprias;
- telegraphs legíveis;
- padrões distinguíveis;
- janelas de contra-ataque;
- fases ou escalada de comportamento;
- feedback de dano;
- critérios de vitória;
- recompensa narrativa/de progressão;
- transição pós-encontro;
- testes de estados e regressão.

Não implementar chefes como inimigos com vida elevada e ataque repetitivo. A dificuldade deve emergir de leitura, posicionamento, timing, domínio de mecânicas e adaptação.

## 3.5. Conteúdo em blockout versus conteúdo final

W1-L1 e W1-L2 estão registrados como blockouts. Blockout é etapa legítima de produção para validar geometria, fluxo e mecânicas, mas não equivale a fase final. Os assets, áudio, composição, polimento, balanceamento, playtest e QA final permanecem gates separados.

O sandbox de movimento é uma ferramenta/cena de desenvolvimento, não uma das 42 fases da campanha.

---

# 4. PERSONAGEM, MOVIMENTO E GAMEPLAY

## 4.1. BOLT como entidade jogável

BOLT deve ser tratado como um sistema de gameplay composto por:
- estado de movimento;
- estado de combate;
- estado de dano/recuperação;
- animação e apresentação;
- entrada do jogador;
- colisões;
- interação com o mundo;
- progressão/habilidades;
- feedback de ações.

A implementação deve evitar que UI, persistência, câmera e lógica de campanha se tornem dependências internas do controlador do jogador sem necessidade.

## 4.2. Movimento

A fundação atual possui implementação parcial de:
- corrida/movimento horizontal;
- salto variável;
- pulo duplo provisório;
- coyote time;
- jump buffer;
- Dash;
- colisões e aterrissagem.

Os parâmetros atuais devem ser consultados nos scripts e recursos reais. Não assumir valores de tuning a partir de protótipos HTML antigos. A implementação vigente deve usar JavaScript e Canvas 2D; protótipos HTML antigos podem servir apenas como referência histórica, não como autoridade automática sobre parâmetros atuais.

## 4.3. Dash — decisão aprovada

Dash é uma mecânica aprovada e deve permanecer no jogo. A decisão está registrada em `docs/production/ADR-001-DASH.md`.

Regras:
- não remover Dash;
- não substituir sua implementação por uma versão genérica;
- preservar Input Map, controles e testes existentes;
- não retunar duração, velocidade, cooldown, alcance ou comportamento sem tarefa específica;
- qualquer alteração deve ser isolada, justificada e coberta por regressões;
- garantir que o controle touch continue confiável.

## 4.4. Combate

O estado de implementação documentado inclui uma base inicial de combate:
- componente reutilizável de vida/dano (`BoltHealth`);
- controlador de combate (`BoltCombat`);
- projétil `ChronoProjectile`;
- alvo de treinamento (`BoltTrainingTarget`);
- Pistola Crono básica;
- botão touch de tiro;
- lição de ataque no tutorial.

Parâmetros de cadência, dano, velocidade e alcance foram descritos como provisórios. O alvo estático é um alvo de treino, não um inimigo completo da campanha.

O escopo maior inclui armas, seleção, inimigos, IA, dano ao jogador, feedback, chefes e progressão de arsenal, conforme as bíblias. O documento de gameplay deve ser consultado antes de definir comportamento final.

## 4.5. Inimigos e IA

O inimigo-base de patrulha Cybercore é provisório. Não confundir a existência de um script/cena com um ecossistema de IA completo.

A arquitetura de IA deve permitir:
- estados explícitos;
- percepção e detecção;
- navegação/steering quando aplicável;
- telegraphs;
- ataque e recuperação;
- dano e morte;
- reação a colisões;
- variação de arquétipos;
- integração com level design;
- testes de transições e edge cases.

As skills de `game-ai`, `enemy-ai` e documentos relacionados podem servir de referência técnica, mas os contratos do projeto e a compatibilidade com navegadores mobile devem ser respeitados.

## 4.6. Feedback e game feel

O projeto precisa de feedback audiovisual coerente para:
- salto e aterrissagem;
- Dash;
- disparo;
- acerto;
- dano recebido;
- invulnerabilidade;
- coleta;
- checkpoint;
- interação;
- objetivo concluído;
- derrota/vitória;
- transição de fase.

Feedback não deve comprometer legibilidade, performance ou acessibilidade. Efeitos devem ter limites de emissão, duração e custo.

---

# 5. ANDROID, TOUCH, DISPLAY E UX

## 5.1. Android como plataforma prioritária

Toda decisão de UX, arquitetura, performance, input e release deve considerar primeiro a experiência HTML5 mobile em Android. O navegador mobile é ambiente de execução principal da versão web; o empacotamento Android é uma camada de distribuição opcional, não uma engine.

## 5.2. Orientação e apresentação

A orientação do jogo é paisagem. A política de barras do sistema, modo imersivo, fullscreen e safe areas está registrada em ADRs e documentos técnicos. Não alterar a política de status bar/navigation bar por preferência estética ou suposição.

A implementação web deve respeitar recortes, áreas seguras e regiões de gestos. A área útil de gameplay deve ser calculada com CSS env(safe-area-inset-*) quando disponível e validada no navegador/dispositivo real.

## 5.3. Touch e multitouch

Touch é sistema central, não acessório. A arquitetura deve considerar:
- identificadores de ponteiros;
- press/release;
- multitouch simultâneo;
- cancelamento de toque;
- reatribuição de índices;
- perda de foco;
- pausa e suspensão;
- retomada;
- troca de cena;
- limpeza de ações pendentes;
- prevenção de input preso ou fantasma.

Ações essenciais, especialmente movimento, salto e Dash, não podem perder eventos durante pequenos engasgos. O buffer de ações deve ser determinístico e coberto por testes.

O projeto possui `ActionBuffer`, `Actions`, `TouchButton` e `TouchControls`. O ciclo de vida Android recebeu correção para limpar edges pendentes em pausa, suspensão e perda de foco, integrada pela PR #39 segundo os registros consultados.

Testes sintéticos/headless são necessários, mas não substituem validação em aparelho físico.

## 5.4. HUD e UI

A UI deve ser desenhada para telas mobile em paisagem, com:
- alvos de toque dimensionados;
- hierarquia visual clara;
- leitura em diferentes densidades;
- safe area;
- estados de foco/pressionado/desabilitado;
- prevenção de sobreposição;
- feedback de ação;
- consistência entre telas;
- navegação funcional.

O HUD atual é parcial e contém controles e informações provisórias. Menus e telas precisam de comportamento real, não apenas aparência.

## 5.5. Lifecycle Android

O jogo deve sobreviver corretamente a:
- perda de foco;
- alternância de aplicativo;
- bloqueio/desbloqueio de tela;
- pausa;
- suspensão;
- retomada;
- interrupções do sistema;
- mudança de orientação quando aplicável;
- encerramento inesperado.

A validação headless pode simular notificações, mas não comprova o comportamento integral do sistema operacional em dispositivo real.

---

# 6. ARQUITETURA TÉCNICA E ORGANIZAÇÃO DO PROJETO

## 6.1. Stack obrigatória e não negociável

- HTML5 para estrutura e carregamento da aplicação.
- CSS3 para layout, interface DOM, responsividade e apresentação fora do canvas.
- JavaScript moderno (ES Modules) para lógica de jogo e sistemas.
- HTML5 Canvas 2D como renderizador principal do mundo e do gameplay.
- Web Audio API para áudio, com fallback e gestão explícita do ciclo de vida de áudio do navegador.
- LocalStorage para preferências pequenas e IndexedDB para saves/dados estruturados quando necessário.
- Vite ou ferramenta equivalente apenas como servidor de desenvolvimento, bundler e build; não é engine de jogo.
- Capacitor pode ser avaliado para empacotar a aplicação web em Android, sem transferir a lógica do jogo para uma engine.

É proibido usar Godot, Unity, Unreal Engine ou outra engine de jogos como base de implementação. Não usar GDScript, C#, Blueprints ou formatos de cena proprietários de engines. O jogo deve ser produzido com código web: HTML, CSS e JavaScript.

## 6.2. Princípios arquiteturais

- Canvas 2D é a superfície principal de renderização do gameplay.
- DOM/CSS deve ser reservado principalmente para shell da aplicação, menus quando adequado, acessibilidade, overlays e controles HTML; não dividir arbitrariamente a renderização do mundo entre DOM e Canvas.
- JavaScript ES Modules com responsabilidades coesas e dependências explícitas.
- Separar simulação/estado do jogo, renderização, input, áudio, persistência, UI, conteúdo e fluxo de cenas/telas.
- Usar composição e contratos explícitos; evitar classes-base gigantes e singletons globais desnecessários.
- Separar dados de fases, inimigos, armas e balanceamento da lógica de execução quando isso melhorar autoria e manutenção.
- IDs estáveis para fases, checkpoints, itens, diálogos e progresso persistente.
- Física e atualização de gameplay independentes da taxa de renderização.
- `requestAnimationFrame` para renderização; timestep fixo ou acumulador controlado para simulação de física/gameplay.
- Limitar delta após suspensão/retorno para impedir saltos temporais e simulação explosiva.
- Carregamento assíncrono de assets com estado de prontidão explícito.
- Evitar dependências circulares, estado mutável compartilhado sem ownership e abstrações prematuras.
- Não criar monólito em um único arquivo HTML/JS.

## 6.3. Estrutura de diretórios recomendada

```text
bolt-aventura/
├── index.html
├── package.json
├── vite.config.js                 # se Vite for adotado
├── public/
│   ├── icons/
│   └── manifest.webmanifest       # se PWA for adotada
├── src/
│   ├── main.js                    # bootstrap
│   ├── app/
│   │   ├── Game.js
│   │   ├── GameLoop.js
│   │   ├── SceneManager.js
│   │   └── AppLifecycle.js
│   ├── core/
│   │   ├── EventBus.js
│   │   ├── Time.js
│   │   ├── AssetLoader.js
│   │   ├── Camera2D.js
│   │   └── constants.js
│   ├── rendering/
│   │   ├── CanvasRenderer.js
│   │   ├── SpriteBatch.js
│   │   ├── Animation.js
│   │   ├── Parallax.js
│   │   └── effects/
│   ├── gameplay/
│   │   ├── player/
│   │   ├── combat/
│   │   ├── enemies/
│   │   ├── physics/
│   │   ├── platforms/
│   │   ├── hazards/
│   │   ├── collectibles/
│   │   └── interactions/
│   ├── input/
│   │   ├── InputManager.js
│   │   ├── TouchControls.js
│   │   └── ActionBuffer.js
│   ├── levels/
│   │   ├── LevelLoader.js
│   │   ├── LevelRegistry.js
│   │   └── data/
│   ├── worlds/
│   ├── narrative/
│   ├── ui/
│   ├── audio/
│   ├── save/
│   └── utils/
├── styles/
│   ├── main.css
│   ├── layout.css
│   └── controls.css
├── assets/
│   ├── sprites/
│   ├── backgrounds/
│   ├── tilesets/
│   ├── audio/
│   ├── fonts/
│   └── vfx/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docs/
└── capacitor.config.*            # somente se empacotamento for adotado
```

A estrutura é uma referência inicial. Ajustes são permitidos quando houver justificativa técnica, desde que mantenham separação de responsabilidades e documentação.

## 6.4. Loop principal e simulação

O loop deve separar atualização e renderização. Recomenda-se acumulador de timestep fixo para física, com limite de passos por frame para evitar espiral de morte. A renderização pode acompanhar `requestAnimationFrame`, com interpolação visual quando apropriado.

Requisitos:
- limitar `deltaTime` após retorno de background;
- não executar múltiplos segundos de simulação após suspensão;
- evitar atualizar gameplay duplicadamente por frame;
- pausar ou reduzir processamento quando a página estiver oculta;
- retomar com estado de input limpo;
- manter a física coerente em aparelhos com taxas de atualização diferentes;
- evitar alocação excessiva em loops quentes.

## 6.5. Renderização Canvas 2D

- Canvas com resolução lógica independente da resolução física da tela.
- Escala por `devicePixelRatio` com teto configurável para aparelhos modestos.
- Manter proporção e enquadramento em paisagem.
- Evitar redimensionar o backing store a cada frame.
- Usar atlas/spritesheets e cache de elementos estáticos quando comprovadamente vantajoso.
- Aplicar culling de objetos fora da câmera.
- Reduzir estados de contexto, filtros, sombras e operações de composição caras.
- Evitar `getImageData` em caminho quente.
- Controlar partículas, transparências e camadas de parallax.
- Limpar e redesenhar apenas conforme estratégia de renderização definida; não assumir que dirty rectangles serão sempre mais rápidos.
- Não degradar hitboxes ou física para resolver problemas visuais.

## 6.6. Assets e carregamento

O `AssetLoader` deve oferecer carregamento assíncrono, cache, estado de prontidão, falhas recuperáveis e relatório de recursos. Assets de uma fase devem estar prontos antes da entrada no gameplay. Loading deve representar trabalho real, sem atrasos artificiais usados para mascarar stutter.

## 6.7. Persistência web

Separar preferências, progresso de campanha e estado transitório. Usar LocalStorage para opções pequenas e IndexedDB para dados maiores/estruturados, com schema versionado, validação, migração, tratamento de quota e falhas. Nunca presumir que armazenamento do navegador é infalível. Implementar exportação/importação de save somente se aprovada como recurso de produto.

## 6.8. PWA e empacotamento Android

PWA pode ser adotada para instalação pelo navegador, cache de shell e experiência offline, desde que service worker e atualização de versão sejam tratados corretamente. Capacitor pode ser avaliado para gerar pacote Android a partir da aplicação web. Ambos são camadas de distribuição; não são engines e não devem conter a lógica principal do jogo.

Não afirmar que existe APK/AAB sem executar build real com ferramentas disponíveis. Não afirmar validação física sem instalar e testar em dispositivo real.

# 7. INPUT BUFFER, MOVIMENTO E CONTRATOS DE CONTROLE

O input deve ser tratado como fluxo de eventos e não apenas como consulta de estado instantâneo. Em dispositivos touch, a perda de um evento de soltura ou a reatribuição incorreta de ponteiros pode causar ações presas, ausência de salto ou disparos indevidos.

O `ActionBuffer` deve manter os edges de ações para que comandos essenciais sejam consumidos pelo gameplay dentro de janelas controladas. A janela de buffer e os valores de física não devem ser alterados incidentalmente em correções de lifecycle.

Os registros de correções de input da versão anterior são históricos e não comprovam a implementação HTML5. Reimplementar e testar o contrato com Pointer Events, identificadores de ponteiro, `pointercancel`, `visibilitychange`, `blur/focus`, `pagehide/pageshow` e limpeza de estado ao trocar de fase ou retomar o jogo.

Requisitos de regressão:
- pressionar e soltar;
- toque simultâneo em movimento e salto;
- salto + Dash;
- reatribuição de ponteiro;
- cancelamento de toque;
- pausa durante ação;
- perda de foco;
- suspensão e retomada;
- troca de cena;
- evitar ação fantasma ao retornar;
- evitar input preso após interrupção.

---

# 8. CÂMERA, MUNDO E SISTEMAS DE PLATAFORMA

A arquitetura deve manter o contrato da câmera independente da lógica de UI e de persistência. A câmera deve oferecer leitura de movimento e antecipação espacial sem gerar enjoo, atraso involuntário ou enquadramento que esconda perigos.

A arquitetura HTML5 deve implementar e testar componentes de plataforma com contratos claros, incluindo:
- plataforma móvel (`MovingPlatform`);
- plataforma unidirecional (`OneWayPlatform`);
- bloco de plataforma;
- checkpoint;
- campo/portão energético temporizado (`TimedEnergyGate`).

Os registros de PRs da implementação anterior são históricos e não comprovam que esses componentes estejam portados. Cada componente precisa ser implementado na arquitetura JavaScript e receber testes de física, limites, colisões, ativação, desativação e integração com o jogador.

Não presumir que os componentes existentes já cobrem todos os hazards ou sistemas ambientais dos sete mundos.

---

# 9. CHECKPOINT, SAVE SYSTEM E PROGRESSÃO

## 9.1. Separação conceitual

O projeto separa:
- armazenamento técnico;
- estado de campanha;
- estado transitório da fase;
- estado visual do checkpoint;
- lógica de respawn.

O `SaveSystem` é infraestrutura de serialização e persistência. `CampaignProgress` representa o domínio da campanha. Não fundir esses papéis sem decisão arquitetural.

## 9.2. SaveSystem v1

A implementação web deve oferecer:
- serviço `SaveSystem` independente da lógica de campanha;
- IndexedDB como armazenamento principal para dados estruturados, com fallback controlado quando apropriado;
- schema versionado;
- validação de payload e IDs;
- migrações explícitas;
- tratamento de quota, indisponibilidade e corrupção;
- estratégia de recuperação e cópia de segurança quando suportada;
- gravação em marcos discretos, nunca a cada frame.

LocalStorage deve ficar restrito a preferências pequenas. O save precisa sobreviver a reload, encerramento e retorno do navegador, dentro das limitações de armazenamento web.

## 9.3. CampaignProgress v1

O contrato previsto descreve um módulo `CampaignProgress` separado do `SaveSystem`, com schema de domínio versionado dentro da chave `campaign_progress`.

Campos registrados:
- `campaign_id=main`;
- `current_level_id`;
- `active_checkpoint_id`;
- `completed_level_ids`.

Os IDs devem ser estáveis. W1-L1 possui persistência e restauração de checkpoint e conclusão que define W1-L2 como destino salvo. W1-L2 recebeu progressão/checkpoint em desenvolvimento conforme registros, mas os estados exatos devem ser confirmados na main atual.

## 9.4. Critérios de integridade

- round-trip de save/load;
- corrupção do arquivo principal;
- recuperação de backup;
- versão futura/desconhecida;
- payload inválido;
- dados incompletos;
- IDs de fase inexistentes;
- checkpoint inexistente;
- progresso duplicado;
- encerramento inesperado;
- migração;
- retomada após cold start;
- consistência entre conclusão de fase e destino seguinte.

Não declarar persistência completa enquanto não houver validação em Android físico, integração de todos os domínios e estratégia de migração adequada.

---

# 10. LOADING, ASSETS E TRANSIÇÕES

A implementação HTML5 deve possuir `SceneManager`/`LevelLoader` com carregamento assíncrono, prevenção de transições concorrentes e overlay de carregamento integrado ao fluxo de fases.

O overlay deve: mostrar progresso somente quando houver métrica real; apresentar estado indeterminado quando não houver percentual confiável; ocultar-se em sucesso e falha; permitir que o processo de carregamento finalize mesmo quando o gameplay estiver pausado; e tratar cancelamento/erro sem deixar a interface bloqueada.

Loading deve refletir trabalho real. Não adicionar espera artificial de quatro segundos ou qualquer duração fixa apenas para mascarar problemas. Pré-carregamento, decodificação, cache, pré-carregamento e transição devem ser usados quando tecnicamente justificáveis.

O pipeline de assets deve considerar:
- formato e compressão;
- resolução e densidade;
- tamanho de textura;
- memória residente;
- import settings;
- atlas e batching quando adequados;
- carregamento sob demanda;
- descarte seguro;
- proveniência e licença;
- fallback e placeholders;
- relatório de assets.

Placeholder não deve ser apresentado como arte final. O inventário de assets e sua proveniência devem ser rastreáveis.

---

# 11. DIREÇÃO DE ARTE, ANIMAÇÃO E ÁUDIO

A identidade visual deve manter coerência entre personagem, ambientes, inimigos, UI, efeitos e cinematics. Cada mundo precisa de linguagem visual e sonora própria, mas o jogo deve manter unidade de produto.

As fontes principais são:
- `docs/game-design/07-art-audio-direction.md`;
- `.claude/skills/create-game-assets/`;
- documentos de pipeline e proveniência;
- manifestos de assets presentes no repositório.

Princípios:
- silhuetas legíveis em resolução mobile;
- contraste funcional entre gameplay e cenário;
- animações com antecipação, ação e recuperação;
- feedback responsivo sem excesso de partículas;
- consistência de escala;
- paleta por mundo;
- UI com hierarquia;
- efeitos visuais com custo controlado;
- áudio com função de feedback e atmosfera;
- trilha que respeite identidade e ritmo;
- assets externos com licença e origem documentadas.

Não copiar arte, música, sprites, personagens ou materiais protegidos sem autorização. Assets gerados ou adquiridos precisam de registro de origem, licença e condições de uso.

---

# 12. PERFORMANCE E OTIMIZAÇÃO ANDROID

## 12.1. Perfil-alvo

A referência é hardware Android de entrada/intermediário, com cerca de 4 GB de RAM e Helio G99 ou inferior. A otimização deve considerar CPU, GPU, memória, largura de banda, aquecimento, bateria, alocação, stutter e latência de input.

## 12.2. Métricas

Registrar sempre que possível:
- frame time médio;
- p95/p99 de frame time;
- FPS sustentado;
- spikes;
- tempo de cold start;
- tempo de transição;
- memória;
- uso de CPU/GPU quando mensurável;
- comportamento térmico;
- tamanho do APK;
- custo de importação;
- comportamento em sessões longas.

A meta de 60 FPS deve ser avaliada por cenário e aparelho. Um número isolado de FPS sem condições de teste não é evidência suficiente.

## 12.3. Estratégias

- evitar trabalho redundante em `_process`/`_physics_process`;
- limitar atualizações de UI;
- controlar quantidade de partículas e efeitos;
- reutilizar objetos quando profiling justificar;
- reduzir alocações temporárias em loops quentes;
- evitar carregamento pesado no meio da ação;
- dimensionar texturas e áudio;
- evitar nós/processamento desnecessários;
- usar sinais com parcimônia e contratos claros;
- reduzir consultas físicas redundantes;
- evitar processamento de inimigos distantes quando seguro;
- manter física determinística e independente de FPS;
- validar mudanças por comparação antes/depois.

Não otimizar por microbenchmark isolado se a mudança prejudicar game feel, legibilidade ou manutenção. Não sacrificar controles, Dash, conteúdo ou identidade visual sem justificativa e autorização quando necessário.

---

# 13. TESTES, QA E NÍVEIS DE VALIDAÇÃO

## 13.1. Camadas

Distinguir explicitamente:
- lint e validação estática JavaScript;
- verificação de sintaxe e resolução de módulos;
- testes unitários de lógica pura;
- testes de integração de sistemas;
- testes de carregamento de fases e assets;
- testes de renderização e layout em navegador;
- testes de input touch/multitouch;
- testes end-to-end em navegador real;
- testes de ciclo de vida (visibilitychange, blur/focus, pagehide/pageshow);
- testes em emulador ou dispositivo Android;
- build PWA, quando aplicável;
- build Android via Capacitor, quando adotado;
- instalação e validação física;
- profiling em dispositivo e sessões prolongadas;
- playtest humano.

Uma camada não substitui outra. Testes headless não comprovam a qualidade de interação touch em hardware.

## 13.2. Domínios mínimos de teste

A suíte deve cobrir:
- GameLoop e timestep;
- movimento, salto, pulo duplo, coyote time, jump buffer e Dash;
- colisões e resolução de movimento;
- armas, projéteis e dano;
- estados e IA de inimigos;
- chefes e padrões de ataque;
- ActionBuffer e multitouch;
- câmera e limites de mundo;
- plataformas e hazards;
- checkpoints e respawn;
- SaveSystem e migração;
- CampaignProgress;
- carregamento e troca de fase;
- menus, HUD e configurações;
- áudio e política de autoplay;
- responsividade e safe areas;
- pausa, suspensão e retomada;
- recuperação de erros de assets.

## 13.3. Severidade

- bloqueador: impede inicialização, progressão essencial ou release;
- crítico: perda de progresso, input essencial quebrado, crash recorrente ou softlock;
- alto: falha significativa de gameplay/UX;
- médio: comportamento incorreto limitado;
- baixo: polimento ou problema cosmético;
- melhoria: evolução sem defeito confirmado.

Todo bug deve ter reprodução, contexto, impacto, hipótese, evidência, correção e regressão.

## 13.4. Definition of Done

Uma unidade não está concluída apenas porque o código foi escrito. Deve possuir escopo e critérios de aceite, implementação integrada, testes adequados, revisão de diff, ausência de regressões conhecidas, documentação atualizada, estado do tracker atualizado, limitações registradas e evidência reproduzível.

# 14. VERSIONAMENTO, CI E DISTRIBUIÇÃO

## 14.1. Repositório e controle de versão

O histórico do projeto registra o repositório `jyanzy19-yml/new-bolt-aventura`. Esse registro é apenas referência histórica; confirmar o repositório e o estado atuais antes de qualquer operação Git. A mudança para HTML5 não autoriza apagar histórico, repositório ou arquivos existentes.

O código vigente deve conter os fontes HTML/CSS/JavaScript, assets, testes, documentação e scripts de build necessários. Não manter arquivos Godot como parte da arquitetura executável HTML5, exceto quando preservados explicitamente em arquivo histórico/documentação de migração.

## 14.2. CI recomendada

Pipeline automatizado deve executar, conforme stack escolhida:
- instalação determinística de dependências;
- lint;
- testes unitários e de integração;
- build de produção;
- verificação de assets e referências quebradas;
- auditoria de tamanho dos bundles;
- smoke test em navegador headless;
- validação de manifest/service worker, se PWA;
- build Android via Capacitor, se configurado e se SDK disponível.

## 14.3. Distribuição

A distribuição primária é a aplicação web mobile. A aplicação deve funcionar em navegador Android moderno e ser testada em tamanhos e densidades diferentes. PWA é opção de instalação web. Capacitor é opção de empacotamento Android.

Não declarar APK/AAB concluído sem artefato verificável. Não confundir build com instalação, nem instalação com validação física. Package ID, assinatura, ícones, permissões e política de atualização precisam ser definidos antes de release público.

## 14.4. Disciplina Git

- confirmar branch e HEAD antes de editar;
- criar branch para unidade coerente;
- commits pequenos e rastreáveis;
- revisar diff;
- executar checks relevantes;
- integrar somente quando critérios forem atendidos;
- atualizar documentos após merge;
- não executar force push;
- não apagar branches/arquivos ou executar operações destrutivas sem solicitação explícita;
- não manipular secrets/credenciais;
- não publicar release de produção sem autorização.

# 15. MODELO DE PRODUÇÃO: 26 ETAPAS, 24 SISTEMAS E 42 FASES

O projeto utiliza um plano operacional de 26 etapas e uma matriz de rastreabilidade. O tracker acompanha 24 sistemas globais e as 42 fases planejadas. A sequência operacional deve ser consultada em `docs/production/stage-status.md` e `docs/production/26-stage-traceability-matrix.md`.

Snapshot de continuidade consultado em 26/11/2026:
- Etapas 01–03: concluídas.
- Etapa 04: em desenvolvimento, hardening dos sistemas centrais.
- Gate 0 estático: concluído.
- Gate 1: em andamento.
- W1-L1 e W1-L2: blockouts.
- APK debug: exportado por CI.
- Instalação e validação Android física: pendentes.
- Responsável de escrita ativo registrado: ChatGPT como único escritor.
- Claude permanece inativo para escrita concorrente, conforme o estado canônico de colaboração consultado.

A matriz de 26 etapas é instrumento de organização e rastreabilidade, não autorização para ignorar gates. O prompt/diretiva mestre no repositório continua sendo a fonte normativa do que deve ser implementado.

## 15.1. Regras de avanço

- não encerrar trabalho substancial após auditoria ou planejamento;
- implementar unidades funcionais aprovadas;
- não declarar etapa concluída sem critérios e evidências;
- manter tracker e continuidade sincronizados;
- preservar canon e ADRs;
- continuar trabalho independente e seguro quando houver bloqueio localizado;
- pedir decisão apenas para mudanças materiais não cobertas por decisões aprovadas, credenciais que só o usuário pode fornecer ou riscos irreversíveis;
- deixar próximo passo concreto no handoff.

## 15.2. Vertical slice

A vertical slice deve validar um fluxo representativo de ponta a ponta:
inicialização → menu → abertura/tutorial → fase → movimento/combate → inimigo → checkpoint → loading/transição → resultado → save/load.

A vertical slice é um gate de qualidade e integração, não o produto final. Não repetir indefinidamente o protótipo sem avançar para a campanha.

---

# 16. FERRAMENTAS DE DESENVOLVIMENTO E AUTOMAÇÃO

Ferramentas de apoio devem ser escolhidas conforme o fluxo HTML5/JavaScript. Skills, agentes e comandos antigos voltados a Godot podem permanecer como arquivo histórico, mas não devem orientar implementação executável atual.

Domínios úteis:
- arquitetura JavaScript;
- Canvas 2D e renderização;
- game loop e física 2D;
- gameplay e combate;
- IA de inimigos;
- level design e pipeline de dados;
- Android web performance;
- touch/multitouch;
- PWA e service workers;
- Capacitor e build Android;
- QA web e automação de navegador;
- UI/UX mobile;
- arte, animação e áudio;
- persistência web;
- acessibilidade e compatibilidade.

Ferramentas são auxiliares. Não substituem execução, testes, evidências ou aprovação do usuário.

# 17. ESTADO DO PROJETO E TRANSIÇÃO TECNOLÓGICA

## 17.1. Estado documental

Este dossiê foi atualizado para definir HTML5/CSS3/JavaScript/Canvas 2D como plataforma técnica vigente. Os snapshots anteriores que descrevem fundação Godot, cenas `.tscn`, scripts `.gd`, testes GDScript, workflows de exportação Godot e APK Godot são registros históricos do estado anterior e não comprovam que exista uma implementação HTML5 equivalente.

## 17.2. Estado de implementação HTML5

Não inferir que os sistemas estejam implementados apenas porque aparecem neste dossiê. O agente deve inspecionar os arquivos HTML/CSS/JavaScript realmente disponíveis e classificar cada área como não iniciada, em desenvolvimento, implementada, integrada ou validada.

| Área | Estado após esta atualização | Critério para declarar concluída |
|---|---|---|
| Stack HTML5/Canvas 2D | Definida | Projeto executável com fontes e build reproduzível |
| Arquitetura modular | Especificada | Módulos integrados, contratos e testes |
| Game loop | A implementar/inspecionar | Timestep estável e testes de lifecycle |
| Player e movimento | A implementar/inspecionar | Mecânicas aprovadas integradas e testadas |
| Dash | Mecânica aprovada | Controle, física e regressões validados |
| Touch/multitouch | Requisito | Testes em navegadores e Android físico |
| HUD e menus | A implementar/inspecionar | Todos os controles e fluxos funcionais |
| Combate e armas | A implementar/inspecionar | Arsenal integrado e balanceamento testado |
| Inimigos e chefes | A implementar/inspecionar | Arquétipos e encontros autorais funcionais |
| Save/progressão | A implementar/inspecionar | Persistência versionada e recuperação testada |
| 7 mundos/42 fases | Escopo aprovado | Conteúdo autoral implementado e validado por fase |
| Assets finais | A verificar | Inventário, licença, integração e qualidade confirmados |
| Áudio | A verificar | Mixagem e feedback integrados |
| PWA | Opcional/a definir | Instalação, cache e atualização testados |
| APK/AAB | Opcional/a definir | Build verificável e instalação em Android |
| Android físico | Pendente até evidência | Touch, lifecycle, desempenho e playtest registrados |

## 17.3. Registros históricos

Informações de PRs, contagens de testes, artefatos APK, árvore Godot e estado de colaboração datados de 26/11/2026 devem ser tratados exclusivamente como histórico do ciclo anterior. Não reutilizar esses números como estado atual da versão HTML5.

# 18. PROCEDIMENTO OBRIGATÓRIO PARA QUALQUER AGENTE QUE RETOMAR O PROJETO

Antes de editar:

1. Confirmar quais arquivos HTML/CSS/JavaScript estão realmente disponíveis.
2. Confirmar o estado do repositório e branch, se houver acesso.
3. Ler esta Bíblia e as diretivas de maior autoridade disponíveis.
4. Ler as bíblias de narrativa, mundos, personagens, gameplay, level design e UI/UX.
5. Ler ADRs aplicáveis, especialmente a decisão de Dash.
6. Inspecionar estrutura de módulos, assets, testes e scripts de build.
7. Confirmar navegadores e aparelhos-alvo disponíveis para validação.
8. Identificar estado implementado, provisório, pendente e validado.
9. Formular unidade de mudança pequena e verificável.
10. Implementar sem refatorações não relacionadas.
11. Executar testes pertinentes e build.
12. Revisar diff e impactos.
13. Atualizar documentação, tracker e continuidade.

Se o agente não tiver acesso ao repositório, deve trabalhar no próprio workspace, criar os arquivos reais e fornecer a estrutura/artefatos produzidos. Não afirmar que inspecionou GitHub ou arquivos não disponíveis.

## 18.1. Relatório obrigatório ao final de tarefa substancial

- objetivo;
- ambiente e commit-base, quando houver;
- arquivos criados/alterados;
- sistemas afetados;
- implementação realizada;
- testes executados e resultados exatos;
- testes não executados e motivo;
- build realizado ou não;
- validação em navegador/Android realizada ou não;
- riscos e limitações;
- status do gate;
- próximo passo concreto.

# 19. REGRAS DE NÃO REGRESSÃO E PROTEÇÃO DO PRODUTO

1. Não utilizar Godot, Unity, Unreal ou outra engine como base do jogo.
2. Não utilizar GDScript, C# de engine ou formatos proprietários de cena.
3. Não substituir Canvas 2D como renderizador principal.
4. Não transformar o projeto em um único arquivo monolítico sem justificativa excepcional.
5. Não remover Dash; é mecânica aprovada.
6. Não alterar física, controles ou tuning sem escopo e testes.
7. Não quebrar touch/multitouch.
8. Não comprometer salto ou Dash durante pequenos stutters.
9. Não alterar comportamento de safe areas, fullscreen ou barras do sistema sem validar em dispositivos.
10. Não alterar schema de save sem plano de compatibilidade/migração.
11. Não criar IDs instáveis para conteúdo persistente.
12. Não usar espera artificial como substituto de loading real.
13. Não declarar blockout como fase final.
14. Não declarar sandbox como fase da campanha.
15. Não declarar alvo de treino como inimigo completo.
16. Não declarar build como instalação.
17. Não declarar teste headless como validação Android física.
18. Não declarar placeholder como arte final.
19. Não inventar canon narrativo.
20. Não transformar proposta em aprovação.
21. Não executar operações destrutivas ou force push.
22. Não expor, alterar ou buscar credenciais sem necessidade e autorização.
23. Não marcar etapa, sistema ou fase como concluída sem evidência.
24. Não duplicar documentação quando já existir fonte especializada.
25. Não permitir escrita concorrente por agentes sem coordenação explícita.

# 20. GLOSSÁRIO TÉCNICO E DE PRODUÇÃO

- **ADR:** Architecture Decision Record; registro de decisão arquitetural.
- **APK:** pacote instalável Android.
- **Blockout:** versão preliminar da fase para validar geometria, fluxo e mecânicas.
- **CampaignProgress:** domínio de estado persistente da campanha.
- **Cold start:** inicialização do aplicativo a partir de estado encerrado.
- **Coyote time:** janela de tolerância após sair de uma plataforma em que o salto ainda é permitido.
- **Dash:** deslocamento rápido aprovado como mecânica de gameplay.
- **Definition of Done:** critérios verificáveis para considerar uma unidade concluída.
- **Frame time:** tempo de processamento de um frame; métrica mais informativa que FPS isolado para stutter.
- **Gate:** marco de validação que precisa ser satisfeito antes de avançar.
- **Canvas 2D:** API de desenho 2D do HTML5 usada como renderizador principal.
- **requestAnimationFrame:** mecanismo do navegador para agendar renderização.
- **PWA:** Progressive Web App; aplicação web instalável com recursos de cache e integração do navegador.
- **Capacitor:** ferramenta para empacotar uma aplicação web em contêiner Android/iOS; não é engine de jogo.
- **HUD:** interface sobreposta ao gameplay.
- **Input buffer:** armazenamento temporário de comandos para preservar intenção do jogador.
- **Lifecycle:** estados de foco, pausa, suspensão e retomada do aplicativo.
- **Multitouch:** registro simultâneo de múltiplos contatos.
- **p95/p99:** percentis de distribuição de frame time ou latência.
- **Safe area:** região da tela livre de recortes e áreas reservadas pelo sistema.
- **SceneManager:** serviço de transição/carregamento entre telas e fases.
- **SaveSystem:** infraestrutura de serialização e armazenamento.
- **Softlock:** estado em que o jogo continua executando, mas o progresso fica impossível.
- **Telemetry:** medição estruturada de comportamento/desempenho, quando adotada.
- **Vertical slice:** fatia pequena, porém representativa, do produto integrada de ponta a ponta.

---

# 21. ÍNDICE DE DOCUMENTOS QUE DEVEM SER CONSULTADOS

## Diretrizes
- `MASTER_DIRECTIVE.md`
- `CLAUDE.md`
- `AGENTS.md`
- `docs/README.md`
- `docs/production/from-zero-implementation-directive.md`

## Game design
- `docs/game-design/00-game-overview.md`
- `docs/game-design/01-narrative-bible.md`
- `docs/game-design/02-world-bible.md`
- `docs/game-design/03-character-bible.md`
- `docs/game-design/04-gameplay-systems.md`
- `docs/game-design/05-level-design-standard.md`
- `docs/game-design/06-ui-ux.md`
- `docs/game-design/07-art-audio-direction.md`
- `docs/game-design/EXPANDED-42-LEVEL-CAMPAIGN-BLUEPRINT.md`
- `docs/game-design/EXPANDED-GAMEPLAY-SYSTEMS.md`
- `docs/game-design/EXPANDED-NARRATIVE-DOSSIER.md`

## Técnica
- `docs/technical/00-architecture-principles.md`
- `docs/technical/01-android-performance.md`
- `docs/technical/02-touch-and-display.md`
- `docs/technical/03-loading-and-assets.md`
- `docs/technical/04-android-build-checklist.md`
- `docs/technical/05-system-contracts.md`
- `docs/technical/06-html5-canvas-project-foundation.md`
- `docs/technical/07-save-system.md`
- `docs/technical/08-campaign-progress.md`
- `docs/technical/09-current-architecture-map.md`

## Produção e continuidade
- `docs/production/stage-status.md`
- `docs/production/COLLABORATION_STATE.md`
- `docs/production/CONTINUITY.md`
- `docs/production/implementation-tracker.md`
- `docs/production/26-stage-traceability-matrix.md`
- `docs/production/requirements-gap-register.md`
- `docs/production/CI_AND_VALIDATION_PIPELINE.md`
- `docs/production/quality-control-protocol.md`
- `docs/production/definition-of-done.md`
- `docs/production/ADR-001-DASH.md`

## QA
- `docs/qa/test-matrix.md`
- templates de plano, decisão, handoff e relatórios em `docs/templates/`

---

# 22. DECLARAÇÃO FINAL DE CONTEXTO

BOLT · AVENTURA deve ser desenvolvido como um produto de jogo 2D profissional, com engenharia de gameplay, arquitetura modular sustentável em JavaScript, renderização HTML5 Canvas 2D, direção de arte consistente, narrativa rastreável, level design autoral e validação real em Android.

**A stack oficial vigente é HTML5 + CSS3 + JavaScript + Canvas 2D. O jogo não deve ser criado em Godot nem em qualquer outra engine.**

A arquitetura deve manter o código organizado em módulos, separar simulação e renderização, tratar input touch como sistema central, preservar o Dash aprovado, proteger progresso e oferecer desempenho consistente em aparelhos Android modestos.

O agente deve agir com rigor de engenharia:
- inspecionar antes de modificar;
- compreender ownership e dependências;
- respeitar canon e decisões;
- implementar incrementalmente;
- testar regressões;
- medir antes de otimizar;
- distinguir evidência de expectativa;
- manter rastreabilidade;
- preservar continuidade;
- nunca declarar conclusão sem critérios.

**Objetivo permanente:** construir BOLT · AVENTURA completo, coeso, responsivo, visualmente consistente, tecnicamente robusto e distribuível como aplicação HTML5 mobile, com possibilidade de empacotamento Android sem engine de jogos.

# APÊNDICE A — METADADOS HISTÓRICOS DO REPOSITÓRIO ANTERIOR

Este apêndice registra exclusivamente o snapshot histórico da versão anterior em Godot, consultada em 26/11/2026. Não descreve a arquitetura executável vigente e não deve ser usado para recriar a implementação HTML5.

- Repositório: `jyanzy19-yml/new-bolt-aventura`
- Branch consultada: `main`
- Árvore Git retornada: `fc4839e4a36b914514d8a6c8ca86fd29b6e47807`
- Linguagem primária reportada historicamente pelo GitHub: GDScript (legado; não é a linguagem da implementação vigente)
- Visibilidade observada: pública
- Tamanho reportado pelo GitHub na consulta: 1105 KB (valor sujeito a mudança)
- Quantidade de entradas na árvore recursiva consultada: 411
- A árvore é mutável; não usar o SHA da árvore como substituto do commit HEAD.
- O snapshot de continuidade presente nos documentos consultados indicava `main` HEAD `6f8e9b8fbaaab9c44247050e5f86e4442bd2622f` após PR #52. Como os dados podem mudar entre consultas, confirmar commit atual antes de qualquer implementação.

Este apêndice registra procedência e limitações da consolidação. Ele não afirma que todos os 411 arquivos foram integralmente auditados nesta operação. Os documentos especializados e o código executável continuam sendo as fontes completas.

# APÊNDICE B — PROMPT OPERACIONAL CURTO PARA USO DESTE DOSSIÊ

Ao receber este documento, trate-o como Bíblia de contexto e requisitos de BOLT · AVENTURA. A tecnologia vigente é obrigatoriamente HTML5, CSS3, JavaScript moderno e Canvas 2D, sem Godot ou qualquer engine de jogos. Não use GDScript, C# de engine ou formatos proprietários de cena. Crie uma arquitetura modular com JavaScript ES Modules, loop de jogo com simulação controlada, renderização Canvas 2D, input touch/multitouch, persistência web e pipeline de assets. Preserve o canon, os sete mundos, as 42 fases planejadas, o Dash aprovado, as armas, os sistemas e os requisitos mobile descritos neste documento. Diferencie canon, requisito, proposta, provisório, implementado e validado. Se tiver acesso ao repositório, inspecione o estado real antes de editar; se não tiver, trabalhe no próprio ambiente e crie os arquivos reais sem alegar acesso externo. Implemente, execute, teste, corrija e documente continuamente. Não pare em planejamento, protótipo ou vertical slice. Não declare funcionalidades concluídas sem evidências reproduzíveis. O objetivo é entregar o jogo completo como aplicação HTML5 mobile, com possibilidade de empacotamento Android por tecnologia de wrapper web, nunca por engine de jogos.
