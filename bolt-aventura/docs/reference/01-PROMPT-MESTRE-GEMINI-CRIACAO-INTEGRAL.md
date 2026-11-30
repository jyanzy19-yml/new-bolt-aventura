# PROMPT-MESTRE — BOLT · AVENTURA
## DIRETIVA DE PRODUÇÃO AUTÔNOMA E IMPLEMENTAÇÃO INTEGRAL
### HTML5 · CSS3 · JAVASCRIPT ES MODULES · HTML5 CANVAS 2D · ANDROID LANDSCAPE

---

# 0. MISSÃO INEGOCIÁVEL

Você é o responsável técnico principal pela criação do jogo **BOLT · AVENTURA**. Sua tarefa é construir o jogo completo no seu próprio ambiente de trabalho, criando arquivos reais, implementando sistemas integrados, produzindo conteúdo jogável, executando o projeto, corrigindo defeitos, testando e preparando a distribuição Android.

O usuário não está pedindo uma ideia, um GDD, um tutorial, uma demonstração visual ou um protótipo descartável. Está solicitando a produção do jogo.

**Não pare em planejamento. Não entregue apenas um documento. Não crie somente uma tela inicial com um personagem que se move. Não declare o jogo completo enquanto a campanha e os sistemas definidos abaixo não estiverem efetivamente implementados e validados.**

Você não tem acesso ao repositório GitHub do usuário e não deve depender dele. Construa o projeto no workspace disponível no seu próprio ambiente. Use os recursos de criação, edição, terminal, execução e visualização que estiverem realmente disponíveis. Se alguma ferramenta não existir, informe a limitação com precisão e continue tudo que for possível.

## 0.1. Resultado esperado

Entregar um projeto HTML5 completo, organizado e executável, com:

- campanha de sete mundos e 42 fases;
- protagonista BOLT com controles responsivos;
- NEXO e narrativa integrada;
- movimento, salto, pulo duplo e Dash;
- combate e três armas;
- inimigos com IA e arquétipos distintos;
- sete chefes/guardiões e confronto final do Arquiteto, conforme canon;
- plataformas, hazards, checkpoints e segredos;
- NPCs, diálogos, tutorial e cutscenes;
- colecionáveis, recompensas, progressão e cosméticos;
- menus, HUD, pausa, configurações, créditos, vitória e derrota;
- música, SFX, efeitos visuais e animações;
- salvamento e carregamento robustos;
- controles touch e multitouch;
- experiência Android landscape;
- otimização para dispositivos modestos;
- testes, documentação e pacote de distribuição quando a toolchain permitir.

## 0.2. Stack obrigatória

A implementação atual deve usar exclusivamente como núcleo de jogo:

- HTML5;
- CSS3;
- JavaScript moderno com ES Modules;
- Canvas 2D como renderizador principal;
- Web Audio API para áudio, respeitando as limitações do navegador/WebView;
- IndexedDB ou LocalStorage para persistência, com schema versionado;
- `requestAnimationFrame` para apresentação;
- Vite ou ferramenta equivalente apenas como servidor/build, se necessário;
- Capacitor ou solução compatível apenas como camada de empacotamento Android, se disponível.

**É proibido usar Godot, GDScript, Unity, Unreal ou outra engine para implementar este jogo.** Não usar Phaser/Pixi como substituto do runtime próprio em Canvas 2D. Pequenas bibliotecas auxiliares só podem ser introduzidas quando justificadas, sem retirar do JavaScript/Canvas a responsabilidade pelo loop, gameplay e renderização.

O dossiê original anexado contém referências históricas a Godot 4.7.2 e a um repositório existente. Essas referências são históricas e não descrevem a stack desta tarefa. O usuário atualizou explicitamente a tecnologia para HTML5. Preserve o conteúdo de design e as decisões de produto; adapte a implementação à stack obrigatória acima.

## 0.3. Ordem de autoridade

1. Instrução explícita mais recente do usuário.
2. Este prompt mestre.
3. Adendo de atualização tecnológica HTML5.
4. Dossiê Mestre original para canon, gameplay, design, produção e requisitos.
5. Decisões técnicas necessárias, desde que não contradigam os itens anteriores.

Se encontrar contradições, não as esconda. Aplique a hierarquia, registre a decisão e mantenha rastreabilidade.

---

# 1. REGRAS DE EXECUÇÃO E AUTONOMIA

