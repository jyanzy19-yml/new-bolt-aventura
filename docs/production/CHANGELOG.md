# Changelog — BOLT · AVENTURA

## 2026-11-29 — Fundação interativa Canvas 2D
- Substituído o shell estático por protótipo interativo com menu, pausa e reinício.
- Adicionado clock em passo fixo com delta/catch-up limitados.
- Adicionado input com press edges, teclado, Pointer Events, multitouch e cleanup.
- Adicionado player com movimento, jump buffer/coyote time e Dash.
- Adicionado renderer Canvas 2D com viewport lógico 960×540, DPR limitado e câmera horizontal.
- Adicionada resolução AABB por eixo para paredes, teto, chão e plataformas one-way.
- Dash agora é interrompido por colisão com parede.
- Adicionados testes Vitest para clock, input, movimento e colisões.
- Atualizados README, contrato de agentes, plano de 26 etapas, status, handoff e mapas técnicos.
- Limites: sem campanha, save, combate, áudio, Capacitor, APK ou validação física.


## 2026-11-29 — Combate básico e vida
- Implementado HealthComponent reutilizável e saúde provisória de BOLT.
- Recuperados parâmetros provisórios históricos para aceleração, salto, Dash, vida, dano e Pistola Crono; nenhum foi declarado balanceamento final.
- Implementada Pistola Crono com attack buffer, cooldown, projétil, colisão com inimigos e bloqueio por terreno sólido.
- Adicionado patrulheiro de Cybercore como protótipo de teste, sem canonizar o arquétipo.
- Adicionado overlay de derrota/retry e HUD provisória de vida/arma.
- Tríplice Prisma e Laser Nexo continuam propostas; sem implementação antes de contrato e justificativa de progressão.

## 2026-11-29 — Dados de fase e colisão swept
- Extraída a área de teste Cybercore para definição declarativa, schema validator e PhaseRegistry imutável.
- Implementada colisão AABB swept por eixo para evitar tunneling em paredes finas.
- Projéteis usam substeps e verificam terreno/alvos ao longo do trajeto.
- Testes ampliados para colisões rápidas e registro de fases.

## 2026-11-29 — Checkpoint e respawn
- Adicionado checkpoint de teste em dados declarativos da área Cybercore.
- Implementado CheckpointManager com ativação automática, respawn e reset para início.
- Retry após derrota reaparece no checkpoint ativo; reinício manual limpa checkpoint.
- Estado ainda não persistido; SaveSystem HTML5 permanece etapa separada.

## 2026-11-29 — Double jump aprovado por W1-L1
- Implementado um pulo aéreo adicional, preservado após o salto do chão e restaurado no pouso.
- Testes cobrem salto do chão → pulo aéreo → bloqueio do terceiro salto e reset no pouso.
- A decisão segue o blueprint aprovado W1-L1; wall-jump e outros saltos não foram inferidos.

## 2026-11-29 — W1-L1 blockout ativo
- Adicionado blockout declarativo W1-L1 com quatro segmentos, seção vertical curta, encontro opcional placeholder e checkpoint no abrigo.
- Runtime passa a carregar W1-L1 em vez da sala de teste genérica.
- Adicionado limite de queda e derrota forçada; retry reaparece no checkpoint ativo.
- Geometria, inimigo e ID do checkpoint permanecem provisórios; NEXO, interação, segredo e narrativa final pendentes.

## 2026-11-29 — Trigger narrativo de NEXO
- Implementado NarrativeTriggerSystem one-shot e zona de sinal fragmentado em W1-L1.
- Renderer indica a zona antes da ativação; status anuncia o sinal após overlap.
- Diálogo, cutscene, voz e orientação narrativa completa permanecem pendentes.

## 2026-11-29 — Tutorial e interação W1-L1
- Adicionado TutorialSystem com cinco prompts progressivos para movimento, interação, salto, altura variável e pulo duplo.
- Adicionado InteractionSystem one-shot, ação E e botão touch INTERAGIR.
- Âncora de interação marcada como placeholder não canônico; conteúdo final continua pendente.
- Testes ampliados para tutorial, interação e isolamento de press edges.
