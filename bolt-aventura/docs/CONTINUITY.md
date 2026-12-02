# Documento de Continuidade Técnica — `1.0.0-rc73`

- **Estado atual:** `1.0.0-rc73` — 94 módulos ES em `src/` (133 módulos somando `tests/`), 44 fases (Tutorial + 42 fases evoluídas nos 7 mundos + Confronto Final), 39 arquivos de teste, 64 PNGs + 38 WAVs verificados.
- **Validações aprovadas na RC48:** `validate_project.py` (0 erros) · `audit_assets.py` (0 erros, 0 avisos) · `audit_architecture.py` (DAG estrito entre 15 domínios, 0 imports mortos, 0 órfãos, paridade `FALLBACK_MANIFEST`).
- **Regras invioláveis:** Dash é canon (ADR-001); escopo fechado em 7 universos + 42 fases + Arquiteto Temporal (sem pós-campanha nem 8º mundo); Android exclusivo paisagem touch; sem afirmações de FPS/Android sem medição real.
- **Próximos passos em máquina local (ordem):**
  1. Rodar `npm install && npm test && npm run build && npm run smoke` em ambiente com Node 18+ e Playwright.
  2. Executar `npx cap add android && npx cap sync android && npx cap open android` para compilar APK debug.
  3. Realizar playtest humano e coleta de telemetria em aparelho Android físico seguindo `docs/ANDROID_VALIDATION_PROTOCOL.md`.
