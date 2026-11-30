# Inventário de Fases — BOLT · AVENTURA (`1.0.0-rc29`)

> **Arquivo gerado** por `node scripts/gen_inventory.mjs` a partir de `src/levels/data/*.js`. Não edite à mão.
> 44 fases registradas. A coluna "Alcançável" vem de `src/levels/LevelReach.js` (física real do BOLT, **sem Dash**).
> Status de evidência: alcançabilidade = **VALIDADO** (`npm test`); fluxo completo jogável por humano = **PENDENTE**.
> `Meta (s)` é um tempo-par **PROVISIONAL** (ainda não calibrado por playbot/humano).

| ID | Mundo | Título | Meta (s) | Largura (px) | Inimigos | Móveis | Plat. especiais | Checkpoints | Chaves/Portas | Chefe | Alcançável |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| `TUTORIAL` | W1 | Despertar — Treinamento com NEXO | 55 | 2240 | 2 | 1 | 1 | 1 | 0/0 | — | sim |
| `W1-L1` | W1 | W1-L1 · Ruínas do Despertar | 85 | 4124 | 6 | 1 | 1 | 3 | 0/0 | — | sim |
| `W1-L2` | W1 | W1-L2 · Condutos de Energia | 105 | 5343 | 9 | 2 | 1 | 4 | 0/0 | — | sim |
| `W1-L3` | W1 | W1-L3 · Torres de Transmissão | 105 | 5556 | 10 | 2 | 1 | 4 | 1/1 | — | sim |
| `W1-L4` | W1 | W1-L4 · Linha de Montagem Ativa | 120 | 6099 | 11 | 2 | 1 | 5 | 0/0 | — | sim |
| `W1-L5` | W1 | W1-L5 · Cidadela do Núcleo | 130 | 6714 | 13 | 2 | 1 | 5 | 1/1 | — | sim |
| `W1-L6` | W1 | W1-L6 · Câmara do Guardião da Origem | 85 | 1120 | 0 | 0 | 1 | 1 | 0/0 | `boss_w1_guardian` | sim |
| `W2-L1` | W2 | W2-L1 · Dunas Fotovoltaicas | 90 | 4324 | 4 | 1 | 2 | 3 | 0/0 | — | sim |
| `W2-L2` | W2 | W2-L2 · Galeria dos Obeliscos | 105 | 5317 | 9 | 2 | 2 | 4 | 0/0 | — | sim |
| `W2-L3` | W2 | W2-L3 · Pirâmide Invertida | 100 | 5345 | 10 | 2 | 3 | 4 | 1/1 | — | sim |
| `W2-L4` | W2 | W2-L4 · Arquivo de Memória | 115 | 5824 | 11 | 2 | 3 | 5 | 0/0 | — | sim |
| `W2-L5` | W2 | W2-L5 · Salão dos Faraós Crono | 135 | 6875 | 13 | 2 | 3 | 6 | 1/1 | — | sim |
| `W2-L6` | W2 | W2-L6 · Santuário do Guardião da Memória | 90 | 1120 | 0 | 0 | 1 | 1 | 0/0 | `boss_w2_guardian` | sim |
| `W3-L1` | W3 | W3-L1 · Becos de Névoa | 80 | 3965 | 4 | 1 | 0 | 3 | 0/0 | — | sim |
| `W3-L2` | W3 | W3-L2 · Telhados da Vigília | 95 | 4818 | 8 | 2 | 0 | 4 | 1/1 | — | sim |
| `W3-L3` | W3 | W3-L3 · Subsolo das Chaves | 105 | 5634 | 10 | 2 | 0 | 5 | 1/1 | — | sim |
| `W3-L4` | W3 | W3-L4 · Relojoaria Cifrada | 105 | 5425 | 10 | 2 | 0 | 4 | 1/1 | — | sim |
| `W3-L5` | W3 | W3-L5 · Cofre Central da Verdade | 120 | 6281 | 11 | 2 | 0 | 5 | 1/1 | — | sim |
| `W3-L6` | W3 | W3-L6 · Tribunal do Guardião da Verdade | 95 | 1120 | 0 | 1 | 0 | 1 | 0/0 | `boss_w3_guardian` | sim |
| `W4-L1` | W4 | W4-L1 · Floresta de Bruma | 85 | 4049 | 7 | 1 | 2 | 3 | 0/0 | — | sim |
| `W4-L2` | W4 | W4-L2 · Ponte das Lanternas | 100 | 5136 | 8 | 2 | 2 | 4 | 0/0 | — | sim |
| `W4-L3` | W4 | W4-L3 · Catacumbas de Obsidiana | 110 | 5656 | 10 | 2 | 3 | 5 | 1/1 | — | sim |
| `W4-L4` | W4 | W4-L4 · Bastilha dos Espinhos | 120 | 6065 | 12 | 2 | 4 | 5 | 0/0 | — | sim |
| `W4-L5` | W4 | W4-L5 · Torre do Eclipse | 140 | 7082 | 14 | 2 | 3 | 6 | 1/1 | — | sim |
| `W4-L6` | W4 | W4-L6 · Altar do Guardião do Medo | 100 | 1120 | 0 | 0 | 1 | 1 | 0/0 | `boss_w4_guardian` | sim |
| `W5-L1` | W5 | W5-L1 · Muralha Dourada | 90 | 4475 | 8 | 1 | 1 | 4 | 0/0 | — | sim |
| `W5-L2` | W5 | W5-L2 · Aqueduto Crepuscular | 110 | 5622 | 10 | 2 | 1 | 4 | 0/0 | — | sim |
| `W5-L3` | W5 | W5-L3 · Pátio dos Grifos | 110 | 5909 | 11 | 2 | 1 | 5 | 1/1 | — | sim |
| `W5-L4` | W5 | W5-L4 · Cidadela dos Prismas | 125 | 6388 | 12 | 2 | 1 | 5 | 0/0 | — | sim |
| `W5-L5` | W5 | W5-L5 · Ascensão do Ocaso | 140 | 7428 | 14 | 2 | 1 | 6 | 1/1 | — | sim |
| `W5-L6` | W5 | W5-L6 · Trono do Guardião da Luz | 105 | 1120 | 0 | 1 | 2 | 1 | 0/0 | `boss_w5_guardian` | sim |
| `W6-L1` | W6 | W6-L1 · Avenida Sintética | 100 | 4872 | 5 | 1 | 3 | 4 | 0/0 | — | sim |
| `W6-L2` | W6 | W6-L2 · Cassino de Espelhos | 110 | 5732 | 10 | 2 | 2 | 5 | 0/0 | — | sim |
| `W6-L3` | W6 | W6-L3 · Passarela Holográfica | 125 | 6518 | 12 | 2 | 4 | 5 | 1/1 | — | sim |
| `W6-L4` | W6 | W6-L4 · Circuito de Neon | 125 | 6529 | 13 | 2 | 2 | 5 | 0/0 | — | sim |
| `W6-L5` | W6 | W6-L5 · Cobertura da Miragem | 160 | 8570 | 15 | 2 | 5 | 7 | 1/1 | — | sim |
| `W6-L6` | W6 | W6-L6 · Palco do Guardião da Ilusão | 110 | 1120 | 0 | 2 | 1 | 1 | 0/0 | `boss_w6_guardian` | sim |
| `W7-L1` | W7 | W7-L1 · Estação Aurora | 75 | 3715 | 3 | 1 | 1 | 3 | 0/0 | — | sim |
| `W7-L2` | W7 | W7-L2 · Viadutos Nevados | 90 | 4654 | 7 | 2 | 1 | 4 | 0/0 | — | sim |
| `W7-L3` | W7 | W7-L3 · Arranha-Céus de Cristal | 95 | 4976 | 9 | 2 | 1 | 4 | 1/1 | — | sim |
| `W7-L4` | W7 | W7-L4 · Linha Expressa Temporal | 105 | 5515 | 9 | 2 | 1 | 4 | 0/0 | — | sim |
| `W7-L5` | W7 | W7-L5 · Observatório do Equilíbrio | 130 | 6631 | 11 | 2 | 1 | 5 | 1/1 | — | sim |
| `W7-L6` | W7 | W7-L6 · Pináculo do Guardião do Equilíbrio | 115 | 1120 | 0 | 1 | 1 | 1 | 0/0 | `boss_w7_guardian` | sim |
| `FINAL-ARCHITECT` | FINAL | Núcleo da Eternidade — Confronto Final: O Arquiteto | 110 | 1200 | 0 | 1 | 2 | 1 | 0/0 | `boss_final_architect` | sim |
