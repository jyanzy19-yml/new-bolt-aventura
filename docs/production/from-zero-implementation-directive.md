# BOLT · AVENTURA — Diretiva de produção HTML5 e continuidade

**Tipo:** mandato operacional de produção e execução  
**Projeto:** BOLT · AVENTURA — O Despertar dos Sete Universos  
**Destino de produto:** aplicativo Android em paisagem  
**Stack ativa:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite  
**Áudio:** Web Audio API  
**Entrada:** Pointer Events, teclado de desenvolvimento e camada de input multitouch  
**Empacotamento Android:** Capacitor permanece candidato, condicionado a ADR e prova técnica  
**Plano de produção:** `docs/production/32-stage-production-plan.md`  
**Bíblia normativa:** `docs/game-design/BOLT_MASTER_BIBLE_HTML5_V2.md`  
**Autoridade operacional superior:** `MASTER_DIRECTIVE.md`

> **Correção de autoridade:** este documento substitui integralmente as instruções históricas Godot/GDScript que ocupavam anteriormente este caminho. O projeto ativo é HTML5/Canvas 2D. Não criar, restaurar ou executar `project.godot`, cenas Godot, GDScript, autoloads, export presets ou pipelines Godot. Referências Godot preservadas no histórico não são instruções operacionais.

## 1. Mandato de produção

Entregar BOLT · AVENTURA como uma aventura de plataforma e ação 2D completa, funcional, conectável e empacotável para Android, cobrindo o escopo aprovado de sete mundos e 42 fases. Não encerrar o trabalho após auditoria, planejamento, documentação, arquitetura ou vertical slice. Esses marcos são gates internos de qualidade; depois de aprovados, a produção deve continuar pela próxima unidade do plano de 32 etapas.

A documentação define o produto; o código implementa os contratos; os testes e as evidências demonstram o comportamento. Nunca declarar implementado aquilo que existe apenas como especificação, placeholder, mock ou proposta.

O projeto atual é uma reconstrução limpa na stack HTML5. Não é uma migração de runtime Godot. Inspecionar o repositório e reutilizar a implementação HTML5 existente antes de criar módulos, serviços ou abstrações. Não duplicar sistemas já existentes.

## 2. Precedência, canon e limites de decisão

Aplicar a seguinte precedência:
1. decisões explícitas e atuais do usuário;
2. `MASTER_DIRECTIVE.md` e ADRs aceitos;
3. Bíblia Mestre HTML5 e bíblias de narrativa, personagens, mundos, gameplay e UI/UX;
4. plano de produção de 32 etapas, roadmap e Definition of Done;
5. contratos técnicos, padrões de engenharia e critérios de QA;
6. propostas provisórias claramente identificadas.

Preservar o canon: Bolt, NEXO, o Grande Colapso, Núcleo da Eternidade, sete fragmentos, sete universos, sequência aprovada dos mundos, Arquiteto Temporal, tema final e estrutura de campanha. Não inventar nomes próprios, reviravoltas, poderes, personagens, guardiões, itens ou regras de mundo como se fossem aprovados. Lacunas de apresentação e balanceamento podem receber propostas provisórias, isoladas e rastreáveis; não transformá-las em canon.

Não remover mecânicas aprovadas. Dash permanece. Não introduzir voo ou parry. Jump buffer, coyote time, double/variable jump e demais comportamentos devem seguir a especificação de gameplay vigente. Não retunar física ou input por preferência subjetiva sem tarefa, evidência e rastreabilidade.

## 3. Escopo de produto obrigatório

