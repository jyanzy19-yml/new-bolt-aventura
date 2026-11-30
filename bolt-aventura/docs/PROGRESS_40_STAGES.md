# Rastreador Integral das 40 Etapas — BOLT · AVENTURA (V5.3 → Release 1.0 RC `1.0.0-rc2`)

Estados oficiais: `IDEA`, `PLANNED`, `IN_PROGRESS`, `IMPLEMENTED`, `TESTED`, `VERIFIED`, `BLOCKED`, `PROVISIONAL`.

| Fase | Etapa | Descrição | Status Real | Evidência / Pendências |
|---|---:|---|---|---|
| **1 — Auditoria e Fundação** | 01 | Recepção, integridade e preservação do ZIP V5.3 | `VERIFIED` | `bolt-aventura-v5.3.zip` preservado intacto; cópia independente auditada |
| 1 | 02 | Auditoria arquitetural e mapeamento de módulos | `TESTED` | 70 módulos ES, 0 ciclos, 0 símbolos quebrados (`validate_project.py` v9) |
| 1 | 03 | Auditoria de gameplay, conteúdo e canon | `TESTED` | 7 mundos, 42 fases + Tutorial + Arquiteto, 9 skins, 3 armas, ADR-001 Dash preservados |
| 1 | 04 | Auditoria visual, sonora e inventário de assets | `VERIFIED` | Criados `MASTER_ASSET_LIST.md`, `WORLD_ART_DIRECTION.md`, `SPRITESHEET_SPECIFICATIONS.md` |
| 1 | 05 | Toolchain, dependências e ambiente | `TESTED` | `python3`/`zip`/`java 17` disponíveis; `node`/`npm`/`vite`/`chromium`/`SDK` ausentes no sandbox |
| **2 — Estabilização Técnica** | 06 | Testes automatizados e regressões (16 arquivos / 31 casos) | `BLOCKED` | Suítes expandidas (`releaseHardening`, `cutsceneCinematic`, `audioManager`); `npm test` pendente de Node 18+ |
| 2 | 07 | Validação estrutural e correções (`validate_project.py` v9) | `VERIFIED` | Exit 0: 70 módulos, 43 PNGs manifesto, 38 WAVs, 16 vigas anti-bypass, 0 overlaps, 525 props |
| 2 | 08 | Build de produção (`npm run build` / `dist/`) | `BLOCKED` | Requer Node.js + Vite local; `vite.config.js` e `sw.js` (`v1-0-0-rc2`) prontos |
| 2 | 09 | Inicialização, runtime e ciclo de vida | `IMPLEMENTED` | Handlers `error`/`unhandledrejection`, boot catch e limpeza de input em `onOrientationChange` |
| 2 | 10 | Carregamento, manifest, cache e gerenciamento | `TESTED` | 8 bundles reais (`bg_*`, `mid_*`, `enemies_*`, `boss_*`, `music_*`, `amb_*`) com evicção preservando `coreKeys` |
| **3 — Sistemas de Gameplay** | 11 | Jogador, movimento, física e animações | `IMPLEMENTED` | Guarda unstick de `TimedEnergyGate` + resolução imediata no fim do Dash |
| 3 | 12 | Armas, projéteis e combate | `IMPLEMENTED` | 3 armas distintas, seleção `1`/`2`/`3`, muzzle flash, trilhas e `clearEnemyProjectiles()` |
| 3 | 13 | Inimigos, IA e comportamentos (35 arquétipos · 14 IA) | `IMPLEMENTED` | Detecção de borda, pit-fall kill guard e colisão segura em `blink_and_cast` |
| 3 | 14 | Chefes e confrontos (7 Guardiões + Arquiteto) | `IMPLEMENTED` | 8 assinaturas, 8 `BOSS_DIALOGUES`, respawn consistente e limpeza de projéteis pós-vitória |
| 3 | 15 | Menus, HUD, cosméticos e interfaces | `IMPLEMENTED` | 49 bindings DOM, barra 3 armas, progresso da fase, previews reais das 9 skins e Bestiário de Chefes |
| 3 | 16 | Save, progressão, checkpoints e desbloqueios | `IMPLEMENTED` | IndexedDB + fallback + migração `v1→v2` + `_isValidEnvelopeRaw()` protegendo backup |
| **4 — Produção Visual** | 17 | Direção artística global e padronização | `VERIFIED` | Documentada em `docs/art/WORLD_ART_DIRECTION.md` e aplicada em 2×SS |
| 4 | 18 | Sprites de BOLT (9×11), armas e efeitos | `IMPLEMENTED` / `PROVISIONAL` | `bolt-sheet.png` (528×576) + muzzle flash + trilhas + afterimage |
| 4 | 19 | Redesign visual dos inimigos e spritesheets | `IMPLEMENTED` / `PROVISIONAL` | 7 sheets `enemies_w1..w7.png` (35 arquétipos × 3 estados) |
| 4 | 20 | Produção visual dos 8 chefes | `IMPLEMENTED` / `PROVISIONAL` | 8 sheets `boss_w1..w7/final.png` + auras de fase e orbes |
| 4 | 21 | **Backgrounds, midground parallax e 3 camadas** | `IMPLEMENTED` / `PROVISIONAL` | 8 `bg_*.png` (`0.14x`) + **8 novos `mid_*.png` (`0.40x`)** + foreground (`1.22x`) |
| 4 | 22 | **Tilesets com 3 variações por mundo** | `IMPLEMENTED` / `PROVISIONAL` | `world-tiles.png` evoluído para **512×192 (3 linhas: superfície, ornamento, subsolo)** |
| 4 | 23 | Props, enfeites e ecossistemas ambientais vivos | `IMPLEMENTED` / `PROVISIONAL` | 16 props (`world-props.png`), 525 instâncias nas 44 fases + vida ambiental por mundo |
| 4 | 24 | **Cutscenes cinematográficas** | `IMPLEMENTED` / `PROVISIONAL` | `CutsceneManager.js` com Ken Burns pan/zoom, partículas, letterbox, fade e typewriter pulável |
| **5 — Produção Musical & Sonora** | 25 | Direção musical global e motivos | `VERIFIED` | `AUDIO_MASTER_PLAN.md` + `MUSIC_TRACK_MATRIX.md` + Motivo de BOLT |
| 5 | 26 | **Composição W1 (Industrial), W2 (Hijaz/Oud/Darbuka), W3 (Jazz Swing)** | `TESTED` / `PROVISIONAL` | 3 gêneros e instrumentações genuinamente distintas, loop edge `0.0000` |
| 5 | 27 | **Composição W4 (Valsa 3/4), W5 (Folk 6/8 Harpa/Flauta), W6 (Synthwave 80s)** | `TESTED` / `PROVISIONAL` | 3 compassos e timbres distintos, loop edge `0.0000` |
| 5 | 28 | **Composição W7 (Inverno Piano/Celesta), Boss e Arquiteto** | `TESTED` / `PROVISIONAL` | Retorno temático do Motivo de BOLT + clímax épico, loop edge `0.0000` |
| 5 | 29 | **Sound design, 7 ambiências (`amb_w1..w7.wav`) e mixagem** | `TESTED` / `PROVISIONAL` | Canal `ambientGain` dedicado + 21 SFX WAV + zero clipping verificado |
| **6 — Conteúdo & Fases** | 30 | Consolidação Mundo 1 — Cybercore (6 fases) | `IMPLEMENTED` | Vigas anti-bypass, 0 overlaps, 3 camadas parallax, música/ambiência integradas; playtest pendente |
| 6 | 31 | Consolidação Mundo 2 — Egito Futurista (6 fases) | `IMPLEMENTED` | Vigas anti-bypass, 0 overlaps, 3 camadas parallax, música/ambiência integradas; playtest pendente |
| 6 | 32 | Consolidação Mundo 3 — Cidade dos Segredos (6 fases) | `IMPLEMENTED` | Vigas anti-bypass, 0 overlaps, 3 camadas parallax, música/ambiência integradas; playtest pendente |
| 6 | 33 | Consolidação Mundo 4 — Dark Fantasy (6 fases) | `IMPLEMENTED` | Vigas anti-bypass, 0 overlaps, 3 camadas parallax, música/ambiência integradas; playtest pendente |
| 6 | 34 | Consolidação Mundo 5 — Reino Medieval (6 fases) | `IMPLEMENTED` | Vigas anti-bypass, 0 overlaps, 3 camadas parallax, música/ambiência integradas; playtest pendente |
| 6 | 35 | Consolidação Mundo 6 — Vaporwave / Las Vegas (6 fases) | `IMPLEMENTED` | Vigas anti-bypass, 0 overlaps, 3 camadas parallax, música/ambiência integradas; playtest pendente |
| 6 | 36 | Consolidação Mundo 7 — Natal / Nova York Futurista (6 fases) | `IMPLEMENTED` | Vigas anti-bypass, 0 overlaps, 3 camadas parallax, música/ambiência integradas; playtest pendente |
| 6 | 37 | Confronto Final (`FINAL-ARCHITECT`) e encerramento | `IMPLEMENTED` | Diálogo unificado, respawn consistente, cutscene cinematográfica final; playtest pendente |
| **7 — Otimização & Android** | 38 | Balanceamento, otimização mobile e validação Android | `BLOCKED` (Hardware) | Cache de gradientes, zero-alloc Physics/Perf, `contextmenu` bloqueado; teste físico pendente |
| **8 — Release** | 39 | Capacitor, PWA e build Android | `BLOCKED` (SDK/Node) | PWA/Capacitor configurados; sem Node/Android SDK/Gradle no sandbox (nenhum APK gerado) |
| 8 | 40 | Documentação, empacotamento e verificação `bolt-aventura-v1.0-rc.zip` | `VERIFIED` | Validador v9 exit 0, ZIP completo verificado (`testzip()`) e SHA-256 registrado |
