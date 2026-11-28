# BOLT · AVENTURA — Proposta de Direção de Arte Global 2D

<badge>PROPOSTA — NÃO APROVADA</badge>

**Documento:** ART-DIR-001  
**Estado:** submetido para decisão do usuário; não normativo até aprovação explícita.  
**Base:** Bíblia Mestre HTML5 V2, seções 4–9; plano de produção, etapas 05–09 e 21–22.  
**Stack:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite.  
**Escopo desta proposta:** linguagem visual global e diferenciação ambiental dos sete mundos. Nenhum asset final é criado, aprovado ou integrado por este documento.

---

## 1. Autoridade, canon e limites

A Bíblia Mestre define os sete mundos, seus princípios e identidades ambientais, mas não fixa um estilo de ilustração único, pixel grid, resolução final de sprites, proporções definitivas de BOLT, paletas em valores HEX ou tratamento final de materiais.

Consequentemente:

- Os princípios e identidades listados na seção 3 abaixo são derivados do canon documentado.
- Estilos gráficos, famílias cromáticas, materiais, iluminação e recomendações de composição são **propostas**.
- Não transformar qualquer proposta em canon sem aprovação explícita.
- Não produzir spritesheets finais, portraits, tilesets, ícones finais, HUD definitivo ou VFX finais antes da aprovação do conceito correspondente.
- Não alterar nomes, relações, motivações, fragmentos, chefes ou lore para justificar uma solução visual.
- Placeholders atuais do Canvas são blockouts técnicos, não referências aprovadas de arte.

## 2. Problema de direção visual

O jogo precisa de uma identidade visual reconhecível como uma única obra, mas os sete mundos não podem parecer recolorações do mesmo tileset. A direção deve resolver simultaneamente:

1. **Unidade de marca:** BOLT, NEXO, HUD, tipografia, ícones e feedback precisam continuar reconhecíveis entre mundos.
2. **Identidade ambiental:** arquitetura, materiais, silhuetas, iluminação, plataformas, hazards e VFX precisam comunicar o mundo sem depender apenas de cor.
3. **Legibilidade de plataforma:** chão, bordas, superfícies perigosas, plataformas móveis, projéteis, inimigos e interações devem ser reconhecíveis em tela pequena.
4. **Consistência de escala:** BOLT, inimigos e objetos interativos precisam manter leitura coerente na resolução lógica atual de 800×450, sem assumir que essa resolução será a resolução final de arte.
5. **Viabilidade Android:** a direção não pode depender de blur, glow, partículas ou camadas de parallax ilimitadas para funcionar.
6. **Pipeline reproduzível:** cada asset deverá ter ID, dimensões, pivô, origem, licença, dependências, estado de aprovação, fallback e política de preload.

## 3. Canon ambiental — sem alteração

| Mundo | Princípio | Identidade canônica documentada | Direção visual proposta, ainda não aprovada |
|---|---|---|---|
| 1. Cybercore | Origem | Tecnologia, estruturas digitais e ruínas de origem | Ruínas tecnológicas modulares, estruturas de dados interrompidas, metal industrial e sinais de energia; contraste entre sistemas desligados e focos de ressonância |
| 2. Egito Futurista | Memória | Arquitetura egípcia, tecnologia e vestígios temporais | Volumes monumentais, pedra trabalhada, geometria solar e inscrições tecnológicas; integração respeitosa entre arquitetura histórica e ficção científica |
| 3. Cidade dos Segredos | Verdade | Cidade urbana, mistério, investigação e informação | Fachadas em camadas, becos, arquivos, sinalização, interiores reservados e pistas ambientais; a Bíblia V2 não fixa período histórico nem movimento arquitetônico |
| 4. Dark Fantasy | Medo | Fantasia sombria atmosférica, mistério e silhuetas legíveis | Massas arquitetônicas verticais, ruínas, neblina controlada, fontes de luz localizadas e formas que comuniquem perigo sem esconder plataformas |
| 5. Reino Medieval do Pôr do Sol | Luz | Castelos, vilas, pontes e luz dourada | Arquitetura medieval acolhedora, pedra, madeira, pontes e camadas de paisagem; luz de fim de tarde como elemento de composição |
| 6. Vaporwave / Las Vegas | Ilusão | Neon, hologramas, cenários artificiais e percepção | Sinalização luminosa, superfícies reflexivas estilizadas, geometria urbana exagerada e cenários artificiais; efeitos nunca podem apagar silhuetas jogáveis |
| 7. Natal / Nova York Futurista | Equilíbrio | Inverno urbano, luzes festivas, comunidade e integração | Cidade vertical de inverno, neve, fachadas, transporte, luzes festivas e sinais de tecnologia; calor humano e frio ambiental coexistem |

