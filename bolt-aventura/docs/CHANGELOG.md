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

## [1.0.0-rc63] — 2026-12-02 (Integração Completa das 7 Spritesheets Elementares Originais Cyber-Arcane Chrono 32-bit)
### Atualizado & Integrado
- **7 Spritesheets Elementares 100% Originais Integradas no Jogo (zero fundo opaco, recorte por projeção de vales zero-overlap e alinhamento de colisão/baseline):**
  - `assets/sprites/objects/entities_world_anim.png` (`1056×768` RGBA, `11×6` + espelho `entities-world.png`) — Arquivista Crono, obeliscos de checkpoint, portais temporais e 5 coletáveis.
  - `assets/sprites/objects/interactables_anim.png` (`384×384` RGBA, `6×6` + espelho `interactables-sheet.png`) — Baús cobalto/ouro, caixas de titânio destrutíveis e relés de cristal.
  - `assets/sprites/platforms/special_platforms.png` (`512×384` RGBA, `8×6`) — Plataformas one-way, móveis com propulsores, quebradiças, espectrais, esteiras, gelo e molas alinhadas pixel a pixel às faixas de colisão (`PLATFORM_ROW_BANDS`).
  - `assets/sprites/hazards/hazards_and_doors.png` (`384×256` RGBA, `6×4`) — Espinhos de plasma, pilar laser pulsante, porta de cofre e comporta de energia.
  - `assets/sprites/weapons/weapons_and_projectiles.png` (`384×384` RGBA, `6×6`) — 3 armas originais, projéteis, tiros inimigos vazados, flash de disparo, escudo hexagonal e pulso EMP.
  - `assets/sprites/npcs/ambient_npcs_and_fauna.png` (`384×384` RGBA, `6×6`) — NPCs mensageiro/erudito, terminal holográfico, monólito rúnico, besouro safira e mariposa crono.
  - `assets/sprites/vfx/particles_and_vfx.png` (`384×256` RGBA, `6×4`) — Folha de efeitos VFX 100% original feita pixel a pixel em RGBA transparente (impacto diamante ciano, explosão plasma dourada/rubi, poeira cinética e brilho holográfico de coleta).

## [1.0.0-rc62] — 2026-12-02 (Upgrade de Compatibilidade de Spritesheets sem Conflitos Visuais)
### Melhorado & Corrigido
- **Motor Multi-Frame Independente de Resolução (`src/rendering/SpriteSheetRegistry.js`):** `resolveSheetFrameMetrics()` calcula `fw`/`fh` dinamicamente a partir do tamanho real da imagem carregada (suportando folhas `1x` e `2x` sem desalinhamento), aplica inset de `0,5 px` anti-vazamento entre quadros adjacentes e arredonda coordenadas de desenho para pixels inteiros.
- **Plataformas Especiais e Molas Sem Recorte/Esticamento (`src/rendering/SpriteSheetRegistry.js`):** faixas verticais calibradas por tipo de plataforma (preservando propulsores nas plataformas móveis e estalactites no gelo) e renderização centralizada `1:1` para molas (`bounce`), eliminando a distorção horizontal anterior.
- **Poços de Plasma vs Espinhos (`src/rendering/CanvasRenderer.js`):** poços profundos (`kind: 'plasma'`) agora renderizam abismo energético animado + crista de espinhos no topo em vez de esticar o sprite de espinho verticalmente; `entities_world_anim`, `interactables_anim`, `ambient_npcs_and_fauna` e `particles_and_vfx` também passam a usar métricas dinâmicas com proteção anti-bleed.
- **Nova Suíte de Testes (`tests/unit/rc62SpriteEngineCompat.test.js`):** valida métricas dinâmicas `1x`/`2x`, inset anti-bleed, mola centralizada `1:1` e altura preservada dos propulsores.

## [1.0.0-rc61] — 2026-12-02 (Novo Menu de Configurações Holográfico & Editor de Customização de Controles Touch)
### Atualizado & Implementado
- **Menu de Configurações Oficial (`src/ui/SettingsAndUtilityViews.js`, `src/ui/UIManager.js`, `styles/menus.css`, `assets/ui/settings-unlock-banner.png`):** reproduz fielmente a base visual sci-fi holográfica chanfrada em 2 colunas (`ÁUDIO` com 4 sliders neon em tempo real + toggle de silêncio que preserva valores; `CONTROLES TOUCH` com escala `0.75x–1.50x`, opacidade `20%–100%`, destro/canhoto e vibração tátil com teste de `100 ms`; `GRÁFICO E DESEMPENHO` com 4 perfis iniciando em `Alta Nitidez · 2.0x DPR`, qualidade adaptativa e telemetria FPS/FT/DC/MEM; painel dourado `LIBERAR TODO O CONTEÚDO` com a arte dos 7 mundos e fluxo de liberação/restauração completa).
- **Menu de Customização de Controles Touch (`src/ui/TouchCustomizer.js`, `src/input/TouchControls.js`, `styles/menus.css`):** atualizado para o mesmo estilo holográfico chanfrado com grade de alinhamento e área segura de toque, agora arrastando e redimensionando o **Analógico Virtual Circular real (`joy_base.png` + `joy_knob.png`)** e os **6 botões PNG reais (`ARMA`, `NEXO`, `INT`, `DASH`, `TIRO`, `PULO`)** com anel dourado de seleção e aplicação real no gameplay.
- **Nova Suíte de Testes (`tests/unit/rc61SettingsAndCustomizer.test.js`):** valida padrões iniciais, todos os elementos visuais e funcionais das Configurações, customização do analógico circular + 6 botões PNG e telemetria de desempenho.

## [1.0.0-rc60-fix3] — 2026-12-02 (Botão nas Configurações para Liberar Todos os Mundos, Fases e Skins)
### Adicionado
- **Botão de Acesso Completo nas Configurações (`src/ui/SettingsAndUtilityViews.js`, `src/ui/UIManager.js`, `src/app/Game.js`, `src/save/CampaignProgress.js`):** adicionado o botão **🔓 Liberar Mundos, Fases e Skins** (`#btn-unlock-all-content`) com confirmação segura em 1 toque, liberando e salvando no slot ativo todos os 7 mundos (`W1`–`W7`), todas as 42 fases + Tutorial + Batalha Final (`FINAL-ARCHITECT`) e todas as 9 skins (incluindo a lendária `Unidade Infinita`).
- **Teste unitário dedicado (`tests/unit/rc60Fix3UnlockAllButton.test.js`):** valida renderização do botão nas Configurações, desbloqueio completo e persistência no `SaveSystem`.

## [1.0.0-rc60-fix2] — 2026-12-02 (Correção Visual Crítica do Terreno Dark Fantasy W4, Borda Lateral e HUD Central)
### Corrigido
- **Tileset Subterrâneo de W4 (`assets/tiles/world-tiles.png`, `512×192` RGBA):** substituída a Linha 2 da coluna W4 (`x=192..256, y=128..192`) — que continha uma faixa fina de plataforma com 78% de transparência vazando o fundo através do chão — por um tile sólido 100% opaco (`64×64`) de alvenaria gótica de pedra, e seladas as frestas laterais/inferiores das Linhas 0 e 1 de W4 (`100%` opaco abaixo do musgo superior em todos os 8 mundos).
- **Base Estrutural e Emendas de Terreno (`src/rendering/WorldArt.js`):** adicionada base opaca estrutural (`theme.platformDark`) atrás dos blocos sólidos e restringidos os marcadores de Wall Jump apenas a paredes verticais realmente expostas (`>= 64px` livres), eliminando tracejados roxos nas emendas internas de degraus.
- **Faixa Roxa na Borda Esquerda da Tela (`src/rendering/CanvasRenderer.js`):** barreiras invisíveis de limite do mapa (`x <= 0` ou borda direita com `w <= 24` e altura total) continuam com colisão ativa mas não são mais desenhadas na tela.
- **Objetivo Cortado no HUD Central (`styles/layout.css`):** ampliado `.hud-top-center` para `clamp(185px, 28vw, 300px)` com até 3 linhas limpas para evitar truncamento (`defes...`).

## [1.0.0-rc60] — 2026-12-01 (Novo Menu Principal Fullscreen com Logo Flutuante e 8 Botões PNG Neon)
### Atualizado & Implementado
- **Fundo do Menu Principal (`assets/ui/menu-backdrop.png`, `960×540`):** substituído pelo cenário limpo com BOLT (`106589_2.png`), configurado em preenchimento `cover` centralizado para telas Android `16:9` e `20:9` sem bordas e deixando o personagem 100% visível.
- **9 Assets PNG Individuais do Menu (`assets/ui/menu/`):** extraídos de `106590_2.png` com transparência RGBA limpa (`menu_logo.png` + `btn_conquistas.png`, `btn_historia.png`, `btn_progresso.png`, `btn_configuracoes.png`, `btn_continue.png`, `btn_novo_jogo.png`, `btn_skins.png`, `btn_loja.png`), registrados em `assets/manifest.json` e `AssetLoader.FALLBACK_MANIFEST`.
- **Animações e Funcionalidade Real (`src/ui/UIManager.js`, `styles/menus.css`):** animação contínua suave no logo (`@keyframes menuLogoFloat` `4.6s ease-in-out infinite`, subindo `-7px` e descendo devagar com respiração no brilho), feedback tátil de toque (`scale(0.94)` + brilho neon na cor de cada botão) e contadores dinâmicos (`X/42` e `X%`) sincronizados com o save.
- **Preservação Integral:** todas as sprites de gameplay, cenários, fases, HUD e controles de toque da `rc59` permanecem 100% intactos.

