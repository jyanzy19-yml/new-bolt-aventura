# Matriz de QA — BOLT · AVENTURA (`1.0.0-rc46`)

| Sistema | Verificação | Resultado | Status | Evidência / Limitação |
|---|---|---|---|---|
| Suíte JS | `npm test` (Node 22) | 37 casos / 19 arquivos, 0 falhas | `VALIDADO` | inclui `rendererBoot`, `levelReachability`, `saveSystem` |
| Validador estático | `python3 scripts/validate_project.py` | exit 0 | `VALIDADO` | módulos, DOM, PWA, física, assets binários |
| Boot em navegador | `npm run smoke` — menu, 44 fases | 0 `pageerror` / 0 `console.error` / 0 HTTP ≥ 400 | `VALIDADO` | Chromium headless desktop; não substitui aparelho real |
| Fluxo Novo Jogo | confirmação → cutscene de abertura (4 painéis 640 px) → tutorial | avança sem erro | `VALIDADO` | smoke |
| Persistência | 3× `persist()` → recarregar → "Continuar" visível | OK | `VALIDADO` | smoke (regressão do bug `_isValidEnvelopeRaw`) |
| Touch landscape | 800×360 e 844×390: menu, W1-L1, W5-L6, pausa | renderiza sem erro | `VALIDADO` (headless) | toque real/multitouch em aparelho: `PENDENTE` |
| Alcançabilidade | 44 fases sem Dash, spawn → portal/chaves/checkpoints | todas alcançáveis | `VALIDADO` | `levelReachability.test.js` (modelo + simulação) |
| Playbot (jogo real, sem Dash) | `npm run playbot` — 44 fases, 2 perfis | 39–40/44 concluídas; 8 chefes + chefe final derrotados; 0 erros de página | `PROVISIONAL` | heurístico; varia ±1–2 fases; ver `docs/BALANCE_REPORT.md` |
| Congelamento ao matar chefe | `combatReentrancy.test.js` + playbot | corrigido; teste falha sem a correção | `VALIDADO` | regressão rc28 |
| Arte | `audit_assets.py` — 43 imagens do manifest | 0 erros, 0 avisos | `VALIDADO` | 13 folhas corrigidas em rc28 |
| Inventário de fases | `gen_inventory.mjs --check` | em dia | `VALIDADO` | gerado dos dados |
| Build Vite (`dist/`) | `npm run build` | não executado neste ciclo | `PENDENTE` | |
| Android / 60 FPS / p95 / heap | APK + medição em aparelho | não executado | `PENDENTE` | `docs/ANDROID_VALIDATION_PROTOCOL.md` |
| Playtest humano / dificuldade | tempo-par, taxa de morte, diversão | não executado | `PENDENTE` | pares de tempo são `PROVISIONAL` |
