# Rastreador das 32 Etapas — BOLT · AVENTURA (V5.3 → Release 1.0 RC `1.0.0-rc1`)

Classificações oficiais: `IMPLEMENTADO`, `TESTADO`, `VALIDADO`, `PARCIAL`, `BLOQUEADO`, `NÃO TESTADO`, `PENDENTE`.

| Fase | Etapa | Escopo | Status Real | Evidência / Pendências |
|---|---|---|---|---|
| **I — Auditoria e Base** | 01 | Recepção e preservação da V5.3 | `VALIDADO` | `bolt-aventura-v5.3.zip` íntegro (172 arquivos, 0 corrompidos); cópia original preservada |
| I | 02 | Auditoria arquitetural completa | `TESTADO` | 69 módulos ES, 0 ciclos, 0 imports/símbolos quebrados (`validate_project.py` v8) |
| I | 03 | Auditoria de conteúdo e canon | `TESTADO` | 7 mundos, 42 fases + Tutorial + Arquiteto, 7 fragmentos, 8 chefes, 9 skins, 3 armas e ADR-001 Dash conferidos |
| I | 04 | Auditoria de documentação e pendências | `VALIDADO` | Todos os 7 documentos em `docs/` inspecionados e sincronizados com a base real |
| **II — Toolchain & Build** | 05 | Preparação do ambiente | `TESTADO` | `python3` (3.10.16), `zip`, `java` (17) disponíveis; `node`, `npm`, `vite`, `chromium`, `gradle`, `adb` ausentes no sandbox |
| II | 06 | Dependências e reprodutibilidade (`npm install`) | `BLOQUEADO` | Sem `npm` no sandbox para gerar `package-lock.json` |
| II | 07 | Testes automatizados (`npm test` — 15 arquivos / 29 casos) | `BLOQUEADO` | Suíte expandida (+8 casos em `releaseHardening.test.js`); execução pendente de Node 18+ |
| II | 08 | Validação estrutural e build (`npm run validate` / `build`) | `PARCIAL` | `validate_project.py` v8 **`VALIDADO`** (exit 0); `vite build`/`preview` `BLOQUEADO` (sem Node) |
| **III — Sistemas Centrais** | 09 | Inicialização e ciclo de vida | `TESTADO` | Handlers globais `error`/`unhandledrejection` + boot catch + reset de input em `onOrientationChange` |
| III | 10 | Carregamento e gerenciamento de assets | `TESTADO` | `AssetLoader.js`, 8 bundles por mundo, evicção preservando `coreKeys`, 35 PNGs manifesto + 31 WAVs validados |
| III | 11 | Sistema do jogador e física | `IMPLEMENTADO` | Adicionados guarda unstick de `TimedEnergyGate` + resolução imediata do estado no último tick do Dash |
| III | 12 | Combate, armas e projéteis | `IMPLEMENTADO` | Adicionado `clearEnemyProjectiles()` pós-chefe + seleção direta `1`/`2`/`3` + muzzle flash/trilhas |
| III | 13 | Inimigos e inteligência artificial (35 arquétipos) | `IMPLEMENTADO` | Adicionados pit-fall kill guard + verificação de colisão em `blink_and_cast` (impede teleporte dentro de parede) |
| III | 14 | Chefes e confrontos (7 Guardiões + Arquiteto) | `IMPLEMENTADO` | Corrigidos respawn em arena de chefe, diálogo único do Arquiteto e limpeza de projéteis na derrota |
| III | 15 | Interface, menus e progressão | `IMPLEMENTADO` | Adicionada seção de **Guardiões & Arquiteto catalogados** no Bestiário de `UIManager.js`; 49 bindings DOM OK |
| III | 16 | Persistência e sistema de saves | `IMPLEMENTADO` | Adicionado `_isValidEnvelopeRaw()` protegendo `_backup` contra sobrescrita por primário corrompido |
| **IV — Os 7 Mundos + Final** | 17 | Mundo 1: Cybercore (6 fases) | `PARCIAL` | Vigas anti-bypass em W1-L3/L5 + overlaps EnergyGate×OneWay resolvidos; playtest humano `NÃO TESTADO` |
| IV | 18 | Mundo 2: Egito Futurista (6 fases) | `PARCIAL` | Vigas anti-bypass em W2-L3/L5 + overlaps EnergyGate×OneWay resolvidos; playtest humano `NÃO TESTADO` |
| IV | 19 | Mundo 3: Cidade dos Segredos (6 fases) | `PARCIAL` | Vigas anti-bypass em W3-L2..L5 + overlaps EnergyGate×OneWay resolvidos; playtest humano `NÃO TESTADO` |
| IV | 20 | Mundo 4: Dark Fantasy (6 fases) | `PARCIAL` | Vigas anti-bypass em W4-L3/L5 + overlaps EnergyGate×OneWay resolvidos; playtest humano `NÃO TESTADO` |
| IV | 21 | Mundo 5: Reino Medieval ao Pôr do Sol (6 fases) | `PARCIAL` | Vigas anti-bypass em W5-L3/L5 + overlaps EnergyGate×OneWay resolvidos; playtest humano `NÃO TESTADO` |
| IV | 22 | Mundo 6: Vaporwave / Las Vegas (6 fases) | `PARCIAL` | Vigas anti-bypass em W6-L3/L5 + overlaps EnergyGate×OneWay resolvidos; playtest humano `NÃO TESTADO` |
| IV | 23 | Mundo 7: Natal / Nova York Futurista (6 fases) | `PARCIAL` | Vigas anti-bypass em W7-L3/L5 + overlaps EnergyGate×OneWay resolvidos; playtest humano `NÃO TESTADO` |
| IV | 24 | Confronto Final: `FINAL-ARCHITECT` | `PARCIAL` | Diálogo unificado, respawn consistente, limpeza de projéteis pós-vitória; playtest humano `NÃO TESTADO` |
| **V — Polimento** | 25 | Plataformas especiais, puzzles e hazards | `TESTADO` | 118 plat. especiais, 16/16 vigas anti-bypass, 20/20 overlaps EnergyGate×OneWay resolvidos, gate unstick |
| V | 26 | Balanceamento e ritmo da campanha | `PARCIAL` | `BalanceConfig.js` auditado e alcance físico verificado nas 42 fases; balanceamento fino aguarda playtest |
| V | 27 | Arte, animações e direção visual | `PARCIAL` | 37 PNGs 2×SS (BOLT 11 frames, 35 inimigos, 8 chefes, 8 backgrounds, props, entidades, cutscenes) integrados como provisórios-estilizados |
| V | 28 | Áudio e narrativa | `TESTADO` | Upgrade WAV tardio corrigido em `AudioManager.js`; 31 WAVs auditados (loop edge diff `0.0`); textos `PROVISIONAL` preservando canon |
| **VI — Mobile & Performance** | 29 | Otimização de performance (Helio G99 / 4GB) | `IMPLEMENTADO` | Gradientes de céu/fundo em cache (`_bgGradCache`/`_skyGradCache` em `WorldArt.js`, -60 aloc/s), zero-alloc `PhysicsWorld`/`PerfMonitor`; medição física `NÃO TESTADO` |
| VI | 30 | Controles touch e ciclo de vida Android | `IMPLEMENTADO` | Bloqueio de `contextmenu` em toque longo no Android (`TouchControls.js`) + limpeza de input em `onOrientationChange`; teste físico `BLOQUEADO` |
| **VII — Empacotamento** | 31 | Capacitor e geração do APK | `BLOQUEADO` | `capacitor.config.json`, PWA e `setup-android.mjs` prontos; sem Node, Android SDK ou Gradle no sandbox (nenhum APK gerado) |
| **VIII — Release** | 32 | QA final, documentação e entrega `bolt-aventura-v1.0-rc.zip` | `VALIDADO` | Validador v8 aprovado (exit 0), documentação completa, ZIP íntegro e SHA-256 verificado |
