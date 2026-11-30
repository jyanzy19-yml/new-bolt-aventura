# Rastreador Consolidado — BOLT · AVENTURA (Release 1.0 RC `1.0.0-rc1`)

> Veja o detalhamento completo das 32 etapas em `docs/PROGRESS_32_STAGES.md`.

| Marco | Status Real | Evidência |
|---|---|---|
| Base V5.3 preservada + Auditoria arquitetural/conteúdo/docs (Etapas 01–04) | `VALIDADO` / `TESTADO` | 69 módulos ES, 0 erros, 0 ciclos |
| Toolchain, `npm install`, `npm test` (29 casos), `vite build` (Etapas 05–08) | `BLOQUEADO` (Node) / `VALIDADO` (Python v8) | `validate_project.py` v8 exit 0; Node/npm/Vite ausentes no sandbox |
| Sistemas centrais, física, IA, chefes, Bestiário, Save e Áudio (Etapas 09–16) | `IMPLEMENTADO` / `TESTADO` | 17 correções de causa raiz aplicadas (V5.3 → 1.0 RC) |
| 7 Mundos, 42 fases + Tutorial + `FINAL-ARCHITECT` (Etapas 17–26) | `PARCIAL` (estático OK / playtest pendente) | 16 vigas anti-bypass + 20/20 overlaps EnergyGate×OneWay resolvidos + 525 props |
| Arte, Áudio, Otimização Mobile e Touch Android (Etapas 27–30) | `IMPLEMENTADO` / `TESTADO` | Cache de gradientes, `contextmenu` bloqueado, `onOrientationChange` limpo; medições físicas `NÃO TESTADO` |
| Empacotamento Capacitor / APK e Release 1.0 RC (Etapas 31–32) | `BLOQUEADO` (APK) / `VALIDADO` (ZIP RC) | `bolt-aventura-v1.0-rc.zip` verificado e SHA-256 registrado |
