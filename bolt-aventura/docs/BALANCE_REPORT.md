# Relatório de Balanceamento (Playbot) — `1.0.0-rc29`

> Gerado por `npm run playbot -- --md=docs/BALANCE_REPORT.md`. **Evidência: PROVISIONAL** (bot heurístico, não humano).
> O bot joga o jogo REAL (Chromium, `game._update(1/60)` em passo fixo) com a física real do BOLT, **sem Dash**. Roda dois perfis de estratégia (`planejador`: escolhe o arco do salto duplo para pousar no lugar/instante certo; `simples`: regra fixa) em contextos limpos e reporta o melhor.
> O tempo do bot é um **piso** (humanos são mais lentos). Mortes do bot apontam trechos perigosos *para o bot*; só playtest humano confirma. O bot **não** usa Dash, não "flutua" soltando a direção no ar e não cronometra portões de energia. O jogo usa aleatoriedade (IA, partículas): **os resultados variam ±1–2 fases entre execuções**.
> "Par sugerido" = tempo do bot sem mortes × 1.6, arredondado a 5 s. É uma **proposta**: nenhum `par_time_sec` foi alterado (afeta o ranking; decisão do projeto).

**Concluídas pelo bot: 39/44** · sem nenhuma morte: **16** · todos os 8 chefes e o chefe final derrotados: sim

| Fase | Perfil | Resultado | Tempo bot (s) | Par atual (s) | Par sugerido (s) | Mortes | Travas |
|---|---|---|---:|---:|---:|---:|---:|
| `TUTORIAL` | planejador | concluída | 14.5 | 55 | 30 | 0 | 1 |
| `W1-L1` | planejador | concluída | 17.1 | 85 | 30 | 0 | 0 |
| `W1-L2` | simples | concluída | 22.1 | 105 | 40 | 0 | 0 |
| `W1-L3` | planejador | concluída | 40.6 | 105 | — | 3 | 1 |
| `W1-L4` | simples | concluída | 34.2 | 120 | — | 1 | 0 |
| `W1-L5` | planejador | concluída | 74 | 130 | — | 8 | 0 |
| `W1-L6` | planejador | concluída | 20.5 | 85 | 35 | 0 | 0 |
| `W2-L1` | simples | concluída | 21.3 | 90 | — | 1 | 0 |
| `W2-L2` | simples | concluída | 34.8 | 105 | — | 2 | 0 |
| `W2-L3` | planejador | concluída | 80.6 | 100 | — | 5 | 1 |
| `W2-L4` | simples | concluída | 42.7 | 115 | — | 2 | 1 |
| `W2-L5` | simples | concluída | 61.4 | 135 | — | 7 | 0 |
| `W2-L6` | planejador | concluída | 15.5 | 90 | 30 | 0 | 0 |
| `W3-L1` | planejador | concluída | 17.2 | 80 | 30 | 0 | 0 |
| `W3-L2` | planejador | concluída | 42.6 | 95 | — | 1 | 2 |
| `W3-L3` | simples | concluída | 37.6 | 105 | — | 2 | 1 |
| `W3-L4` | simples | concluída | 60.3 | 105 | — | 8 | 0 |
| `W3-L5` | simples | concluída | 36.3 | 120 | — | 1 | 0 |
| `W3-L6` | planejador | concluída | 11.8 | 95 | 30 | 0 | 0 |
| `W4-L1` | simples | concluída | 30.3 | 85 | — | 2 | 0 |
| `W4-L2` | planejador | concluída | 35.3 | 100 | — | 2 | 0 |
| `W4-L3` | planejador | **NÃO** (too_many_deaths) | — | 110 | — | 25 | 1 |
| `W4-L4` | simples | **NÃO** (too_many_deaths) | — | 120 | — | 25 | 0 |
| `W4-L5` | planejador | concluída | 43.2 | 140 | 70 | 0 | 0 |
| `W4-L6` | planejador | concluída | 16.2 | 100 | 30 | 0 | 0 |
| `W5-L1` | simples | concluída | 20.7 | 90 | 35 | 0 | 0 |
| `W5-L2` | planejador | concluída | 48.1 | 110 | — | 3 | 0 |
| `W5-L3` | planejador | concluída | 50.9 | 110 | — | 4 | 1 |
| `W5-L4` | planejador | concluída | 38.7 | 125 | — | 2 | 0 |
| `W5-L5` | planejador | concluída | 56.4 | 140 | — | 4 | 0 |
| `W5-L6` | planejador | concluída | 25.2 | 105 | 45 | 0 | 0 |
| `W6-L1` | planejador | **NÃO** (too_many_deaths) | — | 100 | — | 25 | 0 |
| `W6-L2` | planejador | concluída | 55.4 | 110 | — | 2 | 3 |
| `W6-L3` | planejador | **NÃO** (stuck) | — | 125 | — | 11 | 6 |
| `W6-L4` | simples | concluída | 34.3 | 125 | — | 1 | 0 |
| `W6-L5` | planejador | **NÃO** (too_many_deaths) | — | 160 | — | 25 | 3 |
| `W6-L6` | planejador | concluída | 14 | 110 | 30 | 0 | 0 |
| `W7-L1` | planejador | concluída | 15.5 | 75 | 30 | 0 | 0 |
| `W7-L2` | simples | concluída | 55.8 | 90 | — | 7 | 0 |
| `W7-L3` | simples | concluída | 27 | 95 | — | 1 | 0 |
| `W7-L4` | planejador | concluída | 56.4 | 105 | — | 6 | 0 |
| `W7-L5` | simples | concluída | 30.8 | 130 | 50 | 0 | 0 |
| `W7-L6` | planejador | concluída | 29.1 | 115 | 50 | 0 | 0 |
| `FINAL-ARCHITECT` | planejador | concluída | 17.9 | 110 | 30 | 0 | 0 |