## [1.0.0-rc59] — 2026-12-01 (Novo HUD Clean, Analógico Circular Funcional, 6 Botões PNG e Câmera Fullscreen Sem Bordas)
### Atualizado & Implementado
- **Novo HUD Superior Esquerdo (`index.html`, `styles/layout.css`, `src/ui/HudController.js`):** reorganizado em 3 linhas tecnológicas translúcidas com borda fina ciano (`BOLT + barra + 100/100`; `DASH + NEXO: EMP + ◆ 0/7`; `◈ diamantes + ★ estrelas`), removendo visualmente `1·PIST`, `2·TRIP`, `3·LASER` e `TIRO: MANUAL` sem perder nenhuma funcionalidade de troca de arma ou disparo.
- **8 Assets PNG Individuais de Controle Extraídos da Referência (`assets/ui/controls/`):** `joy_base.png`, `joy_knob.png`, `btn_arma.png`, `btn_nexo.png`, `btn_int.png`, `btn_dash.png`, `btn_tiro.png` e `btn_pulo.png` (canal alfa transparente limpo, otimizados totalizando `160 KB`), registrados em `assets/manifest.json` e `AssetLoader.FALLBACK_MANIFEST`.
- **Analógico Virtual Circular & 6 Botões Multitoque (`styles/controls.css`, `src/input/TouchControls.js`):** base circular metálica + núcleo central móvel com retorno elástico ao centro, resposta imediata esquerda/direita/baixo e multitoque isolado por `pointerId` simultâneo com `ARMA`, `NEXO`, `INT`, `DASH`, `TIRO TOQUE` e `PULO`.
- **Câmera com Aproximação Moderada & Tela Cheia Sem Bordas (`src/core/Camera2D.js`, `src/rendering/CanvasRenderer.js`, `src/app/Game.js`):** corrigido o reset indevido de `zoom` em `Camera2D`, adicionado zoom moderado adaptativo (`1.14x` em `16:9` compensado em `20:9`), enquadramento ligeiramente elevado (`0.54`) e preenchimento total do canvas (`cover` proporcional sem faixas pretas laterais).
- **Preservação Integral:** nenhuma sprite de personagem, inimigo, chefe, cenário ou geometria de fase foi alterada.

## [1.0.0-rc58] — 2026-12-01 (Correção Crítica safeY, PNGs Otimizados < 30 MB, Melhorias Estilo Apple Knight 2 e 35 Fases Verticais/Horizontais Únicas)
### Corrigido
- **Correção Crítica `ReferenceError: safeY is not defined` (`src/gameplay/player/BoltController.js`):** corrigido `this.animator.reset(x, y, 1)` no `constructor` e `this.prevY = safeY` em `spawnAt`.
- **Sincronização Global da Hitbox `34×48`:** `CheckpointSystem.js` atualizado para ancorar respawn pelos pés (`found.y + found.h - height`) e **15 suítes de teste** ajustadas (incluindo remoção da asserção obsoleta de `scarfNodes`).

### Otimizado & Adicionado
- **Otimização dos 75 PNGs (`28,80 MB` → `19,25 MB`, `-33,1%`):** compressão de paleta e limpeza de canal alfa preservando dimensões exatas e `0` erros/avisos no auditor, mantendo o `.zip` completo abaixo de `30 MB`.
- **Novas Mecânicas & IA Inspiradas em *Apple Knight 2*:**
  - **Queda Sísmica (*Ground Slam*):** puxar analógico para baixo + `DASH` no ar gera onda de choque em área que quebra caixas, perfura escudos e lança inimigos (`ACTIONS.DOWN`, `TouchControls.js`, `BoltController.js`, `DestructibleAndChestSystem.js`).
  - **Sistema de Combo (`src/gameplay/combat/ComboSystem.js`):** multiplicador de `x1` a `x3` em eliminações encadeadas + cura de `+20 HP` ao abater elites.
  - **IA em Esquadrão & Salto Tático (`EnemyBase.js`):** inimigos em alerta avisam aliados próximos (`notifySquadAlert`) e unidades agressivas/elite saltam desníveis durante a perseguição.
  - **NPCs com Bênçãos & Pátio de Tutorial Enriquecido (`NpcCatalog.js`, `EcosystemSystem.js`, `Game.js`, `tutorial.js`):** NPCs concedem cura, escudo ou cristais na primeira conversa; tutorial ganha **Instrutor Orion** e rotas verticais extras.
- **35 Fases Reconstruídas (`world1.js`..`world7.js`, `H = 920`):** 5 arquétipos distintos por mundo com torres verticais escaláveis, catacumbas de rota dupla, pontes móveis/especiais e finais variados — **35/35 aberturas únicas** e **100% dos saltos validados na física real sem softlock**.

## [1.0.0-rc57] — 2026-12-01 (Skin Dark Fantasy Atualizada: Cavaleiro Gótico do Vitral Lunar)
### Atualizado
- **Skin 04 — Guardião do Vitral Lunar (`assets/sprites/skins/skin_w4_dark.png`, `768×1408` RGBA, `8×11` · `60` quadros):** substituída pela nova versão em silhueta de cavaleiro gótico medieval (elmo anguloso, penacho carmesim, placas prateado-aço, detalhes ametista/ouro/rubi e núcleo vitral, sem capa), alinhada com recorte limpo por vales de transparência e paleta sincronizada em `Cosmetics.js`.

## [1.0.0-rc56] — 2026-12-01 (Skins Multi-Frame 8×11 Atualizadas: Guardião do Vitral Lunar e Unidade Infinita)
### Atualizado
- **Skin 04 — Guardião do Vitral Lunar (`assets/sprites/skins/skin_w4_dark.png`, `768×1408` RGBA, `8×11` · `60` quadros):** substituída pela nova versão heroica em estilo vitral gótico Dark Fantasy (sem capa), com recorte limpo sem corte de bordas, alinhamento de pés em `y=120` e paleta atualizada em `Cosmetics.js` (`#d8def0` / `#a855f7` / `#00e5ff` / `#fbbf24`).
- **Skin 09 — Unidade Infinita (`assets/sprites/skins/skin_legendary_eternity.png`, `768×1408` RGBA, `8×11` · `60` quadros):** substituída pela nova versão cibernética de cabelo prateado e traje tático escuro com aura violeta/ciano (sem capa), alinhada ao padrão de `bolt-skins-atlas.json` e atualizada em `Cosmetics.js`.
- **Testes (`tests/unit/rc56SkinsDarkAndEternity.test.js`):** validação de metadados, paleta de efeitos e integridade das duas spritesheets.

## [1.0.0-rc55] — 2026-12-01 (Mundo 04 Dark Fantasy 100% Finalizado em Pixel Art 32-bit)
### Adicionado & Atualizado
- **Inimigos W4 Completos (`assets/sprites/enemies_w4.png` `1536×480` 16×5 e `assets/sprites/enemies_extra_w4.png` `1536×288` 16×3):** integradas as 8 novas criaturas de Dark Fantasy (`w4_gloom_hound`, `w4_wraith_lantern`, `w4_thorn_knight`, `w4_gargoyle_diver`, `w4_hex_weaver`, `w4_stone_mimic`, `w4_eclipse_herald`, `w4_firefly_stag`) com todos os quadros originais preservados e preenchimento fluido dos quadros faltantes (`decel`, `fall`, `land`, `hurt`).
- **7 Props Arquitetônicos Góticos em `world4.js` (`world-props.png` `1344×80` e `world_props_anim.png` `1344×320`):** adicionados `W4_statue`, `W4_banner`, `W4_tree`, `W4_gate` e `W4_crystals` a partir da folha `106131.png` e distribuídos pelas 6 fases de Dark Fantasy.
- **Cenário & UI W4 Limpos:** removidas as sobreposições procedurais (`umbral_eclipse` e `gothic_spires`) sobre o novo `bg_w4.png` em `WorldEnvironments.js` e atualizado o card do Mundo 04 em `assets/ui/world-select-cards.png`.

## [1.0.0-rc54] — 2026-12-01 (Spritesheets Integradas, Animações Fluidas, BOLT Ampliado sem Capa e Efeitos por Código)
### Atualizado & Evoluído
- **Integração Total das 8 Spritesheets Geradas (`RGBA` 32-bit limpo):** `interactables_anim.png` (`384×384`), `entities_world_anim.png` (`1056×768` com remoção de fundo preto), `special_platforms.png` (`512×384` com suavização de propulsores e compressão física na mola `bounce`), `hazards_and_doors.png` (`384×256`), `weapons_and_projectiles.png` (`384×384` com recuo horizontal nas armas), `ambient_npcs_and_fauna.png` (`384×384`), `particles_and_vfx.png` (`384×256` com conversão de transparência alfa) e `boss_w4.png` (`3072×192`, `16` quadros).
- **BOLT Ampliado & Sem Capa (`BalanceConfig.js`, `BoltController.js`, `BoltAnimator.js`, `CharacterArt.js`, `LevelReach.js`):** hitbox ampliada para `34×48` px (com ajuste automático de `spawnAt` sobre o piso), sprite renderizado em `62×76` px (proporcionalmente maior que a hitbox) e remoção completa da capa/cachecol tanto no código (`scarfNodes`) quanto em `bolt_original.png`.
- **Efeitos Visuais por Código:** pós-imagens espectrais com o sprite real no Dash, sombra de contato no solo, jatos de plasma nas botas, faíscas de atrito no Wall Slide, onda de impacto na aterrissagem, halos em checkpoints/portais e rastros luminosos nos projéteis.

