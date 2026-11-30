# Direção de Arte — Pixel Art 32 Bits (BOLT · AVENTURA)

## Padrão Artístico Oficial
- **Estilo:** **Pixel Art 32 bits** (referência estética da era PS1 / GBA / Mega Man X4 / Symphony of the Night / Celeste): paletas ricas de 32–48 cores por cena, sombreamento em rampas de 4 tons, contornos escuros nítidos de 1 pixel, dithering ordenado Bayer 4×4 em céus e atmosferas, **zero anti-aliasing borrado** e transparência recortada (alpha binário).
- **Renderização técnica obrigatória:** `ctx.imageSmoothingEnabled = false` em `CanvasRenderer.js` e `CutsceneManager.js`, combinado com `image-rendering: pixelated; image-rendering: crisp-edges;` em `styles/layout.css` (canvas principal, cutscenes e previews de skins).
- **Escala nativa de pixel:** grade nativa 2× (`24×32` px nativos → `48×64` px em tela para BOLT e entidades; `24×24` → `48×48` para inimigos; `48×48` → `96×96` para chefes; `32×32` → `64×64` para tiles), preservando nitidez absoluta em telas Android 16:9 paisagem (`960×540` lógico).

| Mundo | Fragmento | Paleta 32-bit | Camadas Pixel Art (`bg_*` + `mid_*` + `world-tiles.png`) | Clima & Vida | Props (`world-props.png`) |
|---|---|---|---|---|---|
| **W1 — Cybercore** | Origem | `#050b18`, `#00e5ff`, `#7c4dff` | Megacidade + fábricas industriais, monotrilho e circuitos pixelados | Drones civis em trânsito | `W1_server`, `W1_pylon` |
| **W2 — Egito Futurista** | Memória | `#693812`, `#fbbf24`, `#22d3ee` | Pirâmides + colunatas, hieróglifos e dithering solar | Aves solares + areia | `W2_obelisk`, `W2_urn` |
| **W3 — Cidade dos Segredos** | Verdade | `#182436`, `#f59e0b`, `#cbd5e1` | Arranha-céus Art Déco + pontes ferroviárias e tijolos | Holofotes + chuva noir | `W3_lamp`, `W3_crate` |
| **W4 — Dark Fantasy** | Medo | `#1d0c33`, `#c084fc`, `#f472b6` | Torres góticas + árvores retorcidas e runas em pedra | Vagalumes espectrais | `W4_arch`, `W4_brazier` |
| **W5 — Reino Medieval** | Luz | `#5a221b`, `#fde047`, `#fb7185` | Castelos ao pôr do sol + aquedutos, colinas e alvenaria | Pétalas douradas | `W5_banner`, `W5_torch` |
| **W6 — Vaporwave / Las Vegas** | Ilusão | `#2e0c52`, `#ff4ecd`, `#00f5ff` | Sol listrado + hotéis neon, palmeiras e grid synthwave | Grid neon animado | `W6_palm`, `W6_sign` |
| **W7 — Natal / NY Futurista** | Equilíbrio | `#112a44`, `#e2f1ff`, `#ef4444` | Arranha-céus nevados + guirlandas e telhados com neve | Neve em camadas | `W7_tree`, `W7_lamp` |
| **FINAL — Núcleo da Eternidade** | Confronto Final | `#050512`, `#ffd700`, `#00e5ff` | Anéis cósmicos + monólitos flutuantes e placas douradas | Motes orbitais | `FINAL_monolith`, `FINAL_conduit` |
