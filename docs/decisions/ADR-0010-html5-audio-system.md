# ADR-0010 — AudioSystem HTML5

- **Status:** ADOTADA PARA IMPLEMENTAÇÃO PROVISÓRIA
- **Data:** 2026-11-29
- **Escopo:** efeitos de gameplay e preferências básicas de áudio no runtime HTML5.

## Decisão
1. AudioContext é criado sob demanda e desbloqueado por gesto explícito do usuário; nenhum contexto é criado automaticamente no carregamento inicial.
2. Um ganho master recebe o ganho SFX; efeitos são sintetizados com osciladores e envelopes, sem reproduzir música ou assets de terceiros.
3. Presets iniciais cobrem UI, salto, dash, disparo, dano, derrota, checkpoint, diálogo, fragmento e conclusão.
4. Preferências `enabled`, `masterVolume` e `sfxVolume` ficam em `bolt_aventura_audio_settings_v1`, separadas de CampaignProgress.
5. Falha de AudioContext ou LocalStorage degrada para ausência de áudio/valores default; o gameplay continua.
6. O contexto é suspenso quando `document.hidden`; a retomada depende do próximo gesto válido.
7. O fluxo de gameplay não deve assumir que `playSfx` sempre será executado; a API retorna boolean.
8. Presets e volumes atuais são placeholders sujeitos a direção sonora, mixagem e validação em dispositivos Android.

## Limites
- Não há música, loops, streaming, áudio espacial, bus de ambiente/voz, ducking, equalização ou acessibilidade avançada.
- Não substitui assets de áudio finais.