## [1.0.0-rc53] — 2026-12-01 (Objetos Multi-Frame & Conversão Total dos Visuais de Código para Spritesheets PNG Editáveis)
### Adicionado & Evoluído
- **6 Novas Pastas Dedicadas em `assets/sprites/` + 9 Spritesheets Multi-Frame PNG (`422` novos quadros RGBA editáveis) + 9 Atlas JSON:**
  - `assets/sprites/objects/`: `interactables_anim.png` (`384×384`, `36` quadros), `entities_world_anim.png` (`1056×768`, `66` quadros), `world_decor_anim.png` (`1120×192`, `112` quadros) e `world_props_anim.png` (`1024×320`, `64` quadros).
  - `assets/sprites/platforms/`: `special_platforms.png` (`512×384`, `48` quadros para `one_way`, `moving`, `crumbling`, `phasing`, `conveyor`, `ice` e `bounce`).
  - `assets/sprites/hazards/`: `hazards_and_doors.png` (`384×256`, `24` quadros para `spikes`, `pulse_laser`, `locked_door` e `energy_gate`).
  - `assets/sprites/weapons/`: `weapons_and_projectiles.png` (`384×384`, `36` quadros para armas empunhadas com recuo, projéteis, muzzle flash, escudo de sobrecarga e onda NEXO).
  - `assets/sprites/npcs/`: `ambient_npcs_and_fauna.png` (`384×384`, `36` quadros para cidadãos, terminais de puzzle, relíquias de histórias escondidas e fauna terrestre/voadora).
  - `assets/sprites/vfx/`: `particles_and_vfx.png` (`384×256`, `24` quadros para faíscas, explosões, poeira de salto/pouso e brilho de coleta).
- **Novo `src/rendering/SpriteSheetRegistry.js`:** hub modular de renderização multi-frame integrado em `CanvasRenderer.js`, `WorldArt.js`, `WorldEnvironments.js`, `CharacterArt.js`, `ParticleSystem.js`, `DestructibleAndChestSystem.js`, `EcosystemSystem.js` e `SynergySystem.js`.

## [1.0.0-rc52] — 2026-12-01 (Animações Multi-Frame para Todos os 8 Chefes — 16 Estados & 128 Quadros)
### Adicionado & Evoluído
- **Novo `src/animation/BossAnimator.js` + `assets/sprites/bosses-atlas.json` + `AnimationCatalog.js`:** controlador multi-frame dos chefes com **16 estados animados** (`intro`, `idle`, `reposition`, `dash`, `jump`, `fall`, `land`, `telegraph`, `attack`, `signature_cast`, `phase_shift`, `vulnerable`, `vulnerable_recover`, `hurt`, `defeated`, `victory_pose`), squash/stretch elástico, detecção de salto/aterrissagem na arena e explosão visual na transição de Fase 2 e Fase 3.
- **8 Spritesheets de Chefes Expandidas para 16 Colunas (`boss_w1..7.png` e `boss_final.png`, `3072×192` RGBA — `128` quadros totais):** `idle0`, `idle1`, `intro`, `move0`, `move1`, `dash`, `jump`, `fall`, `land`, `telegraph0`, `telegraph1`, `attack0`, `attack1`, `phase_shift`, `vulnerable0`, `vulnerable1`, integradas em `BossSystem.js`, `CharacterArt.js`, `assets/manifest.json`, `AssetLoader.js` e `scripts/audit_assets.py`.
- **Testes (`tests/unit/rc52BossMultiFrameAnim.test.js`):** cobertura completa dos 16 estados de `BossAnimator`, transições de fase/dano/salto/dash e renderização 16 colunas em `CharacterArt.js`.

## [1.0.0-rc51] — 2026-12-01 (Cenário Completo do Mundo 04 Dark Fantasy Atualizado em Pixel Art 32-bit)
### Atualizado
- **Parallax W4 (`assets/backgrounds/bg_w4.png` `960×360` RGB e `assets/backgrounds/mid_w4.png` `960×240` RGBA):** integradas as novas artes pixel art 32-bit de Dark Fantasy com costura horizontal contínua (0 avisos no `audit_assets.py`).
- **Tiles, Decorações e Props W4 (`world-tiles.png`, `world-decor-sheet.png`, `world-props.png`):** recortados e integrados os blocos góticos de piso/preenchimento/plataforma de `W4`, as 4 decorações de chão (`glow_mushroom`, `twisted_root`, `rune_stone`, `thorn_bush`) e os props arquitetônicos (`W4_arch`, `W4_brazier`).

## [1.0.0-rc50] — 2026-12-01 (Animações Multi-Frame para Todas as 56 Famílias de Inimigos com Paridade a BOLT)
### Adicionado & Evoluído
- **Novo `src/animation/EnemyAnimator.js` + `AnimationCatalog.js`:** controlador multi-frame espelhando o motor de BOLT (`idle`, `decel`, `accel`, `run`, `run_shoot` sincronizado via `locomotionPhase`, `jump_rise`, `jump_apex`, `double_jump`, `fall`, `long_fall`, `land`, `air_control`, `dash`, `wall_slide`, `wall_jump`) integrado aos estados de IA/combate (`alert`, `telegraph`, `attack`, `defend`, `hurt`, `defeat`).
- **14 Spritesheets de Inimigos Expandidas para 16 Colunas (`enemies_w1..7.png` `1536×480` e `enemies_extra_w1..7.png` `1536×288` — `896` quadros no total):** `idle0`, `idle1`, `decel`, `run0..3`, `run_shoot0..1`, `jump`, `fall`, `land`, `dash`, `telegraph`, `attack`, `hurt`, integradas em `EnemyBase.js`, `CharacterArt.js`, `assets/manifest.json` e `scripts/audit_assets.py`.
- **Testes (`tests/unit/rc50EnemyMultiFrameAnim.test.js`):** cobertura completa dos 21 estados de `EnemyAnimator`, sincronização `run` ↔ `run_shoot` e renderização 16 colunas em `CharacterArt.js`.

## [1.0.0-rc49] — 2026-11-30 (Sistema de Animação Multi-Frame e 9 Spritesheets Individuais por Skin com Carregamento Sob Demanda)
### Adicionado & Evoluído
- **9 Spritesheets Individuais por Skin (`assets/sprites/skins/*.png`, `768×1408` RGBA, grade `8×11` de `96×128 px`) + Atlas Compartilhado (`assets/sprites/bolt-skins-atlas.json`):** substituída a folha monolítica antiga (`bolt-sheet.png` / `bolt-atlas.json`) por 9 arquivos independentes (`bolt_original.png`, `skin_w1_cybercore.png`, `skin_w2_egito.png`, `skin_w3_segredos.png`, `skin_w4_dark.png`, `skin_w5_medieval.png`, `skin_w6_vaporwave.png`, `skin_w7_natal.png` e `skin_legendary_eternity.png`), cada um contendo **62 quadros dedicados** distribuídos pelos **10 movimentos obrigatórios** (`idle`+`decel` 6q, `run` 8q, `run_shoot` 8q, `jump` 5q, `double_jump` 6q, `fall` 4q, `land` 4q, `air_control` 4q, `dash` 5q, `wall_slide`+`wall_jump` 6q) e linha auxiliar (`shoot_idle`, `hurt`, `victory` 6q).
- **Motor de Animação Multi-Frame (`AnimationCatalog.js`, `BoltAnimator.js`, `CharacterArt.js`):** definição declarativa de clipes com `fps`, modo (`loop`, `once`, `hold_last`), pivô fixo nos pés (`0.5, 0.94`) e prioridades; suporte dinâmico a `air_control` (avanço e inversão no ar); sincronização de fase das pernas (`locomotionPhase`) entre `run`, `accel` e `run_shoot` sem resetar o passo; arredondamento de `bobY` eliminando jitter de subpixel.
- **Carregamento Sob Demanda para Android 4 GB RAM (`AssetLoader.js`, `Game.js`, `SessionCoordinator.js`):** adicionados `loadSkinSpritesheet(skinId)`, `getSkinSpritesheet()` e `releaseUnusedSkins()`, mantendo na RAM apenas a spritesheet da skin equipada no slot ativo (~4,3 MB vs ~8,8 MB da folha monolítica) e descarregando a anterior ao trocar de skin.
- **Galeria de Skins Animada em Tempo Real (`UIManager.js`, `SlotAndShopScreens.js`, `styles/layout.css`, `styles/menus.css`):** `<canvas id="skin-preview-canvas">` reproduzindo ao vivo todos os 10 movimentos + Vitória a partir da spritesheet individual da skin inspecionada, com encerramento limpo do loop `RAF` ao sair da tela.
- **Auditoria & Testes (`scripts/audit_assets.py`, `scripts/validate_project.py`, `tests/unit/rc48BoltMultiFrameSkins.test.js`, `tests/unit/rc46FluidSpritesheets.test.js`):** validação quadro a quadro (`8×11`) de todas as 9 spritesheets individuais e nova suíte cobrindo todos os 10 movimentos, sincronização `run_shoot`, `air_control` e evicção de RAM por skin.

