# Changelog — BOLT · AVENTURA

## [1.0.0-rc29] — 2026-11-29 (Playbot e correção do congelamento ao derrotar o chefe)
### Corrigido
- **CONGELAMENTO ao derrotar um chefe** (bug do jogo, achado pelo playbot): o evento `boss:defeated` chama `clearEnemyProjectiles()` no meio do laço de `CombatSystem.update`; o array encurtava, a iteração seguinte lia `undefined.active` e lançava `TypeError`. Como `GameLoop._tick` não tinha `try/catch`, o `requestAnimationFrame` seguinte nunca era agendado e o jogo **congelava para sempre** no instante da morte do chefe (quando havia projéteis inimigos no ar). Corrigido em duas camadas: (1) `CombatSystem.update` tolera mutação da lista e remove por identidade; (2) `GameLoop._tick` agora sempre reagenda o frame e reporta o erro via `console.error` (o smoke falha por isso). 3 testes de regressão em `tests/unit/combatReentrancy.test.js` (verificado: falham sem a correção).
### Adicionado
- `scripts/playbot.mjs` + `scripts/playbot/bot.mjs` (`npm run playbot`, `playbot:report`): bot que joga as 44 fases no jogo REAL (passo fixo `game._update(1/60)`, física real, sem Dash) com dois perfis de estratégia em contextos limpos; mede tempo, mortes (com a mecânica próxima) e travamentos. Gera `docs/BALANCE_REPORT.md` (**PROVISIONAL**: o bot é heurístico; resultados variam ±1–2 fases entre execuções). Última execução: 39–40/44 concluídas, todos os chefes derrotados; fases não concluídas concentradas em plataformas `phasing`/`moving` de W4 e W6.
- `scripts/lib/browser.mjs`: servidor estático e carregador de Playwright compartilhados por smoke e playbot.
### Documentação
- `docs/BALANCE_REPORT.md` (novo, gerado), `QA_MATRIX`, `LIMITATIONS`, `CONTINUITY` atualizados. Dash, física, schema de save e dados das fases **não** foram alterados.

## [1.0.0-rc28] — 2026-11-29 (Portão de qualidade: smoke em navegador, auditoria de arte, docs verdadeiros)
### Corrigido
- **Caixa preta opaca em 13 folhas de sprites** (`boss_w1..w7`, `boss_final`, `enemies_w3..w7`): cada quadro vinha com um retângulo preto opaco (24–36% do quadro) ao redor do personagem, de modo que chefes e inimigos apareciam dentro de um quadrado preto no jogo. As notas rc22–rc27 diziam "RGBA transparente limpo", o que não era verdade para esses arquivos. O fundo foi removido por *flood-fill* a partir da borda transparente do quadro (contornos e interior dos sprites preservados). Originais em backup fora do pacote.
### Adicionado
- `scripts/smoke.mjs` (`npm run smoke`, `smoke:quick`): teste em Chromium real — boot, as 44 fases, Novo Jogo → cutscene de abertura (4 painéis carregados), salvar → recarregar → Continuar, viewports touch 800×360 e 844×390; falha com qualquer `pageerror`, `console.error`, requisição falha/HTTP ≥ 400 ou canvas em branco.
- `scripts/audit_assets.py` (`npm run audit:assets`): dimensões vs manifest, caixa preta opaca, costura de parallax, imagens órfãs; `--fix-black-box` repara.
- `scripts/gen_inventory.mjs` (`npm run inventory`): gera `docs/LEVEL_INVENTORY.md` dos dados reais (antes mostrava contagens de antes do redesenho das fases).
- `npm run verify`: testes + validador + auditoria + inventário + smoke rápido.
### Documentação
- `LIMITATIONS.md`, `QA_MATRIX.md`, `CONTINUITY.md`, `ARCHITECTURE.md`, `ASSET_INVENTORY.md`, `README.md` reescritos com o estado real (antes citavam rc2 / `1.3.0-v5` e "node ausente").
- Dash, física, schema de save e dados das fases **não** foram alterados.

