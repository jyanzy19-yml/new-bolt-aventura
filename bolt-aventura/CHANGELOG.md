# Changelog — BOLT · AVENTURA

## [1.0.0-rc80] — 2026-12-04 (Expansão Definitiva do Universo Dark Fantasy — 12 Fases)

### Produção Autoral Completa (`177` arquivos em `assets/dark_fantasy/` · `2777` frames · `376` ciclos de animação)
- **36/36 (`100%`) dos Inimigos de Dark Fantasy com Folha `8×8` Individual (`84` arquétipos totais):** fechadas as 6 últimas espécies legadas (`w4_gargoyle_diver`, `w4_bridge_halberdier`, `w4_thorn_knight`, `w4_reaper_knight`, `w4_hex_weaver`, `w4_wraith_lantern`) + adicionada a 36ª espécie exclusiva **`w4_drakorian_wyvern` (Dragão Wyvern de Drakoria)** em `W4-L11` com sopro de fogo dracônico e `0,0000%` de halo claro.
- **MALAKOR Definitivo (32 Frames · `1536×768`):** nova spritesheet `assets/dark_fantasy/bosses/malakor/sheet_32f.png` + `anim_atlas.json` cobrindo 16 estados (`intro`, `idle`, `reposition`, `dash`, `telegraph`, `attack`, `signature_cast`, `phase_shift`, `hurt`, `vulnerable`, `defeated`, etc.), integrada em `CharacterArt.js` com VFX animado **Onda do Eclipse** (`w4_spell_vfx_12x4.png`) e `assets/sprites/boss_w4.png` atualizado.
- **12 NPCs Exclusivos dos Reinos (`144` Frames · `0` NPCs Provisórios):** `assets/dark_fantasy/npcs/w4_kingdom_npcs_12x12.png` (`12` habitantes/artesãos/magos × `12` frames: `8` idle + `4` conversa/bênção) integrados em `EcosystemSystem.js`, `CanvasRenderer.js` e `world4/l1.js..l12.js`, substituindo todos os 3 NPCs `PROVISIONAL` anteriores.
- **Mecanismos Interativos (`48` Frames), Água/Flora/Fontes/Pilares (`48` Frames) & VFX Mágicos (`48` Frames):** novas folhas Zero-Halo em `assets/dark_fantasy/interactive/`, `props/interactive/` e `vfx/`, com `26` novos elementos animados posicionados nas 12 fases, alavanca rúnica ativa/inativa e chama de forja em `DarkFantasyWorldSystems.js` e `+1` nova suíte `rc80DefinitiveDarkFantasyExpansion.test.js`.

## [1.0.0-rc79] — 2026-12-04

### Patches Obrigatórios (Parte 1) + Melhorias M1–M10 sobre a Expansão 12 Fases Dark Fantasy (29 Criaturas 8×8)
- **Patches de Runtime & Lint (1.1.1–1.1.12):** `CanvasRenderer.js` (`w4WorldSystems`/`w4SubBosses` + `validateFrameState`), `BossSystem.js` (`delayedTrigger` + telegrafia `>= 0,52 s`), `DarkFantasySubBossSystem.js` (`takeDamage`), `constants.js` + `CampaignProgress.js` + `HubScreens.js` + `UIManager.js` (constantes centralizadas `48` fases de campanha / `50` totais / `63` baús / `83` bestiário + migração `SAVE_SCHEMA_VERSION = 4`), `EcosystemSystem.js` (`this.worldId === 'W4'`, `_camera`), `NexoBanterSystem.js` (`_worldId`), `AudioManager.js` (`upgradeSeq` sem TDZ), `CinematicDirector.js` (letterbox preservado com `fragmentShowcase`), `WorldDomainRegistry.js` (`getWorldLevelCount`), `scripts/soak.mjs` (`\n`), `scripts/level-architect.mjs` (pula `W4`) e `eslint.config.mjs` (`indexedDB`).
- **Level Design & Contratos de `W4` (1.2 + M6 + M9):** degraus corrigidos em `W4-L1` (`x:4060`, `y:1110 → 1130`) e `W4-L7` (`x:6420`, `y:1200 → 1235`); 100% dos checkpoints de `W4` em `y = chão - 54` (`>= floor(w/1800)`) com densidade máxima `<= 1940 px`; `src/levels/data/world4.js` modularizado em `src/levels/data/world4/l1.js..l12.js` + `scripts/validate_level_schema.mjs` + `docs/LEVEL_DESIGN_CONTRACTS.md`.
- **Melhorias M1–M10 & Suíte de Testes (83 arquivos / 209 casos):** eliminados todos os 28 `.catch(() => {})` vazios; `frameErrors` e `lastFrameError` expostos em `GameLoop` e `window.__BOLT_GAME__`; adicionados `rc79M1FrameErrorAndAsync.test.js`, `rc79AllLevels300Frames.test.js` (300 quadros nas 50 fases), `rc79ImprovementsAcceptance.test.js` (M5–M8), `scripts/playbot_w4_guided.mjs`, `scripts/perf_report.mjs`, `scripts/verify_all.mjs`, física real de `bounce`/`moving` em `levelReachability.test.js` e limpeza em `finally` em todos os testes de áudio.