## [1.0.0-rc47] — 2026-11-30 (Nova Tela Profissional de Seleção de Mundos: Composição Espacial 16:9, 7 Cartões Horizontais, NEXO Animado 4×4 e Interatividade Completa)
### Adicionado & Integrado
- **Recursos Visuais Extraídos da Referência Oficial (`assets/ui/world-select-bg.png` `1280×720`, `assets/ui/world-select-cards.png` `1344×208`, `assets/sprites/nexo-sheet.png` `512×512`):** cenário espacial futurista com planeta azul e estação orbital, faixa de ilustrações individuais dos 7 universos e spritesheet 4×4 de NEXO atualizada, registrados em `assets/manifest.json` e `AssetLoader.FALLBACK_MANIFEST` (paridade `19/19`).
- **Nova Tela de Seleção de Mundos (`src/ui/WorldSelectScreen.js`, `styles/world-select.css`, `index.html`, `src/ui/UIManager.js`, `src/app/Game.js`):**
  - Cabeçalho `BOLT · AVENTURA / SELEÇÃO DE MUNDOS / SETE UNIVERSOS. SETE FRAGMENTOS. UMA ÚLTIMA ESPERANÇA.` com atalhos compactos do Hub (Expedições, Equipamentos/NEXO, Enciclopédia, Skins, Falar com NEXO e Núcleo da Eternidade quando desbloqueado).
  - **NEXO animado em tempo real** sobre anel holográfico duplo com levitação contínua, inclinação lateral, respiração de escala, piscadas naturais, propulsor luminoso e reações faciais/falas ao selecionar cada universo (pausando automaticamente o loop `RAF` em segundo plano e limpando listeners ao desmontar).
  - **Fileira horizontal única dos 7 cartões** (`01. CYBERCORE`, `02. EGITO FUTURISTA`, `03. SPEAKEASY`, `04. DARK FANTASY`, `05. MEDIEVAL`, `06. VAPORWAVE LAS VEGAS`, `07. NATAL + NOVA YORK`) com emblemas SVG exclusivos, bordas neon individuais, seta de seleção animada, entrada escalonada, reflexo no piso metálico e total respeito ao desbloqueio de `CampaignProgress`.
  - Painel inferior metálico atualizando número, nome, miniatura de prévia, fragmento oficial e progresso (`X/6`), com botões **`« ENTRAR »`** (com animação/transição para as 6 fases reais do mundo) e **`← VOLTAR`** (retorno limpo ao Menu Principal).
  - Navegação fluida por toque, mouse e teclado (`←`/`→`, `A`/`D`, `Enter`/`Espaço`, `Esc`/`Backspace`) + SFX integrados às configurações de áudio.
- **Testes (`tests/unit/rc47WorldSelectScreen.test.js`):** cobertura unitária para os 7 mundos, seleção, navegação por teclado, bloqueio de mundos fechados, desmontagem limpa e paridade de assets.

## [1.0.0-rc46] — 2026-11-30 (Spritesheets Expandidas & Animações Fluidas: BOLT 20 Quadros × 9 Skins + 56 Inimigos em 8 Quadros)
### Expandido & Integrado
- **Spritesheet de BOLT (`assets/sprites/bolt-sheet.png` `1920×1152` RGBA + `bolt-atlas.json`):** preservados 100% dos 11 quadros originais (`0..10`) e adicionados **9 novos quadros por skin (`11..19`, total 20 quadros × 9 skins = 180 quadros)**: `idle2`, `run2`, `run3`, `run4`, `run5` (ciclo fluido de corrida de 6 quadros), `decel`, `land`, `wall_slide` (com faíscas de parede) e `wall_jump` (com impulso diagonal e propulsor). Atualizados `styles/layout.css`, `styles/menus.css` e `UIManager.js` (`SKIN_POSES` com poses reais de `Wall Slide` e `Wall Jump`).
- **Spritesheets das 56 Famílias de Inimigos (`enemies_w1..7.png` `768×480` + `enemies_extra_w1..7.png` `768×288` + atlases):** expandidas todas as 14 folhas de inimigos de `3` para **`8` quadros por criatura (`448` quadros totais)** — `idle0`, `idle1`, `walk0`, `walk1`, `walk2`, `telegraph`, `attack`, `hurt` — preservando integralmente os quadros aprovados e integrando máquina de estados completa em `CharacterArt.js` (incluindo quadro raster `hurt` sem voltar ao fallback procedural).
- **Auditoria & Testes (`scripts/audit_assets.py`, `tests/unit/rc46FluidSpritesheets.test.js`):** ampliado `audit_assets.py` para auditar quadro a quadro `bolt_sheet` (`20×9`), `enemies_w*` (`8×5`), `enemies_extra_w*` (`8×3`), `interactables_sheet` (`6×1`) e `world_decor_sheet` (`28×1`), além de nova suíte unitária `rc46FluidSpritesheets.test.js`.

## [1.0.0-rc45] — 2026-11-30 (Mega Evolução Final: 9 Novos Spritesheets PNG Pixel Art, Baús/Caixas/Relés Diegéticos, Tutorial Completo, Game Feel & Painel 100%)
### Adicionado & Integrado
- **9 Novos Spritesheets PNG Pixel Art RGBA + 3 Atlases JSON (`assets/sprites/`, `assets/manifest.json`, `AssetLoader.js`):**
  - `enemies_extra_w1..7.png` (`288×288` RGBA × 7 mundos) + `enemies-expanded-atlas.json`: sprites dedicados para todas as **21 novas famílias de inimigos** (Especialistas, Elites Raras e Neutras), carregados sob demanda nos bundles de cada mundo e integrados em `CharacterArt.js`.
  - `interactables-sheet.png` (`384×64` RGBA) + `interactables-atlas.json`: sprites dedicados para **Baús Crono** (fechado/aberto), **Caixas Destrutíveis** (intacta/danificada) e **Relés Diegéticos** (desligado/energizado).
  - `world-decor-sheet.png` (`1120×48` RGBA) + `world-decor-atlas.json`: sprites pixel art para todas as **28 decorações culturais de chão** dos 7 universos, integrados em `WorldEnvironments.js`.
- **Objetos Interativos Físicos & Relés Diegéticos (`src/gameplay/world/DestructibleAndChestSystem.js`, `CombatSystem.js`, `CanvasRenderer.js`, `CampaignProgress.js`):** Baús Crono persistidos por slot (`opened_chests`), Caixas Destrutíveis quebráveis por tiro ou ADR-001 Dash (drops de Cristais ou `+15 HP`) e Relés Diegéticos nas fases `L2`/`L4` energizáveis por arma ou Pulso EMP de NEXO.
- **Tutorial Atualizado (`TutorialDirector.js`, `GameplayEventBridge.js`):** ensino prático do **Wall Jump**, **Disparo Contínuo (Toggle Fire)** e alternância das **3 habilidades de NEXO**.
- **Game Feel & UX Mobile (`Game.js`, `HudController.js`, `AudioManager.js`, `index.html`, `styles/controls.css`):** *slow-motion* cinematográfico (`0.30× → 1.0×` em `0,75 s`) na derrota dos 7 Guardiões e do Arquiteto; barra visual de recarga nos botões touch `DASH` e `NEXO`; som dedicado `weapon_swap` ao alternar armas; vinheta pulsante discreta de HP crítico (`≤ 25%`).
- **Narrativa Finalizada & Painel 100% (`StoryData.js`, `HubScreens.js`, `CampaignProgress.js`):** removidos os 25 marcadores `PROVISIONAL` residuais de `StoryData.js` (promovidos a `CANON`) e adicionado o painel de progresso `100%` por slot no Hub Central (`computeCompletionBreakdown()`).
- **Testes (`tests/unit/rc45FinalPolish.test.js`):** validação unitária completa dos novos interativos, tutorial atualizado, HUD/touch cooldowns, slow-mo/SFX, StoryData `CANON` e paridade dos novos assets PNG.

## [1.0.0-rc44] — 2026-11-30 (Caça-Bugs, Blindagem de Confiabilidade, Limpeza Android e Mega Polimento Final)
### Corrigido & Blindado
- **Respawn Limpo em Arenas & Checkpoints (`PhysicsWorld.js`, `Game.js`):** salvo snapshot inicial de todas as plataformas móveis e especiais; `resetTransientGeometry()` restaura integralmente qualquer mutação de Fase 2/3 do `BossArenaMutator`; `respawnAtCheckpoint()` agora sincroniza `nexo.snapToPlayer()`, limpa falas/efeitos transitórios, reinicia `banter`/`cinematic` e limpa marcas de sinergia.
- **Silenciamento Real de Vozes em Diálogos (`DialogueManager.js`, `Game.js`):** adicionado callback `onOpen` acionando `audio.setDialogueVoiceMute(true)` automaticamente em 100% das aberturas de diálogo e reativando em `onClose`.
- **Proteção Anti-Corrida Assíncrona (`SessionCoordinator.js`):** adicionado token de sequência `_navSeq` descartando renderizações obsoletas em toques rápidos nos fluxos de menu e slots.
- **Economia Completa, Exclusão de Slots & Navegação Contextual (`Game.js`, `GameplayEventBridge.js`, `CollectibleSystem.js`, `CampaignProgress.js`, `SlotAndShopScreens.js`, `UIManager.js`):** recompensas de `+40` a `+70 ◈` (e `+100 ◈` no Arquiteto) somadas ao contador real `crystalsCollectedInSession` da tela de Vitória; exclusão isolada de slot (`🗑`) com modal de confirmação; retorno contextual `Hub Central ↔ Skins`.
- **Limpeza Android & Decomposição de UI (`src/ui/SettingsAndUtilityViews.js`, `UIManager.js`):** removida opção obsoleta de desktop (`set-force-touch`), ocultado o `Modo QA` atrás de `?qa=1`/`window.__BOLT_QA__`, atualizada etiqueta de Créditos para `JUANZY10` e reduzido `UIManager.js` para ~680 linhas.