## [1.0.0-rc27] — 2026-11-29 (Integração das 7 Cutscenes em Pixel Art 32-bit)
### Cutscenes Integradas (`assets/cutscenes/`, `640 × 220 px`)
- **Abertura (`opening_0.png` a `opening_3.png`):** O Grande Colapso no vitral do Núcleo da Eternidade, despertar de BOLT sob o luar em Cybercore, encontro com NEXO na câmara subterrânea e salto do monotrilho rumo à fenda temporal sob a silhueta do Arquiteto.
- **Conclusão (`finale_0.png` a `finale_2.png`):** reconstrução da esfera armilar dourada com os sete fragmentos, mosaico vertical dos sete mundos restaurados e epílogo com BOLT na armadura *Eternidade Dourada* ao amanhecer.

## [1.0.0-rc26] — 2026-11-29 (Integração Final do Núcleo da Eternidade + Arquiteto Multidimensional)
### Arte Integrada do Mundo Final (Núcleo da Eternidade — Confronto Final)
- `assets/sprites/boss_final.png`: integrada a folha definitiva do **Arquiteto** (entidade cósmica de 4 braços flutuantes, núcleo astrolábio fractal, mandalas giratórias e Cajado Forjador de Realidades × 3 poses `idle`/`telegraph`/`attack`, `576 × 192 px`, `192 × 192 px`/quadro, RGBA transparente limpo).
- `assets/backgrounds/bg_final.png`: integrado o fundo distante panorâmico com mapas astrolábios celestes, esferas orbitais e abismo cósmico (`960 × 360 px`).
- `assets/backgrounds/mid_final.png`: integrada a camada intermediária de paralaxe com obeliscos estelares, garras mecânicas, anéis flutuantes e cascatas de luz (`960 × 240 px`, RGBA transparente limpo com suavização no topo e bordas laterais).

## [1.0.0-rc25] — 2026-11-29 (Integração Completa de Arte do Mundo 7 Natal / Nova York Futurista)
### Arte Integrada do Mundo 7 (Natal / Nova York Futurista — Fragmento do Equilíbrio)
- `assets/sprites/enemies_w7.png`: integrada a folha dos 5 inimigos invernais (`w7_cryo_trooper`, `w7_nutcracker_vanguard`, `w7_aurora_drone`, `w7_metro_striker`, `w7_chrono_sentinel` × 3 poses `idle`/`telegraph`/`attack`, `288 × 480 px`, `96 × 96 px`/quadro, RGBA transparente limpo).
- `assets/sprites/boss_w7.png`: integrada a folha do Guardião do Equilíbrio — Titã da Aurora (`idle`/`telegraph`/`attack`, `576 × 192 px`, `192 × 192 px`/quadro, RGBA transparente limpo).
- `assets/backgrounds/bg_w7.png`: integrado o fundo distante panorâmico invernal e arranha-céus (`960 × 360 px`).
- `assets/backgrounds/mid_w7.png`: integrada a camada intermediária de paralaxe com viadutos, fachadas e iluminação festiva (`960 × 240 px`, RGBA transparente limpo com suavização no topo e bordas laterais).

## [1.0.0-rc24] — 2026-11-29 (Integração Completa de Arte do Mundo 6 Vaporwave / Las Vegas)
### Arte Integrada do Mundo 6 (Vaporwave / Las Vegas — Fragmento da Ilusão)
- `assets/sprites/enemies_w6.png`: integrada a folha dos 5 inimigos neon (`w6_neon_roller`, `w6_holo_dealer`, `w6_synth_disc`, `w6_jackpot_bouncer`, `w6_mirage_hopper` × 3 poses `idle`/`telegraph`/`attack`, `288 × 480 px`, `96 × 96 px`/quadro, RGBA transparente limpo).
- `assets/sprites/boss_w6.png`: integrada a folha do Guardião da Ilusão — Prisma de Neon (`idle`/`telegraph`/`attack`, `576 × 192 px`, `192 × 192 px`/quadro, RGBA transparente limpo).
- `assets/backgrounds/bg_w6.png`: integrado o fundo distante panorâmico synthwave com sol listrado e horizonte de cassinos (`960 × 360 px`).
- `assets/backgrounds/mid_w6.png`: integrada a camada intermediária de paralaxe com fachadas neon, arcos e palmeiras (`960 × 240 px`, RGBA transparente limpo com suavização no topo e bordas laterais).