## [1.0.0-rc78] — 2026-12-04 (Edição Consolidada Final — 12 Fases + 29 Criaturas 8×8 Multi-Pose)

### Atualização Completa de Inimigos Dark Fantasy (29 Espécies 8×8 · 100% dos Spawns de W4 Cobertos · Versão Preservada `1.0.0-rc78`)
- **+10 Novas Folhas `8×8` (`768×768`) Multi-Pose Criadas do Zero (total: `29` espécies `8×8` individuais em `assets/dark_fantasy/creatures/`):** `w4_obsidian_golem` (Golem de Obsidiana Rúnica), `w4_cursed_skeleton` (Espadachim Amaldiçoado), `w4_stone_mimic` (Mímico de Pedra), `w4_crimson_vampire` (Lorde Vampiro Carmesim), `w4_eclipse_herald` (Arauto do Eclipse), `w4_briar_scarecrow` (Espantalho Espinhoso), `w4_firefly_stag` (Cervo de Vaga-Lumes), `w4_gloom_hound` (Cão de Bruma), `w4_glass_inquisitor` (Inquisidor do Vitral) e `w4_shadow_necromancer` (Necromante das Sombras) — todas recortadas com `0,0000%` de halo claro e `min_adj_diff >= 5,4` (zero quadros retidos).
- **Cobertura 100% nos `stageBundles['W4-L1']..['W4-L12']`:** corrigidos os 4 vínculos ausentes (`W4-L1`, `W4-L9`, `W4-L12`) e sincronizadas todas as criaturas de `world4.js` e `WorldEncounterSpawner.js` para garantir que nenhum inimigo exibido em Dark Fantasy caia em sprite legada.
- **Consolidação Integral sob `1.0.0-rc78` (153 assets em `assets/dark_fantasy/`):** inclui as 12 fases originais (`Eldoria`..`Eclipsia`), Oníria noturna astral sem rosa, Aurelion noturna com montanhas vegetadas, 10 céus + 10 bandas de nuvens exclusivas, 12 tilesets coesos sem costura, `stateAnimTime` sincronizado por estado e isolamento `32/32` (`SHA-256`) dos outros 6 mundos.

## [1.0.0-rc95] — 2026-12-05 (Sistema Completo de Menus do Zero em HTML5/Canvas 2D + Visual Canônico Oficial de BOLT)

- **Visual Canônico Oficial de BOLT (`assets/sprites/skins/bolt_original.png`, `768×1408` · `8×11` · `0,000%` Halo):** spritesheet inteira reconstruída a partir do design oficial aprovado pelo usuário.
- **12 Novos Recursos Visuais 32-Bit (`0,000%` Halo):** `portal_anim_8f.png` (`512×64`), `tutorial_bot_8f.png` (`512×64`), `universe_clear_crest.png` (`320×220`), `photo_frame_overlay.png` (`960×540`) e `8` artes HD exclusivas de carregamento (`assets/ui/loading/load_w1.png`..`load_final.png`).
- **7 Novos Módulos de Sistema (ADR-002 preservada):** `UiSoundBank.js`, `MenuNavigator.js`, `NotificationCenter.js`, `StageMapView.js`, `TutorialOverlayView.js`, `PhotoModeOverlay.js` e `DimensionalArchiveViews.js` (Conclusão de Universo, Terminal Dimensional e Cronologia anti-spoiler).

## [1.0.0-rc94] — 2026-12-05 (Reformulação Completa & Expansão Cinematográfica dos Menus 100% do Zero)

- **47 Sprites de UI Criadas 100% do Zero (`0,000%` Halo):** nova logo esculpida (`menu_logo.png`), Refúgio Dimensional em 3 camadas (`diorama_sky.png`, `diorama_horizon.png`, `diorama_foreground.png`), Observatório Astral (`menus-cosmic-bg.png`), Santuário dos 7 Portais (`world-select-bg.png`), Cidadela de Cristal (`theme_crystal_citadel.png`), 8 botões oficiais, 48 ícones 32-bit (`ui_icons_32bit_sheet.png`), 8 retratos expressivos do NEXO (`nexo_menu_portraits_4x2.png`), 6 placas do Hangar (`arsenal_cards_sheet.png`), 4 medalhas de Rank (`rank_medals_4x1.png`), 4 troféus (`trophy_badges_sheet.png`), brasões de Vitória/Derrota, kit modular de molduras/sliders/toggles, pedestal limpo + fundo lendário, 8 cartões panorâmicos + 8 emblemas dos universos, 7 gemas dimensionais e 6 itens de loja.
- **Menu Principal Vivo — O Refúgio Dimensional (`UIManager.js`, `MenuTransitions.js`, `styles/menus.css`):** parallax em 3 camadas, BOLT animado dinamicamente na skin equipada + NEXO flutuante em Canvas ao vivo, barra interativa dos 7 Fragmentos com cartão flutuante, memória visual do último universo, Quick-Dock hierárquico e Modo Demonstração automático após inatividade.
- **Biblioteca de 10 Transições Cinematográficas (`MenuTransitions.js`) & Novos Menus (`UltimateMenuViews.js`, `TrophiesAndStatsCatalog.js`):** Hangar de BOLT & Laboratório NEXO com simulador de disparo ao vivo em Canvas, Galeria & Arena de Revanche dos Guardiões (14 chefes/subchefes sem spoilers), Sala de Troféus + Estatísticas Globais + Diário de Exploração + Painel de Novidades, Galeria de Artes com Lightbox, Sala de Treinamento, Backup JSON nos Slots, Telas de Carregamento personalizadas por universo (`HudController.js`), Configurações completas (ECO/NORMAL/ALTO/ULTRA, escala de UI, legendas, contraste, temas) e Pausa Tática translúcida mantendo o cenário visível.
- **Higiene de Código:** eliminados 100% dos blocos `catch` vazios em `src/` (`0` restantes).