### Polimento Visual & Game Feel
- **Paredes de Wall Jump (`WorldArt.js`, `BoltController.js`, `GameplayEventBridge.js`):** marcadores luminosos sutis nas laterais de paredes sólidas elegíveis (`h >= 64` e `y > 0`) e faíscas/poeira contínuas durante `wall_slide`.
- **Presença Monumental dos Chefes (`CharacterArt.js`):** sprites `192×192` dos 7 Guardiões e do Arquiteto escalados para `~124×124 px` ancorados nos pés (preservando hitbox justo), com aura pulsante de fase, *hit-flash* nítido e banner de vulnerabilidade.
- **Destaque de Exploração (`CanvasRenderer.js`):** aura pulsante discreta nos objetos de Histórias Escondidas e Terminais de Puzzle pendentes.
- **Testes (`tests/unit/rc44BugfixAndPolish.test.js`):** cobertura de regressão para todas as correções da `1.0.0-rc44`.

## [1.0.0-rc43] — 2026-11-30 (Lote 3 da Expansão Mestra: Decoração Cultural Camadas 5/7, Puzzles Cooperativos BOLT + NEXO e Áudio por Material de Piso & UI/Loja)
### Adicionado & Evoluído
- **Decoração Cultural de Chão e Primeiro Plano (`WorldEnvironments.js`, `WorldArt.js`):** expandidos 4 elementos culturais exclusivos por mundo na Camada 5 (cabos partidos/caixas em Cybercore, vasos/dunas no Egito, poças/bueiros com vapor em Speakeasy, cogumelos/raízes/runas em Dark Fantasy, barris/cercas/flores no Reino Medieval, placas neon/palmeiras em Vaporwave e presentes/bonecos de neve/pinheiros iluminados em Natal/NY) + molduras de primeiro plano personalizadas por universo na Camada 7 (desligadas automaticamente no modo econômico Android).
- **Puzzles Cooperativos BOLT + NEXO (`WorldPuzzleSystem.js`, `PuzzleModal.js`, `GameplayEventBridge.js`):** adicionadas categorias cooperativas, falas contextuais de NEXO e botão interativo **`🤖 Analisar com NEXO`** que aciona leitura de sensores com destaque visual dinâmico (`is-nexo-hint`) nos alvos de cada um dos 7 puzzles; acionar o Pulso EMP perto de um Terminal de Puzzle dispara aviso cooperativo de NEXO.
- **Áudio por Material de Piso e Biblioteca de Interface/Loja (`AudioManager.js`, `GameplayEventBridge.js`, `Game.js`, `UIManager.js`):** síntese diferenciada de passos (`playSurfaceStep`) e aterrissagens (`playSurfaceLand`) para todos os 8 materiais (`metal`, `sand`, `stone`, `obsidian`, `wood`, `neon_glass`, `ice`, `astral`) + 10 efeitos sonoros dedicados de UI/Loja/Puzzle (`ui_confirm`, `ui_cancel`, `ui_slot`, `ui_skin`, `shop_buy`, `shop_denied`, `puzzle_tick`, `puzzle_scan`, `puzzle_solve`, `save_ok`).
- **Testes (`tests/unit/rc43DecorPuzzlesAudio.test.js`):** cobertura automatizada para decoração das Camadas 5/7 nos 7 mundos, análise cooperativa de NEXO nos 7 puzzles e áudio por material/interface.

## [1.0.0-rc42] — 2026-11-30 (Lote 2 da Expansão Mestra: 56 Famílias de Inimigos, IA Reativa OBSERVE/AMBIENT/DEFEND e Céus Animados nos 7 Universos)
### Adicionado & Evoluído
- **Expansão de 35 para 56 Famílias de Inimigos (`EnemyArchetypes.js`, `WorldEncounterSpawner.js`, `HubScreens.js`, `GameplayEventBridge.js`):** adicionadas 21 novas famílias (7 Especialistas Táticos, 7 Elites Raras com recompensa em Cristais e 7 Criaturas Neutras/Pacíficas Reativas), integradas progressivamente nas fases `L1`–`L5` de todos os 7 universos e registradas no Bestiário (`56` entradas com tags `👑 ELITE`, `⚙ ESPEC.` e `🌿 NEUTRA`).
- **IA Reativa Expandida (`EnemyBase.js`, `EnemyAIProfiles.js`, `CharacterArt.js`):** 10 personalidades comportamentais e novos estados `ambient`, `observe` (ícone `…` à distância periférica) e `defend` (postura defensiva com aura azul sob fogo sem `armorBreak`), além de fuga não-letal para criaturas neutras e silhuetas exclusivas por categoria.
- **Céus Distantes Animados nos 7 Universos (`WorldMomentsSystem.js`):** tráfego aéreo luminoso em Cybercore (`W1`), feixes solares entre pirâmides (`W2`), dirigível Art Déco sobre Speakeasy (`W3`), morcegos e dragão distante em Dark Fantasy (`W4`), balão dourado no Reino Medieval (`W5`), letreiros holográficos com *glitch* controlado em Vaporwave (`W6`) e **Papai Noel voando com trenó e renas** sob a aurora boreal em Natal/NY Futurista (`W7`), respeitando automaticamente o modo econômico Android.
- **Testes (`tests/unit/rc42EnemiesAndSkies.test.js`, `verticalSlice.test.js`):** suíte dedicada cobrindo as 56 famílias, estados `AMBIENT`/`OBSERVE`/`DEFEND`, fuga não-letal, distribuição progressiva `L1–L5` e renderização dos 7 céus animados.

## [1.0.0-rc41] — 2026-11-30 (Lote 1 da Expansão Mestra: 3 Slots Independentes, Continuar → Seleção de Skins, 9 Vozes, Wall Jump e Loja Permanente de Melhorias)
### Adicionado & Integrado
- **Sistema de 3 Slots Independentes (`SaveSystem.js`, `CampaignProgress.js`, `SlotAndShopScreens.js`):** schema `v3` retrocompatível (`SLOT 01` herda saves v1/v2 sem perda de dados; `SLOT 02` e `SLOT 03` totalmente isolados com backups próprios). Tela dedicada de slots com status (`Vazio`, `Em Andamento`, `Concluída`), miniatura da skin, mundo/fase atual, mundos/fragmentos, cristais, tempo de jogo, última sessão, barra de conclusão e confirmação explícita antes de substituir slots ocupados.
- **Fluxo `CONTINUAR → Seleção de Skins` & 9 Identidades Vocais (`SessionCoordinator.js`, `UIManager.js`, `BoltVoiceEngine.js`, `AudioManager.js`, `SettingsStore.js`):** ao escolher um slot salvo em `CONTINUAR`, o jogo abre obrigatoriamente a **Seleção de Skins** daquele slot (com selo `NOVA!` para desbloqueios recentes, pose de *Wall Jump* e prévia sonora `🔊 Ouvir Voz`). Adicionado `BoltVoiceEngine` com 9 timbres vocais distintos (1 por skin), canal `voiceGain` com controle independente **Vozes de BOLT** em Configurações, cooldown anti-fadiga e silenciamento automático durante diálogos/cutscenes.
- **Nova Mecânica — Wall Jump (`PhysicsWorld.js`, `BoltController.js`, `AnimationCatalog.js`, `BoltAnimator.js`, `GameplayEventBridge.js`):** detecção segura de paredes elegíveis (`h >= 64 px`), deslizamento controlado (`wall_slide`, máx. `145 px/s`), *Wall Coyote Time* (`0,11 s`), impulso oposto (`wall_jump`, `vx = ±335`, `vy = -515`), inversão de orientação e restauração de 1 pulo aéreo, preservando 100% do **ADR-001 Dash**.
- **Loja Permanente de Melhorias no Menu Principal (`SlotAndShopScreens.js`, `EquipmentUpgradeSystem.js`, `UIManager.js`):** botão `LOJA DE MELHORIAS` no Menu Principal com economia em Cristais isolada por slot, 4 níveis balanceados por arma oficial (*Pistola Crono*, *Tríplice Prisma* e *Laser Nexo*) e confirmação de compra.
- **Testes & Smoke (`tests/unit/rc41SlotsWallJumpShop.test.js`, `scripts/smoke.mjs`):** cobertura unitária para 3 slots isolados, Wall Jump, 9 vozes e loja de 4 níveis, além de atualização do smoke test para o fluxo de slots e seleção obrigatória de skins.