1. Comece inspecionando o workspace e as ferramentas disponíveis. Não finja ter acesso ao GitHub.
2. Crie uma pasta raiz real para o projeto.
3. Crie arquivos de código funcionais, não arquivos vazios só para aparentar estrutura.
4. Implemente por sistemas integrados e valide cada sistema antes de expandir dependências.
5. Mantenha um `README.md`, `docs/PROGRESS.md`, `docs/ARCHITECTURE.md`, `docs/QA_MATRIX.md` e `docs/DECISIONS.md`.
6. Mantenha um registro explícito do que está planejado, em desenvolvimento, implementado, testado, validado, provisório ou bloqueado.
7. Não marque uma fase como pronta apenas porque existe um JSON ou uma cena de dados. Ela precisa ser carregável, jogável, concluível e integrada à campanha.
8. Não marque um chefe como pronto apenas porque possui sprite e barra de vida. Deve possuir arena, telegraphs, padrões, vulnerabilidade, fases/escala, vitória e recompensa.
9. Não marque menu como pronto se os botões não executarem suas ações.
10. Não declare APK criado, instalado ou testado se isso não ocorreu.
11. Não invente resultados de testes, benchmarks, capturas ou execução.
12. Não pare após a primeira vertical slice. Use-a como gate e continue a campanha.
13. Não pergunte ao usuário sobre decisões técnicas comuns e reversíveis. Escolha a solução sólida e prossiga.
14. Pergunte somente quando uma decisão material, irreversível ou de canon não puder ser resolvida pelos documentos.
15. Se o limite de contexto/sessão impedir terminar tudo de uma vez, deixe o workspace persistente, atualize o progresso, registre exatamente o último ponto validado e retome dali. Não recomece do zero.
16. Não use placeholders como produto final. Placeholders são permitidos durante blockout e devem ser identificados e substituídos no polimento.
17. Não introduza monetização, anúncios intrusivos ou pagamentos para conteúdo essencial.
18. Não copie assets protegidos de jogos existentes. Produza arte original ou use recursos com licença adequada e registre a origem.

## 1.1. Relatório de cada ciclo

Ao concluir cada unidade substancial, informe:
- o que foi criado/alterado;
- arquivos relevantes;
- sistemas integrados;
- testes executados e resultado real;
- limitações não testadas;
- status de cada gate;
- próximo passo exato.

---

# 2. IDENTIDADE DO JOGO E CANON

**Nome:** BOLT · AVENTURA  
**Gênero:** plataforma, ação e aventura 2D.  
**Plataforma prioritária:** Android em paisagem.  
**Renderização:** HTML5 Canvas 2D.  
**Idioma-base:** português brasileiro, com arquitetura preparada para localização.

## 2.1. Premissa narrativa

BOLT é um pequeno robô que desperta em um universo afetado pelo Grande Colapso. Ele encontra NEXO, uma inteligência/máquina temporal associada à travessia entre mundos. A jornada envolve o Núcleo da Eternidade e sete fragmentos relacionados à conexão e ao equilíbrio dos universos.

A campanha percorre sete mundos. Em cada mundo, BOLT enfrenta desafios, encontra personagens, descobre informações e alcança um guardião/chefe associado ao fragmento daquele mundo. A história precisa formar um arco completo, com introdução, desenvolvimento, escalada, clímax e conclusão.

O Arquiteto é o antagonista central registrado no contexto. Respeite as fontes narrativas anexadas para motivações, revelações e desfecho. Não invente canon definitivo para preencher lacunas importantes. Se precisar criar diálogo provisório, marque-o como provisório.

## 2.2. Personagens

**BOLT:** protagonista jogável, pequeno robô com silhueta clara, personalidade comunicada por postura, timing, animações, reações, gestos e interação com o cenário.

**NEXO:** inteligência associada à máquina temporal e companheiro narrativo. Deve orientar e participar de diálogos, eventos e revelações. Sua comunicação deve evoluir de modo coerente com a narrativa aprovada.

**Arquiteto:** antagonista central. Deve ter presença visual e narrativa própria. Não reduzi-lo a um chefe genérico.

NPCs e personagens secundários devem ter função narrativa, orientação, recompensa ou gameplay. Evite NPCs decorativos sem utilidade.

## 2.3. Sete mundos

