# BOLT · AVENTURA

**Jogo 2D original de plataforma, ação e aventura.** Reconstrução clean-start em HTML5, com Android como plataforma-alvo e orientação paisagem.

## Autoridade — leia nesta ordem
1. [MASTER_DIRECTIVE.md](MASTER_DIRECTIVE.md) — missão, precedência, canon, decisões e gates.
2. [AGENTS.md](AGENTS.md) — contrato operacional comum de todos os agentes.
3. [CLAUDE.md](CLAUDE.md) — instruções específicas do Claude Code.
4. [Padrão operacional HTML5](docs/production/HTML5_AGENT_OPERATING_STANDARD.md) — arquitetura, implementação, QA, segurança e handoff.
5. [Contexto consolidado HTML5](docs/PROJECT_CONTEXT_HTML5.md) — produto e requisitos adaptados à stack atual.
6. [Índice documental](docs/README.md) — bíblias, ADRs, contratos, produção e QA.

## Stack ativa
- HTML5, CSS3 e JavaScript ES Modules.
- Canvas 2D.
- Vite.
- Web Audio API.
- Pointer Events e multitouch.
- Capacitor: candidato de empacotamento Android, condicionado a validação técnica e decisão registrada.

**Godot/GDScript não fazem parte da árvore executável ativa.** Não introduzir arquivos, ferramentas, workflows ou instruções Godot em novas alterações. Material Godot legado, se mantido para proveniência, é histórico e não normativo. O histórico Git não deve ser reescrito.

## Estado do produto
A fundação HTML5/Vite contém runtime e gameplay em evolução por branches/PRs. A existência de uma PR não significa integração em `main`. Antes de escolher uma implementação, consultar PRs abertas, dependências, conflitos e a decisão do proprietário. Não confundir blockout/placeholder com conteúdo final, nem CI com playtest Android.

## Colaboração
ChatGPT e Claude Code são agentes implementadores autorizados. Cada tarefa tem um escritor primário, revisor read-only, branch isolada, baseline, paths permitidos/proibidos e critérios de aceite. Não editar os mesmos arquivos em paralelo. Não fazer auto-merge nem alterar `main` diretamente para trabalho substancial. O usuário controla a integração.

## Qualidade e evidência
Estados: PLANNED, SPECIFIED, IMPLEMENTED, TESTED e VERIFIED. Registrar o que foi realmente inspecionado e executado. CI verde não comprova gameplay manual, WebView ou aparelho físico; APK gerado não comprova instalação; meta de 60 FPS não é garantia universal.

## Comandos locais
```bash
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run format:check
```

Use Node.js 22+ e npm 10+ conforme `package.json`. Consulte os workflows antes de alterar o pipeline.