## [1.0.0-rc40] — 2026-11-30 (Evolução de Game Feel, Profundidade de Combate, Mutação de Arena nos Chefes e SessionCoordinator)
### Adicionado & Evoluído
- **Movimentação & Game Feel (`PhysicsWorld.js`, `WorldThemes.js`, `GameplayEventBridge.js`):** adicionado *Ceiling Corner Nudge* (`<= 6 px`) preservando o impulso vertical ao raspar na quina de plataformas superiores no touch, mantendo **ADR-001 Dash** inalterado; adicionados `surfaceMaterial` e `dustColor` exclusivos por universo para poeira de passo/aterrissagem.
- **Profundidade de Combate & IA Coordenada (`EncounterCoordinator.js`, `CombatSystem.js`, `EnemyBase.js`, `CanvasRenderer.js`):** coordenador leve de encontros multi-inimigo limitando rajadas simultâneas injustas (`maxSimultaneous = 2`, `stagger = 0.32s`); orbes lentos (`homing_orb_caster`, `arc_mortar`) agora são `interceptable: true` com halo visual dourado, podendo ser destruídos no ar pela **Tríplice Prisma** ou pelo **Pulso EMP Temporal** de NEXO (`combat:intercept`).
- **Mutação de Arena nos Chefes (`BossArenaMutator.js`, `GameplayEventBridge.js`):** ao avançar para as Fases 2 e 3, os 7 Guardiões e o Arquiteto alteram mecanicamente os dispositivos de suas arenas (esteiras, elevadores, plataformas fásicas, molas ou gelo) mantendo zonas seguras alcançáveis sem Dash.
- **Decomposição Arquitetural & Documentação (`SessionCoordinator.js`, `docs/MASTER_EVOLUTION_SPEC.md`, `tests/unit/rc40Evolution.test.js`):** extraído `SessionCoordinator` de `Game.js` (reduzido para ~890 linhas), consolidados os Entregáveis A–J em `docs/MASTER_EVOLUTION_SPEC.md` e adicionada suíte unitária `rc40Evolution.test.js`.

## [1.0.0-rc39] — 2026-11-30 (Blindagem de QA, Compatibilidade Android WebView, Smoke Touch-Only e Otimizações de Runtime)
### Corrigido & Blindado
- **Regressão nos testes unitários (`tests/unit/cutsceneCinematic.test.js`, `levelReachability.test.js`, `releaseHardening.test.js`, `rc39Hardening.test.js`):** atualizado teste da cutscene de abertura para os 6 painéis (`1 / 6`..`6 / 6`) e validação de liberação automática de memória (`releaseCutsceneArt`); removidas as referências residuais à fonte `'keyboard'` nas suítes de teste e adicionada suíte `rc39Hardening.test.js`.
- **Compatibilidade segura em Android WebView (`src/rendering/CanvasPrimitives.js`, `CanvasRenderer.js`, `CinematicDirector.js`, `CharacterArt.js`):** criado utilitário `traceRoundedRect` com fallback manual via `quadraticCurveTo` quando `ctx.roundRect` não existir (Android WebView < Chromium 99), eliminando risco de `TypeError` em aparelhos antigos e removendo a função duplicada em `CharacterArt.js`.
- **Smoke test Touch-Only (`scripts/smoke.mjs`):** substituídos os comandos de teclado por `PointerEvent`s reais nos controles touch (`right`, `jump`, `shoot`); adicionadas verificações da ausência de `#menu-levels`, dos 6 painéis da abertura, da transição `Tutorial → Hub Central` e de `CONTINUAR` abrindo o Hub Central.
- **Alinhamento de Pipeline e Proteção das 42 Fases (`docs/LEVEL_INVENTORY.md`, `scripts/level-architect.mjs`):** realinhado `docs/LEVEL_INVENTORY.md` exatamente ao formato e aos dados reais (`TUTORIAL` `3120 px`, `W1..W7` `H=880`, `FINAL-ARCHITECT` `1200 px`) exigidos por `scripts/gen_inventory.mjs --check`; adicionada guarda explícita (`--force-legacy-h620`) em `scripts/level-architect.mjs` contra sobrescrita acidental das 42 fases evoluídas.
- **Otimizações de Runtime Android (`CanvasRenderer.js`, `AdaptiveMusicEngine.js`, `AudioManager.js`):** implementado cache de quebra de linha (`measureText`) para o balão de fala de NEXO (zero alocação por frame); `AudioManager.suspend()` agora pausa o `setInterval` do `AdaptiveMusicEngine` em segundo plano e `AudioManager.resume()` o retoma de forma limpa.

## [1.0.0-rc38] — 2026-11-30 (Governança Arquitetural, Decomposição Modular, Ciclo de Vida de Recursos e Auditoria de Domínios)
### Refatorado & Consolidado
- **Decomposição de `Game.js` (`src/app/GameplayEventBridge.js`):** extraídas 264 linhas de fiação de eventos de gameplay para uma fronteira dedicada (`wireGameplayEvents`), reduzindo `Game.js` de `1.205` para `969` linhas sem alterar comportamentos nem quebrar o guarda de `clearEnemyProjectiles()`.
- **Decomposição e Limpeza de `UIManager.js` (`src/ui/HudController.js`):** extraído o controle de HUD em tempo real, loading, toasts e guarda de orientação; removidos 4 imports mortos (`FRAGMENT_CATALOG`, `ENEMY_ARCHETYPES`, `BOSS_DEFS`, `FINAL_BOSS_LEVEL_ID`), constante órfã `ROLE_LABELS` e método morto `_handleMenuKeydown()`.
- **Fachada Unificada dos 7 Universos (`src/app/WorldDomainRegistry.js`):** contrato de leitura e auditoria `auditWorldDomainCompleteness()` consolidando os 7 universos na camada de composição `app/`, garantindo um **DAG estrito com 0 ciclos entre domínios**.
- **Ciclo de Vida de Recursos (`src/core/AssetLoader.js`, `src/narrative/CutsceneManager.js`):** sincronizado `FALLBACK_MANIFEST` com os 12 recursos core reais (`menu_backdrop`, `nexo_sheet`, `nexo_atlas` incluídos); adicionados `releaseCutsceneArt()` (chamado automaticamente ao finalizar cutscenes) e `getMemoryFootprintSummary()`.
- **Governança Automatizada & Documentação (`scripts/audit_architecture.py`, `tests/unit/architectureGovernance.test.js`, `docs/ARCHITECTURE.md`, `docs/LIMITATIONS.md`, `docs/CONTINUITY.md`):** criado validador arquitetural (`npm run audit:arch`) e atualizada integralmente a documentação para refletir fielmente o repositório `1.0.0-rc38`.

## [1.0.0-rc37] — 2026-11-30 (Novas Camadas de Experiência: Fenômenos Espontâneos, 7 Set-Pieces Jogáveis, 14 Histórias Escondidas, Vínculo Emocional Bolt & NEXO, Sinergias Emergentes e Direção Cinematográfica)
### Adicionado & Integrado
- **Fenômenos Espontâneos & 7 Set-Pieces Jogáveis (`src/systems/WorldMomentsSystem.js`):** vida ambiental independente em cada universo (drones de carga em W1, bandos solares em W2, monotrilho Art Déco em W3, relâmpagos/lanternas espectrais em W4, andorinhas em W5, meteoros synth em W6 e bondes aéreos em W7) + 7 eventos especiais jogáveis nas fases `L3` e `L5` (Surto de Voltagem, Vento Solar, Holofotes de Speakeasy, Maré de Eclipse com Aura de NEXO, Chuva de Fagulhas, Sincronia Neon e Convergência da Aurora).
- **14 Histórias Escondidas & Objetos com Passado (`src/systems/HiddenStoriesCatalog.js`, `EcosystemSystem.js`, `HubScreens.js`):** 2 relíquias narrativas por universo colocadas em rotas exploráveis (`L1` e `L5`), com descobertas opcionais, falas exclusivas de NEXO e catálogo próprio na Enciclopédia persistido em `CampaignProgress.discovered_stories`.
- **Vínculo Emocional Bolt & NEXO (`src/narrative/NexoBanterSystem.js`):** evolução emocional em 4 marcos (`Curiosidade` → `Cumplicidade` → `Confiança Profunda` → `Vínculo Inquebrável`) com comentários contextuais por universo, humor leve, elogios de sinergia e preocupação genuína quando a integridade de BOLT cai abaixo de 30%.
- **Sinergias Emergentes & Anéis Crono (`src/gameplay/combat/SynergySystem.js`, `CombatSystem.js`):** combinações entre mecânicas oficiais (**Ressonância EMP + Laser +25%**, **Disparo de Impulso pós-Dash com Tríplice Prisma**, **Contra-Pulso no Escudo de Fase**) e desafios opcionais de domínio aéreo (**Anéis Crono**) nas fases `L1`, `L3` e `L5` persistidos em `CampaignProgress.mastery_trials_completed`.
- **Direção Cinematográfica & Grandiosidade Visual (`src/rendering/CinematicDirector.js`, `Camera2D.js`, `CanvasRenderer.js`):** cartões de entrada de região, enquadramento com letterbox + zoom suave na entrada de chefes, florescimento radiante ao recuperar fragmentos e raios de luz volumétricos adaptáveis ao perfil gráfico Android.
- **Testes (`tests/unit/rc37CreativeLayers.test.js`):** validação unitária de todas as novas camadas e persistência.

