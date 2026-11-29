# ADR-0008 — Layout touch HTML5 persistente

- **Status:** ADOTADA
- **Data:** 2026-11-29
- **Escopo:** personalização de posição, tamanho e opacidade dos controles touch.

## Contexto
O produto é Android paisagem e touch-first. O usuário precisa adaptar controles ao dispositivo e à preferência sem misturar configuração local com progresso de campanha. A implementação atual usa um joystick virtual de base fixa para movimento horizontal e botões de ação (ataque, interação, dash e salto).

## Decisão
1. O layout usa coordenadas normalizadas relativas ao `.game-stage`, não pixels absolutos.
2. O schema inicial é v1, com posição do joystick e de cada botão de ação, `size` e `opacity`.
3. O armazenamento local usa a chave `bolt_aventura_touch_layout_v1`, separada do root state da campanha.
4. O editor oferece arraste, ajuste de tamanho/opacidade, restaurar padrão, salvar explicitamente e voltar descartando alterações.
5. Ao abrir o editor, BrowserInput é desativado e limpo; nenhuma ação de gameplay pode ser emitida durante edição.
6. InputState acompanha fontes independentes por ação, para que soltar o joystick não libere uma tecla ou outro ponteiro ainda pressionado.
7. Dados corrompidos, versão desconhecida ou valores fora dos limites resultam em defaults sanitizados.
8. Falha de persistência não pode ser reportada como sucesso; layout editado permanece visível até o usuário decidir como sair.
9. O layout deve manter alvos touch utilizáveis em telas estreitas e safe areas.
10. O joystick possui base fixa e knob que acompanha o ponteiro dentro de um raio limitado; o eixo X é convertido em ações digitais esquerda/direita por deadzone. O eixo Y e velocidade analógica contínua não estão expostos ao gameplay.

## Limites
- Não prova ergonomia em aparelho físico.
- Não inclui perfis múltiplos, gamepad, remapeamento de ações, velocidade analógica contínua, eixo vertical ou calibração por dispositivo.
- Alterações futuras de schema exigem migração ou fallback compatível e testes.

10. A posição aplicada é limitada dinamicamente pelas dimensões reais do controle e do stage, mantendo o alvo dentro da área visível em telas estreitas e após mudanças de tamanho.

11. O layout é reaplicado em eventos de resize; coordenadas normalizadas são novamente limitadas conforme as dimensões reais do stage e dos alvos.