## [1.0.0-rc93] — 2026-12-05 (Recriação 100% das Sprites & Desenvolvimento Completo de Todos os Menus)

- **Novas Sprites 32-Bit Zero-Halo (`assets/ui/`):** folha oficial `ui_icons_32bit_sheet.png` (`512×64`, `32` ícones pixel art), barra de gemas `fragment_gems_7x2.png` (`224×64`), pedestal `skin-pedestal-stage.png` (`320×280`) reconstruído do zero sem texto/silhueta fantasma, `menu_logo.png` limpo, miniaturas diurnas `w4_l1.png` e `w4_l6.png` com Sol dourado e `0,0000%` halo nos itens da loja.
- **Menu Principal Vivo (`UIManager.js`, `MenuVisuals.js`, `styles/menus.css`):** barra dos 7 Fragmentos sob a logo, NEXO flutuante com saudação contextual sem spoilers, badge de retomada no `CONTINUE`, badges inteligentes e **Tema Cosmético do Menu**.
- **Novas Telas & Melhorias (`ExtrasCatalog.js`, `EcosExpansionViews.js`, `HubScreens.js`, `SettingsAndUtilityViews.js`, `Game.js`, `PauseController.js`):** **Jukebox Dimensional** (`10` trilhas com equalizador), **Cinema de Memórias** (sem spoilers pós-créditos), **Rastreador 100% por Universo** com botão *Ir Direto*, filtros `W1..W7` para 34 NPCs e 48 Relíquias, **Pedestal de Skins** com cenário (*Holo/Dia/Noite*) + toggle do NEXO, **Pausa Tática** com meta/relíquia/mudo rápido e **Derrota** com dica do NEXO.

## [1.0.0-rc92] — 2026-12-05 (Revisão Geral do Jogo: Menu Oficial do Zero, Recorte Zero-Halo/Zero-Buracos, Sol em Fases de Dia, NPCs Maiores, Tiles & 100% Sprites)

- **Menu Principal & Sub-Menus Refeitos do Zero (`assets/ui/menu-backdrop.png`, `menus-cosmic-bg.png`, `world-select-bg.png`, `UIManager.js`, `styles/menus.css`):** reconstruídos fielmente a partir das artes oficiais enviadas (`106589`, `106588`, `105614`, `106698`, `106697`, `106696`).
- **Re-recorte Total & Correção de Assets (`0,0000%` Halo / `0` Buracos Brancos / `0` Mis-Indexing):** re-exportados os 15 assets Ecos a partir das pranchas originais verdadeiras (`ecos_named_npcs_4x34.png`, `ecos_relics_4x48.png`, `ecos_ui_vfx.png`, `ecos_hub_landmarks.png`, `ecos_hub_portals.png`, `ecos_hub_*_bg.png` e 8 cutscenes do Hub); removidos todos os buracos brancos internos de `df_mechanics_structures.png` e `df_museum_garden_8.png`; limpos halos de `mid_*.png`, `item_*.png`, `w4_merchant_anim.png`, luas e frames de ataque dos subchefes.
- **Dia = Sol · Noite = Lua (`DarkFantasyBiomeRegistry.js`, `DarkFantasyParallaxRenderer.js`, `sun_01_golden_day.png`):** `W4-L1` Eldoria e `W4-L6` Albéria agora exibem o **Sol Dourado** em vez de lua.
- **NPCs Maiores (`72–84 px`):** ampliados em `DarkFantasyCinematicSystems.js`, `EcosHubController.js`, `NpcMicroeconomySystem.js`, `NpcCatalog.js` e `CanvasRenderer.js`.
- **Auto-Tiling & 100% Sprites Reais:** corrigido recorte de lajes finas e bordas direitas em `DarkFantasyTilesetRenderer.js`; substituídos todos os objetos primitivos (`fillRect`/`arc`/`ellipse`) em polias, alvos de treinamento, piso do Hub, pedras de catapulta, segmentos de Tharagon e fauna ambiental por sprites reais.

