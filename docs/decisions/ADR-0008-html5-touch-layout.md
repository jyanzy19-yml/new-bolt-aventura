# ADR-0008 — Layout touch HTML5 persistente

- **Status:** ADOTADA
- **Data:** 2026-11-29
- **Escopo:** personalização de posição, tamanho e opacidade dos controles touch.

## Contexto
O produto é Android paisagem e touch-first. O usuário precisa adaptar controles ao dispositivo e à preferência sem misturar configuração local com progresso de campanha. A implementação atual usa botões discretos (esquerda, direita, ataque, interação, dash e salto).

## Decisão
1. O layout usa coordenadas normalizadas relativas ao `.game-stage`, não pixels absolutos.
2. O schema inicial é v1, com posições por ação, `size` e `opacity`.
3. O armazenamento local usa a chave `bolt_aventura_touch_layout_v1`, separada do root state da campanha.
4. O editor oferece arraste, ajuste de tamanho/opacidade, restaurar padrão, salvar explicitamente e voltar descartando alterações.
5. Ao abrir o editor, BrowserInput é desativado e limpo; nenhuma ação de gameplay pode ser emitida durante edição.
6. Dados corrompidos, versão desconhecida ou valores fora dos limites resultam em defaults sanitizados.
7. Falha de persistência não pode ser reportada como sucesso; layout editado permanece visível até o usuário decidir como sair.
8. O layout deve manter alvos touch utilizáveis em telas estreitas e safe areas.
9. Joystick analógico/knob não está incluído nesta decisão; a implementação atual reposiciona botões discretos.

## Limites
- Não prova ergonomia em aparelho físico.
- Não inclui perfis múltiplos, gamepad, remapeamento de ações, joystick analógico ou calibração por dispositivo.
- Alterações futuras de schema exigem migração ou fallback compatível e testes.