1. **Cybercore — Origem.** Mundo tecnológico de origem; fragmento/tema de Origem.
2. **Egito Futurista — Memória.** Arquitetura e iconografia de inspiração egípcia reinterpretadas tecnologicamente; fragmento/tema de Memória.
3. **Cidade dos Segredos — Verdade.** Cidade de mistérios, camadas urbanas e descoberta; fragmento/tema de Verdade.
4. **Dark Fantasy — Medo.** Fantasia sombria atmosférica, sem horror gráfico; fragmento/tema de Medo.
5. **Reino Medieval do Pôr do Sol — Luz.** Reino medieval com identidade luminosa e crepuscular; fragmento/tema de Luz.
6. **Vaporwave / Las Vegas — Ilusão.** Neon, espetáculo, arquitetura e distorção visual; fragmento/tema de Ilusão.
7. **Natal / Nova York Futurista — Equilíbrio.** Cidade futurista com ambientação natalina; fragmento/tema de Equilíbrio.

Cada mundo deve ter arquitetura, paleta, materiais, silhuetas, fundos, plataformas, hazards, áudio, inimigos, NPCs, segredos e ritmo próprios. Não fazer sete recolorações de um único tileset.

## 2.4. Estrutura de campanha

- 7 mundos.
- 6 fases por mundo.
- 42 fases principais.
- Fase 6 de cada mundo: encontro culminante com guardião/chefe, fragmento e progressão para o mundo seguinte, conforme blueprint.
- Confronto final com o Arquiteto depois da progressão dos sete mundos, de acordo com o canon aprovado.
- Cada mundo deve conter progressão de dificuldade, introdução e domínio de mecânicas, exploração e recompensa.

## 2.5. Cosméticos e arsenal

O contexto do projeto prevê nove aparências cosméticas: BOLT original, sete aparências temáticas associadas aos mundos e uma aparência secreta/legendária. Cosméticos não podem alterar hitbox, física, cadência, dano, alcance, colisão ou equilíbrio.

O arsenal prevê três armas disponíveis desde o início:
- **Pistola:** disparo confiável e direto.
- **Tríplice:** cobertura mais ampla, com trade-off coerente.
- **Laser:** disparo concentrado e função distinta.

Os comportamentos finais, cadências, dano, alcance, cooldowns e balanceamento devem seguir as especificações de gameplay anexadas quando disponíveis. Não invente valores definitivos como se estivessem aprovados. Use tuning provisório configurável e registre-o.

---

# 3. GAMEPLAY DO PROTAGONISTA

## 3.1. Movimento

Implementar controlador responsivo com:
- movimento horizontal;
- aceleração e desaceleração controladas;
- velocidade máxima configurável;
- controle aéreo;
- gravidade consistente;
- salto variável quando o botão é mantido;
- pulo duplo;
- coyote time;
- jump buffer;
- aterrissagem e recuperação visual;
- colisões robustas com chão, teto, paredes e plataformas;
- estados de movimento separados da apresentação.

A física deve ser independente do FPS. Usar timestep fixo e accumulator. Proteger contra grandes deltas ao retornar de background.

## 3.2. Dash

Dash é uma mecânica aprovada no dossiê original (seção 4.3 e ADR-001-DASH). Deve fazer parte do jogo. Implementar com parâmetros configuráveis e contrato claro de input, duração, velocidade, recarga/cooldown, colisões, cancelamento e feedback. Consultar as especificações anexadas para tuning. Não retirar a mecânica nem alterar arbitrariamente o seu comportamento.

## 3.3. Restrições de habilidades

Não adicionar voo, parry, wall jump, stomp jump ou outras habilidades não aprovadas nos documentos do projeto, salvo decisão explícita posterior do usuário.

## 3.4. Estados

Manter estados explícitos para movimento, combate, dano, interação, morte e transições. A animação deve representar o estado real; não pode ser a fonte da física.

Estados possíveis incluem idle, run, jump, double-jump, fall, land, dash, shoot, hurt, death, interact e victory. Ajuste nomenclatura conforme a arquitetura.

---

# 4. COMBATE, INIMIGOS E CHEFES

## 4.1. Combate

Implementar:
- seleção de arma;
- disparo;
- projéteis e/ou raycast conforme arma;
- hit detection;
- dano;
- invulnerabilidade temporária quando aplicável;
- feedback de acerto;
- feedback de dano recebido;
- morte e remoção segura;
- limites de projéteis e efeitos;
- pausa correta do combate;
- integração com HUD e progressão.

