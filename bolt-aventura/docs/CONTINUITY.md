# Documento de Continuidade Técnica — `1.0.0-rc29`

- **Base:** `bolt-aventura-v1.0-rc27.zip` (arte aprovada W3–W7/final + cutscenes) sobre as fases redesenhadas e provadas alcançáveis (rc20).
- **Estado verificado:** 55 módulos ES · 44 fases · 37 testes (19 arquivos) · validador exit 0 · `npm run smoke` OK · `audit_assets.py` 0 erros.
- **Regras invioláveis:** Dash é canon (ADR-001) e a física do `BalanceConfig` não muda; fases `world1..7.js` são geradas (`npm run levels`); sem afirmações de Android/60 FPS sem medição real.
- **Próximos passos (ordem):**
  1. ~~P1-A playbot~~ ✔ feito em rc28 (`npm run playbot`, `docs/BALANCE_REPORT.md`). Próximo: decidir, com playtest humano, se os pares sugeridos e os offsets `phasing` de W4/W6 serão ajustados no `level-blueprint.json`.
  2. Decidir o tamanho visual dos chefes (ver `docs/LIMITATIONS.md` item 5).
  3. `npm run build` + `npm run preview` e repetir o smoke contra `dist/`.
  4. Playtest humano e medição em Android seguindo `docs/ANDROID_VALIDATION_PROTOCOL.md`.
