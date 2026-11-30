# Plano Mestre de Áudio e Sound Design — BOLT · AVENTURA

## Arquitetura Sonora (Web Audio API — `src/audio/AudioManager.js`)
- **3 canais independentes conectados a `masterGain`:**
  1. `musicGain` (`0.45 × musicVolume`): trilhas multi-gênero em loop WAV (`AudioBufferSourceNode`, `loop = true`) com crossfade suave de entrada (`250ms`) e saída (`120ms`).
  2. `ambientGain` (`0.22 × musicVolume`): paisagens sonoras ambientais específicas de cada mundo (`amb_w1..w7.wav`), carregadas e descartadas junto ao bundle do mundo no `AssetLoader.js`.
  3. `sfxGain` (`0.55 × sfxVolume`): 21 efeitos sonoros PCM decodificados com controle anti-sobreposição (`35ms` throttle) e fallback procedural automático.
- **Motivos Musicais Recorrentes:**
  - **Motivo de BOLT (5 notas: `0, +7, +5, +4, +7`):** apresentado na abertura (`music_menu.wav`), reimaginado em modo menor industrial em `W1 Cybercore`, transformado em esperança invernal em `W7 Natal/NY` e confrontado em escala épica contra o ostinato do Arquiteto em `music_final.wav`.
- **Ciclo de Vida Mobile:** desbloqueio estrito após gesto do usuário, upgrade automático de música procedural para WAV assim que o `AudioContext` é desbloqueado, e `suspend()`/`resume()` limpos em `visibilitychange`/`blur`/`pagehide`.
