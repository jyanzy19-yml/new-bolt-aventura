# BOLT · AVENTURA — Release 1.0 RC (`1.0.0-rc48`)

Jogo 2D de plataforma, ação e aventura em **HTML5, CSS3, JavaScript ES Modules, HTML5 Canvas 2D, Web Audio API e IndexedDB/LocalStorage**, sem engine de jogos, voltado para **Android em orientação paisagem 16:9**.

## Execução Rápida
- **Sem dependências (Python 3):** `cd bolt-aventura && python3 -m http.server 8080` → abrir `http://localhost:8080`
- **Com Node.js 18+:**
  ```bash
  cd bolt-aventura
  npm run check:toolchain
  npm install
  npm run smoke       # teste em navegador real (requer playwright)
  npm run playbot     # bot joga as 44 fases no jogo real e mede tempo/mortes (requer playwright)
  npm test            # 37 casos em 19 arquivos (node:test)
  npm run validate    # validador Python v9 (70 módulos, 43 PNGs manifesto, 38 WAVs, 42 fases, docs)
  npm run dev         # servidor de desenvolvimento Vite
  npm run build       # build de produção em dist/
  npm run preview     # pré-visualização de dist/
  npm run check:android
  ```

## Documentação de Produção (40 Etapas)
- `docs/PROGRESS_40_STAGES.md`, `docs/QA_MATRIX.md`, `docs/LIMITATIONS.md`, `docs/CHANGELOG.md`, `docs/CONTINUITY.md`
- `docs/art/WORLD_ART_DIRECTION.md`, `docs/art/SPRITESHEET_SPECIFICATIONS.md`, `docs/art/MASTER_ASSET_LIST.md`
- `docs/audio/AUDIO_MASTER_PLAN.md`, `docs/audio/MUSIC_TRACK_MATRIX.md`
- `docs/ANDROID_VALIDATION_PROTOCOL.md`, `docs/BUILD_AND_ANDROID.md`, `docs/LEVEL_INVENTORY.md`
