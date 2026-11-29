# ADR-0009 — Catálogo de cosméticos e persistência

- **Status:** ADOTADA PARA IMPLEMENTAÇÃO PROVISÓRIA
- **Data:** 2026-11-29
- **Escopo:** nove aparências de Bolt, desbloqueio, seleção e renderização.

## Decisão
1. O catálogo possui nove IDs estáveis: `bolt_original`, sete paletas por fragmento e `architect_temporal` pós-jogo.
2. A paleta padrão é desbloqueada no início.
3. Cada paleta de mundo é desbloqueada pela posse do fragmento correspondente; a paleta final exige `architect_defeated=true`.
4. Os IDs técnicos de fragmento são `origin`, `memory`, `truth`, `shadow`, `light`, `illusion` e `balance`.
5. O estado de desbloqueio/equipamento vive em `CampaignProgress.unlocked_cosmetics` e `selected_cosmetic`; não criar armazenamento paralelo.
6. CosmeticSystem reconcilia desbloqueios no load e permite seleção apenas de itens desbloqueados.
7. CanvasRenderer aplica a paleta selecionada aos elementos geométricos de Bolt.
8. Nomes e paletas são provisórios; arte final não é inferida da existência do catálogo.

## Consequências e limites
- A seleção sobrevive a reinicializações quando CampaignProgress é persistido.
- Os pickups de fragmento e a flag final do Arquiteto ainda precisam chamar a reconciliação.
- Alterações de IDs exigem migração de save.
- O sistema atual não fornece spritesheets, animações ou preview de personagem em tempo real.
