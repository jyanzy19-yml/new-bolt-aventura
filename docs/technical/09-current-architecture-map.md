# Mapa atual de arquitetura — runtime HTML5

**Snapshot:** 2026-11-29, branch agent/chatgpt/html5-runtime-foundation.  
**Stack:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Android paisagem/touch-first; Capacitor não integrado.

## Fluxo implementado
```mermaid
flowchart TD
  HTML[index.html / #app] --> MAIN[src/main.js]
  MAIN --> PHASE[PhaseManager / PhaseRegistry]
  MAIN --> INPUT[BrowserInput / InputState]
  INPUT --> JOYSTICK[VirtualJoystick / TouchControlLayout]
  MAIN --> AUDIO[AudioSystem / Web Audio]
  MAIN --> COSMETIC[CosmeticSystem]
  COSMETIC --> CAMPAIGN[CampaignProgress / SaveSystem]
  COSMETIC --> PALETTE[Bolt palette]
  MAIN --> LOOP[GameLoop]
  LOOP --> CLOCK[FixedStepClock]
  LOOP --> SIM[updatePlayer]
  SIM --> COLLISION[moveAndCollide / AABB]
  SIM --> HEALTH[HealthComponent]
  MAIN --> WEAPON[ChronoPistol]
  WEAPON --> PROJECTILE[ChronoProjectile]
  PROJECTILE --> ENEMY[PatrolEnemy / HealthComponent]
  LOOP --> DRAW[CanvasRenderer]
  SIM --> PLAYER[Player state]
  PLAYER --> DRAW
  DRAW --> CANVAS[Canvas 2D]
```

## Módulos
| Módulo | Arquivo | Responsabilidade |
|---|---|---|
| Bootstrap | src/main.js | Menu, canvas, W1-L1 blockout, pausa, retry e coordenação |
| Clock | src/core/fixed-step-clock.js | Passo fixo, delta limitado e catch-up |
| Input | src/input/input-state.js + virtual-joystick.js + touch-control-layout.js | Fontes independentes, multitouch, joystick com knob, editor e layout persistente |
| Loop | src/engine/game-loop.js | Updates em ticks e render |
| Campaign | src/campaign/phase-schema.js + phase-registry.js + phase-manager.js | Validação, registry imutável, ativação protegida, transição transacional com prepare/dispose injetáveis e ordem sem fases QA |
| Narrative triggers | src/narrative/narrative-trigger-system.js | Eventos one-shot por overlap com flags persistentes |
| Dialogue | src/narrative/dialogue-system.js + src/narrative/dialogues/w1-l1-nexo-signal.js | Sequenciamento de linhas estáveis, avanço, skip e pausa do gameplay |
| Interactions | src/gameplay/interaction-system.js | Interação one-shot por overlap, conteúdo placeholder |
| Tutorial | src/gameplay/tutorial-system.js | Prompts progressivos ordenados por progresso horizontal |
| Checkpoints | src/campaign/checkpoint-manager.js | Ativação por overlap e respawn; checkpoint integrado ao progresso persistente |
| Persistence | src/persistence/save-system.js + campaign-progress.js | Envelope versionado, reconciliação IndexedDB/localStorage, backup, migração e estado de campanha |
| Phase data | src/campaign/phases/w1-l1-blockout.js | W1-L1 blockout declarativo ativo; geometria provisória |
| Prototype data | src/campaign/phases/cybercore-prototype.js | Área de QA isolada, não é W1-P1 |
| Player | src/gameplay/player.js | Aceleração, salto variável, um pulo aéreo adicional, buffer/coyote, Dash, saúde, dano e morte por queda |
| Physics | src/physics/aabb.js | Resolução por eixo, paredes, teto, chão e one-way |
| Health | src/combat/health.js | Saúde reutilizável sem dependência de UI |
| Weapon | src/combat/chrono-pistol.js | Cadência, buffer de ataque e spawn da Pistola Crono |
| Projectile | src/combat/chrono-projectile.js | Movimento, lifetime, colisão com terreno e dano |
| Enemy | src/entities/patrol-enemy.js | Patrulha provisória, vida e contato |
| Cosmetics | src/progression/cosmetic-catalog.js + cosmetic-system.js | Nove paletas, desbloqueio por fragmentos/Arquiteto e seleção persistida |
| Audio | src/audio/audio-system.js | Web Audio lazy unlock, SFX procedurais, volumes, mute e suspensão por visibilidade |
| Renderer | src/rendering/canvas-renderer.js + bolt-palette.js | Canvas, viewport lógico 960×540, DPR, câmera, HUD e paleta cosmética de Bolt |
| Styles | src/styles.css | Shell responsivo, safe areas CSS e controles touch |

## Limites
- AABB cobre retângulos axis-aligned; slopes, moving platforms, hazards e broadphase pendentes.
- Inimigo patrulheiro é protótipo, não arquétipo canônico.
- Apenas Pistola Crono está no protótipo. Tríplice Prisma e Laser Nexo seguem propostas de design, não implementadas.
- Não há seleção de fases no menu, inventário de itens/equipamentos, áudio ou Capacitor. Há seleção de paletas cosméticas; a arte final das skins e a integração com coleta real de fragmentos ainda estão pendentes. Persistência HTML5 aguarda validação em WebView/Android.
- Uma área de teste, não as 42 fases.

## Não implementado nesta unidade
Chefes, NPCs, cutscenes completas, pickups de fragmentos, progressão de 42 fases, inventário de itens, carregamento real de assets, trilha musical/áudio final, APK e validação física.

| Android packaging (candidate) | capacitor.config.json + .github/workflows/android-capacitor-validation.yml | Spike Capacitor 8.6.3 com geração efêmera de projeto Android e APK debug; ainda não integrado ao package.json/native project |