## [1.0.0-rc91] — 2026-12-04 (Varredura Física das 48 Relíquias, Conclusão Interativa das 14 Missões & Decorações no Hub)

- **Varredura e Coleta Física (`RelicScannerSystem.js`):** cada uma das 48 fases de campanha recebe uma relíquia física inspecionável com anel holográfico do NEXO (`ecos_ui_vfx.png`), acionando `onRelicScanned()`, registro imediato em `unlocked_relics` e exposição no Museu.
- **Conclusão Interativa das 14 Missões (`EcosHubController.js`, `EcosExpansionViews.js`, `SessionCoordinator.js`):** entrega e resgate direto com os NPCs no Hub ou na aba de Missões, persistindo recompensas e desbloqueios.
- **Decorações Físicas no Hub & Conforto Touch Android (`EcosHubController.js`, `HubScreens.js`, `styles/controls.css`, `styles/layout.css`):** decorações compradas no Mercado Dimensional (`dec_amber_lamp`, `dec_lotus_fountain`, `dec_aurora_tree`) renderizam fisicamente nos setores de `ECOS-HUB`; alvos touch >= 48px, prompt `INT` de alto contraste e progresso de relíquias por mundo.

## [1.0.0-rc90] — 2026-12-04 (Polimento Geral: Sanitização de Saves Ecos, Transição de Setores no Hub & Varredura de Relíquias do NEXO)

- **Persistência & Integridade (`CampaignProgress.js`):** deduplicação e normalização automática de `unlocked_relics`, `active_quest_ids`, `completed_quest_ids` e `hub_decorations` em `_sanitize()`.
- **Hub Explorável (`EcosHubController.js`):** feedback de transição ao cruzar entre os 8 setores do Hub Central.
- **Companheiro NEXO (`NexoBanterSystem.js`):** adicionado `onRelicScanned()` para comentários contextuais ao escanear relíquias.

## [1.0.0-rc89] — 2026-12-04 (Expansão Ecos dos Sete Universos Completa: Hub 8 Setores, 34 NPCs, 14 Missões & 48 Relíquias)

### Recursos Visuais Autorais Zero-Halo (`assets/hub/`, `assets/sprites/narrative_npcs/`, `assets/sprites/relics/`, `assets/ui/expansion/`, `assets/cutscenes/`)
- `ecos_hub_landmarks.png` (`512×256`), `ecos_hub_portals.png` (`512×320` — 7 portais arquitetônicos únicos + Obelisco), `ecos_hub_sky_bg.png` & `ecos_hub_sanctuary_bg.png` (`960×270`), `ecos_named_npcs_4x34.png` (`384×3264` — 34 NPCs narrativos), `ecos_relics_4x48.png` (`256×3072` — 42 relíquias principais + 6 colecionáveis extras), `ecos_ui_vfx.png` (`512×384`) e `8` cutscenes do Hub (`96` cutscenes totais).

### Sistemas Implementados (`EcosHubLevel.js`, `EcosHubController.js`, `NarrativeNpcCatalog.js`, `SideQuestCatalog.js`, `RelicAndMarketCatalog.js`, `EcosExpansionViews.js`)
- **Hub Central (`ECOS-HUB`):** 8 setores exploráveis (*Praça Central*, *Câmara dos 7 Portais*, *Oficina de Lira*, *Museu dos 7 Universos*, *Mercado Dimensional*, *Observatório da Aurora*, *Jardim da Reconstrução* e *Área de Treinamento*) com evolução ligada ao progresso.
- **34 NPCs Vivos & 14 Missões Secundárias:** 4+ personagens por universo com histórias, personalidades, reações a skins (sem vantagem de combate) e 14 missões completas.
- **48 Relíquias/Colecionáveis & Mercado:** 42 relíquias principais (6 por universo) + 6 artefatos extras, integrados à persistência em `CampaignProgress.js` e ao Mercado de cosméticos/decorações.

## [1.0.0-rc88] — 2026-12-04 (Dark Fantasy Definitivo: Level Design Autoral nas 12 Fases, Museu & Jardim 2D Exploráveis, IA Interativa e Transições Suaves)

### Geometria Autoral e Identidade Própria em Todas as 12 Fases (`world4/l1.js`..`l12.js`)
- Cada um dos 12 reinos de Dark Fantasy recebeu `dfCinematicAnchors` autorais integrados a plataformas e vãos reais: **Fortaleza das Cachoeiras** em múltiplos níveis com câmara secreta atrás da queda d'água (`W4-L4`), **Jardins da Fortaleza Suspensa** elevados (`W4-L6/L10`), **Pontes de Corda** cruzando vãos reais (`L1/L7/L9/L11`), **Cogumelos de Impulso** sob rotas elevadas (`L1/L2/L6/L10`), **Polias Anãs** ligadas a galerias superiores (`L3/L8/L12`), **12 Microáreas Secretas** fora da rota principal com pistas de cristais, **12 Mirantes Panorâmicos** e **12 Monumentos de Encerramento** — **`48/48` fases alcançáveis sem Dash**.

