# Limitações Conhecidas e Pendências Reais — `1.0.0-rc73`

Legenda de evidência: **VALIDADO (estático)** · **PENDENTE (execução local/dispositivo)** · **PROVISIONAL**.

## O que foi executado e validado neste ciclo (`1.0.0-rc73`)
- `python3 scripts/validate_project.py` (v10) → **VALIDADO (estático):** 164 módulos ES (`0` imports quebrados, `0` símbolos ausentes, `0` ciclos), 42/42 fases únicas de campanha (+ Tutorial e Batalha Final = 44 níveis), 312 plataformas especiais, 56 famílias de inimigos, 8 chefes, 125 PNGs + 38 WAVs/MP3 e 62 bindings DOM.
- `python3 scripts/audit_assets.py` → **VALIDADO (estático):** 125 imagens do manifest auditadas (`0` erros, `0` avisos).
- `python3 scripts/audit_architecture.py` → **VALIDADO (estático):** DAG estrito de 15 domínios (`104` módulos `src/`, `0` ciclos de domínio), `0` imports mortos, `0` órfãos, paridade `64/64` do `FALLBACK_MANIFEST` e `0` assets duplicados.
- Verificação física de alcançabilidade (espelho de `src/levels/LevelReach.js`, sem Dash) → **VALIDADO (estático):** 42/42 fases 100% alcançáveis após a expansão vertical global (`1280–1360 px` em `W1–W3, W5–W7` e `1480–1600 px` em `W4`).

## Pendências reais (fora do sandbox Python)
1. **Suíte Node.js (`npm test`) e auditorias Node (`node --check`, `node scripts/check_identifiers.mjs`, `node scripts/gen_inventory.mjs --check`, `npm run lint`):** 61 arquivos de teste (160 casos `test()`) exigem execução local em Node 18+ → **PENDENTE**.
2. **Lockfile (`package-lock.json`):** executar `npm install --package-lock-only` localmente para gerar e commitar o lockfile determinístico → **PENDENTE**.
3. **Build de produção (`npm run build`), Smoke (`npm run smoke:quick`), Soak (`npm run soak`) e Playbot (`npm run playbot:report`):** requerem Node/Vite e Playwright/Chromium em máquina local/CI → **PENDENTE**.
4. **Empacotamento e telemetria em Android físico (Capacitor):** nenhum APK foi compilado neste ambiente e nenhuma medição real de FPS, p95, decodificação em tempo real de `music_w4.mp3` ou heap em hardware Android foi coletada → **PENDENTE** (seguir `docs/ANDROID_VALIDATION_PROTOCOL.md`).
5. **Playtest humano e calibragem final:** tempos-par (`par_time_sec`) após a expansão vertical estilo Apple Knight 2, equilíbrio de recompensas das 14 expedições/6 melhorias e sensação dos 7 set-pieces jogáveis seguem **PROVISIONAL** até validação jogada por humano.
