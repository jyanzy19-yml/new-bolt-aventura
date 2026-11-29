# Catálogo de cosméticos — proposta de implementação

**Status:** implementação de paletas provisórias; nomes/cores sujeitos à aprovação visual.

O catálogo implementa o requisito de nove aparências sem afirmar que os sprites finais já existem. Os IDs são estáveis e independentes dos nomes exibidos.

| ID | Nome provisório | Condição |
|---|---|---|
| `bolt_original` | Original | Disponível desde o início |
| `cybercore_rebuilt` | Cybercore Reforjado | Fragmento da Origem |
| `memory_sands` | Memória das Areias | Fragmento da Memória |
| `truth_noir` | Verdade Noir | Fragmento da Verdade |
| `shadow_abyss` | Sombra Abissal | Fragmento da Sombra |
| `light_aurelia` | Luz de Aurelia | Fragmento da Luz |
| `illusion_neon` | Ilusão Neon | Fragmento da Ilusão |
| `balance_boreal` | Equilíbrio Boreal | Fragmento do Equilíbrio |
| `architect_temporal` | Arquiteto Temporal | Derrotar o Arquiteto Temporal |

## Contrato técnico

- `CampaignProgress.unlocked_cosmetics` registra IDs desbloqueados.
- `CampaignProgress.selected_cosmetic` registra o ID equipado.
- Os sete IDs de fragmento usados pelo catálogo são `origin`, `memory`, `truth`, `shadow`, `light`, `illusion` e `balance`. São chaves técnicas; devem ser usadas consistentemente pelos futuros pickups.
- O pós-jogo usa `architect_defeated=true`.
- CosmeticSystem não grava dados por conta própria; altera o domínio CampaignProgress e solicita persistência ao fluxo chamador.
- O CanvasRenderer recebe uma paleta com `body`, `head`, `eye`, `core` e `feet`.

## Limites

- As nove entradas são paletas de cor, não sprites ou animações independentes.
- Nomes, cores e requisitos são provisórios até aprovação visual.
- Os eventos de coleta de fragmentos e a flag de derrota do Arquiteto ainda não estão conectados a gameplay real.
- Não há preview animado, inventário de itens, raridade ou equipamento por slot.