### Museu dos Sete Universos & Jardim de Espécies Dimensionais 2D Exploráveis (`SANCTUARY-MUSEUM` & `SANCTUARY-GARDEN`)
- Novos backdrops panorâmicos em pixel art 32-bit (`museum_hall_bg.png` e `species_garden_bg.png`, `960×270`), `SanctuarySpaces.js`, `SanctuarySpaceController.js`, correção da lista de abas `museum`/`garden` em `UIManager.js` e botões **🚶 Explorar Museu 2D** e **🌿 Explorar Jardim 2D**.

### IA Interativa, Duplas de NPCs, Apresentação de Subchefes & Transições de BOLT
- `EnemyBase.js`: `updateSquadInteractions()` + adaptação justa de padrões (`>= 0,34s`).
- `DarkFantasyCinematicSystems.js`: duplas de NPCs conversando entre si e evolução de diálogos após conclusão da fase.
- `DarkFantasySubBossSystem.js`: anel atmosférico de energia e materialização gradual nos 6 chefes secundários.
- `BoltAnimator.js`: `transitionBlend` suave entre estados de locomoção, pouso, recuperação e reações.

## [1.0.0-rc87] — 2026-12-04 (Expansão Cinematográfica & Definitiva do Universo Dark Fantasy — Os 12 Reinos)

### 15 Novos Assets 32-Bit Zero-Halo (`assets/dark_fantasy/` + `assets/sprites/skins/` + `assets/cutscenes/`)
- **Criaturas Colossais ao Fundo & Primeiro Plano (`DarkFantasyColossalEvents.js` + `df_colossal_events.png` + `df_foreground_landmarks.png`):** evento cinematográfico obrigatório do **Dragão Colossal** cruzando as nuvens, projetando sombra dinâmica sobre o percurso e mergulhando atrás das montanhas (`W4-L11` Drakoria & `W4-L7` Aurelion), além de Navio Voador (`W4-L4/L6`), Titã Mecânico (`W4-L3/L8`), Baleia Estelar (`W4-L10`), Vigia do Horizonte (`W4-L9/L12`) e silhuetas de primeiro plano em parallax `1,14x`.
- **BOLT Vivo & Reações Contextuais (`BoltAnimator.js`, `CharacterArt.js`, `bolt_reactions_12f.png`):** 12 poses contextuais (vento forte, admiração ao dragão, exame de relíquias, alavanca, cumprimento a NPC, encontro com criatura rara, descoberta de segredo) e detalhes visuais sutis por skin.
- **Raposa de Prata (`silver_fox_12f.png`), 6 Espécies Neutras/Raras (`df_neutral_species_6x4.png`) & 6 NPCs Nomeados Vivos (`df_living_npcs_6x4.png`):** Bram, Orin, Helga, Marina, Aldous e Selene com rotinas de trabalho, reação ao céu, vínculos e comentários específicos às skins de BOLT.
- **Estruturas, Mecânicas & Combate (`DarkFantasyCinematicSystems.js`, `DarkFantasySubBossSystem.js`):** Cogumelos de Impulso (`4f`), Pontes de Corda oscilantes, Polias Interativas, **Fortaleza das Cachoeiras (`W4-L4`)**, **Jardins da Fortaleza Suspensa (`W4-L6`)**, **12 Microáreas Secretas**, **4 Elites Exclusivos** com pontos fracos visuais e adaptação controlada, **2 novos Subchefes** (**Vespera** em `W4-L4` & **Auren** em `W4-L7` → `6` subchefes totais com apresentação cinematográfica) e **+4 Cutscenes** (`88` totais).
- **Museu dos Sete Universos & Jardim de Espécies Dimensionais (`HubScreens.js`, `df_museum_garden_8.png`):** espaços visuais interativos com vitrines, estufas e observação de espécies descobertas sem spoilers antecipados.

## [1.0.0-rc86] — 2026-12-04 (História Canônica Expandida + 44 Novas Cutscenes → 84 Cutscenes 32-Bit)

