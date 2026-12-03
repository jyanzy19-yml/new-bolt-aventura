# Changelog — BOLT · AVENTURA

## [1.0.0-rc78] — 2026-12-03

### Reconstrução Avançada do Level Design das 9 Fases Dark Fantasy (9 Topologias Autorais · 10 Plataformas Arquitetônicas Zero-Halo · Eclipsia 7 Seções + Despertar Tardio de MALAKOR)
- **Upgrade de Engine (`BossSystem.js`, `LevelFlow.js`, `Game.js`, `Camera2D.js`, `DarkFantasyParallaxRenderer.js`):** suporte nativo a `boss.delayedTrigger` (`dormant` → `awaken`) e enquadramento de câmera via `arena.floorY`, permitindo exploração livre de castelo antes de travar a Arena Final de **MALAKOR**, além de suporte a 10 estilos semânticos de plataformas arquitetônicas e elevadores medievais (`DarkFantasyParallax.js` + `CanvasRenderer.js`).
- **10 Novas Plataformas Arquitetônicas & Elevadores (`assets/dark_fantasy/platforms/*.png`, `0,0000%` halo):** `roof_balcony`, `forest_branch`, `sylvandor_trunk`, `aquaria_aqueduct`, `library_shelf`, `aurelion_ledge`, `forge_catwalk`, `noctheria_balcony`, `eclipse_float` e `medieval_elevator`, integradas aos `stageBundles` por fase.
- **Reconstrução Integral de `src/levels/data/world4.js` (9 Topologias 100% Distintas):**
  - `W4-L1` **Eldoria**: entrada medieval, bifurcação prédio interno (`160 px` livres) vs. telhados conectados, sótão comercial secreto, moinho sobre pontes e Torre do Sino em zigue-zague (4 andares).
  - `W4-L2` **Sylvandor**: túnel em tronco oco, travessia aérea de galhos sem chão, clareira de cristais, ruínas quebradiças e escalada de `+720 px` na Árvore Colossal até saída na copa.
  - `W4-L3` **Arvand**: entrada descendente na montanha, cidade subterrânea em 3 andares (chave/porta), grande abismo com pontes em 2 alturas, complexo de 4 elevadores e núcleo cristalino.
  - `W4-L4` **Aquária**: margens/pontes, distrito dos canais (telhados vs. balsas), aqueduto elevado, eclusas hidráulicas móveis e subida da Grande Cascata até ponte elevada.
  - `W4-L5` **Valtherion**: escadaria monumental, biblioteca vertical de 3 andares (chave/porta), galeria arcana fásica, laboratórios internos com elevadores e torre do Observatório (`+660 px`).
  - `W4-L6` **Aurelion**: encosta alpina (`2480 px` de altura), fortaleza com túnel de bastião, abismo de pontes em 2 altitudes, mosteiro vertical com elevadores e observatório no pico (`y=840`).
  - `W4-L7` **Ignis**: oficina transitável interna, galpões de 3 andares (chave/porta), complexo das duas fornalhas, engenharia arcana de pistões/elevadores e núcleo da forja.
  - `W4-L8` **Noctheria**: avenida imperial, arcada monumental, Catedral vertical de 4 galerias, jardins reais corrompidos em bifurcação e salões do Palácio Imperial.
  - `W4-L9` **Eclipsia (`10480×2140`)**: reconstruída de uma sala plana para **7 seções completas** (Portões → Pátio Suspenso → Torres do Eclipse → Salões Monumentais → Jardins Suspensos → Câmara do Eclipse → **Arena Final de MALAKOR** limpa e tática com 2 fásicas + laje central).
- **Validação Completa:** `45/45` fases alcançáveis sem Dash, `0` violações de ancoragem de props, `32/32` arquivos protegidos dos outros 6 mundos idênticos por `SHA-256` e todos os 3 auditores oficiais em `exit 0`.

## [1.0.0-rc77] — 2026-12-03