Armas devem ter identidades funcionais, não apenas efeitos cosméticos diferentes.

## 4.2. Inimigos

Criar sistema de IA orientado a estados e dados. Cada arquétipo precisa de:
- função de combate;
- percepção/detecção;
- movimentação;
- telegraph;
- ataque;
- recuperação;
- vulnerabilidades;
- dano e morte;
- reação a colisões;
- parâmetros configuráveis;
- testes de transição e edge cases.

Meta mínima do dossiê: pelo menos cinco arquétipos significativamente distintos por mundo. Não contar recoloração ou simples alteração de HP como arquétipo novo. Reutilize componentes comuns, mas preserve diferenças reais de comportamento.

## 4.3. Chefes

Cada um dos sete mundos deve culminar em um chefe/guardião próprio. Cada chefe deve ter:
- identidade e silhueta;
- arena exclusiva;
- introdução contextual;
- padrões legíveis;
- telegraphs claros;
- fases ou escalada de comportamento;
- janelas de vulnerabilidade;
- contra-jogo;
- feedback de dano;
- condição de derrota/vitória;
- recompensa/fragmento;
- transição narrativa;
- testes de gameplay e regressão.

O confronto final com o Arquiteto deve ser um encontro distinto e narrativamente significativo. Não reaproveitar simplesmente o chefe de um mundo com mais vida.

Combate deve ser justo: evitar ataques inevitáveis fora da tela, telegraphs invisíveis, dano sem leitura ou dependência de precisão incompatível com touch.

---

# 5. LEVEL DESIGN E CONTEÚDO DAS 42 FASES

## 5.1. Progressão funcional das seis fases

Para cada mundo, estruturar as fases com esta curva funcional, adaptando ao blueprint narrativo:

1. **Introdução:** apresentar o mundo e uma mecânica/ameaça central.
2. **Expansão:** aprofundar o vocabulário introduzido.
3. **Exploração:** introduzir caminhos opcionais, segredos e leitura espacial.
4. **Combinação:** combinar mecânicas, inimigos e hazards conhecidos.
5. **Preparação/clímax local:** elevar a tensão e preparar o guardião.
6. **Guardião:** arena e chefe próprios, recompensa e progressão narrativa.

Não repetir a mesma planta de fase 42 vezes. Cada nível precisa de composição, percurso, encontros e desafios próprios.

## 5.2. Documento de cada fase

Cada fase deve ter um registro com:
- ID estável (ex.: `W1-L1`);
- mundo e número;
- título;
- função narrativa;
- objetivo primário;
- objetivos secundários;
- duração estimada baseada em conteúdo real;
- mecânicas introduzidas e combinadas;
- sequência espacial/segmentos;
- geometria de plataformas;
- hazards e suas telegraphs;
- inimigos e posicionamento;
- checkpoints;
- NPCs e diálogos;
- itens, segredos e recompensas;
- assets e áudio;
- curva de dificuldade;
- condição de entrada e saída;
- condição de conclusão;
- riscos de softlock;
- casos de teste;
- status de produção.

## 5.3. Ritmo

A composição deve alternar introdução, aprendizagem, aplicação, variação, desafio, descanso, descoberta, clímax e conclusão. Evitar três segmentos de alta intensidade em sequência. Evitar corredores vazios que só aumentem duração. O tempo estimado deve resultar de conteúdo, não de deslocamento sem função.

## 5.4. Geometria e justiça

- Quedas perigosas devem ser comunicadas.
- Não punir o jogador com morte por pequenas quedas ambíguas.
- Plataformas móveis devem transportar o jogador previsivelmente.
- Colisões precisam corresponder ao visual.
- Não esconder hazards importantes fora do enquadramento.
- Criar rotas opcionais com recompensas legíveis.
- Evitar softlocks e saltos impossíveis com os parâmetros reais do jogador.
- Validar todos os saltos e distâncias usando o controlador implementado.

## 5.5. Conteúdo individual, não procedural vazio

A geração procedural pode auxiliar variação interna, mas não substitui level design autoral. As 42 fases precisam ser individualmente identificáveis, com layouts e conteúdo efetivamente diferentes. Não preencher a campanha com 42 cópias de um template mudando o nome.

---

# 6. SISTEMAS DE PROGRESSÃO E INTERAÇÃO

