# BOLT · AVENTURA

**Jogo 2D original de plataforma, ação e aventura.** Reconstrução clean-start em HTML5, com Android como plataforma-alvo e orientação paisagem.

## Autoridade e leitura
1. [MASTER_DIRECTIVE.md](MASTER_DIRECTIVE.md) — missão, precedência, canon, decisões e gates.
2. [AGENTS.md](AGENTS.md) — contrato operacional comum dos agentes.
3. [CLAUDE.md](CLAUDE.md) — instruções específicas do Claude Code.
4. [Contexto consolidado HTML5](docs/PROJECT_CONTEXT_HTML5.md) — produto e requisitos adaptados à stack atual.
5. [Índice documental](docs/README.md) — bíblias, ADRs, contratos, produção e QA.
6. [W1-L1 — implementação jogável](docs/production/W1-L1-PLAYABLE-IMPLEMENTATION.md) — mapa, objetivos, mecânicas, QA e limitações.
7. [W1-L2 — pacote de combate](docs/production/W1-L2-COMBAT-PACKAGE.md) — conteúdo, inimigos, arsenal, checkpoints e limites.

## Stack ativa
- HTML5, CSS3 e JavaScript ES Modules.
- Canvas 2D.
- Vite.
- Web Audio API.
- Pointer Events e multitouch.
- Capacitor permanece candidato para empacotamento Android, condicionado a validação técnica e decisão registrada.

**Godot/GDScript não fazem parte da implementação ativa.** O jogo é uma reconstrução clean-start, não um port ou migração. Não reintroduzir engine de jogos nem arquivos/workflows exclusivos de Godot.

## Estado do produto
A PR [#165](https://github.com/jyanzy19-yml/new-bolt-aventura/pull/165) agrega o runtime HTML5, W1-L1, fundação de combate e W1-L2 jogável em blockout. A W1-L1 contém câmara de despertar, corredor desmoronado, pátio e abrigo; a W1-L2 contém avenida, estação, telhados, praça e repetidor. O fluxo de conclusão W1-L1 → W1-L2 está conectado nesta branch.

A PR #165 permanece aberta e não integrada à `main`. Se for escolhida para merge, não integrar separadamente as PRs #162 e #163, pois o conteúdo delas já está acumulado nesta branch. A PR #166 apresenta uma alternativa de pacote W1-L1 incompatível e deve ser tratada como alternativa não integrada, não combinada com esta versão sem decisão explícita.

Arte vetorial e tuning são provisórios. Save persistente, áudio final, loading assíncrono, W1-L3, empacotamento Android e validação física ainda não estão concluídos. CI verde não equivale a playtest browser/WebView ou teste em aparelho físico.

## Executar localmente
Requisitos: Node.js 22+ e npm 10+.

```bash
npm ci
npm run dev
```

Abra o endereço local exibido pelo Vite. A tela inicial permite iniciar W1-L1; ao concluir e ativar o ponto de sincronização, o fluxo permite continuar para W1-L2.

## Controles
- **A / ←**: mover para a esquerda
- **D / →**: mover para a direita
- **Espaço / W / Z**: salto e pulo duplo
- **Shift / C**: Dash
- **E / Enter**: interagir
- **F / J**: disparar em W1-L2
- **1 / 2 / 3** ou **R**: selecionar/ciclar arma em W1-L2
- **P / Esc**: pausar
- **Touch**: movimento, salto, Dash, interação, disparo e troca de arma conforme a fase

## Verificações
```bash
npm run lint
npm test
npm run build
npm run format:check
```

Os valores de movimento, armas e inimigos permanecem provisórios; não são balanceamento final aprovado. Blockouts validam fluxo, legibilidade e integração antes da produção final de arte e áudio.

## Colaboração
ChatGPT e Claude Code são agentes implementadores autorizados. Cada tarefa deve ter um escritor primário, revisor read-only, escopo delimitado, branch isolada e critérios de aceite. Não editar os mesmos arquivos simultaneamente. O usuário controla a integração.

## Skills e agentes
- Skills: `.claude/skills/` — comece pelo `router`.
- Agentes consultivos: `.claude/agents/` — revisões read-only.
- Comandos: `.claude/commands/` — continuidade, handoff e revisão.

## Qualidade e evidência
Diferenciar PLANNED, SPECIFIED, IMPLEMENTED, TESTED e VERIFIED. Registrar resultados reais. Não prometer ausência absoluta de bugs. Browser, WebView e Android físico são níveis distintos de validação.
