# Limitações Conhecidas e Pendências Reais — `1.0.0-rc95`

## Validado nesta build (`1.0.0-rc95`)
- Stack oficial `docs/ADR-002-HTML5-CANVAS-STACK.md` 100% preservada (HTML5 + CSS3 + ES Modules + Canvas 2D + Web Audio API + Vite/Capacitor).
- Visual canônico oficial de BOLT (`bolt_original.png`), `12` novos assets visuais, `UiSoundBank`, `MenuNavigator`, `NotificationCenter`, `StageMapView`, `TutorialOverlayView`, `PhotoModeOverlay`, `DimensionalArchiveViews` e `0` blocos `catch` vazios.
- `python3 -I scripts/validate_project.py`, `python3 -I scripts/audit_assets.py` e `python3 -I scripts/audit_architecture.py` → **VALIDADO (`exit 0`, 0 erros, 0 avisos)**.
- Inventário físico de assets conferido na importação: 439 PNGs no projeto (548 arquivos em `assets/`).

## Pendências reais (NÃO executadas neste sandbox por ausência de Node.js/Playwright/Android SDK)
1. `npm install`, `npm test` (99 arquivos / 243 casos `test()`), `npx eslint -c eslint.config.mjs src scripts tests`, `node scripts/validate_level_schema.mjs`, `node scripts/gen_inventory.mjs --check`, `node scripts/smoke.mjs --quick`, `npm run build` e build/teste em aparelho Android físico → **PENDENTE**.