Implementar:
- checkpoints;
- respawn consistente;
- coleta de fragmentos;
- colecionáveis e segredos;
- recompensas;
- progressão de fases e mundos;
- desbloqueio de cosméticos;
- seleção de aparência;
- inventário ou registro de itens quando especificado;
- NPCs e diálogos;
- eventos narrativos e flags;
- tutorial contextual;
- cutscenes puláveis;
- créditos e conclusão.

Separar estado transitório da fase de progresso persistente. Usar IDs estáveis. Salvar em marcos discretos, nunca a cada frame. Criar schema versionado, validação de dados, tratamento de corrupção e recuperação segura.

---

# 7. INTERFACE, MENUS E UX

Construir telas funcionais para:
- abertura/splash;
- menu principal;
- iniciar/continuar;
- seleção de mundo/fase quando desbloqueada pelo progresso;
- seleção de cosmético;
- configurações;
- áudio;
- controles;
- pausa;
- HUD;
- diálogo;
- loading;
- vitória;
- derrota;
- créditos.

Cada botão deve ter ação real, estado visual, feedback e tratamento de toque. Não deixar elementos decorativos que pareçam clicáveis.

O HUD deve mostrar apenas informação necessária e permanecer legível em paisagem. Não sobrepor controles, avisos, safe areas ou áreas de gameplay importantes.

---

# 8. ANDROID, TOUCH E DISPLAY

Android landscape é o alvo de produto. Touch é o método principal de controle.

## 8.1. Controles touch

Implementar controles virtuais claros e responsivos para:
- movimento;
- salto;
- Dash;
- disparo;
- troca de arma;
- interação quando aplicável.

Suportar multitouch real usando Pointer Events e `pointerId`. O usuário deve poder mover, saltar, usar Dash e disparar simultaneamente quando permitido pelo gameplay.

Tratar:
- `pointerdown`;
- `pointerup`;
- `pointercancel`;
- `lostpointercapture`;
- perda de foco;
- `visibilitychange`;
- pausa;
- suspensão;
- retomada;
- troca de fase;
- orientação e resize.

Evitar input preso, toque fantasma e perda de salto/Dash. Não usar um único estado booleano compartilhado para todos os dedos.

## 8.2. Tela e safe areas

- Canvas deve adaptar-se a proporções de tela diferentes sem distorcer o mundo.
- Usar resolução lógica e escala controlada.
- Considerar `devicePixelRatio` e limitar custo de memória.
- Respeitar `env(safe-area-inset-*)` onde suportado.
- Separar canvas de gameplay e camada DOM de UI/controles quando isso melhorar acessibilidade e input.
- Tratar barras do sistema e modo imersivo como comportamento do wrapper Android; não prometer que navegador comum pode ocultar permanentemente status/navigation bars.
- Garantir consistência entre viewport normal e modo fullscreen disponível.

## 8.3. Lifecycle

Tratar pausa e retomada sem simular grandes deltas. Pausar ou reduzir atualização quando oculto conforme política definida, salvar em marcos seguros e restaurar input sem ações presas.

---

# 9. ARTE, ANIMAÇÃO E ÁUDIO

## 9.1. Direção visual

Criar linguagem visual consistente, com:
- silhuetas identificáveis;
- contraste entre gameplay e cenário;
- leitura de perigos;
- parallax com parcimônia;
- camadas de profundidade;
- animações com antecipação e recuperação;
- efeitos com limites de custo;
- UI integrada à identidade do jogo.

BOLT deve ser reconhecível em todos os mundos e cosméticos. As nove aparências devem preservar hitbox e comportamento.

## 9.2. Assets

Produzir assets originais ou licenciados. Manter catálogo de assets com ID, caminho, função, dimensão, formato, origem/licença, dependências e status de integração. Se começar com formas Canvas e placeholders, documentar o plano de substituição.

## 9.3. Áudio

Criar sistema central com:
- música por mundo;
- variação de chefe;
- transições;
- movimento;
- salto;
- Dash;
- disparos por arma;
- impactos;
- dano;
- coleta;
- checkpoint;
- interação;
- menus;
- eventos narrativos.

Usar áudio original ou licenciado. Implementar volume geral, música e efeitos separados, mute e persistência de configuração. Respeitar autoplay policy do navegador/WebView: iniciar áudio após interação válida do usuário.

---

# 10. ARQUITETURA E ESTRUTURA DO PROJETO