**Ponto de reconciliação:** a Bíblia V2 é a referência visual normativa deste documento. Não consolidar Art Déco/1920s para o Mundo 3 nem substituir o princípio Medo do Mundo 4 por outro termo sem uma atualização explícita das fontes canônicas.

## 4. Três direções globais candidatas

### A. Pixel art 2D de alta definição

**Descrição:** sprites e tilesheets com grade de pixels deliberada, paletas limitadas e animação quadro a quadro.

**Vantagens propostas**
- Silhuetas e leitura podem ser muito claras em escala mobile.
- Atlas e limites de cor são previsíveis.
- Linguagem visual forte e coerente entre mundos.

**Custos e riscos**
- Exige grid, escala e regras de subpixel rigorosas.
- Efeitos de iluminação e materiais podem ficar caros em produção.
- Misturar pixel art com UI vetorial sem regras claras pode quebrar a unidade visual.

**Decisão pendente:** pixel grid, resolução nativa dos sprites, escala inteira e política de filtragem.

### B. Ilustração 2D estilizada com silhuetas gráficas — recomendação técnica preliminar

**Descrição:** personagens e objetos em sprites 2D com formas limpas, contornos seletivos, volumes simplificados, gradientes restritos e textura ambiental controlada.

**Vantagens propostas**
- Permite que os sete mundos tenham materiais e arquitetura próprios sem abandonar a identidade global.
- Mantém boa leitura em diferentes densidades de tela.
- Combina com spritesheets, tilesets modulares, fundos em camadas e UI vetorial.
- Permite reservar detalhes de alta frequência para planos de fundo sem poluir a zona jogável.

**Custos e riscos**
- Requer guia rigoroso de contorno, textura, iluminação e proporções.
- Sem uma folha de estilo, assets de artistas diferentes podem divergir.
- Gradientes, transparências e efeitos precisam de budgets medidos.

**Decisão pendente:** espessura de contorno, nível de textura, proporção entre formas geométricas e orgânicas e uso de gradientes.

### C. Ilustração vetorial 2D

**Descrição:** formas vetoriais, geometria limpa, curvas e preenchimentos controlados, com rasterização no Canvas.

**Vantagens propostas**
- Escala com facilidade.
- É consistente com a tecnologia Canvas 2D.
- Permite UI e elementos ambientais com linguagem formal unificada.

**Custos e riscos**
- Pode produzir aparência excessivamente plana se não houver profundidade/materialidade.
- Geometrias muito detalhadas aumentam custo de desenho e manutenção.
- Personagens e animações podem exigir regras específicas para preservar expressividade.

**Decisão pendente:** proporção de vetores versus sprites rasterizados, tratamento de contorno e profundidade.

### Recomendação preliminar

A opção **B — ilustração 2D estilizada com silhuetas gráficas** é a recomendação técnica inicial para avaliação, não uma decisão aprovada. Ela oferece flexibilidade para diferenciar materiais e atmosferas dos sete mundos, preservando a leitura de plataforma e a viabilidade de spritesheets/Canvas.

A opção A pode ser preferida se o usuário desejar explicitamente uma estética pixel-art. A opção C pode ser preferida se a intenção for uma identidade mais gráfica e minimalista. Nenhuma opção deve ser integrada antes da decisão do usuário.

## 5. Princípios visuais globais propostos

### 5.1 Silhueta antes do detalhe

- BOLT deve ser reconhecível em tamanho reduzido e em contraluz.
- Inimigos devem ter perfis visuais distintos por função, não apenas por cor.
- Plataformas sólidas, plataformas especiais, hazards e elementos decorativos devem possuir contornos/valores de luminância diferenciáveis.
- O jogador deve conseguir identificar uma rota segura sem precisar interpretar textura fina.

### 5.2 Hierarquia de planos

Proposta de três níveis ambientais:
1. **Plano de gameplay:** plataformas, BOLT, inimigos, hazards, pickups, checkpoints e interações.
2. **Plano de suporte:** arquitetura e objetos que contextualizam o caminho sem competir com colisões.
3. **Plano atmosférico:** céu, skyline, partículas discretas e parallax.

Elementos do plano atmosférico não podem usar a mesma intensidade de contraste de hazards ou entidades jogáveis.

### 5.3 Luz e valor

- A leitura deve funcionar em escala de cinza, não apenas por matiz.
- Luz decorativa não pode ser confundida com pickup ou checkpoint.
- Brilho deve ser reservado para informação funcional, energia ou pontos focais.
- Bloom/blur em tempo real não é requisito visual; preferir arte pré-processada ou efeitos limitados.

### 5.4 Materiais

Atribuir vocabulário material próprio por mundo: metal/vidro tecnológico; pedra monumental; madeira, tecido e metal urbano; pedra orgânica e vegetação sombria; madeira/pedra medieval; superfícies sintéticas/neon; vidro, metal, neve e iluminação festiva.

