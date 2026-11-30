# Inventário Resumido de Assets — Pixel Art 32 Bits (`1.0.0-rc46`)

- **45 arquivos PNG em Pixel Art 32 bits** (44 no `assets/manifest.json` (incluindo `assets/ui/menu-backdrop.png`) + 2 ícones PWA extras): BOLT nativo `24×32`→`48×64` (9 skins × 11 frames com contorno 1px e sombreamento 4 tons), 35 inimigos (`enemies_w1..w7.png`), 8 chefes (`boss_*.png`), 8 backgrounds distantes (`bg_*.png`), 8 camadas midground parallax (`mid_*.png`), tileset 3 linhas (`world-tiles.png`), 11 entidades/coletáveis (`entities-world.png`), 16 props (`world-props.png`), 7 cutscenes com dithering Bayer 4×4 e 3 ícones PNG pixel art.
- **38 arquivos WAV PCM** (10 trilhas multi-gênero + 7 ambiências + 21 SFX), verificados com `loop_edge_diff = 0.0` e zero clipping.
- **Status:** recursos originais livres de terceiros, integrados e verificados estruturalmente (`PROVISIONAL` até substituição por pixel art desenhada à mão por artista, quando desejada).

- **Auditoria automática:** `python3 scripts/audit_assets.py` (dimensões vs manifest, caixa preta opaca em sprites, costura de parallax). Em rc28 foi removida a caixa preta opaca de 13 folhas (8 chefes + inimigos W3–W7), que contrariava as notas rc22–rc27 de "RGBA transparente limpo".