## [1.0.0-rc23] — 2026-11-29 (Integração Completa de Arte do Mundo 5 Reino Medieval do Pôr do Sol)
### Arte Integrada do Mundo 5 (Reino Medieval do Pôr do Sol — Fragmento da Luz)
- `assets/sprites/enemies_w5.png`: integrada a folha dos 5 inimigos solares (`w5_sun_halberd`, `w5_griffin_automaton`, `w5_bastion_paladin`, `w5_catapult_prism`, `w5_dawn_acolyte` × 3 poses `idle`/`telegraph`/`attack`, `288 × 480 px`, `96 × 96 px`/quadro, RGBA transparente limpo).
- `assets/sprites/boss_w5.png`: integrada a folha do Guardião da Luz — Sentinela do Crepúsculo (`idle`/`telegraph`/`attack`, `576 × 192 px`, `192 × 192 px`/quadro, RGBA transparente limpo).
- `assets/backgrounds/bg_w5.png`: integrado o fundo distante panorâmico de pôr do sol medieval e castelos (`960 × 360 px`).
- `assets/backgrounds/mid_w5.png`: integrada a camada intermediária de paralaxe com aquedutos, muralhas, estandartes e braseiros (`960 × 240 px`, RGBA transparente limpo com suavização no topo e bordas laterais).

## [1.0.0-rc22] — 2026-11-29 (Integração Completa de Arte do Mundo 4 Dark Fantasy)
### Arte Integrada do Mundo 4 (Dark Fantasy — Fragmento do Medo)
- `assets/sprites/enemies_w4.png`: integrada a folha dos 5 inimigos góticos (`w4_gloom_hound`, `w4_wraith_lantern`, `w4_thorn_knight`, `w4_gargoyle_diver`, `w4_hex_weaver` × 3 poses `idle`/`telegraph`/`attack`, `288 × 480 px`, `96 × 96 px`/quadro, RGBA transparente limpo).
- `assets/sprites/boss_w4.png`: integrada a folha do Guardião do Medo — Soberano das Sombras (`idle`/`telegraph`/`attack`, `576 × 192 px`, `192 × 192 px`/quadro, RGBA transparente limpo).
- `assets/backgrounds/bg_w4.png`: integrado o fundo distante panorâmico gótico noturno (`960 × 360 px`).
- `assets/backgrounds/mid_w4.png`: integrada a camada intermediária de paralaxe com árvores retorcidas, ruínas rúnicas, grades e braseiros (`960 × 240 px`, RGBA transparente limpo com suavização no topo e bordas laterais).

## [1.0.0-rc21] — 2026-11-29 (Integração Completa de Arte do Mundo 3 + Correção de Recorte HD)
### Arte Integrada do Mundo 3 (Cidade dos Segredos)
- `assets/sprites/enemies_w3.png`: integrada a folha correta dos 5 inimigos noir (`Clockwork Scout`, `Phantom Courier`, `Searchlight Drone`, `Vault Enforcer`, `Cipher Mortar` × 3 poses `idle`/`telegraph`/`attack`, `288 × 480 px`, `96 × 96 px`/quadro, RGBA transparente limpo).
- `assets/sprites/boss_w3.png`: integrada a folha do Chefe do Mundo 3 (`idle`/`telegraph`/`attack`, `576 × 192 px`, `192 × 192 px`/quadro, RGBA transparente limpo).
- `assets/backgrounds/bg_w3.png`: integrado o fundo distante panorâmico Art Déco noir (`960 × 360 px`).
- `assets/backgrounds/mid_w3.png`: integrada a camada intermediária de paralaxe Art Déco/viadutos (`960 × 240 px`, RGBA transparente limpo com suavização no topo e bordas laterais).
### Correção de Renderização (`CharacterArt.js` e `CanvasRenderer.js`)
- Recorte dinâmico de quadros em `drawEnemyCharacter`, `drawBossCharacter` e `entities-world.png` (`entities-world-atlas.json` atualizado para `96 × 128`), eliminando o corte parcial nas spritesheets em alta resolução (W1, W2 e W3) mantendo total compatibilidade com os demais mundos.

