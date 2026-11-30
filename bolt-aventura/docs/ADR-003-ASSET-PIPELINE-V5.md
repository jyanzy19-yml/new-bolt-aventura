# ADR-003 — Pipeline Real de Assets Raster e Áudio PCM (V5)

- **Status:** IMPLEMENTADO / INTEGRADO
- **Contexto:** Na V4, todos os sprites, tiles, cutscenes e SFX eram puramente procedurais em código, aumentando o custo de draw calls no Canvas 2D em hardware Android modesto (Helio G99) e limitando a riqueza sonora.
- **Decisão:** Introduzir `assets/manifest.json` carregado por `AssetLoader.js`, integrando spritesheet raster de BOLT (`assets/sprites/bolt-sheet.png` — 9 skins × 8 frames), atlas de tiles dos 8 temas (`assets/tiles/world-tiles.png`), 7 ilustrações PNG de cutscenes, 3 ícones PNG multi-resolução para PWA/Android e 15 arquivos WAV PCM de SFX decodificados em `AudioBuffer` com fallback procedural automático.
- **Transparência:** Os assets gerados na V5 são recursos originais produzidos programaticamente (Pillow/NumPy) e permanecem catalogados como **PROVISÓRIOS-ESTILIZADOS** até eventual substituição por arte de estúdio.
