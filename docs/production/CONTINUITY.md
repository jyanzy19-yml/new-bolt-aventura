## Snapshot — 2026-11-29 (tutorial e interação)

- Branch `agent/chatgpt/html5-runtime-foundation`; latest code commit `3310cb8a2148cca5b966316f5a957be20b27d664`.
- W1-L1 ativo: blockout, checkpoint, morte por queda, sinal de NEXO, cinco prompts tutorial e âncora genérica de interação.
- Interação é placeholder não canônico; texto/objeto/recompensa final pendentes.
- Web CI #46277379535: SUCCESS — lint, 55/55 testes em 13 arquivos, build e artifact upload.
- Documentação #46277379544: SUCCESS; CodeQL #46277379518 aguardando.

---

## Snapshot — 2026-11-29 (W1-L1 + NEXO signal)

- Branch `agent/chatgpt/html5-runtime-foundation`; latest code commit `06baeb7c60cf288039d03b76095edc4c63345ecd`.
- Runtime carrega W1-L1 blockout, não a sala técnica cybercore-prototype.
- Quatro segmentos, seção vertical, patrulheiro placeholder opcional, checkpoint in-memory, limite de queda e trigger one-shot de sinal fragmentado de NEXO.
- Web CI #46276930580: SUCCESS — lint, 49/49 testes em 11 arquivos, build e artifact upload.
- Documentação #46276930582: SUCCESS; CodeQL #46276930572 aguardando.
- Diálogo/cutscene, interação, segredo diagnóstico, SaveSystem e Android físico pendentes.

---

## Snapshot — 2026-11-29 (W1-L1 blockout)

- Branch `agent/chatgpt/html5-runtime-foundation`; latest code commit `6d6c574d33a608fb1ab61b72a684ffd04a3d8f8f`.
- W1-L1 blockout carregado pelo runtime: quatro segmentos, seção vertical, patrulheiro opcional placeholder, checkpoint no abrigo e limite de queda.
- Retry usa checkpoint in-memory; reinício manual limpa. SaveSystem ainda não existe.
- Web CI #46276583825: SUCCESS — lint, 47/47 testes em 10 arquivos, build e artifact upload.
- Documentação #46276583828: SUCCESS; CodeQL #46276583838 aguardando.
- Sem validação visual/browser ou Android físico; NEXO, interação, segredo e assets ainda pendentes.

---

## Snapshot — 2026-11-29 (double jump)

- Latest code/test commit `27c7beb3223e940b7a371f5bf5b7fe56202326ff`, branch `agent/chatgpt/html5-runtime-foundation`.
- Um pulo aéreo adicional implementado conforme W1-L1; ground jump preserva o air jump, o segundo salto consome e pouso restaura.
- Web CI #46276076411: SUCCESS — lint, 43/43 testes em 9 arquivos, build e artifact upload.
- Documentação #46276076430: SUCCESS; CodeQL #46276076406 aguardando.

---

## Snapshot — 2026-11-29 (checkpoint integrado)

- Branch `agent/chatgpt/html5-runtime-foundation`; latest commit `7fabc07c8dfef5a4d333924e08572ae9f1d4eb36`.
- CheckpointManager integrado no runtime: ativação por overlap, retry no último checkpoint e reinício manual no spawn inicial. Estado apenas em memória.
- Web CI #46275763107: SUCCESS — lint, 41/41 testes em 9 arquivos, build e artifact upload.
- Documentação #46275763192: SUCCESS; CodeQL #46275763100 aguardando.
- Falha de lint em commit anterior por variável não declarada foi corrigida no commit atual; não declarar etapa validada antes da CI atual.

---

## Snapshot — 2026-11-29 (checkpoint)

- Branch `agent/chatgpt/html5-runtime-foundation`; latest code commit `1ab6db109171c6a80fb8be986a9dfecbd0243937`.
- Fase de teste Cybercore é declarativa e validada por schema/registry; não é W1-P1.
- AABB swept e projéteis substepados previnem tunneling em geometria fina.
- CheckpointManager in-memory: ativa por overlap, respawn no retry e reset no reinício; sem persistência.
- Último CI verde conhecido: commit `8b6731f0e439dfeae95f581144b8be508f17e3be`, 37/37 testes, lint, build, docs e CodeQL SUCCESS.
- CI do commit 1ab6db1 deve ser confirmado.

---

## Snapshot — 2026-11-29 (fase declarativa e colisão robusta)

- Branch `agent/chatgpt/html5-runtime-foundation`; commit atual de código `67082a543fc0c084451580d921a637690054a9c2`.
- AABB swept por eixo e projéteis com substeps para prevenir tunneling em geometrias finas.
- Cybercore test room extraída para PhaseRegistry e schema; explicitamente protótipo, não W1-P1.
- Último CI verde antes deste commit: `8b6731f0e439dfeae95f581144b8be508f17e3be` — 37/37 testes, lint, build, docs e CodeQL SUCCESS.
- CI do commit 67082 ainda precisa ser verificado.

---

## Snapshot — 2026-11-29 (combate)

- Branch `agent/chatgpt/html5-runtime-foundation`, latest implementation commit `d16cf9ae698f4141cb7134688df9709a45ac4532`, draft PR #171.
- Implementados movimento com aceleração, jump cut, jump buffer, coyote, Dash cooldown, AABB, health, Pistola Crono e patrulheiro Cybercore provisório.
- Web CI #46275000400: SUCCESS — lint, 35 testes Vitest, build e artifact upload.
- Documentação #46275000466: SUCCESS; CodeQL #46275000439 aguardando conclusão.
- Um teste anterior de patrulha tinha duração insuficiente para alcançar o limite oposto; corrigido no commit d16 e CI passou.
- Próximo: robustez contra tunneling de colisão/projétil, depois checkpoint/respawn e vertical slice Cybercore.

---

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