## Fases que o bot NÃO concluiu (candidatas a revisão)

- `W4-L3` — too_many_deaths; mortes concentradas em x≈2400 (19×, perto de: phasing+queda); x≈2200 (4×, perto de: phasing+queda); x≈2100 (1×, perto de: phasing+queda)
- `W4-L4` — too_many_deaths; mortes concentradas em x≈2300 (25×, perto de: moving+queda)
- `W6-L1` — too_many_deaths; mortes concentradas em x≈2000 (25×, perto de: phasing+queda)
- `W6-L3` — stuck; mortes concentradas em x≈1900 (7×, perto de: phasing+queda); x≈1500 (2×, perto de: phasing+queda); x≈1600 (1×, perto de: phasing+queda)
- `W6-L5` — too_many_deaths; mortes concentradas em x≈2300 (10×, perto de: phasing+queda); x≈2500 (8×, perto de: phasing+queda); x≈2800 (6×, perto de: phasing+queda)

## Fases concluídas com muitas mortes (≥ 6)

- `W1-L5` — 8 mortes; x≈3600 (3×, perto de: moving+conveyor+hazard:spikes+queda); x≈1900 (2×, perto de: moving+queda); x≈2000 (1×, perto de: moving+queda)
- `W2-L5` — 7 mortes; x≈1900 (4×, perto de: crumbling+queda); x≈1100 (1×, perto de: moving+queda); x≈2500 (1×, perto de: crumbling+queda)
- `W3-L4` — 8 mortes; x≈2200 (4×, perto de: moving+queda); x≈900 (3×, perto de: moving+queda); x≈2500 (1×, perto de: moving+queda)
- `W7-L2` — 7 mortes; x≈900 (7×, perto de: moving+queda)
- `W7-L4` — 6 mortes; x≈1700 (5×, perto de: moving+queda); x≈4400 (1×, perto de: moving+queda)

## Leitura dos resultados

- Quase todas as mortes repetidas do bot ocorrem junto de **plataformas dinâmicas** (`phasing`, `moving`) e de **hazards no chão** — as mecânicas que dependem de timing. Fases de W4 e W6 concentram isso.
- Cadeias de plataformas `phasing` com deslocamento ≈ tempo de voo (≈ 0,9 s) só são atravessáveis com saída tardia ou arco lento (duplo atrasado). Para um humano isso é uma das seções mais difíceis do jogo; vale playtest antes de manter.
- Todas as fases concluídas pelo bot confirmam a alcançabilidade **na prática** (jogo real), complementando o teste estático de `levelReachability.test.js`.
