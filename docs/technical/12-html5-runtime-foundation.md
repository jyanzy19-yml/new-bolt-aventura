# Fundação de runtime HTML5 — especificação implementada

## Escopo
Esta especificação descreve a primeira fatia executável Canvas 2D. Não declara vertical slice completa nem substitui a diretiva mestra.

## Clock e loop
FixedStepClock usa timestamps de requestAnimationFrame, passo padrão de 1/60 s, delta máximo de 100 ms e até cinco updates por frame. Excesso de tempo é contabilizado e descartado para impedir catch-up ilimitado. GameLoop separa update e render, permite start/stop idempotentes e reinicia o relógio em stop/start.

## Input
InputState separa ações held de press edges. Um edge permanece disponível até ser consumido por um tick de simulação. BrowserInput mapeia teclado e botões Pointer Events, acompanha pointerId para multitouch e limpa ações em blur, visibilitychange, pointercancel, lostpointercapture e dispose.

## Player e mundo de teste
O player possui retângulo de colisão, velocidade horizontal, gravidade, salto com jump buffer/coyote time e Dash com duração limitada. O mundo é definido por dados de plataformas. Nesta versão, colisão cobre somente pouso vertical em superfícies horizontais; não representa o contrato final de física.

## Renderização
Canvas 2D adapta backing store ao tamanho CSS e limita devicePixelRatio a 2. O renderer possui câmera horizontal simples e desenha player/plataformas como placeholders procedurais.

## Controles
Teclado: A/← e D/→; Espaço/W/↑ para pulo; Shift/K para Dash. Touch: botões direcionais, PULAR e DASH. Pausa: botão superior ou Esc/P. Não há remapeamento, editor de controles ou configurações persistentes.

## Testes
Vitest cobre clock, input state e regras iniciais do player. Lint/test/build devem ser executados pelo CI Node 22 e registrados no handoff. Teste físico Android permanece pendente.
