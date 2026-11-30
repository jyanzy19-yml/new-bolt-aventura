# ADR-002 — Stack Oficial HTML5 / CSS3 / ES Modules / Canvas 2D

- **Status:** APROVADO (Substitui fundação histórica Godot 4.7.2)
- **Decisão:** Todo o runtime e renderização principal do mundo permanecem implementados em JavaScript ES Modules + HTML5 Canvas 2D + Web Audio API + IndexedDB/LocalStorage, sem engine de jogos (proibido Godot, Unity, Unreal, Phaser ou Pixi). Vite atua somente como bundler/dev server; PWA e Capacitor atuam somente como camadas de distribuição.