### Expansão Completa em 9 Níveis do Universo 4 — Dark Fantasy (70% Fantasia Medieval Mágica · 30% Dark Fantasy · 15 Inimigos Multi-Pose 8×8 · IA Vida Própria · 9 Tilesets & Pontes Dedicados · VFX por Bioma · 0% Alteração nos Outros 6 Mundos)
- **9 Níveis Oficiais Completos (`W4-L1`..`W4-L9` em `world4.js` + `DarkFantasyBiomeRegistry.js`):** **Eldoria** (Vila), **Sylvandor** (Floresta dos Cristais), **Arvand** (Reino Subterrâneo 100% fechado), **Aquária** (Cidade das Águas), **Valtherion** (Palácio dos Magos), **Aurelion** (Cidade das Montanhas — `2400 px` de verticalidade extrema), **Ignis** (Forja dos Encantamentos 100% fechada), **Noctheria** (Reino do Crepúsculo com corrupção gradual) e **Eclipsia** (Castelo de **MALAKOR**, chefe principal preservado + `FRAG_MEDO`).
- **9 Cenários + 9 Tilesets Auto-Tiling + 9 Pontes Dedicadas + 8 Marcos Animados (`0,0000%` halo, saturação equilibrada `balanced_pixel_grade`):** cada um dos 9 níveis carrega sob demanda (`stageBundles['W4-L1']..['W4-L9']`) seu próprio cenário, tileset `4×4`, ponte coerente, lua zero-halo (zero céu/lua em *Arvand* e *Ignis*) e marcos animados (`w4_nine_landmarks_anim.png`).
- **15 Criaturas Multi-Pose `8×8` Reais (`768×768`, 8 estados: `idle`, `move`, `jump`, `fall`, `telegraph`, `attack`, `hurt`, `death`) + IA com Vida Própria (`DarkFantasyCreatureAI.js`):** 79 arquétipos totais (`31` em Dark Fantasy), incluindo as 5 novas criaturas assinatura (*Guardião de Cristal*, *Sentinela das Marés*, *Arcanista*, *Mestre Forjador* e *Paladino Imperial Corrompido*), vigília autônoma fora de combate, alerta de esquadrão e reprodução completa da animação de derrota (`deathAnimTimer`).
- **VFX Ambientais por Bioma (`DarkFantasyVfxSystem.js`) + UI 3×3 para 9 Fases (`UIManager.js` + `menus.css`) + Ancoragem Rígida (`DarkFantasyPropPlacer.js`):** zero alocação no hot loop com suporte a `reduceEffects`, grade compacta `.is-nine-stages` no Android Paisagem e zero props de teto no céu aberto.
- **Isolamento 100% comprovado (`SHA-256`):** `32/32` arquivos dos outros 6 universos (`W1–W3, W5–W7`), `BoltController.js` e `WeaponDefs.js` permaneceram intocados.

## [1.0.0-rc75] — 2026-12-03

### Expansão Integral Medieval do Universo 4 — Dark Fantasy (Zero-Halo · Tileset Auto-Tiling · 6 Biomas · 6 Criaturas · 4 Chefes Secundários · 10 NPCs · 7 Mecânicas · 6 Eventos · 0% Alteração nos Outros 6 Mundos)
- **Recorte Zero-Halo validado (`<= 0,0018%` vs teto `0,05%`):** pipeline de flood-fill + limpeza interna + descontaminação de cor + contorno escuro `1 px` em 100% dos 15 novos conjuntos PNG de W4.
- **Tileset Arquitetônico Auto-Tiling (`assets/tiles/w4_medieval_tileset.png` + `WorldArt._drawW4ArchitecturalSolid`):** 4 topos caminháveis chanfrados, quinas/laterais expostas para Wall Jump, 4 preenchimentos profundos anti-repetição e 4 sub-materiais por bioma (Vila, Pântano, Mosteiro/Palácio e Reino Anão), com culling espacial de tiles para 60 FPS no Android.
- **6 Biomas Medievais Exclusivos (`stages/w4_l1..w4_l6/scene.png`):** Vila da Peste, Pântano das Bruxas, Mosteiro do Fim, Campos da Guerra Eterna, Reino Subterrâneo e Palácio do Rei Esquecido, preservando Z-Order `Nuvens < Lua < Cenário` e sem Camada 7.
- **6 Novas Criaturas Medievais (`enemies_w4_medieval.png`, 6×16 frames):** Cavaleiro Sem Cabeça, Troll das Pontes, Basilisco, Harpia das Montanhas, Lobisomem Ancestral e Gárgula Real (`70` arquétipos no jogo / `22` em W4).
- **4 Chefes Secundários Completos (`DarkFantasySubBossSystem.js`, 4 folhas 16-frames `192×192`):** Grimvold (Carrasco Real), Tharagon (Serpente Ancestral segmentada), Morgatha (Bruxa das Sete Luas) e Valdrik (Rei Sepultado 2 fases), mantendo **MALAKOR** intacto como chefe principal.
- **10 NPCs Medievais (`w4_medieval_npcs_anim.png`, 10×8 frames):** Ferreiro, Comerciante de Relíquias, Alquimista, Monge, Cavaleiro Sobrevivente, Camponês, Guardião de Masmorra, Bibliotecário, Prisioneiro e Viajante Misterioso.
- **7 Mecânicas Exclusivas, 6 Eventos Especiais, Props/Mecanismos PNG & 6 SFX Medievais (`DarkFantasyWorldSystems.js`, `w4_mechanisms_sheet.png`, `w4_medieval_props_sheet.png`):** Pontes Levadiças, Catapultas, Plataformas Suspensas por Polia, Forjas Mágicas, Portões com Sino, Torneio das Trevas, Ciclo Dia/Noite, 6 eventos narrativos e 6 WAVs exclusivos (`w4_bell`, `w4_gate`, `w4_chains`, `w4_forge`, `w4_roar`, `w4_swamp`).
- **Isolamento 100% comprovado:** zero alterações nos outros 6 universos (`W1–W3, W5–W7`), na física base de BOLT ou nas armas globais.

