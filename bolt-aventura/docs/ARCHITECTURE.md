# Arquitetura Técnica e Governança — BOLT · AVENTURA (`1.0.0-rc48`)

> Este documento descreve exclusivamente a arquitetura efetivamente implementada no repositório real.

## 1. Stack Oficial e Alvo de Plataforma
- **Tecnologia:** HTML5 + CSS3 + JavaScript ES Modules + Canvas 2D + Web Audio API + IndexedDB/LocalStorage (Schema v2 com backup automático).
- **Empacotamento:** Vite (`node ./node_modules/vite/bin/vite.js`) + `copyRuntimeAssetsPlugin()` + PWA (`manifest.webmanifest`, `sw.js` com cache `bolt-aventura-v1-0-0-rc48`) + Capacitor (`capacitor.config.json`).
- **Plataforma exclusiva:** Android em orientação paisagem, tela cheia imersiva e controles multitouch customizáveis.

## 2. Organização dos Domínios e Responsabilidades (`src/` — 94 módulos ES)

| Camada | Diretório | Responsabilidade | Dependências Permitidas |
|---|---|---|---|
| **0 · Fundações** | `src/config/`, `src/core/` | Balanceamento (`BalanceConfig`), constantes, loop 60 Hz (`GameLoop`), câmera (`Camera2D`), eventos (`EventBus`), lifecycle (`AppLifecycle`), modo imersivo Android (`ImmersiveAndroid`), telemetria (`PerformanceMonitor`), carregamento/evicção (`AssetLoader`), cenas (`SceneManager`). | Nenhuma dependência externa de domínio |
| **1 · Motores & Catálogos** | `src/animation/`, `src/audio/`, `src/input/`, `src/levels/`, `src/narrative/`, `src/systems/`, `src/worlds/` | Pipeline de animação (`AnimationCatalog`, `BoltAnimator`), áudio WAV + camadas adaptativas (`AudioManager`, `AdaptiveMusicEngine`, `SoundscapeEngine`, `BoltVoiceEngine`), entrada touch (`InputManager`, `TouchControls`, `ActionBuffer`), registro/dados das 44 fases + prova física (`LevelRegistry`, `LevelReach`, `WorldThemes`), narrativa (`StoryData`, `CutsceneManager`, `DialogueManager`, `NexoBanterSystem`), sistemas de campanha (`HubEvolution`, `ExpeditionSystem`, `EnvironmentalState`, `EncyclopediaCatalog`, `HiddenStoriesCatalog`, `WorldMomentsSystem`), especificações ambientais (`WorldEnvironments`). | Apenas Camada 0 (`core`/`config`) |
| **2 · Simulação & Persistência** | `src/gameplay/`, `src/save/` | Física AABB (`PhysicsWorld`), `BoltController`, `CombatSystem` (3 armas + *Toggle Fire* + `SynergySystem`), 56 famílias de inimigos, IA reativa em 13 estados e distribuição progressiva (`EnemyArchetypes`, `EnemyBase`, `EnemyAIProfiles`, `EncounterCoordinator`, `WorldEncounterSpawner`), 8 chefes + mutação de arena (`BossSystem`, `BossArenaMutator`), `NexoCompanion` (3 habilidades), `TutorialDirector`, `EcosystemSystem`, `DestructibleAndChestSystem`, `NpcCatalog`, `WorldPuzzleSystem`, `EquipmentUpgradeSystem`, `SaveSystem`, `CampaignProgress`, `SettingsStore`. | Camadas 0 e 1 (`config`, `core`, `animation`, `systems`, `worlds`; `save` lê catálogos de `gameplay`) |
| **3 · Apresentação** | `src/rendering/`, `src/ui/` | Renderização Canvas 2D (`CanvasRenderer`, `CanvasPrimitives`, `CharacterArt`, `WorldArt`, `ParticleSystem`, `CinematicDirector`) e interface touch (`UIManager`, `HudController`, `WorldSelectScreen`, `HubScreens`, `SlotAndShopScreens`, `SettingsAndUtilityViews`, `MenuVisuals`, `PuzzleModal`, `TouchCustomizer`). | Camadas 0, 1 e 2 (sem ciclos para `app`) |
| **4 · Composição & Orquestração** | `src/app/` | Orquestrador principal (`Game.js`), coordenador de sessões (`SessionCoordinator.js`), ponte de eventos (`GameplayEventBridge.js`) e fachada unificada dos 7 universos (`WorldDomainRegistry.js`). | Todas as camadas inferiores (DAG estrito) |
| **5 · Entrada** | `src/main.js` | Vinculação de DOM, registro de Service Worker e inicialização de `Game`. | Apenas `app` |

## 3. Governança de Dependências e Convenções
- **Grafo Acíclico Estrito (DAG):** `scripts/audit_architecture.py` (`npm run audit:arch`) proíbe ciclos tanto entre arquivos quanto entre domínios, além de bloquear imports mortos, arquivos órfãos e assets duplicados.
- **Unificação dos 7 Universos (`src/app/WorldDomainRegistry.js`):** consulta centralizada e auditoria `auditWorldDomainCompleteness()` validando paridade de 6 fases, ≥ 5 arquétipos, 1 guardião + diálogos, introdução, ≥ 2 NPCs, especificação ambiental, 1 puzzle exclusivo, 2 expedições, consequências ambientais, 2 histórias escondidas, 1 set-piece e identidade musical própria para `W1`–`W7`.
- **Convenções de Nomenclatura:** classes e módulos em `PascalCase.js` (exceto dados de fase `world1..7.js`, `tutorial.js`, `finalArchitect.js` e entrada `main.js`); IDs de fase `W{1-7}-L{1-6}`, `TUTORIAL` e `FINAL-ARCHITECT`; assets binários declarados obrigatoriamente em `assets/manifest.json`.

## 4. Ciclo de Vida de Recursos (`src/core/AssetLoader.js`)
- **Core permanente (`18` entradas) + 9 Skins individuais sob demanda (`assets/sprites/skins/`):** spritesheets de BOLT e NEXO, tileset, props, entidades, atlas JSON, `menu-backdrop.png` e ícone PWA — mantidos em `coreKeys` e espelhados 1:1 em `FALLBACK_MANIFEST`.
- **Bundles por Mundo (sob demanda):** `prepareLevelAssets()` carrega apenas os recursos do mundo ativo (`W1..W7` ou `FINAL`) e `disposeLevelCache(worldId)` remove assets de mundos anteriores.
- **Cutscenes temporárias:** `loadCutsceneArt(id)` registra quadros em `cutsceneKeys` e `releaseCutsceneArt(id)` libera automaticamente esses quadros do cache assim que `CutsceneManager.finish()` encerra a reprodução.

## 5. Procedimento de Migração Controlada
1. Mapear dependentes via `scripts/audit_architecture.py` antes de mover ou extrair qualquer módulo.
2. Preservar fachadas públicas (ex.: `UIManager` delegando para `HudController`, `Game` delegando para `GameplayEventBridge`).
3. Executar em sequência: `python3 scripts/validate_project.py`, `python3 scripts/audit_assets.py`, `python3 scripts/audit_architecture.py` e, em ambiente com Node 18+, `npm test`, `npm run build` e `npm run smoke`.

## Evolução Modular (`1.0.0-rc64`)
- `src/core/GameStateMachine.js`: máquina de estados macro explícita com validação e reconciliação anti-travamento.
- `src/app/PauseController.js`, `src/app/RunState.js`, `src/app/LevelFlow.js`: decomposição de `Game.js` preservando o DAG estrito validado por `scripts/audit_architecture.py`.
