# Limitações Conhecidas e Pendências Reais — `1.0.0-rc29`

Legenda de evidência: **VALIDADO** (rodou e passou, comando citado) · **IMPLEMENTADO** (existe, sem prova de runtime) · **PROVISIONAL** · **PENDENTE**.

## O que foi de fato executado (último ciclo)
- `npm test` — 37 casos em 19 arquivos (`node:test`, Node 22) → **VALIDADO**.
- `python3 scripts/validate_project.py` → **VALIDADO** (estático: módulos, DOM, PWA, física).
- `npm run smoke` — Chromium/Playwright headless: boot, 44 fases, Novo Jogo + cutscene de abertura, salvar → recarregar → Continuar, viewports touch 800×360 e 844×390; falha com qualquer `pageerror`/`console.error`/404 → **VALIDADO** (desktop headless).
- `python3 scripts/audit_assets.py` — dimensões vs manifest, "caixa preta" opaca em sprites, costura de parallax → **VALIDADO** (0 erros).
- `node scripts/gen_inventory.mjs --check` — inventário de fases em dia com os dados → **VALIDADO**.
- Alcançabilidade de todas as fases sem Dash (modelo + simulação com a física real) em `tests/unit/levelReachability.test.js` → **VALIDADO**.

- `npm run playbot` — o bot conclui 39–40 das 44 fases no jogo real (todos os chefes) → **PROVISIONAL** (heurística; não é playtest humano).

## Pendências reais
1. **Android / dispositivo físico:** nenhum APK foi compilado e nenhuma medição de FPS, p50/p95/p99, `drawCalls` ou `heapMb` foi coletada em hardware Android. Qualquer afirmação de "60 FPS" ou "roda no Helio G99" é **PENDENTE**. Roteiro: `docs/ANDROID_VALIDATION_PROTOCOL.md`.
2. **Playtest humano:** o smoke só prova que as fases carregam e renderizam; não prova que são divertidas. Tempos-par (`par_time_sec`) são **PROVISIONAL**.
3. **Build de produção:** `npm run build` (Vite) e `dist/` não foram exercitados neste ciclo → **PENDENTE**. O smoke serve a pasta-fonte diretamente.
4. **Arte e áudio:** a arte do rc22–rc27 (fundos, inimigos, chefes, cutscenes) é arte aprovada pelo projeto; os WAVs são geração programática original (**PROVISIONAL**). Diálogos seguem marcados `PROVISIONAL`.
5. **Chefes:** o sprite é desenhado no tamanho do hitbox (`drawW = max(88, boss.w + 22)`); como o conteúdo ocupa só parte do quadro 192×192, o chefe parece pequeno em relação à arena. Decisão de design pendente (aumentar só o visual distorceria o hitbox; Dash/física não são alterados — ADR-001).
6. **Fases que o playbot não concluiu** (W4-L3/L4, W6-L1/L3/L5 em execuções típicas): mortes concentradas em plataformas `phasing`/`moving`. Cadeias `phasing` com deslocamento ≈ tempo de voo exigem saída tardia ou arco lento; são viáveis (o bot conclui W4-L5 com o perfil planejador), mas difíceis. **Playtest humano necessário** antes de decidir suavizar offsets no blueprint. Detalhes em `docs/BALANCE_REPORT.md`.
7. **Tempos-par:** o relatório do playbot sugere pares novos, mas **nenhum `par_time_sec` foi alterado** (afeta ranking; decisão do projeto).