### +44 Novas Cutscenes em Pixel Art 32-Bit (`480×270` · Total de `84` Cutscenes Integrado ao Jogo)
- **4 Flashbacks de Memória:** `memory_lira_workshop.png` (A Oficina de Lira), `memory_architect_hubris.png` (A Obsessão do Arquiteto), `memory_nexo_sacrifice.png` (O Sacrifício de NEXO) e `memory_living_bridge.png` (A Ponte Viva dos Sete Mundos).
- **36 Cenas Exclusivas dos 7 Mundos & 12 Reinos de Dark Fantasy:** cenas de história próprias para Mini-B0, Feira na Chuva, Rádio de Lira (`W1`), Astrolábio dos 7 Sóis, Pirâmide Invertida, Sementes Crono (`W2`), Clube de Jazz 23h59, Monotrilho, Mesa do Investigador (`W3`), todos os **12 reinos de Dark Fantasy** (`W4-L1..L12` + 4 Campeões Caídos), Catavento Solar, Grifos, Carta do Ferreiro (`W5`), Cronômetro `00:00:07`, Espelhos Prismáticos, Música Real (`W6`), Globo dos Sete Céus, Expresso da Aurora, Fio Vermelho (`W7`) e **7 Redenções Pós-Chefe** exclusivas.
- **Clímax & Pós-Créditos:** Estrada Estelar e Confissão Trágica do Arquiteto antes do chefe final, *O Primeiro Acorde Após a Meia-Noite* e **Cena Pós-Créditos: o Sinal de Lira no Horizonte** (`story_postcredits_lira_signal.png`).

### Expansão Narrativa Integrada ao Código & Documentação
- Atualizados `StoryData.js`, `StageCutsceneCatalog.js`, `NexoBanterSystem.js` e `EncyclopediaCatalog.js` (`14` Crônicas Narrativas com proteção anti-spoiler), além da bíblia `docs/HISTORIA_CANONICA_EXPANDIDA.md` e suíte `tests/unit/rc86ExpandedStoryAnd84Cutscenes.test.js`.

## [1.0.0-rc85] — 2026-12-04 (Evolução Geral Completa — Etapas 1–5: 40 Cutscenes 32-Bit + Expansão Massiva de Todas as 48 Fases)

### Remake & Expansão Cinematográfica (`40` Cutscenes em Pixel Art 32-Bit `480×270` em `assets/cutscenes/`)
- **Remake Integral das Cutscenes Existentes:** `opening_0..3.png` (Abertura) e `finale_0..2.png` (Final) totalmente refeitos em pixel art 32-bit com o **BOLT robô chibi fofo + NEXO**, mais o novo **Epílogo Bônus de Celebração (`epilogue_0.png`)** exibido após o Final antes dos créditos.
- **+32 Novas Cutscenes Integradas (`StageCutsceneCatalog.js`, `CutsceneManager.js`, `LevelFlow.js`, `Game.js`, `SessionCoordinator.js`):** `7` chegadas atmosféricas (`arrival_w1..w7.png`), `8` confrontos pré-chefe (`boss_intro_w1..w7.png` + `boss_intro_final.png`), `8` cenas de final de fase para todas as `48` fases de campanha + Batalha Final (`stage_end_w1..w7.png` + `stage_end_final.png`) e `9` eventos cinematográficos no meio das fases (`event_*.png`) com disparo único via `narrative_flags`, carregamento/liberação sob demanda e botão imediato de pular.

### Expansão Massiva das Fases & Level Design Avançado (`42` Fases de Progressão + `6` Arenas de Chefe)
- **W1–W3, W5–W7 (`L1–L5`):** ampliadas em `+4.400 px` de extensão (chegando a **`12.500–16.000 px`**) e verticalidade (`1.620–1.740 px`) com 4 novas seções arquitetônicas (Torre de Ascensão com mirante secreto, Rota Dupla Alta de recompensa × Baixa de combate, Trecho Técnico com mecânicas do mundo e Vista Cerimonial do Portal).
- **W4 Dark Fantasy (`L1–L12`):** ampliadas em `+2.440 px` (`11.200–12.440 px` em `L1–L11` + passarela aérea em `L12`), mantendo `100%` dos checkpoints em `y = chão - 54`, densidade máxima `<= 2.000 px` em todas as `48` fases e **`48/48` alcançáveis sem Dash**.

## [1.0.0-rc84] — 2026-12-04 (Evolução Geral — Etapas 2C + 3: 100% do 2º ZIP Remasterizado + Ecossistema Vivo & Clima Dinâmico)

### Etapa 2C — Fechamento 100% da Remasterização do 2º ZIP (`assets/sprites/` · `0,0000%` halo)
- **9/9 Skins do BOLT Robô Fofo (`768×1408`):** remasterizadas as 8 skins restantes (`skin_w1_cybercore`, `skin_w2_egito`, `skin_w3_segredos`, `skin_w4_dark`, `skin_w5_medieval`, `skin_w6_vaporwave`, `skin_w7_natal`, `skin_legendary_eternity`) mantendo proporções chibi robô fofo idênticas ao BOLT original.
- **48 Inimigos Originais (`W1–W3, W5–W7`):** remasterizadas todas as 12 folhas (`enemies_w1..w3,w5..w7.png` e `enemies_extra_w1..w3,w5..w7.png`) com silhuetas exclusivas e 16 quadros animados por espécie.
- **Props & Decors Globais:** remasterizados `world-props.png`, `objects/world_props_anim.png` (`16` marcos de mundo), `world-decor-sheet.png` e `objects/world_decor_anim.png` (`16` decors de chão).