As famílias acima são propostas de produção, não uma lista fechada de assets.

### 5.5 VFX

Cada efeito precisa de:
- função de gameplay;
- duração;
- escala;
- origem/pivô;
- prioridade visual;
- regra de interrupção;
- budget de partículas;
- fallback de baixa qualidade.

Efeito que encobre o jogador, telegraph, plataforma ou projétil deve ser rejeitado.

## 6. Personagem, inimigos e chefes

### BOLT
A Bíblia exige identidade reconhecível e comunicação por gestos, pausas e reações, mas não fixa proporções, materiais ou face final. A folha de personagem deverá conter vistas, escala em gameplay, expressões, pivôs e silhuetas de movimento. A proposta de estilo global não autoriza fechar o design final de BOLT.

### NEXO
A representação deverá comunicar função de máquina temporal/companheiro sem disputar a silhueta de BOLT. Formato, presença física, projeção, cor e animação permanecem decisões visuais pendentes.

### Inimigos e chefes
Cada arquétipo precisa de silhueta e linguagem de telegraph próprias. A arte deve comunicar antecipação, alcance e janela de resposta. A direção visual não autoriza criar novos nomes, lore ou mecânicas de chefes.

## 7. UI/HUD e mobile

Proposta de unidade global:
- tipografia e escala consistentes;
- ícones com gramática visual comum;
- estados claros de normal, pressionado, indisponível, selecionado, alerta e concluído;
- alto contraste;
- alvos touch e espaçamentos adequados;
- safe areas e orientação landscape;
- HUD que não encubra zonas de perigo ou a leitura de plataforma.

A aparência final da UI/HUD continua dependente da Etapa 09 e de aprovação própria. O overlay técnico de loading existente não deve ser tratado como kit visual final.

## 8. Restrições técnicas preliminares

Os valores abaixo são **hipóteses de trabalho**, não budgets aprovados:

- Canvas lógico atual: 800×450; preservar o contrato até decisão técnica fundamentada.
- Preferir atlas por mundo ou conjunto funcional quando reduzir troca de textura e overhead sem elevar excessivamente memória.
- Evitar filtros caros por entidade/frame; medir blur, glow, shadow e composição alpha.
- Separar resolução lógica de resolução de apresentação; considerar DPR e escalonamento.
- Prever perfil Eco/Normal/Alto/Ultra sem remover informação crítica de gameplay.
- Manter placeholders com nomes/IDs explícitos e não misturá-los a assets aprovados.
- Registrar bytes comprimidos, dimensão decodificada, pivô, frame count, FPS de animação, dependências, licença e estado de aprovação no manifesto.

Nenhum limite numérico de memória, atlas ou partículas deve ser fechado antes da produção de um conjunto piloto e medição em hardware de referência.

## 9. Pipeline de aprovação

1. Usuário escolhe uma das três direções globais ou solicita uma quarta.
2. Registrar a decisão como canon visual aprovado.
3. Criar concept de BOLT e aprovar a folha do protagonista.
4. Aprovar o kit de UI/HUD.
5. Produzir um kit piloto de um mundo, testar em escala nativa e validar leitura.
6. Ajustar o guia técnico e os budgets a partir do piloto.
7. Somente então produzir os sete kits de mundo e spritesheets finais.

A aprovação deve identificar a versão exata do documento/concept. Feedback genérico não transforma uma proposta em asset aprovado.

## 10. Decisões solicitadas ao usuário

| ID | Decisão | Estado |
|---|---|---|
| ART-DIR-001-A | Escolher Pixel Art, Ilustração 2D estilizada ou Vetorial 2D | AGUARDANDO |
| ART-DIR-001-B | Aprovar ou rejeitar a recomendação preliminar da opção B | AGUARDANDO |
| ART-DIR-001-C | Confirmar se a Bíblia V2 é a autoridade final para as identidades dos sete mundos | AGUARDANDO |
| ART-DIR-001-D | Aprovar a linguagem global de contorno, textura, iluminação e VFX | AGUARDANDO |
| ART-DIR-001-E | Autorizar a produção de concept art de BOLT após a decisão global | AGUARDANDO |

## 11. Critério de encerramento da Etapa 05

A Etapa 05 só pode ser marcada como concluída quando:
- uma direção global estiver explicitamente aprovada;
- cada mundo possuir vocabulário visual documentado;
- a unidade de BOLT/NEXO/UI estiver definida;
- critérios de legibilidade mobile e performance estiverem documentados;
- as propostas rejeitadas estiverem preservadas como histórico, sem serem usadas em produção.

**Estado final deste documento:** proposta pronta para revisão; nenhuma decisão visual foi aplicada ao jogo e nenhum asset final foi produzido.
