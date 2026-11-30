# Arquitetura Técnica — BOLT · AVENTURA (`1.0.0-rc29`)

## Stack Oficial
- **HTML5 + CSS3 + JavaScript ES Modules + HTML5 Canvas 2D**
- **Assets:** Pipeline real dirigido por `assets/manifest.json` (`AssetLoader.js` carregando PNG spritesheet/tileset/cutscenes + WAV PCM SFX com fallback procedural).
- **Áudio:** Web Audio API (`AudioManager.js` tocando `AudioBuffer`s WAV com limite anti-sobreposição + música dual-layer por mundo).
- **Persistência:** IndexedDB primário + LocalStorage espelho/fallback + backup + migração `v1 → v2`.
- **Build & Distribuição:** Vite invocado via `node ./node_modules/vite/bin/vite.js` + `copyRuntimeAssetsPlugin()` + PWA (`manifest.webmanifest`, `sw.js` (cache versionado `bolt-aventura-v1-0-0-rc29`)) + `capacitor.config.json`.

## Módulos Principais (55 módulos ES em `src/`)
- `src/config/BalanceConfig.js`: fonte central de balanceamento (jogador, ADR-001 Dash, armas, combate, chefes, Ranks).
- `src/core/`: `GameLoop`, `EventBus`, `AppLifecycle`, `Camera2D`, `AssetLoader`, `SceneManager`, `PerformanceMonitor` (ring buffer zero-alloc `p50/p95/p99` + heap), `constants`.
- `src/gameplay/physics/`: `AABB` e `PhysicsWorld` (`_activeSolids` pré-alocado zero-GC, substeps, plataformas especiais, portas trancadas).
- `src/gameplay/player/`, `combat/`, `enemies/`, `world/`: BOLT (9 skins), 3 armas, 35 arquétipos (14 comportamentos), 8 chefes (8 assinaturas), checkpoints, itens, hazards.
- `src/rendering/`: `CanvasRenderer`, `CharacterArt` (spritesheet `bolt-sheet.png` + fallback), `WorldArt` (tileset `world-tiles.png` + parallax + clima), `ParticleSystem`.
- `src/narrative/`, `src/save/`, `src/ui/`, `src/audio/`, `src/app/Game.js`.

## Fases e Ferramentas de Qualidade
- Os dados de `src/levels/data/world1..7.js` são **gerados** por `scripts/level-architect.mjs` a partir de `scripts/data/level-blueprint.json`; não edite os `world*.js` à mão (rode `npm run levels`).
- `src/levels/LevelReach.js` prova alcançabilidade com a física real (salto + salto duplo, **sem Dash**); `tests/unit/levelReachability.test.js` roda a prova e uma simulação.
- `scripts/smoke.mjs` (`npm run smoke`): teste em navegador real; `scripts/audit_assets.py`: auditoria de arte; `scripts/gen_inventory.mjs`: gera `docs/LEVEL_INVENTORY.md`.
- Depuração: `window.__BOLT_GAME__` expõe `loadAndPlayLevel(id, { ignoreSavedCheckpoint: true })` (a promise só resolve após o diálogo — não use `await` em `page.evaluate`), `togglePause()`, `player`, `camera`, `progress`.
