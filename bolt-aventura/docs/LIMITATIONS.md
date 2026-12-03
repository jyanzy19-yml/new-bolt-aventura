# Limitações Conhecidas e Pendências Reais — `1.0.0-rc78`

Legenda de evidência: **VALIDADO (estático)** · **PENDENTE (execução local/dispositivo)** · **PROVISIONAL**.

## O que foi executado e validado neste ciclo (`1.0.0-rc78`)
- **Reconstrução integral do level design das 9 fases de Dark Fantasy (`W4-L1`..`W4-L9`):** 9 topologias arquitetônicas 100% distintas construídas por seções (incluindo **Eclipsia** expandida de `1280×680` para um castelo monumental de **7 seções · `10480×2140`** culminando na Arena Final de **MALAKOR** com despertar tardio `delayedTrigger: true`).
- **10 novas plataformas arquitetônicas e elevadores medievais (`assets/dark_fantasy/platforms/`):** `0,0000%` de halo claro sobre `#080512`, registradas em `stageBundles`.
- `python3 scripts/validate_project.py` (v10) → **VALIDADO (estático):** `188` módulos ES (`0` quebrados, `0` ciclos), `45/45` fases únicas, `79` arquétipos, `8/8` chefes, `240` PNGs + `44` WAVs verificados e `62` bindings DOM.
- `python3 scripts/audit_assets.py` → **VALIDADO (estático):** `217` imagens do manifest auditadas (`0` erros, `0` avisos).
- `python3 scripts/audit_architecture.py` → **VALIDADO (estático):** DAG estrito de `15` domínios, `0` ciclos, `0` órfãos e paridade `74/74` do `FALLBACK_MANIFEST`.
- Alcançabilidade física sem Dash (`maxRunSpeed = 228 px/s`) → **VALIDADO (estático):** `45/45` fases (incluindo todas as 7 seções de *Eclipsia*), checkpoints, chaves, escudos e segredos alcançáveis.
- Isolamento (`SHA-256`) → **VALIDADO:** `32/32` arquivos protegidos dos outros 6 universos, `BoltController.js` e `WeaponDefs.js` `100%` idênticos vs. `rc74`.

## Pendências reais (fora do sandbox Python)
1. **Suíte Node.js (`npm test`) e checagens Node:** 73 arquivos de teste (190 casos `test()`) exigem execução local em Node 18+ → **PENDENTE**.
2. **Build (`npm run build`), Smoke (`npm run smoke:quick`), Soak (`npm run soak`) e Android (Capacitor):** requerem Node/Vite/Playwright e dispositivo Android físico → **PENDENTE**.