## [1.0.0-rc20] — 2026-11-29 (Redesign de level design das 35 fases de progressão)
### Level design (grande melhoria)
- **As 35 fases de progressão (L1–L5 × 7 mundos) usavam o mesmo molde** (mesmos vãos de 90–220 px, variação vertical de ~145 px, só 1–2 checkpoints em fases de 5 000 px). Foram reconstruídas por um **arquiteto de fases determinístico** (`scripts/level-architect.mjs`, `npm run levels`) com biblioteca de segmentos: rotas altas/baixas (torre de plataformas até ~250 px de altura com chave, escudo e segredo), pilares, colinas, degraus, pontes móveis, arenas com ledges em 2–3 alturas, corredores de espinhos/lasers/portões e kits por mundo (esteira, quebradiça, fásica, bounce, gelo).
- Cada fase agora tem layout único (teste garante), mais checkpoints (3–6), mais inimigos (espalhados em chão, ledges e sobre abismos) e 1,0–1,5× o comprimento anterior; tempo-par escalado.
- Mecânicas de assinatura de cada fase preservadas (nº de portões/pontes móveis/lasers e tipos de plataforma especial vêm de `scripts/data/level-blueprint.json`). Textos, narrativa, IDs de chave/porta/itens, NPCs e segredos preservados. Fases de chefe (L6), tutorial e final: intactos.
### Qualidade / provas
- Novo `src/levels/LevelReach.js`: verificador de alcançabilidade com a física real do Bolt (salto + salto duplo, **sem Dash**), incluindo respawn de cada checkpoint (sem softlock).
- Novo `tests/unit/levelReachability.test.js`: (1) grafo spawn→portal/chaves/itens/segredos/checkpoints; (2) unicidade de layout, verticalidade, checkpoints; (3) **simulação com `BoltController`+`PhysicsWorld` reais** de cada salto das rotas (principal + chave + escudo + segredo).
- `validate_project.py`: heurística de vão agora reconhece plataformas móveis, especiais e unidirecionais como ponte (a prova real é o teste de física).
### Não alterado
- Dash (ADR-001), tuning, schema de save, canon.

## [1.0.0-rc19] — 2026-11-28 (Correções críticas de inicialização/save + polimento visual e de HUD)
### Correções críticas
- **O jogo não iniciava** (`ReferenceError: ctx is not defined` em `CanvasRenderer`): o construtor usava `ctx` em vez de `this.ctx`. Tela preta em qualquer navegador/Android. Corrigido + teste de regressão `tests/unit/rendererBoot.test.js`.
- **Save quebrava a partir do 2º salvamento** (`this._isValidEnvelopeRaw is not a function` em `SaveSystem.save`): método ausente implementado; backup válido nunca é sobrescrito por JSON corrompido. Os 2 testes que falhavam (`saveSystem.test.js`) voltam a passar.
### Arte / visual
- `bg_w2.png` era um asset errado (skyline do W1 sobre fundo branco, ~69% branco). Regenerado: céu de deserto ao entardecer (gradiente com dithering, estrelas, lua crescente, dunas distantes), mesma dimensão 960×360.
- `mid_w1.png` e `mid_w2.png` eram opacos e criavam uma emenda dura horizontal em y=225; aplicado fade de alpha (smoothstep, 100 px) no topo para fundir com o fundo distante.
- Hazards (espinhos/abismos): corpo escuro com brilho pulsante, dentes com highlight — legíveis em todos os 7 mundos em vez de retângulo chapado.
### HUD
- Cartão de HP, título/objetivo central e botões do topo não se sobrepõem mais (títulos longos, ESCUDO ativo, viewport de celular em paisagem). Objetivo limitado a 2 linhas com fundo translúcido para leitura sobre qualquer céu.
### Não alterado (por decisão/ADR)
- Dash, física, tuning, schema de save, canon narrativo e dados das 42 fases.

