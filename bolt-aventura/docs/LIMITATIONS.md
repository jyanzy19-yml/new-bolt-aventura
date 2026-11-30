# Limitações Conhecidas e Pendências Reais — `1.0.0-rc46`

Legenda de evidência: **VALIDADO (estático)** · **PENDENTE (execução local/dispositivo)** · **PROVISIONAL**.

## O que foi executado e validado neste ciclo (`1.0.0-rc46`)
- `python3 scripts/validate_project.py` (v10) → **VALIDADO (estático):** 128 módulos ES (`0` imports quebrados, `0` símbolos ausentes, `0` ciclos), 42/42 fases únicas, 56 famílias de inimigos, 8 chefes, 54 PNGs + 38 WAVs e 59 bindings DOM.
- `python3 scripts/audit_assets.py` → **VALIDADO (estático):** 54 imagens do manifest auditadas (`0` erros, `0` avisos).
- `python3 scripts/audit_architecture.py` → **VALIDADO (estático):** DAG estrito de 15 domínios (`0` ciclos de domínio), `0` imports mortos, `0` órfãos, paridade 17/17 do `FALLBACK_MANIFEST` e `0` assets duplicados.

## Pendências reais (fora do sandbox Python)
1. **Suíte Node.js (`npm test`):** 35 arquivos de teste (incluindo `rc35MasterEvolution.test.js`, `rc36Expansion.test.js`, `rc37CreativeLayers.test.js` e `architectureGovernance.test.js`) exigem execução local em Node 18+ → **PENDENTE**.
2. **Build de produção (`npm run build`) e Smoke em navegador (`npm run smoke`):** requerem Node/Vite e Playwright/Chromium em máquina local → **PENDENTE**.
3. **Empacotamento e telemetria em Android físico (Capacitor):** nenhum APK foi compilado neste ambiente e nenhuma medição real de FPS, p95 ou heap em hardware Android foi coletada → **PENDENTE** (seguir `docs/ANDROID_VALIDATION_PROTOCOL.md`).
4. **Playtest humano e calibragem final:** tempos-par (`par_time_sec`), equilíbrio de recompensas das 14 expedições/6 melhorias e sensação dos 7 set-pieces jogáveis seguem **PROVISIONAL** até validação jogada por humano.
5. **Escala visual dos chefes e diálogos:** diálogos marcados `PROVISIONAL` e ajuste opcional da proporção visual dos sprites 192×192 dos chefes permanecem como decisões de design abertas.
