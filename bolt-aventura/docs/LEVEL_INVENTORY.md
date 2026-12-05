# Inventário de Fases — BOLT · AVENTURA (`1.0.0-rc95`)

> **Arquivo gerado** por `node scripts/gen_inventory.mjs` a partir de `src/levels/data/*.js`. Não edite à mão.
> 50 fases registradas. A coluna "Alcançável" vem de `src/levels/LevelReach.js` (física real do BOLT, **sem Dash**).
> Status de evidência: alcançabilidade = **VALIDADO** (`npm test`); fluxo completo jogável por humano = **PENDENTE**.
> `Meta (s)` é um tempo-par **PROVISIONAL** (ainda não calibrado por playbot/humano).

| ID | Mundo | Título | Meta (s) | Largura (px) | Altura (px) | Inimigos | Móveis | Plat. especiais | Checkpoints | Chaves/Portas | Chefe | Alcançável |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| `TUTORIAL` | W1 | Despertar — Treinamento Interativo com NEXO | 75 | 3120 | 600 | 1 | 0 | 1 | 1 | 0/0 | — | sim |
| `W1-L1` | W1 | W1-L1 · Ruínas do Despertar | 165 | 12573 | 1620 | 22 | 1 | 9 | 8 | 0/0 | — | sim |
| `W1-L2` | W1 | W1-L2 · Condutos de Energia | 185 | 13292 | 1650 | 23 | 2 | 10 | 9 | 0/0 | — | sim |
| `W1-L3` | W1 | W1-L3 · Torres de Transmissão | 205 | 14006 | 1680 | 26 | 2 | 11 | 10 | 1/1 | — | sim |
| `W1-L4` | W1 | W1-L4 · Linha de Montagem Ativa | 230 | 14616 | 1710 | 28 | 2 | 13 | 9 | 0/0 | — | sim |
| `W1-L5` | W1 | W1-L5 · Cidadela do Núcleo | 255 | 15591 | 1740 | 29 | 2 | 15 | 11 | 1/1 | — | sim |
| `W1-L6` | W1 | W1-L6 · Câmara do Guardião da Origem | 85 | 1280 | 680 | 0 | 0 | 1 | 1 | 0/0 | `boss_w1_guardian` | sim |
| `W2-L1` | W2 | W2-L1 · Dunas Fotovoltaicas | 165 | 12634 | 1620 | 22 | 1 | 9 | 8 | 0/0 | — | sim |
| `W2-L2` | W2 | W2-L2 · Galeria dos Obeliscos | 180 | 13196 | 1650 | 23 | 2 | 11 | 9 | 0/0 | — | sim |
| `W2-L3` | W2 | W2-L3 · Pirâmide Invertida | 195 | 14250 | 1680 | 26 | 2 | 11 | 9 | 1/1 | — | sim |
| `W2-L4` | W2 | W2-L4 · Arquivo de Memória | 235 | 14582 | 1710 | 28 | 2 | 13 | 9 | 0/0 | — | sim |
| `W2-L5` | W2 | W2-L5 · Salão dos Faraós Crono | 265 | 15541 | 1740 | 29 | 2 | 15 | 10 | 1/1 | — | sim |
| `W2-L6` | W2 | W2-L6 · Santuário do Guardião da Memória | 90 | 1280 | 680 | 0 | 0 | 1 | 1 | 0/0 | `boss_w2_guardian` | sim |
| `W3-L1` | W3 | W3-L1 · Becos de Névoa | 150 | 13236 | 1620 | 22 | 1 | 9 | 9 | 0/0 | — | sim |
| `W3-L2` | W3 | W3-L2 · Telhados da Vigília | 180 | 13539 | 1650 | 22 | 2 | 11 | 9 | 1/1 | — | sim |
| `W3-L3` | W3 | W3-L3 · Subsolo das Chaves | 205 | 13954 | 1680 | 26 | 2 | 11 | 9 | 1/1 | — | sim |
| `W3-L4` | W3 | W3-L4 · Relojoaria Cifrada | 235 | 14606 | 1710 | 27 | 2 | 13 | 9 | 1/1 | — | sim |
| `W3-L5` | W3 | W3-L5 · Cofre Central da Verdade | 250 | 15855 | 1740 | 29 | 2 | 15 | 10 | 1/1 | — | sim |
| `W3-L6` | W3 | W3-L6 · Tribunal do Guardião da Verdade | 95 | 1280 | 680 | 0 | 1 | 0 | 1 | 0/0 | `boss_w3_guardian` | sim |
| `W4-L1` | W4 | W4-L1 · Eldoria — Vila dos Duendes | 150 | 11108 | 1920 | 16 | 1 | 1 | 6 | 0/0 | — | sim |
| `W4-L2` | W4 | W4-L2 · Sylvandor — Floresta Mística | 170 | 11288 | 2120 | 15 | 1 | 6 | 6 | 0/0 | — | sim |
| `W4-L3` | W4 | W4-L3 · Arvand — Reino Subterrâneo | 265 | 12028 | 2380 | 14 | 5 | 5 | 7 | 1/1 | — | sim |
| `W4-L4` | W4 | W4-L4 · Aquária — Cidade das Águas | 170 | 11648 | 2160 | 14 | 5 | 4 | 7 | 0/0 | — | sim |
| `W4-L5` | W4 | W4-L5 · Valtherion — Palácio dos Magos e Elfos | 195 | 12108 | 2280 | 13 | 3 | 5 | 7 | 1/1 | — | sim |
| `W4-L6` | W4 | W4-L6 · Albéria — Cidade Branca do Poente | 180 | 11708 | 2160 | 14 | 2 | 2 | 7 | 0/0 | — | sim |
| `W4-L7` | W4 | W4-L7 · Aurelion — Cidade das Montanhas Gigantes | 195 | 11948 | 2480 | 13 | 4 | 4 | 7 | 1/1 | — | sim |
| `W4-L8` | W4 | W4-L8 · Ignis — Forja dos Encantamentos | 265 | 12188 | 2280 | 11 | 5 | 7 | 7 | 1/1 | — | sim |
| `W4-L9` | W4 | W4-L9 · Noctheria — Reino do Crepúsculo | 240 | 12348 | 2240 | 16 | 2 | 6 | 7 | 0/0 | — | sim |
| `W4-L10` | W4 | W4-L10 · Oníria — Reino dos Sonhos | 200 | 12048 | 2280 | 12 | 4 | 6 | 7 | 0/0 | — | sim |
| `W4-L11` | W4 | W4-L11 · Drakoria — Reino dos Castelos e Dragões | 215 | 12428 | 2360 | 17 | 3 | 4 | 7 | 1/1 | — | sim |
| `W4-L12` | W4 | W4-L12 · Eclipsia — Castelo de MALAKOR | 240 | 10480 | 2140 | 11 | 2 | 6 | 5 | 0/0 | `boss_w4_guardian` | sim |
| `W5-L1` | W5 | W5-L1 · Muralha Dourada | 175 | 12541 | 1620 | 22 | 1 | 8 | 8 | 0/0 | — | sim |
| `W5-L2` | W5 | W5-L2 · Aqueduto Crepuscular | 190 | 13570 | 1650 | 23 | 2 | 10 | 9 | 0/0 | — | sim |
| `W5-L3` | W5 | W5-L3 · Pátio dos Grifos | 205 | 13643 | 1680 | 26 | 2 | 10 | 9 | 1/1 | — | sim |
| `W5-L4` | W5 | W5-L4 · Cidadela dos Prismas | 230 | 14446 | 1710 | 28 | 2 | 12 | 10 | 0/0 | — | sim |
| `W5-L5` | W5 | W5-L5 · Ascensão do Ocaso | 260 | 15618 | 1740 | 29 | 2 | 15 | 10 | 1/1 | — | sim |
| `W5-L6` | W5 | W5-L6 · Trono do Guardião da Luz | 105 | 1280 | 680 | 0 | 0 | 2 | 1 | 0/0 | `boss_w5_guardian` | sim |
| `W6-L1` | W6 | W6-L1 · Avenida Sintética | 180 | 12926 | 1620 | 22 | 1 | 9 | 8 | 0/0 | — | sim |
| `W6-L2` | W6 | W6-L2 · Cassino de Espelhos | 180 | 13450 | 1650 | 23 | 2 | 11 | 9 | 0/0 | — | sim |
| `W6-L3` | W6 | W6-L3 · Passarela Holográfica | 210 | 14537 | 1680 | 26 | 2 | 11 | 10 | 1/1 | — | sim |
| `W6-L4` | W6 | W6-L4 · Circuito de Neon | 235 | 14711 | 1710 | 28 | 2 | 13 | 10 | 0/0 | — | sim |
| `W6-L5` | W6 | W6-L5 · Cobertura da Miragem | 250 | 15806 | 1740 | 29 | 2 | 15 | 10 | 1/1 | — | sim |
| `W6-L6` | W6 | W6-L6 · Palco do Guardião da Ilusão | 110 | 1280 | 680 | 0 | 2 | 0 | 1 | 0/0 | `boss_w6_guardian` | sim |
| `W7-L1` | W7 | W7-L1 · Estação Aurora | 155 | 13059 | 1620 | 22 | 1 | 9 | 9 | 0/0 | — | sim |
| `W7-L2` | W7 | W7-L2 · Viadutos Nevados | 175 | 12818 | 1650 | 23 | 2 | 11 | 8 | 0/0 | — | sim |
| `W7-L3` | W7 | W7-L3 · Arranha-Céus de Cristal | 195 | 13991 | 1680 | 26 | 2 | 11 | 9 | 1/1 | — | sim |
| `W7-L4` | W7 | W7-L4 · Linha Expressa Temporal | 235 | 14378 | 1710 | 28 | 2 | 13 | 9 | 0/0 | — | sim |
| `W7-L5` | W7 | W7-L5 · Observatório do Equilíbrio | 255 | 16023 | 1740 | 29 | 2 | 14 | 10 | 1/1 | — | sim |
| `W7-L6` | W7 | W7-L6 · Pináculo do Guardião do Equilíbrio | 115 | 1280 | 680 | 0 | 0 | 1 | 1 | 0/0 | `boss_w7_guardian` | sim |
| `FINAL-ARCHITECT` | FINAL | Núcleo da Eternidade — Confronto Final: O Arquiteto | 110 | 1200 | 600 | 0 | 1 | 2 | 1 | 0/0 | `boss_final_architect` | sim |