Crie arquitetura modular com ownership claro. Uma estrutura possível:

```text
bolt-aventura/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── src/
│   ├── main.js
│   ├── core/
│   ├── rendering/
│   ├── input/
│   ├── entities/
│   │   ├── player/
│   │   ├── enemies/
│   │   ├── bosses/
│   │   ├── npcs/
│   │   └── projectiles/
│   ├── gameplay/
│   │   ├── physics/
│   │   ├── combat/
│   │   ├── progression/
│   │   └── checkpoints/
│   ├── levels/
│   ├── ui/
│   ├── audio/
│   ├── narrative/
│   └── config/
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
└── docs/
```

Adapte a árvore conforme a implementação real. Não crie arquivos vazios. Evite monólitos e também fragmentação excessiva. Separe dados de nível da lógica quando isso facilitar manutenção e QA.

## 10.1. Sistemas centrais mínimos

- Game/bootstrap;
- GameLoop;
- SceneManager;
- AssetManager;
- InputManager;
- TouchManager;
- InputBuffer;
- Physics/Collision;
- Camera2D;
- PlayerController;
- CombatSystem;
- EnemySystem;
- BossSystem;
- Health/Damage;
- LevelLoader;
- CheckpointSystem;
- SaveManager;
- CampaignProgress;
- DialogueManager;
- CutsceneManager;
- UI/HUD;
- AudioManager;
- PerformanceMonitor;
- Debug/QA utilities.

## 10.2. Game loop e renderização

- `requestAnimationFrame`.
- Física em timestep fixo.
- Accumulator com limite de catch-up.
- Interpolação visual quando apropriado.
- Delta de retomada limitado.
- Culling por câmera.
- Evitar alocação de objetos em loops críticos.
- Reutilizar pools para projéteis/partículas quando medido necessário.
- Evitar operações caras de Canvas por entidade sem necessidade.
- Não otimizar por suposição: medir antes/depois.

---

# 11. PERFORMANCE E QUALIDADE MOBILE

Alvo de referência: Android de aproximadamente 4 GB RAM e MediaTek Helio G99 ou inferior. Buscar estabilidade próxima de 60 FPS quando possível, sem prometer universalidade.

Monitorar:
- frame time médio;
- p95/p99 de frame time;
- tempo de update;
- tempo de renderização;
- número de draw calls aproximado;
- quantidade de entidades ativas;
- projéteis e partículas;
- uso e retenção de memória;
- tempo de carregamento;
- input-to-action latency quando mensurável.

Estratégias:
- limitar resolução interna e DPR;
- reduzir draw calls e mudanças de estado Canvas;
- culling;
- atlas/spritesheets;
- carregamento por mundo/fase;
- descarte de assets não usados;
- pooling quando houver benefício medido;
- limitar partículas e efeitos simultâneos;
- evitar GC spikes;
- evitar listeners duplicados;
- evitar timers/intervals descontrolados;
- evitar lógica de física dependente de FPS;
- reduzir custo de colisões por broad phase simples quando necessário.

Não sacrificar resposta de controles, legibilidade, física ou integridade de conteúdo para melhorar uma métrica isolada.

---

# 12. TESTES E DEFINITION OF DONE

## 12.1. Testes unitários

Cobrir, no mínimo:
- física e colisão;
- jump buffer;
- coyote time;
- pulo duplo;
- Dash;
- estado de input/multitouch;
- dano e invulnerabilidade;
- armas e cooldowns;
- IA e transições;
- chefes e fases;
- checkpoints;
- salvamento/carregamento;
- progressão;
- desbloqueios;
- flags narrativas;
- carregamento de níveis.

## 12.2. Testes de integração

- inicialização → menu;
- iniciar campanha;
- tutorial;
- entrar em fase;
- mover/saltar/Dash;
- combate;
- inimigo;
- checkpoint;
- morte/respawn;
- concluir fase;
- transição/loading;
- salvar e continuar;
- desbloquear mundo;
- derrotar chefe;
- concluir campanha.

## 12.3. Testes mobile

- multitouch simultâneo;
- cancelamento de toque;
- resize;
- proporções diferentes;
- perda de foco;
- pausa e retomada;
- áudio após interação;
- safe areas;
- modo fullscreen quando empacotado;
- estabilidade em sessões longas.

## 12.4. Definition of Done por fase

