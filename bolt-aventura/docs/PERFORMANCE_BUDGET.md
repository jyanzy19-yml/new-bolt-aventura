# Orçamento de Performance — BOLT · AVENTURA (`1.0.0-rc64`)

| Métrica | Orçamento Alvo | Limite Crítico | Como Medir |
|---|---|---|---|
| Frame time p50 | `<= 12.0 ms` | `16.6 ms` | `window.__BOLT_GAME__.perf.getSnapshot().p50FrameMs` |
| Frame time p95 | `<= 18.0 ms` | `20.0 ms` | `window.__BOLT_GAME__.perf.getSnapshot().p95FrameMs` |
| Frame time p99 | `<= 24.0 ms` | `33.3 ms` | `window.__BOLT_GAME__.perf.getSnapshot().p99FrameMs` |
| Alocações por frame em `_update`/`_render` | `0` | `0` | DevTools Allocation Profiler + `bolt:update`/`bolt:render` marks |
| Texturas decodificadas simultâneas | `<= 55 MB` | `64 MB` | `AssetLoader.getMemoryFootprintSummary()` |
| Tempo de carregamento de mundo | `<= 1200 ms` | `2500 ms` | `performance.measure('bolt:levelLoad')` / `perf.loadTimeMs` |
| Draw calls por frame | `<= 160` | `240` | `perf.getSnapshot().drawCalls` |
| Erros de frame (`frameErrorCount`) | `0` | `0` | `window.__BOLT_GAME__.loop.frameErrorCount` |
