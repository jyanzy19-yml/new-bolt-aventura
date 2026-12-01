# BOLT · AVENTURA — Especificação Mestra de Evolução e Excelência Arquitetural (`1.0.0-rc48`)

> Consolida os Entregáveis A–J da Diretiva Mestra, separando explicitamente o que está `[COMPROVADO-RC40]` (implementado e auditado estaticamente), `[PROVISIONAL]`, `[PROPOSTA-NOVA]` e `[APROVAÇÃO]`.

## 1. Escopo Inegociável (`[CANON]`)
- **7 universos**, **42 fases principais** (6 por mundo), **7 fragmentos**, **7 portões dimensionais**, **7 guardiões** e **1 confronto final contra o Arquiteto Temporal** (*“O universo não precisa ser perfeito para merecer um futuro.”*).
- **3 armas principais:** Pistola Crono, Tríplice Prisma e Laser Nexo (com *Toggle Fire*).
- **3 habilidades oficiais do NEXO:** Pulso EMP Temporal, Escudo de Fase e Sobrecarga Crono.
- **9 aparências cosméticas** estritamente visuais; **ADR-001 Dash** preservado; **sem voo**, **sem parry**, **sem 8º mundo** e **sem conteúdo jogável pós-campanha**.
- **Plataforma exclusiva:** Android em orientação paisagem, tela cheia imersiva e controles multitouch customizáveis.

## 2. Evoluções Implementadas na `1.0.0-rc48` (`[COMPROVADO-RC40]`)
- **Movimentação & Game Feel:** *Ceiling Corner Nudge* (`<= 6 px`) em `PhysicsWorld.js` preservando impulso vertical em raspões de quina no touch; `surfaceMaterial` e `dustColor` temáticos em `WorldThemes.js` para passos e aterrissagens.
- **Combate & Complementaridade do Arsenal:** `EncounterCoordinator` (`src/gameplay/enemies/EncounterCoordinator.js`) limitando rajadas simultâneas injustas (`maxSimultaneous = 2`, `stagger = 0.32s`); orbes lentos (`homing_orb_caster`, `arc_mortar`) marcados como `interceptable: true`, destrutíveis no ar pela **Tríplice Prisma** ou pelo **Pulso EMP Temporal** de NEXO (`combat:intercept`).
- **Chefes com Mutação de Arena:** `BossArenaMutator.js` aplica mutações mecânicas temáticas nas arenas dos 7 Guardiões e do Arquiteto ao entrar nas Fases 2 e 3.
- **Decomposição Estrutural:** `SessionCoordinator.js` extrai fluxos macro de sessão de `Game.js`, preservando o DAG estrito de 15 domínios auditado por `scripts/audit_architecture.py`.

## 3. Pendências de Validação Externa e Decisões Abertas
- **P0 (Execução Local/Dispositivo):** rodar `npm test` (29 suítes), `npm run build` (`dist/`), `npm run smoke` e playtest/telemetria em Android físico (≤ 4 GB RAM).
- **Decisões `[APROVAÇÃO]`:** escala visual dos sprites `192×192` dos chefes (`~90 px` vs `128×128 px` mantendo hitbox justo); recalibração de `par_time_sec` pós-playtest humano; substituição eventual de diálogos e WAVs `PROVISIONAL`.
- **Evoluções Futuras `[PROPOSTA-NOVA]`:** puzzles diegéticos integrados à geometria das fases `L2`/`L4` e compilador declarativo de fases `H=880`.