### Etapa 3 — Vida Própria, Microeconomia NPC-para-NPC, Eventos Dinâmicos & Clima/Chuva
- **`WeatherSystem.js`:** chuva fina, tempestade com relâmpago distante, garoa neon (`W1`/`W6`), chuva costeira/noturna (`W4-L2/L4/L7/L9/L11`) e nevasca (`W7`) usando `weather_rain_snow_16f.png`, respingos reais no topo das plataformas sólidas, poças brilhantes, selo climático animado no HUD e pooling zero-GC para Android.
- **`NpcMicroeconomySystem.js`:** barracas culturais por mundo e fase (`world_market_stalls.png`), mercadores atendendo e moradores autônomos caminhando até o comércio para comprar comida, ferramentas, células, poções e lanternas (`world_trade_goods.png`), exibindo balão de negociação, carregando o item comprado de volta, abrindo guarda-chuva na chuva e disparando eventos dinâmicos exclusivos por fase.

## [1.0.0-rc83] — 2026-12-04 (Evolução Geral — Etapa 2B: Chefes, NPCs/Fauna & Microeconomia no 2º ZIP)

### Remasterização 32-Bit Zero-Halo (`8` folhas remasterizadas + `4` novos arquivos de microeconomia · `0,0000%` de halo)
- **7 Chefes Remasterizados (`3072×192`, `16` quadros únicos voltados para a esquerda / `nativeDir = -1`):** `boss_w1.png` (*Cybercore Guardian*), `boss_w2.png` (*Temporal Sphinx*), `boss_w3.png` (*Cipher Oracle*), `boss_w5.png` (*Golden Sunset Sovereign*), `boss_w6.png` (*Synthwave Maestro*), `boss_w7.png` (*Aurora Winter Titan* com aura translúcida preservada sem halo) e `boss_final.png` (*O Arquiteto*, montado a partir de 8 poses distintas incluindo ascensão de Fase 2 com asas prismáticas e colapso do astrolábio). `boss_w4.png` (MALAKOR) preservado intacto.
- **NPCs Ambientais, Terminais, Relíquias & Fauna (`assets/sprites/npcs/ambient_npcs_and_fauna.png`, `384×384` · `6×6`):** explorador, estudioso real com tablet, terminal de puzzle com holograma, relíquia de memória aberta com runas, raposa mecânico-florestal e pássaro mecânico turquesa.
- **Assets Prontos para a Microeconomia Viva (`assets/sprites/objects/`):** `world_market_stalls.png` (`768×256` · `6` barracas culturais por mundo com letreiros limpos em neon sem texto em inglês) + `world_trade_goods.png` (`384×128` · `5` mercadorias carregáveis + `rain_umbrella`), registrados em `assets/manifest.json` e `AssetLoader.FALLBACK_MANIFEST` (`101/101` itens core) e cobertos por `tests/unit/rc83Etapa2bBossesNpcsAndMarketSprites.test.js`.

## [1.0.0-rc82] — 2026-12-04 (Evolução Geral — Etapa 2A: Remasterização do 2º ZIP `assets/sprites/`)

### Remasterização 32-Bit Zero-Halo (`12` folhas remasterizadas + `1` nova folha climática `16f` · zero frames repetidos)
- **`skins/bolt_original.png` (`768×1408` · `8×11`):** BOLT reconstruído integralmente como robô chibi fofo com escala corporal travada em `88 px` entre todos os estados (`idle`, `decel`, `run`, `run_shoot`, `jump`, `double_jump`, `fall`, `land`, `air_control`, `dash`, `wall_slide`, `wall_jump`, `shoot_idle`, `hurt`, `victory` — `min_adj_diff = 14,76`, `0,0000%` halo).
- **`nexo-sheet.png` (`512×512`) & `objects/world_fragments_anim.png` (`512×512`):** 16 quadros únicos de NEXO + 7 Fragmentos Dimensionais facetados + prisma do Núcleo da Eternidade em 8 quadros cada.
- **Sistemas & Combate:** remasterizados `hazards/hazards_and_doors.png`, `platforms/special_platforms.png`, `weapons/weapons_and_projectiles.png`, `vfx/particles_and_vfx.png`, `interactables-sheet.png`, `objects/interactables_anim.png`, `entities-world.png` e `objects/entities_world_anim.png` (com Checkpoints e Portais 100% frontais sem salto de silhueta + Cristal Crono em rotação 3D).
- **Clima/Chuva (`vfx/weather_rain_snow_16f.png` + `weather-vfx-atlas.json`):** 16 frames dedicados (chuva + coroa de respingo no chão, chuva neon, relâmpago e neve) registrados em `manifest.json` e `FALLBACK_MANIFEST` (`97/97` itens core).

## [1.0.0-rc81] — 2026-12-04

