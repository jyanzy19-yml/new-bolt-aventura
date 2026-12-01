# Inventário de Fases — BOLT · AVENTURA (`1.0.0-rc60`)

> **Arquivo gerado** por `node scripts/gen_inventory.mjs` a partir de `src/levels/data/*.js`. Não edite à mão.
> 44 fases registradas. A coluna "Alcançável" vem de `src/levels/LevelReach.js` (física real do BOLT, **sem Dash**).
> Status de evidência: alcançabilidade = **VALIDADO** (`npm test`); fluxo completo jogável por humano = **PENDENTE**.
> `Meta (s)` é um tempo-par **PROVISIONAL** (ainda não calibrado por playbot/humano).

| ID | Mundo | Título | Meta (s) | Largura (px) | Inimigos | Móveis | Plat. especiais | Checkpoints | Chaves/Portas | Chefe | Alcançável |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| `TUTORIAL` | W1 | Despertar — Treinamento Interativo com NEXO | 75 | 3120 | 1 | 0 | 1 | 1 | 0/0 | — | sim |
| `W1-L1` | W1 | W1-L1 · Ruínas do Despertar | 120 | 8097 | 13 | 0 | 4 | 5 | 0/0 | — | sim |
| `W1-L2` | W1 | W1-L2 · Condutos de Energia | 140 | 8816 | 14 | 1 | 6 | 6 | 0/0 | — | sim |
| `W1-L3` | W1 | W1-L3 · Torres de Transmissão | 160 | 9530 | 17 | 1 | 6 | 7 | 1/1 | — | sim |
| `W1-L4` | W1 | W1-L4 · Linha de Montagem Ativa | 185 | 10140 | 19 | 1 | 8 | 6 | 0/0 | — | sim |
| `W1-L5` | W1 | W1-L5 · Cidadela do Núcleo | 210 | 11115 | 20 | 1 | 10 | 8 | 1/1 | — | sim |
| `W1-L6` | W1 | W1-L6 · Câmara do Guardião da Origem | 85 | 1280 | 0 | 0 | 1 | 1 | 0/0 | `boss_w1_guardian` | sim |
| `W2-L1` | W2 | W2-L1 · Dunas Fotovoltaicas | 120 | 8158 | 13 | 0 | 4 | 5 | 0/0 | — | sim |
| `W2-L2` | W2 | W2-L2 · Galeria dos Obeliscos | 135 | 8720 | 14 | 1 | 6 | 6 | 0/0 | — | sim |
| `W2-L3` | W2 | W2-L3 · Pirâmide Invertida | 150 | 9774 | 17 | 1 | 6 | 6 | 1/1 | — | sim |
| `W2-L4` | W2 | W2-L4 · Arquivo de Memória | 190 | 10106 | 19 | 1 | 8 | 6 | 0/0 | — | sim |
| `W2-L5` | W2 | W2-L5 · Salão dos Faraós Crono | 220 | 11065 | 20 | 1 | 10 | 7 | 1/1 | — | sim |
| `W2-L6` | W2 | W2-L6 · Santuário do Guardião da Memória | 90 | 1280 | 0 | 0 | 1 | 1 | 0/0 | `boss_w2_guardian` | sim |
| `W3-L1` | W3 | W3-L1 · Becos de Névoa | 105 | 8760 | 13 | 0 | 4 | 6 | 0/0 | — | sim |
| `W3-L2` | W3 | W3-L2 · Telhados da Vigília | 135 | 9063 | 13 | 1 | 6 | 6 | 1/1 | — | sim |
| `W3-L3` | W3 | W3-L3 · Subsolo das Chaves | 160 | 9478 | 17 | 1 | 6 | 6 | 1/1 | — | sim |
| `W3-L4` | W3 | W3-L4 · Relojoaria Cifrada | 190 | 10130 | 18 | 1 | 8 | 6 | 1/1 | — | sim |
| `W3-L5` | W3 | W3-L5 · Cofre Central da Verdade | 205 | 11379 | 20 | 1 | 10 | 7 | 1/1 | — | sim |
| `W3-L6` | W3 | W3-L6 · Tribunal do Guardião da Verdade | 95 | 1280 | 0 | 1 | 0 | 1 | 0/0 | `boss_w3_guardian` | sim |
| `W4-L1` | W4 | W4-L1 · Floresta de Bruma | 115 | 8573 | 13 | 0 | 4 | 6 | 0/0 | — | sim |
| `W4-L2` | W4 | W4-L2 · Ponte das Lanternas | 135 | 8464 | 14 | 1 | 6 | 5 | 0/0 | — | sim |
| `W4-L3` | W4 | W4-L3 · Catacumbas de Obsidiana | 160 | 9500 | 17 | 1 | 6 | 6 | 1/1 | — | sim |
| `W4-L4` | W4 | W4-L4 · Bastilha dos Espinhos | 205 | 10227 | 19 | 1 | 8 | 7 | 0/0 | — | sim |
| `W4-L5` | W4 | W4-L5 · Torre do Eclipse | 230 | 11799 | 20 | 1 | 10 | 7 | 1/1 | — | sim |
| `W4-L6` | W4 | W4-L6 · Altar do Guardião do Medo | 100 | 1280 | 0 | 0 | 1 | 1 | 0/0 | `boss_w4_guardian` | sim |
| `W5-L1` | W5 | W5-L1 · Muralha Dourada | 130 | 8065 | 13 | 0 | 4 | 5 | 0/0 | — | sim |
| `W5-L2` | W5 | W5-L2 · Aqueduto Crepuscular | 145 | 9094 | 14 | 1 | 6 | 6 | 0/0 | — | sim |
| `W5-L3` | W5 | W5-L3 · Pátio dos Grifos | 160 | 9167 | 17 | 1 | 6 | 6 | 1/1 | — | sim |
| `W5-L4` | W5 | W5-L4 · Cidadela dos Prismas | 185 | 9970 | 19 | 1 | 8 | 7 | 0/0 | — | sim |
| `W5-L5` | W5 | W5-L5 · Ascensão do Ocaso | 215 | 11142 | 20 | 1 | 10 | 7 | 1/1 | — | sim |
| `W5-L6` | W5 | W5-L6 · Trono do Guardião da Luz | 105 | 1280 | 0 | 0 | 2 | 1 | 0/0 | `boss_w5_guardian` | sim |
| `W6-L1` | W6 | W6-L1 · Avenida Sintética | 135 | 8450 | 13 | 0 | 4 | 5 | 0/0 | — | sim |
| `W6-L2` | W6 | W6-L2 · Cassino de Espelhos | 135 | 8974 | 14 | 1 | 6 | 6 | 0/0 | — | sim |
| `W6-L3` | W6 | W6-L3 · Passarela Holográfica | 165 | 10061 | 17 | 1 | 6 | 7 | 1/1 | — | sim |
| `W6-L4` | W6 | W6-L4 · Circuito de Neon | 190 | 10235 | 19 | 1 | 8 | 7 | 0/0 | — | sim |
| `W6-L5` | W6 | W6-L5 · Cobertura da Miragem | 205 | 11330 | 20 | 1 | 10 | 7 | 1/1 | — | sim |
| `W6-L6` | W6 | W6-L6 · Palco do Guardião da Ilusão | 110 | 1280 | 0 | 2 | 0 | 1 | 0/0 | `boss_w6_guardian` | sim |
| `W7-L1` | W7 | W7-L1 · Estação Aurora | 110 | 8583 | 13 | 0 | 4 | 6 | 0/0 | — | sim |
| `W7-L2` | W7 | W7-L2 · Viadutos Nevados | 130 | 8342 | 14 | 1 | 6 | 5 | 0/0 | — | sim |
| `W7-L3` | W7 | W7-L3 · Arranha-Céus de Cristal | 150 | 9515 | 17 | 1 | 6 | 6 | 1/1 | — | sim |
| `W7-L4` | W7 | W7-L4 · Linha Expressa Temporal | 190 | 9902 | 19 | 1 | 8 | 6 | 0/0 | — | sim |
| `W7-L5` | W7 | W7-L5 · Observatório do Equilíbrio | 210 | 11547 | 20 | 1 | 10 | 7 | 1/1 | — | sim |
| `W7-L6` | W7 | W7-L6 · Pináculo do Guardião do Equilíbrio | 115 | 1280 | 0 | 0 | 1 | 1 | 0/0 | `boss_w7_guardian` | sim |
| `FINAL-ARCHITECT` | FINAL | Núcleo da Eternidade — Confronto Final: O Arquiteto | 110 | 1200 | 0 | 1 | 2 | 1 | 0/0 | `boss_final_architect` | sim |