## [1.0.0-rc74] — 2026-12-02

### Super Expansão Dark Fantasy, Remake Alinhado da Skin W4, Verticalidade Extrema (1900–2300px) & Upgrade de Motor
- **Ordem Z-Order exata (`DarkFantasyParallax.js`):** Céu → Todas as 3 camadas de Nuvens → **Lua/Eclipse exclusivo da fase NA FRENTE das nuvens** → Montanhas → **Cenário exclusivo da fase (`w4_l1`..`w4_l6`)** → Construções próximas → Terreno jogável & Chão muito alto → Vinheta degradê suave (Camada 7 removida).
- **6 Cenários + 6 Luas/Eclipses Exclusivos (`W4-L1`..`W4-L6`) + `stageBundles` sob demanda (`AssetLoader.js`):** descarte automático de texturas ao trocar de fase (`disposeStageCache`).
- **Remake completo de `assets/sprites/skins/skin_w4_dark.png` (`768×1408`):** auditoria numérica aprovada (`footY_dev = 0 px`, `headCX_dev = 1 px`, variação de altura `2,44%`) e ciclo de pernas idêntico entre `run` e `run_shoot`.
- **16 arquétipos únicos em Dark Fantasy (`64` no jogo):** 8 novos inimigos em 2 folhas animadas de 16 quadros (`enemies_w4_expansion.png` e `enemies_w4_expansion2.png`) + 6 props góticos animados (`w4_gothic_props_anim.png`).
- **Verticalidade extrema (`1900–2300 px`) + Chão sólido muito alto (`isHighPlateau`) + Culling de tiles (`drawTexturedSolid`):** 3 Baús Góticos por fase, Mercador Arcano + Tenda Gótica da Loja In-Level (6 itens PNG + inventário), Sábio das Torres e alcançabilidade 42/42 sem Dash.
- **Áudio, Movimentação, Progressão, Diálogos Pós-Chefe e Fragmentos:** nova `music_menu.wav` (16 s) iniciando automaticamente, parada total ao vencer/morrer (`_trackSeq`), `maxRunSpeed: 228`, botão "Prosseguir ▶" indo para Seleção de Fases, 8 diálogos pós-chefe exclusivos e Fragmentos PNG animados (8×8) no topo central sem duplicação.

## [1.0.0-rc73] — 2026-12-02

### Polimento Final — UI Holográfica Unificada, Game Feel, Áudio, Otimização (< 25 MB) e Documentação
- **Unificação holográfica das 10 telas restantes (`SettingsAndUtilityViews.js`, `SlotAndShopScreens.js`, `HubScreens.js`, `UIManager.js`, `styles/menus.css`):**
  - **Pausa, Vitória, Derrota e Modal de Confirmação:** convertidas para overlay translúcido (`.bolt-holo-overlay-backdrop`) com moldura octogonal chanfrada sobre o gameplay pausado (preservando 100% dos IDs DOM `pause-*`, `vic-*`, `def-*`, `btn-confirm-*`, `btn-cancel-*`).
  - **Créditos, Loja de Armas, Hub Central, Expedições, Equipamentos & NEXO e Enciclopédia/Conquistas/Progresso/Bestiário:** padronizadas com o chrome cósmico holográfico (`.bolt-holo-screen-backdrop` + `.bolt-menu-frame`), abas e cartões chanfrados responsivos para Android paisagem (`800×360`–`1280×720`) e roteamento inteligente das abas de Conquistas (`collections`), Progresso (`worlds`) e História (`chronicles`).
- **Áudio balanceado (`src/audio/AudioManager.js`):** ganho normalizado (`0.62`) para trilhas longas customizadas (`>= 20s`, como `music_w4.mp3`) equilibrando com SFX e vozes de BOLT, além de crossfade suave de entrada/saída (`0.35s`).
- **Correção real de gameplay & game feel (`CharacterArt.js`, `CanvasRenderer.js`, `WorldArt.js`):**
  - Corrigido desalinhamento entre o fundo e o preenchimento vermelho da barra de HP dos inimigos ampliados e alinhados todos os marcadores de alerta/telegraph acima de `visualTopY`.
  - Adicionada pílula escura de alto contraste atrás dos avisos de chefe (`⚠ TELEGRAPH` / `★ VULNERÁVEL (+40%)`), brilho pulsante sutil nos coletáveis (cristais, cura, chaves, escudos e segredos), seta ascendente animada nas plataformas `bounce` das torres verticais (respeitando `reduceEffects`) e ajuste fino da vinheta degradê nas 4 bordas para preservar a nitidez do HUD e controles touch.