## [1.0.0-rc18] — 2026-11-28 (Integração do Fundo Distante e Camada Intermediária do Mundo 2 Egito Futurista)
### Arte Integrada (`assets/backgrounds/bg_w2.png` e `assets/backgrounds/mid_w2.png`)
- Integrado o fundo distante (`bg_w2.png`, `960 × 360 px`) e a camada intermediária de paralaxe (`mid_w2.png`, `960 × 240 px`, RGBA transparente limpo) do Mundo 2 com acabamento nítido sem pixelização artificial.

## [1.0.0-rc17] — 2026-11-28 (Integração da Camada Intermediária do Mundo 1 Cybercore)
### Arte Integrada (`assets/backgrounds/mid_w1.png`)
- Integrada a camada intermediária de paralaxe do Mundo 1 (`mid_w1.png`) em `960 × 240 px` com transparência RGBA limpa e acabamento nítido sem pixelização artificial.

## [1.0.0-rc16] — 2026-11-28 (Integração do Fundo Distante do Mundo 1 Cybercore)
### Arte Integrada (`assets/backgrounds/bg_w1.png`)
- Integrado o fundo distante de paralaxe do Mundo 1 (`bg_w1.png`) em `960 × 360 px` com acabamento nítido, sem pixelização artificial.

## [1.0.0-rc15] — 2026-11-28 (Integração dos Inimigos do Mundo 3 Cidade dos Segredos)
### Arte Integrada (`assets/sprites/enemies_w3.png`)
- Integrada a spritesheet dos 5 inimigos do Mundo 3 (`w3_clockwork_scout`, `w3_phantom_courier`, `w3_searchlight_drone`, `w3_vault_enforcer`, `w3_cipher_mortar` × 3 quadros: `idle`, `telegraph`, `attack` voltados para a esquerda) em `288 × 480 px` (`96 × 96 px`/quadro, RGBA transparente limpo, sem filtro artificial de pixelização).

## [1.0.0-rc14] — 2026-11-28 (Correção da Ordem das Linhas 1 e 2 nos Inimigos)
### Spritesheets Corrigidas (`assets/sprites/enemies_w1.png` e `assets/sprites/enemies_w2.png`)
- Trocadas as posições da Linha 1 e da Linha 2 para alinhar perfeitamente com a ordem esperada dos arquétipos em `enemies-atlas.json`.

## [1.0.0-rc13] — 2026-11-28 (Integração Exata das Folhas Criadas Sem Pixelização Artificial)
### Spritesheets Atualizadas (`assets/sprites/`)
- Reintegradas exatamente as folhas geradas (`bolt-sheet.png`, `entities-world.png`, `enemies_w1.png`, `boss_w1.png`, `enemies_w2.png` e `boss_w2.png`) em resolução nítida com transparência RGBA limpa, sem aplicar pixelização artificial nem redução de paleta.

## [1.0.0-rc7] — 2026-11-28 (Integração Direta das 9 Skins Sem Filtro Extra de Pixelização)
### Arte Integrada (`assets/sprites/bolt-sheet.png`)
- Integrada diretamente a folha das 9 skins × 11 frames (99 sprites em `528 × 576 px`, `48 × 64 px`/frame) sem aplicar filtro extra de pixelização ou redução de paleta, preservando o traço original com transparência RGBA e alinhamento.

## [1.0.0-rc6] — 2026-11-28 (Estilo 16-Bit Aplicado às 9 Skins de BOLT)
### Arte Atualizada (`assets/sprites/bolt-sheet.png`)
- Aplicada grade de blocos de pixel mais marcada estilo 16-bit (`24 × 32` ampliado `2× NEAREST` para `48 × 64 px` por quadro, `528 × 576 px` total) nas 9 skins × 11 poses, preservando transparência RGBA e alinhamento.