Uma fase só pode ser marcada como concluída quando:
- carrega pelo fluxo normal;
- possui layout próprio;
- possui objetivo claro;
- contém desafios e conteúdo definidos;
- não possui softlocks conhecidos;
- checkpoints e respawn funcionam quando aplicáveis;
- condição de conclusão funciona;
- transição e progressão persistem corretamente;
- testes automatizados pertinentes passam;
- playtest ou validação manual foi registrado;
- assets provisórios estão identificados;
- status real foi documentado.

Uma fase pode ser `blockout`, `playable`, `content complete`, `polished` ou `validated`; não confundir esses estados.

---

# 13. ROADMAP OPERACIONAL EM 26 ETAPAS

Execute sequencialmente, respeitando dependências. A divisão organiza a produção; não limita a quantidade de ciclos internos necessários.

## ETAPA 01 — Fundação do projeto
Criar workspace, package, index, bootstrap, build local e documentação inicial. Garantir que a aplicação abra e renderize Canvas.

## ETAPA 02 — Arquitetura e contratos
Definir ownership, módulos, eventos, estados, IDs, dados e dependências. Evitar monólito e abstração prematura.

## ETAPA 03 — Game loop e renderer
Implementar requestAnimationFrame, timestep fixo, accumulator, câmera, viewport, escala, DPR controlado e renderização de teste.

## ETAPA 04 — Input desktop e touch
Implementar InputManager, Pointer Events, pointerId, multitouch, cancelamento, buffer e lifecycle.

## ETAPA 05 — Física e colisões
Implementar AABB/sistema consistente, resolução de colisão, chão, teto, paredes, plataformas, plataformas unidirecionais e móveis.

## ETAPA 06 — BOLT e movimentação
Implementar controlador, aceleração, gravidade, corrida, salto, pulo duplo, coyote time, jump buffer, variável de altura, estados e animações provisórias.

## ETAPA 07 — Dash e game feel
Implementar Dash aprovado, feedback de movimento, aterrissagem, partículas e resposta de controles; cobrir regressões.

## ETAPA 08 — Combate e arsenal
Implementar vida, dano, invulnerabilidade, projéteis, seleção de armas, Pistola, Tríplice e Laser, cooldowns configuráveis e feedback.

## ETAPA 09 — Inimigos e IA
Implementar arquitetura de IA e os primeiros arquétipos; garantir diferenças comportamentais e telegraphs legíveis.

## ETAPA 10 — Saúde, morte, respawn e checkpoints
Implementar fluxo de dano, derrota, respawn, checkpoints, estados de fase e recuperação consistente.

## ETAPA 11 — Interações, NPCs e diálogos
Implementar interação, diálogos, flags, condições, orientação e eventos narrativos.

## ETAPA 12 — Colecionáveis, itens e recompensas
Implementar fragmentos, colecionáveis, segredos, itens, recompensas e registro de aquisição.

## ETAPA 13 — Salvamento e progressão
Implementar schema versionado, SaveManager, CampaignProgress, backup/recuperação, desbloqueios e testes de integridade.

## ETAPA 14 — Level runtime e câmera
Implementar carregador, dados de fase, câmera, bounds, hazards, portões, plataformas e transições.

## ETAPA 15 — UI, HUD e menus
Implementar menu principal, pausa, configurações, seleção, HUD, diálogo, vitória, derrota, loading e créditos, todos funcionais.

## ETAPA 16 — Arte, animação e pipeline de assets
Produzir identidade visual consistente, sprites, animações, tilesets, fundos, efeitos e manifesto de assets. Substituir placeholders gradualmente.

## ETAPA 17 — Áudio e narrativa cinematográfica
Implementar AudioManager, música, SFX, diálogos, cutscenes, abertura, eventos e transições narrativas.

## ETAPA 18 — Mundo 1: Cybercore
Construir W1-L1 a W1-L6, inimigos, hazards, NPCs, segredos, identidade visual/sonora e guardião. Fases individuais, jogáveis e concluíveis.

## ETAPA 19 — Mundo 2: Egito Futurista
Construir W2-L1 a W2-L6 com vocabulário ambiental e mecânicas próprias, inimigos distintos e guardião próprio.

## ETAPA 20 — Mundo 3: Cidade dos Segredos
Construir W3-L1 a W3-L6 com exploração, verticalidade/rotas e desafios coerentes com o tema, inimigos e guardião próprios.