- Campanha: sete mundos × seis fases = 42 fases, sete fragmentos, sete portais dimensionais e confronto final com o Arquiteto Temporal.
- Mundos, ordem, identidade, fragmentos e guardiões: conforme a Bíblia Mestre e a Bíblia dos Mundos reconciliadas.
- Personagem principal: Bolt; companheiro narrativo e funcional: NEXO.
- Sistemas: movimento, colisão, combate, armas aprovadas, inimigos, chefes, interação, NPCs, diálogos, objetivos, segredos, checkpoints, progressão, skins, inventário e recompensas conforme especificações aprovadas.
- Modos de dificuldade: História, Difícil e Superdifícil.
- Perfis gráficos: Eco, Normal, Alto e Ultra, sujeitos à viabilidade medida no dispositivo.
- Apresentação: abertura/cutscenes, tutorial, menus, HUD, pausa, configurações, loading, resultados, créditos, feedback audiovisual e acessibilidade.
- Conteúdo visual e sonoro final exige proveniência/licença e aprovação conforme o fluxo de assets. Blockouts e placeholders devem permanecer identificados como provisórios.

Cada fase precisa ter identidade, geometria, ritmo, encontros, objetivos, checkpoints, segredos e critérios de conclusão próprios. Não simular 42 fases trocando apenas paletas ou nomes sobre o mesmo layout.

## 4. Stack e arquitetura de runtime

Stack operacional: HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Usar Web Audio API para áudio e Pointer Events para entrada. Não introduzir framework, engine ou dependência de runtime sem necessidade demonstrada, compatibilidade, licença e decisão arquitetural registrada.

Separar responsabilidades sem fragmentar excessivamente:
- bootstrap e ciclo de vida da aplicação;
- clock e fixed-step loop;
- input, action buffering e adaptação multitouch;
- motor do jogador, física e colisão;
- combate, dano, inimigos e chefes;
- dados de fase, validação de conteúdo e runtime de nível;
- câmera, viewport, Canvas surface e renderers;
- UI, navegação, HUD e feedback;
- assets, loading e áudio;
- persistência, checkpoints e progresso da campanha;
- adaptadores de plataforma Android;
- testes, ferramentas de validação e observabilidade.

Manter contratos explícitos, dependências direcionais, estado mutável localizado e IDs estáveis. Evitar monólitos, globais mutáveis, dependências circulares, singletons genéricos, abstrações prematuras e duas fontes de verdade para o mesmo estado.

A lógica determinística deve ser independente da frequência de renderização. O fixed-step loop precisa limitar delta acumulado e passos por frame, evitando espirais de atualização. Input press/release não pode desaparecer silenciosamente durante quedas de FPS.

## 5. Android, orientação e input

O produto final é destinado a Android em paisagem. A execução em browser desktop serve para desenvolvimento e QA, não altera o destino de produto. Capacitor/WebView ainda depende de ADR e prova técnica; não declarar empacotamento aprovado antes dessa validação.

Requisitos:
- touch como entrada prioritária e multitouch real;
- Pointer Events com identificação individual dos ponteiros e tratamento de `pointercancel`;
- áreas de toque confortáveis, hit targets ampliados e controles configuráveis quando previsto;
- preservar press/release, buffer e ordem lógica de ações;
- não deixar input preso após pause, blur, visibilitychange, perda de foco, interrupção, troca de fase ou disposal;
- respeitar safe areas, recortes, regiões de gesto e barras do sistema conforme ADR;
- pause/resume consistente e bloqueio de input em estados terminais;
- orientação paisagem e resize previsível sem distorcer a viewport lógica.

Alvo de referência: Android modesto, incluindo classe de 4 GB RAM/MediaTek Helio G99 e cenários inferiores. 60 FPS é meta de engenharia quando cena e hardware permitirem; 30 FPS estável é fallback preferível a comportamento irregular. Não prometer desempenho sem medições identificadas.

## 6. Física, combate e gameplay

Usar timestep fixo para simulação. Definir unidades, limites de velocidade, aceleração, gravidade, colisões e tolerâncias de forma consistente. Colisões devem evitar tunneling, penetração persistente, jitter e resolução dependente da ordem acidental de entidades.

Movimento precisa contemplar os recursos de salto aprovados, Dash, buffer de input, coyote time e transições coerentes entre estados. Controles touch e teclado devem acionar o mesmo vocabulário semântico de ações.