## [1.0.0-rc5] — 2026-11-28 (Pixelização 32 Bits 1:1 das 9 Skins Oficiais de BOLT)
### Pixel Art 32 Bits Autêntico (`assets/sprites/bolt-sheet.png`)
- **Todas as 9 skins × 11 frames (99 sprites) convertidas para Pixel Art 32 bits nítido em `528 × 576 px` (`48 × 64 px`/frame):** paleta unificada de 22 cores por skin (zero serrilhado borrado), contorno escuro de 1 pixel reforçado, transparência RGBA binária limpa e proporção exata `1:1` no canvas (`ctx.drawImage(..., -24, -59, 48, 64)` em `CharacterArt.js`, eliminando qualquer compressão vertical de pixels).
- `bolt-atlas.json` (`48 × 64`), `assets/manifest.json` (`528 × 576`) e `sw.js` (`bolt-aventura-v1-0-0-rc5-pixel32`) sincronizados.

## [1.0.0-rc4] — 2026-11-28 (Integração Completa das 9 Skins Oficiais de BOLT em Pixel Art 32 Bits)
### Spritesheet Oficial Completa (`assets/sprites/bolt-sheet.png`)
- **Todas as 9 skins × 11 frames (99 sprites) integradas em `1056 × 1152 px` (`96 × 128 px`/frame, RGBA transparente limpo):**
  - Linha 1: BOLT Original · Linha 2: Núcleo Cybercore · Linha 3: Faraó Solar · Linha 4: Detetive Sombra · Linha 5: Cavaleiro Sombrio · Linha 6: Cavaleiro Medieval · Linha 7: Miragem Neon · Linha 8: Guardião do Equilíbrio · Linha 9: Unidade Infinita (Secreta, robô inspirado no visual de cabelo branco, uniforme preto e olhos azuis luminosos).
- **Alinhamento & Integração:** `bolt-atlas.json` atualizado para `96 × 128`, `assets/manifest.json` para `1056 × 1152`, `.skin-sprite-preview` em `styles/layout.css` com `background-size: 528px 576px` para encaixe nítido na tela de Cosméticos e `Cosmetics.js` sincronizado mantendo todos os 9 IDs de save intactos.

## [1.0.0-rc3.1] — 2026-11-28 (Integração da Linha 01 Oficial de BOLT Original)
### Arte Integrada
- **`assets/sprites/bolt-sheet.png` (Linha 01 — `bolt_original`):** integrados os 11 frames aprovados pelo usuário (recorte individual por componentes conectados separando perfeitamente `fall` e `dash`, alinhamento de pés em `y = 58 px`, conversão para pixel art 32 bits nítida em `48×64 px` por frame com alpha binário limpo). Linhas 02–09 permanecem com os sprites provisórios até o envio das demais skins.

## [1.0.0-rc3] — 2026-11-28 (Atualização Integral para Pixel Art 32 Bits)
### Direção Visual & Pipeline Pixel Art 32 Bits
- **Spritesheet Nativo de BOLT (`assets/sprites/bolt-sheet.png`):** redesenhado em grade pixel art nativa `24×32` (`48×64` em 2× Nearest Neighbor, zero anti-aliasing), com contorno escuro nítido de 1 pixel, sombreamento 4 tons, olhos/visor pixelados, propulsor e acessórios exclusivos para todas as 9 skins × 11 frames.
- **Todos os 45 PNGs convertidos para Pixel Art 32 Bits:** inimigos (`enemies_w1..w7.png`), 8 chefes (`boss_*.png`), entidades/coletáveis (`entities-world.png`), 16 props (`world-props.png`), tileset 3 linhas (`world-tiles.png`), 8 fundos distantes (`bg_*.png`), 8 camadas midground (`mid_*.png`), 7 cutscenes e 3 ícones PWA processados com grade pixel nítida, dithering ordenado Bayer 4×4, paletas 32-bit (32–48 cores), recorte alpha binário e upscale `NEAREST`.
- **Renderização Pixel-Perfect (`CanvasRenderer.js`, `CutsceneManager.js`, `styles/layout.css`):** ativado `ctx.imageSmoothingEnabled = false` no Canvas principal e de cutscenes + `image-rendering: pixelated; image-rendering: crisp-edges;` no CSS (canvas, cutscenes e previews de skins).
- **Documentação & Validador v10:** atualizados `WORLD_ART_DIRECTION.md`, `SPRITESHEET_SPECIFICATIONS.md`, `ASSET_INVENTORY.md`, `manifest.json` e `scripts/validate_project.py` (verificando `imageSmoothingEnabled = false` e `image-rendering: pixelated`).

