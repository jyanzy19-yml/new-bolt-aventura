# Especificações de Spritesheets — Pixel Art 32 Bits (`imageSmoothingEnabled = false`)

Todos os arquivos abaixo usam **pixel art 32 bits** sem anti-aliasing, fundo RGBA transparente limpo (alpha binário 0 ou 255) e escalonamento **Nearest Neighbor** (`2×` sobre a grade nativa de pixels).

| Asset | Arquivo | Dimensões (2×) | Grade Nativa (1×) | Cols × Linhas | Estados / Ordem | Pivot / Colisão |
|---|---|---:|---:|---:|---|---|
| **BOLT (9 Skins)** | `assets/sprites/bolt-sheet.png` + `bolt-atlas.json` | 528×576 (`48×64`/frame Pixel Art 32-bit 1:1) | `24×32` px/frame | 11 × 9 | `idle0, idle1, run0, run1, jump, double_jump, fall, dash, shoot, hurt, victory` | Centro `x=24`, pés `y=58`; hitbox fixa `28×40` |
| **Inimigos W1–W7** | `assets/sprites/enemies_w1..w7.png` + `enemies-atlas.json` | 144×240 (`48×48`/frame) | `24×24` px/frame | 3 × 5 | `idle, telegraph, attack` × 5 arquétipos por mundo | Centro-base; espelhado por `facing` |
| **Chefes (8)** | `assets/sprites/boss_w1..w7.png`, `boss_final.png` | 288×96 (`96×96`/frame) | `48×48` px/frame | 3 × 1 | `normal, telegraph, vulnerable` | Centro-base |
| **Entidades & Itens** | `assets/sprites/entities-world.png` + `entities-world-atlas.json` | 528×64 (`48×64`/frame) | `24×32` px/frame | 11 × 1 | `npc_idle0, npc_idle1, cp_off, cp_on, portal_locked, portal_open, item_heal, item_shield, item_key, item_crystal, item_secret` | Centro / base |
| **Props Ambientais** | `assets/sprites/world-props.png` + `world-props-atlas.json` | 1024×80 (`64×80`/frame) | `32×40` px/frame | 16 × 1 | 2 props exclusivos por mundo (`W1..W7 + FINAL`) | Decorativo (sem colisão) |
| **Tileset 3 Variações** | `assets/tiles/world-tiles.png` | 512×192 (`64×64`/tile) | `32×32` px/tile | 8 × 3 | `0=Superfície`, `1=Ornamento`, `2=Subsolo` | Alinhado à AABB dos sólidos |