- **Otimização de peso do pacote:** otimização segura dos PNGs de `assets/scenery/dark_fantasy/`, `bg_w4.png`, `mid_w4.png` e spritesheets pesadas preservando dimensões exatas e transparência limpa (`0` erros / `0` avisos no `audit_assets.py`), reduzindo o pacote abaixo de `25 MB`.
- **Documentação & Testes:** `docs/LIMITATIONS.md`, `scripts/gen_inventory.mjs` e `docs/LEVEL_INVENTORY.md` (agora com coluna `Altura (px)` das 44 fases) 100% sincronizados; adicionada nova suíte `tests/unit/finalPolishAndUiParity.test.js` (total: `61` arquivos / `160` casos `test()`).

## [1.0.0-rc72] — 2026-12-02

### Remoção da Camada 7, Vinheta Degradê e Expansão Vertical Inspirada em Apple Knight 2
- **Camada 7 removida integralmente (`src/rendering/CanvasRenderer.js`, `WorldArt.js`, `DarkFantasyParallax.js`, `assets/manifest.json`):** eliminada toda a moldura de primeiro plano (`07_foreground/` removida do disco e do manifesto + 22 assets legados não utilizados limpos), garantindo leitura de tela 100% aberta e limpa estilo Apple Knight 2.
- **Vinheta escura fraca com degradê suave nas 4 bordas (`WorldArt.drawForegroundVignette`):** 4 gradientes lineares suaves (topo `25%→0%`, base `28%→0%`, esquerda/direita `22%→0%`) combinados com vinheta radial suave nos cantos (`22%→0%`), cacheados em `WeakMap` por contexto (zero alocação por frame) e ativos em todas as fases.
- **Expansão vertical global inspirada em Apple Knight 2 (`src/levels/data/world1.js`..`world7.js`):**
  - **Dark Fantasy (`W4-L1`..`W4-L5`):** altura expandida de `1200–1280 px` para **`1480–1600 px`** com torres de escalada em zigue-zague de 4 andares, pontes aéreas de telhado, plataformas de impulso (`bounce`) e rotas elevadas de cristais/cura.
  - **Mundos `W1, W2, W3, W5, W6, W7` (`L1`..`L5`):** altura expandida de `920 px` para **`1280–1360 px`** com torres verticais escaláveis, passagens superiores e rotas alternativas elevadas em todas as 35 fases de progressão (100% alcançáveis sem Dash).
- **Câmera vertical responsiva (`src/core/Camera2D.js`) & Parallax vertical normalizado (`DarkFantasyParallax.js`):** look-ahead vertical ampliado (`-46 px` subindo / `+64 px` descendo) e resposta vertical suave das camadas 1–6 para acompanhar escaladas de vários andares sem falhas ou cortes.

## [1.0.0-rc71] — 2026-12-02

### Reconstrução Completa e Revisada das 8 Camadas de Dark Fantasy (0% Esticamento · Alta Saturação e Variação de Cores)
- **Zero esticamento em todas as camadas (`src/rendering/DarkFantasyParallax.js`):** todas as camadas panorâmicas (`01_sky` a `07_foreground`) e todas as plataformas/pontes (`08_playable_platforms`) são renderizadas rigorosamente em sua proporção nativa (`drawH = Math.round(drawW * img.height / img.width)`).
- **Novas camadas panorâmicas originais em RGBA nativo (pixel art de alto contraste e paleta rica):**
  - **Camada 1 (`01_sky`):** céu noturno rico com nebulosa ciano-violeta, constelações (dragão e coroa) e horizonte rubi/âmbar + 5 variações de bioma (`960×540` exato).
  - **Camada 2 (`02_moon_stars`):** lua gigante com anéis cintilantes, crateras detalhadas e estrelas em RGBA nativo (`960×540` exato) + variações Carmesim, Crescente e Eclipse.
  - **Camada 3 (`03_clouds`):** nuvens volumétricas roxas/magenta com bordas douradas contraluz em RGBA nativo (`960×292`, zero distorção).
  - **Camada 4 (`04_mountains_islands`):** montanhas roxo-índigo com ilhas flutuantes integradas e cachoeiras ciano luminosas dissipando em névoa (`960×370` RGBA nativo).
  - **Camada 5 (`05_castles`):** um único castelo catedral gótico monumental com vitrais magenta/âmbar, estandartes carmesim, gárgulas e muralhas (`960×530` RGBA nativo) + variação Cidadela Carmesim.
  - **Camada 6 (`06_near_buildings`, ZERO pontes):** vilarejo medieval em visão frontal 2D pura, abadia gótica em ruínas, torre do sino e casas com lanternas quentes, suavemente escurecido para não competir com BOLT (`960×320` RGBA nativo).
  - **Camada 7 (`07_foreground`):** restaurada a moldura sutil preferida (galhos apenas nos cantos superiores `960×92` deixando lua/céu livres + raízes, pedras e flores baixas no rodapé `960×132`), com saturação/contraste reforçados e remoção de orbes/cristais/objetos aleatórios soltos no meio da tela.
  - **Camada 8 (`08_playable_platforms` + `world-tiles.png` W4):** tileset unificado 2D lateral onde terreno sólido, plataforma de pedra, plataforma de cristal, ponte de madeira, ponte de correntes com estandartes e ponte de pedra com arcos compartilham exatamente a mesma alvenaria gótica e encaixe pixel a pixel nos pés de BOLT.