## [1.0.0-rc2] — 2026-11-28 (Release 1.0 RC — Produção Criativa 40 Etapas sobre V5.3)
### Elevação Visual, Cinematográfica e Musical (Fases 4 e 5)
- **Parallax em 3 Camadas + Ecossistemas Vivos (`WorldArt.js`, `CanvasRenderer.js`):**
  - Criados e integrados **8 backgrounds intermediários (`assets/backgrounds/mid_w1..w7.png`, `mid_final.png` @ 960×240)** rolando a `0.40x` sobre os 8 fundos distantes (`0.14x`), somados a silhuetas de primeiro plano não-intrusivas (`1.22x`) e rotinas ambientais vivas por mundo (drones civis, aves solares, holofotes noir, vagalumes espectrais, pétalas douradas, grid neon, neve e motes cósmicos).
- **Tileset Multi-Variação em 3 Linhas (`assets/tiles/world-tiles.png` @ 512×192):**
  - Evoluído de 1 para 3 variações por mundo (superfície padrão, variação ornamental/desgastada e subsolo estrutural), eliminando blocos escuros chapados sob o terreno.
- **Cutscenes Cinematográficas (`src/narrative/CutsceneManager.js`):**
  - Loop animado `requestAnimationFrame` com movimento de câmera *Ken Burns* (pan + zoom suave), partículas atmosféricas, barras letterbox, fade-in entre planos e efeito máquina de escrever pulável (1º toque completa, 2º avança).
- **10 Trilhas Musicais Multi-Gênero + 7 Ambiências (`assets/audio/`, `AudioManager.js`):**
  - Recompostas todas as 10 músicas em gêneros e compassos verdadeiramente distintos (Industrial 4/4, Deserto Hijaz com Oud Karplus-Strong e Darbuka, Noir Jazz Swing 1920s com Rhodes e walking bass, Valsa Sombria 3/4, Folk Pastoral 6/8 com harpa e flauta, Synthwave 80s com gated snare, Inverno Piano/Celesta e Clímax Híbrido do Arquiteto) tecendo o **Motivo de BOLT**.
  - Criados **7 loops ambientais dedicados (`amb_w1..w7.wav`)** integrados ao novo canal `ambientGain` do `AudioManager.js` e aos bundles por mundo do `AssetLoader.js`.
- **Documentação Criativa & Técnica Completa (Parte XIV):**
  - Criados `docs/PROGRESS_40_STAGES.md`, `docs/art/MASTER_ASSET_LIST.md`, `docs/art/WORLD_ART_DIRECTION.md`, `docs/art/SPRITESHEET_SPECIFICATIONS.md`, `docs/audio/AUDIO_MASTER_PLAN.md` e `docs/audio/MUSIC_TRACK_MATRIX.md`.
- **Testes & Validador v9:**
  - Adicionado `tests/unit/cutsceneCinematic.test.js` e expandido `audioManager.test.js` (total: **16 arquivos / 31 casos `node:test`**); Validador Python v9 verifica os 43 PNGs do manifesto, 38 WAVs (incluindo loop edge zero-click), todos os documentos obrigatórios e guardas de causa raiz.

## [1.0.0-rc1] — 2026-11-28 (Hardening de 17 Causas Raiz sobre V5.3)
- 16 vigas anti-bypass em `lockedDoors`, 20 overlaps `EnergyGate×OneWay` resolvidos, unstick de `TimedEnergyGate`, resolução imediata no fim do Dash, `clearEnemyProjectiles()` pós-chefe, `blink_and_cast` seguro, pit guard de inimigos, Bestiário de chefes, `_isValidEnvelopeRaw()`, cache de gradientes e bloqueio de `contextmenu` touch.

## [1.5.0-v5.3] — 2026-11-28
- Base de origem preservada: 525 props ambientais, atlas `entities-world`, `BOSS_DIALOGUES`, barra de 3 armas no HUD, previews reais das 9 skins e modo canhoto.