### Reconstrução Integral do Zero de Oníria (`W4-L10`) e Aurelion (`W4-L7`)
- **Fase 10 — Oníria (`W4-L10` · Noturna Astral · Zero Rosa):** 100% das sprites recriadas do zero na paleta noturna coesa com Dark Fantasy (azul meia-noite, safira, ardósia-prata, ouro antigo, verde-esmeralda escuro e ciano astral — removendo todo o rosa/pastel): cenário panorâmico (`10_oniria/scene.png`), céu (`sky_oniria_dream.png`), nuvens (`clouds_oniria_dream.png`), tileset `4×4` coeso (`10_oniria/tileset.png`), ponte (`10_oniria_bridge.png`), plataforma flutuante (`oniria_float.png`), Espelho Astral animado (`df_dream_mirror`), criatura `8×8` Guardião Onírico (`astral_guardian/sheet_8x8.png`), VFX `dream_stardust` e miniatura `w4_l10.png`.
- **Fase 07 — Aurelion (`W4-L7` · 100% Noturna + Montanhas Vegetadas):** 100% das sprites recriadas do zero à noite com vegetação alpina exuberante (florestas de pinheiros, musgo verde-escuro, cachoeiras ao luar e lanternas âmbar): cenário (`07_aurelion/scene.png`), céu noturno estrelado (`sky_aurelion_alpine.png`), nuvens noturnas (`clouds_aurelion_alpine.png`), lua rúnica azul-prata (`moon_03_monastery_runic.png`), tileset `4×4` granito noturno + musgo/grama alpina (`07_aurelion/tileset.png`), ponte suspensa noturna (`07_aurelion_bridge.png`), saliência vegetada (`aurelion_ledge.png`), novo prop `df_alpine_pine_shrine` (`props_w4_aurelion_alpine.png`), travamento noturno (`allowDayNight: false`) e miniatura `w4_l7.png`.

## [1.0.0-rc80] — 2026-12-04

### Expansão Completa em 12 Fases do Universo 4 — Dark Fantasy (10 Céus & 10 Nuvens Dedicados · 12 Tilesets Coesos · 19 Criaturas 8×8 sem Animações Retidas · 8 Novos Props · Organização Estrita em Pastas)
- **12 Fases Oficiais Jogáveis (`W4-L1`..`W4-L12` · 48 de campanha / 50 totais):** adicionados **Albéria (`W4-L6`)**, **Oníria (`W4-L10`)** e **Drakoria (`W4-L11`)** com level design autoral multi-seção, cenários reconstruídos de **Eldoria (Vila dos Duendes)** e **Aquária (Cidade Costeira com Castelo e Farol)**, remapeamento limpo de *Aurelion (`W4-L7`)*, *Ignis (`W4-L8`)*, *Noctheria (`W4-L9`)* e *Eclipsia 7 Seções + MALAKOR (`W4-L12`)*, correção de `getWorldBossLevelId` em `CampaignProgress.js` e grade `4×3` `.is-twelve-stages` em `UIManager.js` + `styles/menus.css`.
- **Atmosfera Única por Reino (`assets/dark_fantasy/skies/` e `skies/clouds/`):** 10 céus full-bleed sem costura + 10 bandas de nuvens Zero-Halo em parallax duplo atrás das luas (`DarkFantasyParallaxRenderer.js` + `DarkFantasyBiomeRegistry.js`), mantendo `W4-L3 Arvand` e `W4-L8 Ignis` 100% subterrâneos fechados.
- **Reconstrução Coesa dos 12 Tilesets & Auto-Tiling (`DarkFantasyTilesetRenderer.js`):** 1 material uniforme sem costura por bioma (eliminando mistura de blocos e quinas vazadas), recorte correto da borda direita parcial (`64 + (64 - drawW)`), distribuição ponderada orgânica e acabamento inferior em lajes finas.
- **19 Criaturas `8×8` Multi-Pose sem Animações Retidas (`83` arquétipos / `35` em W4):** 4 novas espécies exclusivas com 8 poses-chave desenhadas à mão (`w4_goblin_alchemist` com comportamento parabólico `lob_grenadier`, `w4_solar_sentinel`, `w4_astral_guardian` e `w4_drakorian_knight`), correção de quadros adjacentes estáticos na Linha 0 das 15 criaturas anteriores e `stateAnimTime` sincronizado por estado em `EnemyBase.js` + `CharacterArt.js`.
- **8 Novos Props Temáticos & Organização Estrita em Pastas (`assets/dark_fantasy/` · 132 assets catalogados):** `skies/`, `skies/clouds/`, `celestial/moons/`, `biomes/01..12/` + `sub_biomes/`, `tilesets/01..12/`, `bridges/`, `platforms/`, `props/{ground,wall,ceiling,interactive}/`, `creatures/<especie>/`, `bosses/<chefe>/`, `audio/`, `docs/dark_fantasy/{PALETAS_12_FASES.md,INVENTARIO_ASSETS_W4.md}`.
- **Isolamento 100% Verificado (`SHA-256`):** `32/32` arquivos protegidos de `W1–W3, W5–W7`, `BoltController.js` e `WeaponDefs.js` intocados.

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