## [1.0.0-rc70] — 2026-12-02

### Coerência Total 2D Lateral (0°), Alta Saturação/Contraste e Ancoragem Física Exata em Dark Fantasy
- **Mais saturação e contraste em todas as 8 camadas:** curva S aprofundando sombras índigo/obsidiana e reforçando a saturação joia em céus, luas, nuvens, montanhas, castelos, construções, primeiro plano e plataformas jogáveis.
- **Camada 3 (`03_clouds`):** substituídas as nuvens procedurais onduladas por **3 faixas de nuvens volumétricas em pixel art real** (`clouds_far.png`, `clouds_mid.png`, `clouds_near_mist.png`) com costura horizontal *seamless*.
- **Camada 6 (`06_near_buildings`, ZERO pontes):** substituídas as construções inclinadas por **6 fachadas medievais em elevação frontal 2D ortográfica pura (0°)** apoiadas na linha de base (`near_abbey_ruin`, `near_medieval_manor`, `near_watchtower`, `near_dungeon_arch`, `near_medieval_village`).
- **Camada 7 (`07_foreground`):** removida definitivamente a árvore inteira solta no topo da tela; substituída por **galhos pendentes com folhas roxo-magenta** (`fg_twisted_tree_canopy.png`) e **vinhas com lanterna pendente** (`fg_hanging_vines_lantern.png`) ancorados rente à borda superior (`y = 0`).
- **Camada 8 (`08_playable_platforms` + `world-tiles.png` W4):** todas as 6 plataformas e pontes recriadas em **perfil lateral 2D reto (0°)** com superfícies horizontais perfeitamente planas e `topOffset` calibrado pixel a pixel em `DarkFantasyParallax.js` (`wood: 0.439`, `chain: 0.464`, `stone: 0.480`, `floating: 0.068`, `stone_voxel: 0.000`) para contato exato das botas de BOLT com a física.

## [1.0.0-rc69] — 2026-12-02

### Saturação, Contraste Cinematográfico e Novos Assets Esculpidos (100% Originais)
- **Mais saturação e contraste em todas as 8 camadas de Dark Fantasy:** curva S de contraste aprofundando sombras índigo/obsidiana, saturação rica (`1.34x–1.42x`) nos céus, nuvens contraluz, vitrais magenta/carmesim, lanternas âmbar, vegetação roxo-magenta e crateras das 4 luas originais (sem clipping nem distorção).
- **Nova Camada 4 de Montanhas e Cachoeiras Recortadas:** `mountains_floating_islands.png` e `mountains_frozen_peaks.png` substituídas por silhueta recortada de montanhas irregulares e cachoeiras luminosas (zero corte reto no topo); cachoeiras das 3 ilhas flutuantes ganharam dissipação suave em névoa pixelada na base.
- **Nova Camada 8 (6 Plataformas e Pontes Jogáveis Esculpidas):** todas as 6 estruturas jogáveis (`plat_stone_voxel`, `plat_floating_crystal`, `plat_stone_stairs`, `bridge_wood_plank`, `bridge_chain_suspended`, `bridge_stone_arch`) substituídas pelas artes pixel art esculpidas em fundo transparente limpo + contraste ampliado na coluna W4 de `world-tiles.png`.
- **Árvore de Primeiro Plano Inteira:** `fg_twisted_tree_canopy.png` atualizada com a árvore gótica retorcida completa (zero borda cortada).

## [1.0.0-rc68] — 2026-12-02

### Correção Artística Completa — Cenário Dark Fantasy 100% Original e Equilibrado
- **Zero recortes de imagens de referência:** 100% dos assets das 8 camadas de Dark Fantasy foram substituídos por artes isoladas originais recortadas de fundo branco puro (`#FFFFFF`), eliminando completamente todas as caixas retangulares de céu/nuvem ao redor de castelos, ilhas, estátuas e árvores.
- **Paleta equilibrada (sem exagero neon):** removido o filtro agressivo de saturação/corte de canal verde; adotada harmonia sóbria e cinematográfica de jogo indie profissional (índigo noturno, pedra gótica roxo-ardósia, névoa lavanda sutil e pontos quentes de lanterna âmbar/carmesim).
- **Novos assets 100% originais integrados em todas as camadas:**
  - **Camada 2:** 4 luas pixel art originais com crateras detalhadas + estrelas e constelações.
  - **Camada 4:** 3 ilhas flutuantes isoladas originais com cachoeiras luminosas e ruínas (`floating_island_waterfall_l/r`, `floating_island_shrine`) + cadeias de montanhas suaves.
  - **Camada 5:** Castelo Catedral Magenta (`368×320`), Cidadela Carmesim (`352×320`) e Estátua Colossal do Cavaleiro Guardião (`176×256`) em RGBA 100% limpo.
  - **Camada 6 (zero pontes):** 6 construções medievais originais (abadia em ruínas, solar medieval, torre do sino, ferraria, entrada de cripta e taverna fortificada).
  - **Camada 7:** copa de árvore retorcida sem caixa escura, dragão gótico, arbustos/flores mágicas, cerca medieval, pilar com correntes/lanterna, morcegos, coruja e orbes.
  - **Camada 8 & Tiles W4 (`world-tiles.png`):** alvenaria gótica esculpida 100% original com borda caminhável lilás-prateada, ponte suspensa por correntes e estandartes, ponte de pedra com arcos, ponte de madeira, plataforma flutuante de cristal e escadaria.

