# Fundação de runtime HTML5 — especificação implementada

## Escopo
Primeira fatia executável Canvas 2D. Não declara vertical slice completa nem substitui a diretiva mestra.

## Clock e loop
FixedStepClock usa timestamp de requestAnimationFrame, passo de 1/60 s, delta máximo de 100 ms e até cinco updates por frame. Excesso de tempo é contabilizado e descartado. GameLoop separa update/render e possui start/stop idempotentes.

## Input
InputState separa ações held de press edges. O edge persiste até ser consumido por um tick. BrowserInput mapeia teclado e Pointer Events, acompanha pointerId para multitouch e limpa ações em blur, visibilitychange, pointercancel, lostpointercapture e dispose.

## Física e player
AABB axis-separated resolve deslocamento horizontal e vertical contra plataformas sólidas. Paredes bloqueiam deslocamento lateral; teto interrompe subida; superfícies superiores recebem aterrissagem. Plataformas marcadas `oneWay` só colidem quando o player cruza sua face superior em movimento descendente, permitindo passagem ascendente e lateral.
Player possui movimento horizontal, gravidade, jump buffer, coyote time e Dash. Dash é interrompido ao encontrar uma parede sólida.

## Renderização
Canvas usa viewport lógico 960×540, escala de ajuste ao container e devicePixelRatio limitado a 2. Possui câmera horizontal simples e placeholders procedurais. O limite de DPR reduz o backing store em aparelhos com densidade alta; a escala lógica preserva proporções do mundo de teste.

## Controles
Teclado: A/← e D/→; Espaço/W/↑ para pulo; Shift/K para Dash. Touch: botões direcionais, PULAR e DASH. Pausa: botão superior ou Esc/P. Não há remapeamento, editor ou configurações persistentes.

## Testes
Vitest cobre clock, input, movimento, parede, teto, aterrissagem e plataformas one-way. Lint/test/build são executados pelo CI Node 22. Teste físico Android permanece pendente.
