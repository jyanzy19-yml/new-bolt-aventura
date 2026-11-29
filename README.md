# BOLT · AVENTURA

**Jogo 2D de plataforma, ação e aventura criado do zero em HTML5, com Android como plataforma-alvo.**

## Comece aqui
1. [MASTER_DIRECTIVE.md](MASTER_DIRECTIVE.md) — diretiva soberana, canon, tecnologia e colaboração.
2. [AGENTS.md](AGENTS.md) — contrato comum dos agentes.
3. [CLAUDE.md](CLAUDE.md) — instruções específicas para Claude Code.
4. [docs/PROJECT_CONTEXT_HTML5.md](docs/PROJECT_CONTEXT_HTML5.md) — contexto do produto sob a decisão HTML5.
5. [docs/production/current-status.md](docs/production/current-status.md) — estado técnico verificável e limitações.
6. [docs/production/26-stage-execution-plan.md](docs/production/26-stage-execution-plan.md) — sequência operacional corrente.

## Stack oficial
- HTML5, CSS3 e JavaScript ES Modules
- Canvas 2D
- Vite
- Web Audio API
- Pointer Events e multitouch
- Capacitor como candidato de empacotamento Android, condicionado a validação técnica

Godot/GDScript não fazem parte da implementação ativa. O jogo é uma reconstrução clean-start, não um port ou migração.

## Estado executável
A fundação contém um protótipo Canvas 2D interativo: menu de início, pausa, renderização adaptativa por DPR limitado, game loop com simulação em passo fixo, movimentação lateral, salto com buffer/coyote time, Dash básico, plataformas de teste, teclado e botões touch. Os elementos visuais são placeholders procedurais e não representam arte final aprovada.

Além do blockout, o runtime já contém SaveSystem/CampaignProgress versionados, checkpoint persistente, diálogo inicial de NEXO, editor de controles touch com joystick virtual, nove paletas cosméticas provisórias e efeitos sonoros procedurais Web Audio. Esses sistemas ainda não substituem conteúdo/arte final e alguns dependem da futura integração real de fragmentos.

Este protótipo **não** é ainda uma vertical slice de produção, campanha completa ou APK Android validado. Um spike Capacitor 8.6.3 já gerou APK debug no CI, mas sem dependências permanentes ou projeto nativo versionado; a adoção depende de teste físico e confirmação do package ID. Consulte o relatório de estado para evidência exata.

## Desenvolvimento
Requisitos: Node.js 22 e npm 10 ou superior.

```bash
npm ci
npm run lint
npm test
npm run build
npm run dev
```

## Colaboração
ChatGPT e Claude Code são agentes implementadores autorizados. Cada tarefa deve ter um escritor primário, branch isolada, escopo delimitado e revisão. Não editar os mesmos arquivos simultaneamente. Registrar resultados reais de testes e limitações.

## Qualidade e evidência
Não prometer ausência absoluta de bugs. Prevenir regressões com lint, testes, build, revisão de diff e validação em browser/WebView/dispositivo conforme o nível exigido. Não confundir planejado, implementado, testado e verificado.