## [1.0.0-rc67] — 2026-12-02

### Evolução Artística & Técnica Profissional do Cenário Dark Fantasy (Referências 106709 / 106710)
- **Unificação de Paleta, Escala de Pixels e Perspectiva Atmosférica (todas as 8 camadas):** toda a arte de Dark Fantasy foi padronizada em blocos pixel art nítidos (`2px`), paleta joia azul-índigo/roxo/violeta/magenta com luzes quentes âmbar/carmesim, névoa atmosférica graduada entre planos (`getAtmosphericMistBand`) e remoção total do vazamento laranja na base da tela.
- **Camada 2 (Lua + Estrelas + Constelações):** Lua Rosa-Violeta Gigante e Lua de Sangue Gigante com texturas de crateras reais e halos pixel-dithered junto às estrelas e constelações.
- **Camada 3 (Nuvens Volumétricas):** substituídas as formas ovais anteriores por 3 bancos esculpidos de nuvens contraluz roxo/rosa/lilás com deriva contínua.
- **Camada 4 (Montanhas, Ilhas Flutuantes e Cachoeiras):** adicionadas ilhas flutuantes detalhadas com cachoeiras luminosas (`floating_island_waterfall_l.png`, `floating_island_waterfall_r.png`) e névoa lavanda nas cadeias de montanhas.
- **Camada 5 (Castelo Principal Colossal & Monumentos Exclusivos):** castelo catedral principal ampliado para `448×304` (`castle_citadel_giant.png`) com vitrais magenta brilhantes + Cidadela Carmesim (`castle_blood_citadel.png`, `464×288`) + Estátua Colossal do Cavaleiro Guardião (`castle_colossus_statue.png`, `208×240`).
- **Camada 6 (Construções Próximas — ZERO pontes):** removidas todas as casas triangulares geométricas; substituídas por abadia gótica em ruínas com lanterna dourada e bandeira vermelha (`near_abbey_ruin.png`), solares medievais com janelas quentes (`near_medieval_manor.png`), torre de vigia, arco de masmorra, pilar rúnico e braseiro gárgula sem repetição de silhuetas.
- **Camada 7 (Primeiro Plano):** removidos os arbustos redondos planos; adicionadas copas de árvores retorcidas roxo-magenta (`fg_twisted_tree_canopy.png`), cerca medieval de madeira, folhagem/flores mágicas, balaustradas, cristais, névoa violeta e silhueta de dragão planando (`fg_dragon_silhouette.png`), além de morcegos, coruja de lanterna, orbes e brasas re-graduados.
- **Camada 8 (Plataformas Jogáveis & Tiles Sólidos `world-tiles.png` W4):** alvenaria gótica esculpida com borda superior lilás-prateada de alta legibilidade (`plat_stone_voxel.png`, `plat_floating_crystal.png`, `plat_stone_stairs.png`), ponte gótica esculpida com crânio, estandartes vermelhos e correntes (`bridge_chain_suspended.png`), ponte de pedra com arcos, ponte de madeira e upgrade da coluna W4 de `assets/tiles/world-tiles.png`.

## [1.0.0-rc66] — 2026-12-02

