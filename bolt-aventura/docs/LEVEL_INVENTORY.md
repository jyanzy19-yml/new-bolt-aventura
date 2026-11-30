# Inventário de Fases — BOLT · AVENTURA (`1.0.0-rc46`)

> **Arquivo gerado** por `node scripts/gen_inventory.mjs` a partir de `src/levels/data/*.js`. Não edite à mão.
> 44 fases registradas. A coluna "Alcançável" vem de `src/levels/LevelReach.js` (física real do BOLT, **sem Dash**).
> Status de evidência: alcançabilidade = **VALIDADO** (`npm test`); fluxo completo jogável por humano = **PENDENTE**.
> `Meta (s)` é um tempo-par **PROVISIONAL** (ainda não calibrado por playbot/humano).

| ID | Mundo | Título | Meta (s) | Largura (px) | Inimigos | Móveis | Plat. especiais | Checkpoints | Chaves/Portas | Chefe | Alcançável |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| `TUTORIAL` | W1 | Despertar — Treinamento Interativo com NEXO | 75 | 3120 | 1 | 0 | 1 | 1 | 0/0 | — | sim |
| `W1-L1` | W1 | W1-L1 · Ruínas do Despertar | 120 | 6386 | 10 | 0 | 2 | 4 | 0/0 | — | sim |
| `W1-L2` | W1 | W1-L2 · Condutos de Energia | 140 | 7853 | 13 | 1 | 2 | 5 | 0/0 | — | sim |
| `W1-L3` | W1 | W1-L3 · Torres de Transmissão | 160 | 9047 | 15 | 1 | 2 | 6 | 1/1 | — | sim |
| `W1-L4` | W1 | W1-L4 · Linha de Montagem Ativa | 185 | 10252 | 17 | 1 | 2 | 7 | 0/0 | — | sim |
| `W1-L5` | W1 | W1-L5 · Cidadela do Núcleo | 210 | 11691 | 19 | 1 | 2 | 8 | 1/1 | — | sim |
| `W1-L6` | W1 | W1-L6 · Câmara do Guardião da Origem | 85 | 1280 | 0 | 0 | 1 | 1 | 0/0 | `boss_w1_guardian` | sim |
| `W2-L1` | W2 | W2-L1 · Dunas Fotovoltaicas | 120 | 6396 | 6 | 0 | 3 | 4 | 0/0 | — | sim |
| `W2-L2` | W2 | W2-L2 · Galeria dos Obeliscos | 135 | 7670 | 12 | 1 | 4 | 5 | 0/0 | — | sim |
| `W2-L3` | W2 | W2-L3 · Pirâmide Invertida | 150 | 8662 | 14 | 1 | 3 | 6 | 1/1 | — | sim |
| `W2-L4` | W2 | W2-L4 · Arquivo de Memória | 190 | 10480 | 17 | 1 | 3 | 7 | 0/0 | — | sim |
| `W2-L5` | W2 | W2-L5 · Salão dos Faraós Crono | 220 | 12068 | 19 | 1 | 3 | 8 | 1/1 | — | sim |
| `W2-L6` | W2 | W2-L6 · Santuário do Guardião da Memória | 90 | 1280 | 0 | 0 | 1 | 1 | 0/0 | `boss_w2_guardian` | sim |
| `W3-L1` | W3 | W3-L1 · Becos de Névoa | 105 | 5743 | 8 | 0 | 1 | 4 | 0/0 | — | sim |
| `W3-L2` | W3 | W3-L2 · Telhados da Vigília | 135 | 7586 | 12 | 1 | 2 | 5 | 1/1 | — | sim |
| `W3-L3` | W3 | W3-L3 · Subsolo das Chaves | 160 | 9285 | 15 | 1 | 2 | 6 | 1/1 | — | sim |
| `W3-L4` | W3 | W3-L4 · Relojoaria Cifrada | 190 | 10668 | 17 | 1 | 2 | 7 | 1/1 | — | sim |
| `W3-L5` | W3 | W3-L5 · Cofre Central da Verdade | 205 | 11727 | 19 | 1 | 2 | 8 | 1/1 | — | sim |
| `W3-L6` | W3 | W3-L6 · Tribunal do Guardião da Verdade | 95 | 1280 | 0 | 1 | 0 | 1 | 0/0 | `boss_w3_guardian` | sim |
| `W4-L1` | W4 | W4-L1 · Floresta de Bruma | 115 | 6113 | 10 | 0 | 3 | 4 | 0/0 | — | sim |
| `W4-L2` | W4 | W4-L2 · Ponte das Lanternas | 135 | 7721 | 12 | 1 | 4 | 5 | 0/0 | — | sim |
| `W4-L3` | W4 | W4-L3 · Catacumbas de Obsidiana | 160 | 9065 | 15 | 1 | 3 | 6 | 1/1 | — | sim |
| `W4-L4` | W4 | W4-L4 · Bastilha dos Espinhos | 205 | 11208 | 18 | 1 | 5 | 7 | 0/0 | — | sim |
| `W4-L5` | W4 | W4-L5 · Torre do Eclipse | 230 | 12900 | 21 | 1 | 4 | 8 | 1/1 | — | sim |
| `W4-L6` | W4 | W4-L6 · Altar do Guardião do Medo | 100 | 1280 | 0 | 0 | 1 | 1 | 0/0 | `boss_w4_guardian` | sim |
| `W5-L1` | W5 | W5-L1 · Muralha Dourada | 130 | 7105 | 11 | 0 | 2 | 5 | 0/0 | — | sim |
| `W5-L2` | W5 | W5-L2 · Aqueduto Crepuscular | 145 | 8115 | 13 | 1 | 2 | 5 | 0/0 | — | sim |
| `W5-L3` | W5 | W5-L3 · Pátio dos Grifos | 160 | 9397 | 15 | 1 | 2 | 6 | 1/1 | — | sim |
| `W5-L4` | W5 | W5-L4 · Cidadela dos Prismas | 185 | 10512 | 17 | 1 | 2 | 7 | 0/0 | — | sim |
| `W5-L5` | W5 | W5-L5 · Ascensão do Ocaso | 215 | 12430 | 20 | 1 | 2 | 8 | 1/1 | — | sim |
| `W5-L6` | W5 | W5-L6 · Trono do Guardião da Luz | 105 | 1280 | 0 | 0 | 2 | 1 | 0/0 | `boss_w5_guardian` | sim |
| `W6-L1` | W6 | W6-L1 · Avenida Sintética | 135 | 7311 | 8 | 0 | 4 | 5 | 0/0 | — | sim |
| `W6-L2` | W6 | W6-L2 · Cassino de Espelhos | 135 | 7633 | 12 | 1 | 2 | 5 | 0/0 | — | sim |
| `W6-L3` | W6 | W6-L3 · Passarela Holográfica | 165 | 9322 | 15 | 1 | 2 | 6 | 1/1 | — | sim |
| `W6-L4` | W6 | W6-L4 · Circuito de Neon | 190 | 10824 | 17 | 1 | 4 | 7 | 0/0 | — | sim |
| `W6-L5` | W6 | W6-L5 · Cobertura da Miragem | 205 | 11869 | 19 | 1 | 2 | 8 | 1/1 | — | sim |
| `W6-L6` | W6 | W6-L6 · Palco do Guardião da Ilusão | 110 | 1280 | 0 | 2 | 0 | 1 | 0/0 | `boss_w6_guardian` | sim |
| `W7-L1` | W7 | W7-L1 · Estação Aurora | 110 | 6167 | 9 | 0 | 2 | 4 | 0/0 | — | sim |
| `W7-L2` | W7 | W7-L2 · Viadutos Nevados | 130 | 7327 | 12 | 1 | 2 | 5 | 0/0 | — | sim |
| `W7-L3` | W7 | W7-L3 · Arranha-Céus de Cristal | 150 | 8589 | 14 | 1 | 2 | 6 | 1/1 | — | sim |
| `W7-L4` | W7 | W7-L4 · Linha Expressa Temporal | 190 | 10676 | 17 | 1 | 2 | 7 | 0/0 | — | sim |
| `W7-L5` | W7 | W7-L5 · Observatório do Equilíbrio | 210 | 11921 | 19 | 1 | 2 | 8 | 1/1 | — | sim |
| `W7-L6` | W7 | W7-L6 · Pináculo do Guardião do Equilíbrio | 115 | 1280 | 0 | 0 | 1 | 1 | 0/0 | `boss_w7_guardian` | sim |
| `FINAL-ARCHITECT` | FINAL | Núcleo da Eternidade — Confronto Final: O Arquiteto | 110 | 1200 | 0 | 1 | 2 | 1 | 0/0 | `boss_final_architect` | sim |
