> **DOCUMENTO HISTÓRICO — IMPLEMENTAÇÃO GODOT.** A implementação ativa foi reconstruída do zero em HTML5/Canvas 2D. Este arquivo preserva requisitos, decisões e evidências do projeto anterior; não use APIs, classes, paths ou comandos Godot como instruções de implementação. Consulte `ADR-0001-HTML5-CLEAN-START.md`, `docs/PROJECT_CONTEXT_HTML5.md`, `docs/technical/00-architecture-principles.md`, `docs/technical/09-current-architecture-map.md` e `docs/technical/12-html5-runtime-foundation.md` para o estado ativo. Requisitos de produto que não dependem da engine podem ser recuperados após validação.

---

# Especificação Android — input touch, tela e áreas seguras

## 1. Input abstrato
O gameplay deve consumir ações lógicas, não depender diretamente de um único tipo de dispositivo. A versão Android usa touch como entrada prioritária. Teclado/gamepad podem servir como dispositivos auxiliares de desenvolvimento e acessibilidade quando aprovados.

## 2. Requisitos de controles
- Movimento, salto, dash e demais ações essenciais têm bindings claros.
- Multitouch simultâneo deve ser testado: movimento + salto + dash, incluindo pressionar e soltar em ordens diferentes.
- Não perder eventos por quedas momentâneas de FPS: avaliar input buffering e consumo no tick de física.
- Evitar que um toque de UI fique preso após pausa, troca de cena, interrupção do app ou saída do dedo da área do botão.
- Definir prioridade para ações simultâneas e feedback de estado.
- Separar estado visual do botão do estado lógico da ação.
- Testar toque rápido, prolongado, repetido e arrasto.
- Garantir que pausa/configurações não deixem comandos de gameplay ativos por trás.

## 3. Orientação e proporção
A orientação oficial do produto é **paisagem**. Configurar o projeto Android para essa orientação e testar proporções comuns e telas alongadas; não distorcer o mundo para preencher espaço. Definir política de letterbox, câmera, UI e áreas extras sem alterar a orientação do dispositivo.

## Decisão de exibição aprovada

Consultar também `docs/decisions/ADR-0003-android-system-bars.md`. A política de produto aprovada é manter as barras de status e navegação do Android ocultas de forma imersiva durante a experiência do jogo, inclusive fora de uma opção de tela cheia; a opção/configuração de Tela cheia permanece DESLIGADA. Não adicionar um toggle que reative ou altere essa decisão sem aprovação. A implementação deve usar as APIs Android/Godot compatíveis com a versão escolhida e reconhecer que o sistema operacional pode revelar barras temporariamente por gestos ou políticas próprias. Nunca posicionar controles essenciais em áreas reservadas a gestos do sistema.

## 4. Barras do sistema e recortes
O requisito do projeto é tratar barra de status, barra de navegação e recortes de tela de forma intencional, inclusive quando a experiência for imersiva. O comportamento exato depende da versão Android, API, configuração do app e dispositivo.

- Separar conteúdo visual que pode se estender da área segura onde botões precisam ser tocáveis.
- Não colocar ações essenciais sob barras, recortes ou regiões de gestos do sistema.
- Não afirmar que o app cobre barras em todos os aparelhos sem validar.
- Testar modo imersivo, barras visíveis e retorno de foco conforme decisão aprovada.
- Verificar mudanças de comportamento entre versões Android e fabricantes.

## 5. Testes de interrupção
Testar chamada/notificação, troca de app, bloqueio/desbloqueio, pausa, retomada, rotação se suportada, perda de foco e retorno. `NOTIFICATION_APPLICATION_PAUSED` deve limpar as ações lógicas mantidas pelo `SceneFlow`, os ponteiros/estado visual de `TouchControls` e os edges pendentes do `ActionBuffer`. Após retomar, somente um novo evento de toque pode iniciar outra ação. Nenhum estado de input deve ficar preso.

## 6. Critério de aprovação
Controles essenciais funcionam consistentemente em multitouch; layout respeita safe areas; barras e recortes são tratados conforme decisão aprovada; interrupções não causam input fantasma, softlock ou perda de progresso.


## 7. Implementação HTML5 — editor de layout touch
- O runtime atual usa ações lógicas e Pointer Events; os botões discretos podem ser reposicionados por coordenadas normalizadas relativas ao `.game-stage`.
- O editor ajusta tamanho e opacidade, restaura defaults, salva explicitamente e permite voltar descartando mudanças.
- O layout fica em LocalStorage separado do progresso de campanha, sob schema v1.
- Durante a edição, BrowserInput é desativado e limpo; arrastar botões não dispara ações de gameplay.
- Ações continuam com alvos touch mínimos e safe-area do shell; ergonomia real precisa de playtest em Android físico.
- **Limite:** joystick analógico/knob, perfis múltiplos, remapeamento e validação de multitouch em dispositivo físico ainda não fazem parte desta entrega.


### Joystick virtual de movimento
- A zona esquerda usa joystick virtual de base fixa; o knob acompanha o ponteiro dentro de um raio limitado.
- O eixo horizontal aplica ações digitais esquerda/direita por deadzone; o eixo vertical não afeta movimento.
- Pointer capture, pointerup/cancel/lostpointercapture, blur e visibilitychange liberam ações e recentralizam o knob.
- Joystick e botões podem ser reposicionados pelo editor; o tamanho/opacidade são configuráveis.

- A posição normalizada é limitada dinamicamente pela dimensão real de cada alvo, impedindo que joystick ou botões sejam arrastados para fora da área útil em telas estreitas.

- O layout é reaplicado em resize e cada controle é novamente limitado por sua dimensão real e pela área útil do stage.