### Grande Evolução Dark Fantasy (8 Camadas Independentes em Pixel Art / Voxel 32-bit)
- **38 novos assets PNG de alta saturação, alto contraste e pixel art visível** organizados em 8 pastas (`assets/scenery/dark_fantasy/01_sky/` até `08_playable_platforms/`) e registrados no bundle `worlds.W4` de `assets/manifest.json`:
  - **Camada 1 (`01_sky`, `0.04x`):** 6 céus noturnos em pixel art com degradês azul-escuro/roxo/violeta/magenta e névoa atmosférica.
  - **Camada 2 (`02_moon_stars`, `0.07x`):** 4 composições de Lua gigante + estrelas brilhantes + constelações **juntas na mesma camada** (Lua Azul, Crescente, Eclipse Dourado/Violeta, Lua Carmesim).
  - **Camada 3 (`03_clouds`, `0.11x / 0.19x / 0.28x`):** 3 subcamadas de nuvens volumétricas e névoa suspensa com deriva contínua.
  - **Camada 4 (`04_mountains_islands`, `0.24x / 0.29x`):** cadeias de montanhas, cachoeiras, ilhas flutuantes e santuários suspensos.
  - **Camada 5 (`05_castles`, `0.38x`):** castelos góticos colossais, fortalezas, torres, muralhas e catedral do vitral rosáceo (W4-L6).
  - **Camada 6 (`06_near_buildings`, `0.58x`):** vilarejo medieval, casas de pedra/madeira, torres de vigia, entradas de masmorra, pilares rúnicos e braseiros gárgula — **estritamente sem pontes**.
  - **Camada 7 (`07_foreground`, `1.20x`):** vegetação, flores luminosas, balaustradas, cristais, orbes vagalume, brasas, morcegos e coruja com lanterna **100% em PNG** (zero elementos de cenário desenhados por código em W4).
  - **Camada 8 (`08_playable_platforms`, `1.00x` com física):** plataformas de pedra voxel, plataformas flutuantes de cristal, pontes de madeira, pontes de pedra com arcos, pontes suspensas por correntes e escadarias integradas às colisões físicas.
- **Motor Parallax 8 Camadas (`src/rendering/DarkFantasyParallax.js`, `WorldArt.js`, `CanvasRenderer.js`, `Game.js`):** renderização dedicada por bioma de cada uma das 6 fases de W4.
- **Evolução das 6 Fases de Dark Fantasy (`src/levels/data/world4.js`):** cada fase com bioma exclusivo, altura expandida (`1200–1280 px` em `W4-L1`..`W4-L5`; `680 px` na arena de chefe `W4-L6`), múltiplas camadas verticais de exploração aérea com pontes jogáveis e cristais extras, 100% alcançável sem Dash.
- **Inimigos Ampliados Proporcionalmente (`src/rendering/CharacterArt.js`):** tamanho visual dos inimigos ampliado significativamente (`>= 62 px`, `~1.62×`) mantendo proporção `1:1`, pés ancorados no solo e barra de HP/telegraph realinhados acima do sprite.
- **Câmera Levemente Elevada (`src/core/Camera2D.js`):** enquadramento vertical ajustado (`0.54 -> 0.61`) para exibir muito mais céu, castelos gigantes, ilhas flutuantes e rotas verticais acima de BOLT.
- **Animação de Disparo de BOLT (`assets/sprites/skins/*.png`, `CharacterArt.js`, `BoltAnimator.js`):** quadros de disparo normalizados nas 9 skins + compensação uniforme de escala no render e recuo suave da arma, mantendo exatamente o mesmo tamanho e proporção corporal de `idle`/`run` sem alterar o design original.
- **Nova Suíte de Testes (`tests/unit/darkFantasyEightLayerEvolution.test.js`):** valida todas as 8 camadas, ausência de pontes na Camada 6, velocidades de parallax, verticalidade de W4, escala dos inimigos, câmera elevada e paridade do disparo.

## [1.0.0-rc65] — 2026-12-02

### Adicionado & Atualizado (UI Holográfica Oficial)
- **9 novos assets visuais extraídos das referências oficiais e registrados no `manifest.json` + `AssetLoader.FALLBACK_MANIFEST`:**
  - `assets/ui/menus-cosmic-bg.png` (`960×540` RGB) — cenário cósmico de castelos flutuantes sem logo duplicado compartilhado entre Fases, Skins e Slots.
  - `assets/ui/skin-pedestal-stage.png` (`320×280` RGB) — palco holográfico circular limpo para a prévia animada das 9 skins.
  - `assets/ui/skin-legendary-bg.png` (`320×168` RGB) — fundo cósmico dourado/violeta da skin lendária `Unidade Infinita`.
  - `assets/ui/stages/w4_l1.png` a `w4_l6.png` (`320×84` RGB) — miniaturas das 6 fases de Dark Fantasy (com remoção limpa do cadeado estático em `w4_l6.png`).
- **Menu de Seleção de Fases para Todos os 7 Mundos (`src/ui/UIManager.js` -> `renderWorldStages`, `styles/menus.css`):** moldura octogonal chanfrada azul-marinho translúcida, cabeçalho com pílulas de Fragmento e Guardião, grade 3×2 com estados neon (verde concluída com rank, ciano disponível, bloqueada com cadeado SVG, dourada para Guardião L6), miniaturas dedicadas em W4 e composição panorâmica `mid_wX` + `bg_wX` nos demais 6 mundos.
- **Menu de Seleção de Skins / Personagem (`src/ui/UIManager.js` -> `renderCosmetics`, `styles/menus.css`):** palco holográfico à esquerda com `<canvas id="skin-preview-canvas">` animado sobre o pedestal, 5 chips de movimento com ícones (`Repouso`, `Correr`, `Pulo`, `Dash`, `Vitória`), botões `OUVIR VOZ` e `EQUIPAR`, e grade 3×3 à direita com as 9 skins e destaque lendário para `Unidade Infinita`.
- **Menu de Seleção de Slots (`src/ui/SlotAndShopScreens.js`, `src/ui/UIManager.js`, `styles/menus.css`):** 3 cartões verticais holográficos (verde concluído, ciano em andamento, vazio com `⚡ Núcleo Disponível`), avatar da skin sobre mini-pedestal ciano, barra de progresso neon e botões `Continuar`/`Iniciar Novo Jogo` + lixeira com confirmação.
- **Nova Suíte de Testes (`tests/unit/holographicMenusOverhaul.test.js`):** valida todos os 9 novos assets, paridade de manifesto, os 3 novos menus e a renderização dinâmica nos 7 mundos.