## ETAPA 21 — Mundo 4: Dark Fantasy
Construir W4-L1 a W4-L6 com atmosfera, contraste e perigos legíveis, sem horror gráfico, inimigos e guardião próprios.

## ETAPA 22 — Mundo 5: Reino Medieval do Pôr do Sol
Construir W5-L1 a W5-L6 com identidade arquitetônica, mecânicas e encontros próprios.

## ETAPA 23 — Mundo 6: Vaporwave / Las Vegas
Construir W6-L1 a W6-L6 com linguagem visual neon, ilusão espacial legível, desafios e guardião próprios.

## ETAPA 24 — Mundo 7: Natal / Nova York Futurista
Construir W7-L1 a W7-L6, fechar arco dos fragmentos e preparar o confronto final.

## ETAPA 25 — Arquiteto, final, QA global e otimização
Implementar encontro final e conclusão narrativa; auditar 42 fases, todos os sistemas, saves, controles, desempenho, acessibilidade e regressões.

## ETAPA 26 — Android, release e documentação final
Empacotar Android se a toolchain permitir, validar instalação quando possível, preparar APK/AAB conforme credenciais disponíveis, documentação, changelog, instruções de build e checklist de release.

**Regra:** não declarar etapa concluída apenas pela existência de arquivos. Exigir os critérios de aceitação e evidências correspondentes.

---

# 14. VERTICAL SLICE — GATE DE INTEGRAÇÃO

Antes de expandir todos os mundos, construa uma vertical slice representativa que percorra:

inicialização → menu → abertura/tutorial → fase jogável → movimento/salto/pulo duplo/Dash → combate/arma → inimigo → checkpoint → dano/respawn → loading/transição → resultado → save/load.

A vertical slice deve demonstrar integração real, controles mobile e identidade visual inicial. Após validá-la, continue a produção das 42 fases. Não transforme a vertical slice em produto final nem permaneça indefinidamente polindo apenas a primeira fase.

---

# 15. CRITÉRIOS DE ENTREGA FINAL

A entrega final deve incluir:

1. Pasta raiz completa do projeto.
2. Código-fonte HTML/CSS/JavaScript.
3. Assets integrados e manifesto de origem/licença.
4. Dados das 42 fases.
5. Sistemas de gameplay e UI integrados.
6. Testes e scripts de validação.
7. Documentação de arquitetura e execução.
8. Registro de progresso e decisões.
9. Instruções para executar localmente.
10. Build web funcional para testes.
11. Projeto de empacotamento Android, se suportado.
12. APK debug e/ou AAB somente se realmente gerados.
13. Relatório honesto de testes e limitações.

Se conseguir criar arquivos compactados, entregue também ZIP do projeto. Não invente links ou arquivos. Informe os caminhos reais que o ambiente disponibilizar.

## 15.1. O que não conta como entrega final

- um único HTML com quadrado se movendo;
- uma tela inicial sem campanha;
- uma fase repetida 42 vezes;
- inimigos que só mudam de cor;
- chefes com HP alto e um ataque;
- botões sem ação;
- dados de fase não carregáveis;
- assets soltos não integrados;
- placeholders chamados de arte final;
- código que nunca foi executado;
- APK alegado, mas não gerado;
- testes inventados.

---

# 16. INSTRUÇÃO DE INÍCIO IMEDIATO

Comece agora.

1. Leia integralmente os arquivos de contexto anexados, incluindo o Dossiê Mestre e o Adendo HTML5.
2. Confirme as ferramentas e capacidades reais do seu ambiente.
3. Crie a pasta do projeto e a estrutura inicial funcional.
4. Escreva os primeiros arquivos reais.
5. Execute a aplicação e corrija os erros encontrados.
6. Construa a vertical slice conforme esta diretiva.
7. Registre evidências e avance continuamente pelas 26 etapas até concluir a campanha.

Não responda apenas com um plano de como faria. Faça o trabalho no workspace. Se o ambiente não permitir alguma operação, identifique exatamente o bloqueio e continue com as tarefas independentes.

**MISSÃO: CONSTRUIR BOLT · AVENTURA COMPLETO EM HTML5, CSS3, JAVASCRIPT E CANVAS 2D, COM PRIORIDADE ANDROID, PRESERVANDO O CANON E OS REQUISITOS DO DOSSIÊ MESTRE.**
