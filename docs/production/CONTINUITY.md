## Snapshot — 2026-11-29 (atualização)

- Branch: `agent/chatgpt/html5-runtime-foundation`; latest code/test commit: `5a3234f9a0732b539f0526fb0ec7ea926019dd3d`.
- PR #171 permanece draft, aberta e não integrada.
- Física: resolução AABB por eixo para paredes, teto, chão e plataformas one-way; Dash interrompido em parede sólida.
- Movimento: jump buffer e coyote time cobertos por testes de regressão.
- Renderer: viewport lógico 960×540 com DPR limitado.
- Web CI e documentação no commit anterior de física passaram; CI do commit de testes em execução no momento deste registro.
- Documentos técnicos Godot foram marcados como históricos; índice ADR corrigido para mostrar HTML5 como decisão ativa e identificar referências ausentes.

---

## Snapshot — 2026-11-29

- Main baseline auditado: `27c34070a9ee1746076a1ca034833a577858b306`.
- Branch de trabalho: `agent/chatgpt/html5-runtime-foundation`.
- Commit de implementação: `39d5576a27e3a185d6184728b08f69cb01d0fef1`.
- PR #171 aberta como draft; não integrada ao main.
- BOLT-HTML5-RUNTIME-001: fundação interativa Canvas 2D, fixed-step clock, input keyboard/Pointer Events, player protótipo com salto/Dash, renderer, menu/pausa e testes.
- GitHub Actions Web CI #46273761359: SUCCESS — lint, unit tests e production build.
- Validação local Node.js v22.16.0: sintaxe e smoke tests de clock/input/jump/Dash PASS.
- Não há validação browser visual, Android físico, Capacitor, APK, FPS ou memória.
- Próximo trabalho: completar colisões laterais/teto/one-way e testes de regressão; depois câmera com limites, morte/respawn e checkpoints.

---

# BOLT · AVENTURA — Continuity Log

## Snapshot — 2026-11-28

- Stack soberana: HTML5, CSS3, JavaScript ES Modules, Canvas 2D, Vite, Web Audio API e Pointer Events.
- Produto criado do zero; não é port nem migração Godot.
- PR #120 integrada à main: metadados das Skills/catálogos corrigidos; documentação validada com sucesso.
- PR #117 (fundação Vite/ES Modules) foi marcada ready, mas precisa de reconciliação com a main após a integração da PR #120.
- Branch ativa de consolidação/limpeza: `chore/html5-runtime-cleanup`.
- Inventário recursivo do baseline: 417 arquivos versionados; 169 paths classificados como remoção por serem artefatos exclusivos da antiga implementação Godot. O histórico Git permanece preservado.
- Canon, bíblias de design, conteúdo narrativo, planos e handoffs históricos foram mantidos.
- `scripts/validate_project_docs.py` permanece porque valida documentação; testes JavaScript do scaffold permanecem. Testes GDScript foram removidos da árvore ativa.
- Nenhum gameplay HTML5, vertical slice, APK Capacitor ou teste em Android físico é declarado concluído.

## Próximas ações verificáveis

1. Concluir PR de consolidação e limpeza após CI integral.
2. Gerar e commitar `package-lock.json` em ambiente com acesso ao registry; migrar CI para `npm ci`.
3. Executar lint, Vitest, build Vite, validador documental e CodeQL no commit integrado.
4. Implementar a primeira vertical slice com contratos e testes.
5. Validar browser, Android WebView e dispositivo físico separadamente.