Combate deve separar disparo, cooldown, projéteis, dano, vida, invulnerabilidade/feedback, estados de inimigos e regras de encontro. Cada arma precisa de identidade funcional, alcance, cadência, feedback e papel de balanceamento conforme canon. Inimigos precisam de telegraph legível, comportamento verificável e interação justa com o jogador. Chefes exigem fases, padrões, transições, arena, vitória/derrota e recompensa especificados.

Não usar botões decorativos, colisões invisíveis, inimigos sem comportamento ou objetivos que não possam ser concluídos. Evitar softlocks e eventos duplicados.

## 7. Fases, dados e progressão

Conteúdo de fase deve ser validável antes de entrar no runtime. Validar IDs únicos, limites, spawn, geometria, checkpoints, objetivos, inimigos, interações, saídas e referências a assets. Dados devem ser separados da lógica quando isso favorecer autoria, balanceamento e QA.

Cada fase deve declarar:
- ID estável, mundo e posição na campanha;
- limites, spawn e geometria;
- objetivo principal e condições de conclusão;
- objetivos secundários e segredos opcionais;
- encontros, inimigos, hazards e interações;
- checkpoints e política de respawn;
- referências de arte/áudio com proveniência;
- transições, dependências e critérios de QA.

A progressão deve distinguir desbloqueio, conclusão, fragmentos, itens, skins, flags narrativas e configurações. Recompensas não podem duplicar em reentrada, retry ou recuperação de save.

## 8. Persistência, checkpoints e integridade

Persistência deve separar claramente:
1. estado transitório de frame/ação;
2. estado de sessão/fase;
3. estado de checkpoint;
4. estado persistente de campanha;
5. configurações do usuário.

Definir schema versionado e IDs estáveis. O modelo de dados deve contemplar somente campos aprovados, incluindo progresso de mundo/fase, fragmentos, desbloqueios, inventário/recompensas, flags necessárias e posição de retomada. Configurações devem ter política própria de persistência.

A escolha entre LocalStorage e IndexedDB depende de volume, integridade e requisitos reais; registrar decisão técnica antes de consolidar a implementação. A escrita deve evitar substituir um save válido por dados parciais. Validar payload, versão, limites e tipos; prever migração, recuperação, cópia/backup quando aplicável e tratamento explícito de corrupção. Não apagar dados válidos silenciosamente.

Testar: novo jogo, salvar, continuar, cold start, reload, interrupção inesperada, checkpoint, retry, mudança de fase, save inválido, versão antiga, migração e duplicação de recompensas. O fluxo Novo Jogo/Continuar deve refletir dados reais, não apenas estado em memória.

## 9. Assets, loading e áudio

Loading deve representar trabalho real: descoberta, fetch/leitura, decode, preparação e liberação de recursos. Não usar espera artificial, percentual inventado ou duração fixa para simular progresso. Exibir progresso verificável, erro, retry/cancelamento quando aplicável e impedir interação prematura. Pré-carregar somente o que reduz stutter de forma demonstrável.

Manter manifesto de assets com IDs, paths, tipo, dimensões/duração, origem/licença, uso, política de preload e estimativa de memória. Liberar recursos por fase/mundo quando não forem mais necessários.

Web Audio deve contemplar unlock por gesto, buses, limites de vozes, volume/mute, pause, foco e lifecycle Android. Música, ambiência e efeitos devem respeitar identidade de cada mundo e possuir fallback/erro controlado. Não declarar áudio final enquanto houver placeholders ou ausência de mix.

## 10. UI, acessibilidade e feedback

Menu, HUD, pausa, configurações, loading, resultados e telas de campanha devem ter navegação funcional e estados vazios, erro, indisponibilidade, vitória e derrota. Cada controle deve possuir ação real, feedback e comportamento previsível.

Preservar legibilidade em paisagem e proporções de tela diferentes. Considerar safe areas, contraste, tamanho de texto, redução de flashes/tremor e opções de áudio conforme escopo. Tutorial deve ensinar pela ação e não bloquear a campanha por elementos opcionais. A primeira execução pode apresentar introdução/tutorial; repetições devem respeitar o estado de conclusão e a opção de pular aprovada.

