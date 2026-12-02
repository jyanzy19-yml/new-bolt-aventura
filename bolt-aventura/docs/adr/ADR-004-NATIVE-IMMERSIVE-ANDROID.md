# ADR-004 — Modo Imersivo Nativo no Android (Capacitor)

- **Status:** Aceito
- **Decisão:** No app nativo (`Capacitor.isNativePlatform()`), tela cheia e orientação paisagem são controlados exclusivamente pela `MainActivity.java` nativa do CI. `ImmersiveAndroid.js` é no-op em ambiente nativo.