## [1.0.0-rc64] — 2026-12-02

### Bugs corrigidos
- **Erros de frame invisíveis (`src/core/GameLoop.js`, `scripts/smoke.mjs`):** `GameLoop` registra `frameErrorCount`, os últimos 20 erros com stack (`getErrorReport()`) e sincroniza `perf.frameErrorCount`; `smoke.mjs` falha se `frameErrorCount > 0`.
- **Cheat de desbloqueio total em release (`src/ui/SettingsAndUtilityViews.js`):** botão `#btn-unlock-all-content` protegido atrás de `qaAvailable` (ADR-007).
- **Cache de balões do NEXO zerado todo frame (`src/rendering/CanvasRenderer.js`):** removida reinicialização de `_nexoBubbleCache` dentro de `renderWorld()`.
- **Service Worker servindo código antigo (`sw.js`):** `network-first` para HTML/JS/CSS/manifesto e cache versionado `bolt-aventura-v1-0-0-rc64`.
- **Persistência em segundo plano Android (`src/app/PauseController.js`):** `handleSuspend()` evita duplicação e chama `progress.persist()` antes de pausar.
- **Piso de telegraph (`src/gameplay/enemies/EnemyArchetypes.js`):** 7 arquétipos elevados de `0.3s` para `0.4s` (100% dos 56 arquétipos `>= 0.4s`).
- **Contagens derivadas dos dados (`SettingsAndUtilityViews.js`, `UIManager.js`):** `7` mundos, `42` fases de campanha, `44` níveis totais e `9` skins calculados diretamente de `CAMPAIGN_WORLDS`, `ALL_LEVELS` e `COSMETICS`.
- **Correção das 2 falhas de teste do `rc63` (`rc53ObjectsAndPngConversion.test.js`, `rc60Fix3UnlockAllButton.test.js`).**

### Arquitetura
- Extraídos `src/app/PauseController.js`, `src/app/RunState.js`, `src/app/LevelFlow.js` e criada `src/core/GameStateMachine.js`.
- Criados `scripts/soak.mjs`, `scripts/check_identifiers.mjs`, `eslint.config.mjs`, `docs/adr/ADR-004..007`, `docs/PERFORMANCE_BUDGET.md`, `docs/THIRD_PARTY.md` e `CHANGELOG.md` na raiz.
- `scripts/validate_project.py` atualizado para verificar `clearEnemyProjectiles()` em `Game.js + RunState.js` e validar binários `.mp3` no manifesto.

### Gameplay & Áudio
- **Música oficial customizada do Mundo 4 — Dark Fantasy (`assets/audio/music_w4.mp3`):** recorte sem perdas (`0:00` a `1:05` = `65,016s`, `2.709` quadros MPEG 160 kbps) integrado em `manifest.json` (`worlds.W4`) com loop contínuo automático (`src.loop = true`) e supressão da camada procedural sobreposta para trilhas completas (`>= 20s`).
- Adicionadas opções de **Reduzir efeitos e flashes**, **Alto contraste em avisos de ataque** e **Economia de bateria (30 FPS)** nas Configurações.
- Adicionado *ducking* automático de música sob diálogos e limite de 10 vozes SFX simultâneas em `AudioManager.js`.

### Performance
- Adicionados `performance.mark/measure` (`bolt:update`, `bolt:render`, `bolt:levelLoad`), escala adaptativa `setRenderScale()`, remoção de `.filter()`/`.find()` por frame em `Game._update()` e `manualChunks` por mundo em `vite.config.js`.

### Testes
- Corrigidos `rc53ObjectsAndPngConversion.test.js`, `rc60Fix3UnlockAllButton.test.js`, `rc61SettingsAndCustomizer.test.js`.
- Adicionadas 4 novas suítes por domínio: `frameErrorAndStateMachine.test.js`, `inputDroppedFramesAndMultitouch.test.js`, `lifecyclePauseAndRunFlow.test.js`, `combatAccessibilityAndAudio.test.js` (incluindo regressão do loop de `music_w4.mp3`).

> Histórico anterior em `docs/CHANGELOG.md`.