## 11. Performance e qualidade

Medir frame time, p95/p99 quando possível, FPS, memória, custo de renderização, número de entidades, draw calls, assets carregados, áudio, stutter e temperatura em hardware identificado. Registrar cena, duração, resolução, perfil gráfico, versão e condições do teste.

Otimizar somente com hipótese e medição antes/depois. Preservar física, input, conteúdo, feedback e identidade visual. Não reduzir escopo ou fidelidade sem justificativa e aprovação quando afetar a experiência.

Toda mudança substancial deve incluir testes determinísticos e regressão. Cobrir input, multitouch, pointercancel, baixo FPS, física, colisão, Dash, combate, IA, checkpoints, transições, loading, áudio, persistência, corrupção/migração, acessibilidade e lifecycle.

## 12. Execução autônoma, Git e colaboração

O escopo documentado está autorizado para implementação incremental. Não pedir aprovação para tarefas rotineiras já cobertas por canon, ADRs e plano. Pausar apenas diante de decisão material não especificada, alteração irreversível de produto, credenciais/assinatura, risco de perda de dados, conflito de ownership ou dependência externa incontornável.

Antes de cada tarefa:
1. confirmar repositório, branch, HEAD e estado de PRs;
2. ler as fontes normativas pertinentes e o estado de continuidade;
3. mapear arquivos e contratos existentes;
4. declarar paths sob ownership do escritor atual;
5. implementar a menor unidade coerente;
6. executar lint, testes, build e validadores pertinentes;
7. revisar diff, regressões, documentação e evidências;
8. atualizar handoff/continuidade e abrir ou atualizar PR.

GitHub `main` é fonte de verdade. Nunca force push, reescreva histórico, altere visibilidade, sobrescreva trabalho concorrente ou faça merge sem autorização explícita do proprietário. Não editar a branch de outro agente sem transferência clara de ownership. Evitar PRs concorrentes sobre os mesmos paths.

## 13. Plano de produção e gates

O plano operacional é `docs/production/32-stage-production-plan.md`. Executar suas etapas na ordem e manter rastreabilidade. Cada etapa precisa de escopo, entregáveis, critérios de aceite, testes, riscos, evidências e handoff. A matriz de 26 etapas é apenas crosswalk histórico.

Aprovar gates com evidência correspondente:
- documentação/arquitetura não equivale a runtime implementado;
- lint não equivale a testes;
- testes unitários não equivalem a teste browser;
- browser não equivale a WebView Android;
- build não equivale a instalação física;
- execução em um aparelho não comprova performance em toda a classe de dispositivos.

## 14. Relatório obrigatório por marco

Registrar:
- branch, base, HEAD e PR;
- paths e sistemas alterados;
- funcionalidades concluídas, parciais e ausentes;
- comandos de validação executados e resultados;
- validações não executadas e motivo;
- bugs por severidade, riscos e decisões pendentes;
- estado rastreável de mundos/fases e requisitos;
- evidência de browser, WebView ou Android físico, quando realmente executada;
- próximo passo concreto e dependências.

A conclusão global exige sete mundos e 42 fases concluíveis, narrativa integrada, chefes e confronto final funcionais, menus/configurações/progressão/saves testados, assets e áudio integrados, controles Android validados, QA documentado e build de distribuição reproduzível. Se o ambiente não permitir exportar, instalar ou testar Android, declarar precisamente o gate pendente; nunca alegar validação inexistente.

## 15. Instrução de retomada

Ao iniciar ou retomar o trabalho, leia `MASTER_DIRECTIVE.md`, esta diretiva, a Bíblia Mestre HTML5, o plano de 32 etapas, ADRs relevantes e `docs/production/CONTINUITY.md`. Depois inspecione o estado real do repositório e escolha a próxima unidade funcional não concluída.

**Não responda apenas com um plano. Execute trabalho verificável no repositório, valide-o e deixe continuidade suficiente para outro agente retomar sem adivinhar.**