## [1.0.0-rc36] — 2026-11-30 (Expansão & Consolidação Integral: Tela de Carregamento Real, Hub Central Evolutivo, 14 Expedições, Consequências Ambientais, 7 Puzzles Exclusivos, Equipamentos/Melhorias e Enciclopédia/Coleções)
### Adicionado & Integrado
- **Tela de Carregamento Cybercore Real (`index.html`, `styles/menus.css`, `UIManager.js`, `Game.js`):** fluxo real de boot com barra e percentual reais do `AssetLoader.loadCore()`, premissa oficial, visual BOLT & NEXO, dicas do universo, proteção contra boot duplicado (`_bootInFlight`) e botão `Tentar Novamente` em caso de falha.
- **Hub Central Evolutivo (`src/systems/HubEvolution.js`, `src/ui/HubScreens.js`, `UIManager.js`):** 5 estágios visuais e narrativos vinculados à recuperação dos 7 fragmentos (estruturas reconstruídas, 7 pedestais luminosos, falas reativas de NEXO e presença de NPCs), servindo de acesso central para Universos/Fases, Expedições, Oficina de Equipamentos, Enciclopédia/Coleções, Skins e Confronto Final contra o Arquiteto Temporal (sem conteúdo pós-campanha).
- **14 Expedições e Missões Secundárias (`src/systems/ExpeditionSystem.js`):** 2 missões opcionais por universo integradas à campanha principal com recompensas em Cristais, Componentes de Melhoria e Artefatos Colecionáveis.
- **Consequências Ambientais Persistentes (`src/systems/EnvironmentalState.js`, `EcosystemSystem.js`):** cada universo transita entre `unstable` → `stabilizing` → `restored` conforme puzzles, missões e fragmentos, alterando vitalidade ambiental e reações dos NPCs ao retornar.
- **7 Puzzles Exclusivos por Universo (`src/gameplay/puzzles/WorldPuzzleSystem.js`, `src/ui/PuzzleModal.js`):** 7 mecânicas verificáveis e jogáveis via toque (circuitos em W1, sequência de glifos em W2, dedução de pistas em W3, runas acopladas em W4, reflexão de espelhos em W5, filtro holográfico em W6 e sincronizador harmônico em W7) acessíveis por Terminais de Puzzle nas fases L2 e L4.
- **Equipamentos, 3 Habilidades NEXO e Melhorias (`src/gameplay/equipment/EquipmentUpgradeSystem.js`, `NexoCompanion.js`, `CombatSystem.js`):** preservadas as 3 armas (`Pistola Crono`, `Tríplice Prisma`, `Laser Nexo`) e consolidadas as 3 habilidades oficiais do NEXO (`Pulso EMP Temporal`, `Escudo de Fase`, `Sobrecarga Crono`) com seletor no HUD/Hub e 6 linhas de melhoria equilibradas (2 níveis cada) salvas em `CampaignProgress`.
- **Enciclopédia & 14 Coleções (`src/systems/EncyclopediaCatalog.js`, `HubScreens.js`, `StoryData.js`):** categorias completas com proteção anti-spoiler, colecionáveis vinculáveis às expedições e mensagem oficial de encerramento preservada (*“O universo não precisa ser perfeito para merecer um futuro.”*).
- **Testes (`tests/unit/rc36Expansion.test.js`):** cobertura automatizada para Hub evolutivo, 7 puzzles, expedições, consequências ambientais, 3 habilidades NEXO, melhorias, enciclopédia anti-spoiler e persistência.

## [1.0.0-rc35] — 2026-11-30 (Mega Evolução Audiovisual, Animação Profissional, IA Comportamental, Ambientes em 8 Camadas e Ecossistemas/NPCs)
### Corrigido & Consolidado
- **Desbloqueio estrito de mundos (`CampaignProgress.js`):** corrigido bug em `isWorldUnlocked()` onde concluir `W1-L1` liberava `W2` antecipadamente; agora o mundo seguinte só desbloqueia ao derrotar o Guardião (`-L6`) ou obter o fragmento anterior; adicionada persistência individual de etapas do tutorial (`recordTutorialStep`) e confirmação condicional de `NOVO JOGO` (exibida apenas quando há campanha salva anterior).
- **Seleção de Fases & UX Android (`UIManager.js`, `styles/menus.css`):** adicionadas prévias ambientais nos cartões de fase, botão `Seleção de Mundos` na tela de vitória e remoção dos últimos resquícios de teclado em menus e dicas de interação.

### Adicionado
- **Pipeline de Animação & Animações de BOLT (`src/animation/AnimationCatalog.js`, `src/animation/BoltAnimator.js`, `BoltController.js`, `CharacterArt.js`):** 21 estados de animação (incluindo `idle_alt`, `accel`, `run_shoot`, `decel`, `jump_rise`, `jump_apex`, `long_fall`, `double_jump` com giro e anel ciano, `land`, `recover`, `interact`, `victory`, `defeat`), cadeia dinâmica de 4 nós para overlapping action do cachecol vermelho, inclinação corporal, passos e poeira de frenagem.
- **IA Comportamental & Animações dos Inimigos (`src/gameplay/enemies/EnemyAIProfiles.js`, `EnemyBase.js`):** 7 personalidades distintas (`aggressive`, `defensive`, `evasive`, `ranged_kiter`, `space_controller`, `heavy_juggernaut`, `scout_investigator`), novos estados `alert`, `investigate`, `retreat` e reação de impacto (`stagger`, squash/stretch e inclinação por categoria).
- **Áudio Adaptativo em Camadas & Soundscape (`src/audio/AdaptiveMusicEngine.js`, `src/audio/SoundscapeEngine.js`, `AudioManager.js`):** camadas dinâmicas (`atmosphere`, `explore`, `tension`, `combat`, `secret`, `narrative`) com 7 identidades musicais de mundo e 8 identidades exclusivas de chefes (com escalada nas fases 2 e 3), efeitos ambientais posicionais (`portal_hum`, `secret_shimmer`, `subterranean_drip`, `circuit_pulse`), passos/frenagem e micro-variação de pitch nos SFX.
- **Ambientes em 8 Camadas, Ecossistemas Vivos & NPCs Variados (`src/worlds/WorldEnvironments.js`, `src/gameplay/npcs/NpcCatalog.js`, `EcosystemSystem.js`, `WorldArt.js`, `CanvasRenderer.js`):** elementos celestes, silhuetas arquitetônicas distantes, flora animada reativa ao vento e à passagem de BOLT, fauna terrestre e voadora multi-espécie e 14 templates de NPCs (2 por universo) integrados à `InteractionSystem` nas 42 fases, adaptando densidade à qualidade gráfica Android.
- **Testes (`tests/unit/rc35MasterEvolution.test.js`):** cobertura automatizada para progressão estrita, `BoltAnimator`, IA dos inimigos, áudio adaptativo, ambientes, ecossistemas e NPCs.

## [1.0.0-rc34] — 2026-11-30 (Reestruturação da Progressão via Seleção de Mundos, Áudio Dinâmico em Camadas e Ecossistemas Vivos)
### Adicionado & Evoluído
- **Reestruturação da Progressão (`CampaignProgress.js`, `UIManager.js`, `Game.js`, `styles/menus.css`):** estabelecida a **Seleção de Mundos** como ponto central da navegação. Removido o botão `MUNDOS E FASES` do menu principal; `CONTINUAR` valida o save e abre diretamente a **Seleção de Mundos**; conclusão do `TUTORIAL` marca `tutorial_completed = true`, persiste no save e abre automaticamente a **Seleção de Mundos**; cada mundo abre suas **6 fases** com retorno direto para a seleção de mundos.
- **Áudio Dinâmico em Camadas e Posicional (`AudioManager.js`, `Game.js`):** modulação suave de intensidade de combate/tensão entre música e camada ambiental, além de suporte a efeitos posicionais por distância (`playPositionalSfx`).
- **Ecossistemas Vivos por Universo (`src/gameplay/world/EcosystemSystem.js`, `CanvasRenderer.js`, `Game.js`):** criaturas/micro-entidades reativas à proximidade de BOLT e NPCs ambientais temáticos nos 7 universos, respeitando o perfil de qualidade gráfica para Android.
- **Testes & Sincronização (`1.0.0-rc34`):** adicionados testes em `tests/unit/progressionAndAudio.test.js` e sincronizados manifesto, service worker, carregador e documentação.

## [1.0.0-rc33] — 2026-11-30 (Consolidação Global: Abertura Cinematográfica, Companheiro NEXO, Tutorial Jogável de 7 Etapas, Customizar Botões, Créditos JUANZY10 e Android Imersivo)
### Adicionado & Consolidado
- **Abertura Cinematográfica (`StoryData.js`, `CutsceneManager.js`, `DialogueManager.js`):** abertura narrativa em 6 painéis cobrindo o Grande Colapso, dispersão dos 7 fragmentos, despertar de BOLT em Cybercore, encontro com a máquina temporal, aparição de NEXO com a fala *"Finalmente encontrei você. Ainda existe uma possibilidade de restaurar tudo."* e início da missão, com movimentos de câmera, efeitos visuais, trilha/SFX, retrato de NEXO e opção visível de pular.
- **Companheiro NEXO (`assets/sprites/nexo-sheet.png` `512×512` RGBA, `nexo-atlas.json`, `NexoCompanion.js`, `CharacterArt.js`, `CanvasRenderer.js`):** spritesheet oficial de 16 expressões (`4×4` de `128×128 px`), levitação suavizada, reações ao cenário/inimigos/descobertas, balões de fala holográficos sem bloquear controles e habilidade ativa **Pulso Crono** (`NEXO`).
- **Tutorial Interativo de 7 Etapas (`src/levels/data/tutorial.js`, `src/gameplay/tutorial/TutorialDirector.js`):** percurso jogável em Cybercore exigindo execução real de (1) Movimentação, (2) Pulo, (3) Pulo Duplo, (4) Obstáculos + Dash, (5) Combate, (6) Habilidade NEXO e (7) Conclusão.
- **Customizar Botões, Créditos `JUANZY10` e Android Exclusivo Imersivo (`TouchCustomizer.js`, `ImmersiveAndroid.js`, `InputManager.js`, `UIManager.js`, `capacitor.config.json`):** editor de layout touch com arraste, escala individual, opacidade, restauração e pré-visualização persistido em `SettingsStore`; tela de créditos destacando `JUANZY10`; diretriz Android exclusiva em paisagem com ocultação de barras do sistema via Capacitor e Web APIs.

## [1.0.0-rc32] — 2026-11-30 (Evolução Global dos 7 Mundos, 42 Fases e Disparo Contínuo por Alternância)
### Evolução de Level Design & Exploração (`src/levels/data/world1..7.js`, `scripts/data/level-blueprint.json`)
- **Expansão Espacial Horizontal, Vertical e Diagonal (`bounds.height = 880`):** todas as 35 fases de progressão (`L1`–`L5` × 7 mundos) foram expandidas (`5.743` a `12.900 px` de largura × `880 px` de altura) com subidas diagonais (`diagonalAscent`), descidas diagonais para cânions subterrâneos (`diagonalDescent`), torres verticais conectadas de 3 andares (`verticalTower`), túneis subterrâneos com pontes aéreas (`subterraneanTunnel`), bifurcações altas/baixas e plataformas temáticas por mundo.
- **Mais Exploração e Recompensas:** duplicada a densidade de exploração para **2 Registros de Memória distintos por fase de progressão (`70` segredos no total)**, **1.809 Cristais Crono** guiando arcos verticais/diagonais, **3 a 5 checkpoints** por fase e **507 inimigos** posicionados estrategicamente, todos validados com a física real de salto e salto duplo sem Dash.
- **Arenas dos 7 Guardiões (`W1-L6`..`W7-L6`):** evoluídas para arenas táticas multi-nível (`1280 × 680 px`, piso `y = 540`) com passarelas superiores, plataformas temáticas exclusivas de cada universo (esteira em W1, laje quebradiça em W2, elevador horizontal em W3, plataforma espectral em W4, molas gêmeas em W5, elevadores verticais em W6 e pista de gelo em W7), escudos e células de energia.

### Mecânica de Disparo Contínuo por Alternância — Toggle Fire (`CombatSystem.js`, `Game.js`, `UIManager.js`, `index.html`, `styles/controls.css`)
- Primeiro toque no botão `TIRO` ativa o disparo contínuo (`autoFireEnabled = true`), disparando automaticamente no intervalo de cadência de cada uma das 3 armas (`Pistola Crono`, `Tríplice Prisma` e `Laser Nexo`); segundo toque desativa (`autoFireEnabled = false`).
- Feedback visual dedicado no botão touch (`AUTO ON` com pulso luminoso) e no indicador `TIRO: AUTO ●` do HUD, com desativação automática ao pausar, ser derrotado, concluir fase ou sair para o menu.

### Game Feel, Câmera & Paralaxe Vertical (`BoltController.js`, `Camera2D.js`, `WorldArt.js`)
- Resposta de inversão de direção aprimorada no solo (`1.45×` aceleração de contra-esterço), antecipação vertical suave da câmera (`lookAheadY`) em subidas e quedas e paralaxe vertical de fundo/camada intermediária para fases de `880 px` de altura.
- Adicionados testes unitários em `tests/unit/levelEvolutionAndAutoFire.test.js` e atualizado `docs/LEVEL_INVENTORY.md`.

## [1.0.0-rc31] — 2026-11-30 (Integração da Arte Dimensional Oficial do Menu Principal e Refinamento Holográfico)
### Atualizado & Integrado
- `assets/ui/menu-backdrop.png`: integrada a arte dimensional panorâmica oficial (`960 × 540 px` RGB) com ruínas tecnológicas, cristais ciano, cachoeiras, portal dimensional azul, cidadela futurista e planeta roxo anelado.
- `styles/menus.css`, `src/ui/MenuVisuals.js` e `src/ui/UIManager.js`: alinhado o diorama interativo de **BOLT** (cachecol vermelho, capacete com crista ciano e armadura sincronizada à skin equipada) e **NEXO** sobre o terraço à esquerda sem obstruir o portal, as cachoeiras, a cidadela ou o planeta; refinada a moldura holográfica do título `BOLT · AVENTURA — O DESPERTAR DOS SETE UNIVERSOS`, o painel `CAMPANHA` com bússola celestial, o contraste atrás dos 8 botões chanfrados à direita e a responsividade mobile paisagem (`800×360`, `844×390`, `16:9`).
- `package.json`, `assets/manifest.json`, `sw.js`, `src/core/AssetLoader.js` e documentação técnica sincronizados para `1.0.0-rc31`.

## [1.0.0-rc30] — 2026-11-30 (Reformulaçao Integral dos Menus Holográficos e UX Mobile Paisagem)
### Adicionado & Reformulado
- **Menu Principal Holográfico 16:9 (`index.html`, `styles/menus.css`, `src/ui/MenuVisuals.js`, `src/ui/UIManager.js`, `assets/ui/menu-backdrop.png`):** composição panorâmica com título `BOLT · AVENTURA — O DESPERTAR DOS SETE UNIVERSOS`, diorama animado de BOLT (com cachecol vermelho e armadura sincronizada à skin equipada) e NEXO, painel superior direito `CAMPANHA` com cristal e barra de progresso, rodapé `TOQUE PARA SELECIONAR` e os 8 botões chanfrados (`CONTINUAR` destacado em dourado + `NOVO JOGO`, `TUTORIAL`, `MUNDOS E FASES`, `SKINS`, `ARQUIVO E BESTIÁRIO`, `CONFIGURAÇÕES`, `CRÉDITOS`) com estados normal, selecionado, pressionado, desabilitado e navegação por teclado/toque.
- **Seleção de Mundos e Fases:** abas dedicadas para os 7 universos (`W1` a `W7`) com paletas, gradientes, monumentos SVG exclusivos, progresso e status do fragmento, além das 6 fases por universo com estados bloqueado, desbloqueado e concluído (com Rank).
- **Galeria de Skins (`renderCosmetics`):** palco interativo de inspeção das 9 skins de BOLT com seletor de poses (`Parado`, `Corrida`, `Salto`, `Dash`, `Disparo`), paleta de cores, status de desbloqueio e skin equipada.
- **Arquivo & Bestiário (`renderArchive`):** navegação por abas (`Visão Geral`, `Fragmentos`, `Registros Narrativos`, `Inimigos` com filtro por universo e `Chefes`).
- **Configurações, Pausa, Vitória, Derrota, Créditos, Confirmações, Loading e Orientação:** controles persistentes (`volume geral`, `música`, `efeitos sonoros`, `escala`, `opacidade`, `lado destro/canhoto`, `vibração` com teste tátil, `qualidade gráfica` e restauração padrão), modais de confirmação para ações críticas e proteção contra toque duplo (`200 ms`).
- **Testes:** adicionado `tests/unit/menusAndNavigation.test.js` cobrindo identidades visuais dos 7 universos, persistência de configurações, fluxo Novo Jogo/Continuar/Desbloqueios e galeria de 9 skins.

## [1.0.0-rc29] — 2026-11-29 (Playbot e correção do congelamento ao derrotar o chefe)
### Corrigido
- **CONGELAMENTO ao derrotar um chefe** (bug do jogo, achado pelo playbot): o evento `boss:defeated` chama `clearEnemyProjectiles()` no meio do laço de `CombatSystem.update`; o array encurtava, a iteração seguinte lia `undefined.active` e lançava `TypeError`. Como `GameLoop._tick` não tinha `try/catch`, o `requestAnimationFrame` seguinte nunca era agendado e o jogo **congelava para sempre** no instante da morte do chefe (quando havia projéteis inimigos no ar). Corrigido em duas camadas: (1) `CombatSystem.update` tolera mutação da lista e remove por identidade; (2) `GameLoop._tick` agora sempre reagenda o frame e reporta o erro via `console.error` (o smoke falha por isso). 3 testes de regressão em `tests/unit/combatReentrancy.test.js` (verificado: falham sem a correção).
### Adicionado
- `scripts/playbot.mjs` + `scripts/playbot/bot.mjs` (`npm run playbot`, `playbot:report`): bot que joga as 44 fases no jogo REAL (passo fixo `game._update(1/60)`, física real, sem Dash) com dois perfis de estratégia em contextos limpos; mede tempo, mortes (com a mecânica próxima) e travamentos. Gera `docs/BALANCE_REPORT.md` (**PROVISIONAL**: o bot é heurístico; resultados variam ±1–2 fases entre execuções). Última execução: 39–40/44 concluídas, todos os chefes derrotados; fases não concluídas concentradas em plataformas `phasing`/`moving` de W4 e W6.
- `scripts/lib/browser.mjs`: servidor estático e carregador de Playwright compartilhados por smoke e playbot.
### Arte Integrada (Props, Tileset e Ícones do App)
- `assets/sprites/world-props.png`: integrados os 16 props exclusivos dos 8 mundos (`W1_server` a `FINAL_conduit`) em tira horizontal `1024 × 80 px` (`64 × 80 px`/quadro, RGBA transparente limpo, bases alinhadas).
- `assets/tiles/world-tiles.png`: integrado o tileset completo `512 × 192 px` (8 colunas `W1..W7 + FINAL` × 3 linhas `Superfície`, `Ornamental` e `Subsolo`, `64 × 64 px`/tile).
- `icons/icon-192.png`, `icons/icon-512.png` e `icons/icon-maskable-512.png`: atualizados os ícones PWA/Android em alta definição com arte dedicada para a zona segura `maskable`.
- `assets/manifest.json`: versão sincronizada para `1.0.0-rc29` e metadados de `world_props` e `world_tiles` atualizados.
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
