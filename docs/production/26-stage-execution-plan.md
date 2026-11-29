# BOLT · AVENTURA — Plano de execução em 26 etapas

**Stack exclusiva:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D, Vite, Web Audio API e Capacitor após validação.  
**Autoridade:** instruções atuais do usuário, MASTER_DIRECTIVE.md, canon e decisões aprovadas. O plano anterior de 32 etapas permanece preservado como registro histórico; esta é a sequência operacional solicitada para a execução corrente. Instruções Godot em documentos antigos estão superadas.

## Protocolo obrigatório por etapa
1. Inspecionar código, documentos, HEAD, branches, PRs e dependências.
2. Registrar problemas, riscos, contratos e dependências.
3. Implementar no repositório, preservando funcionalidades válidas.
4. Criar/ampliar testes de unidade, integração e regressão.
5. Executar lint, testes e build aplicáveis; registrar o que não puder ser executado.
6. Corrigir regressões antes de avançar.
7. Atualizar documentação técnica, status, changelog e handoff.
8. Registrar commit em branch isolada.
9. Avançar quando os critérios forem atendidos; parar apenas por bloqueio material, decisão exclusiva do usuário, risco destrutivo ou credencial/dispositivo indispensável.

## Etapas
| # | Etapa | Entrega verificável |
|---:|---|---|
| 01 | Auditoria e reconciliação do projeto | Inventário GitHub, código, documentos, dependências, riscos e baseline. |
| 02 | Consolidação da arquitetura | Módulos, ownership, contratos, dependências e mapa atualizado. |
| 03 | GameLoop e infraestrutura | Clock monotônico, timestep fixo, catch-up limitado e lifecycle. |
| 04 | Renderizador Canvas 2D | Canvas responsivo, DPR limitado, câmera, camadas e resize. |
| 05 | Física e colisões | Movimento determinístico, AABB, plataformas e resolução de colisões. |
| 06 | Movimentação do BOLT | Corrida, salto variável, um pulo aéreo adicional (W1-L1), buffer, coyote time, Dash e input mobile. |
| 07 | Combate e arsenal | Pistola Crono, Tríplice Prisma, Laser Nexo, projéteis, dano e feedback. |
| 08 | Inimigos e inteligência artificial | Contratos de entidade, estados, percepção e arquétipos distintos. |
| 09 | Chefes | Padrões, telegraphs, fases, contra-jogo, arenas e testes. |
| 10 | Sistemas ambientais | Hazards, plataformas especiais, mecanismos, objetos e puzzles. |
| 11 | Gerenciamento de fases | IDs estáveis, loading, transições, checkpoints e recuperação. |
| 12 | Campanha dos sete universos | Sete mundos e 42 fases, atlas, dados e rastreabilidade. |
| 13 | Progressão e fragmentos | Desbloqueios, fragmentos, recompensas e conclusão de mundo. |
| 14 | NPCs e interações | Personagens, interações, diálogos, eventos e flags. |
| 15 | Narrativa e cutscenes | Roteiro, diálogos, flags, sequenciamento, legendas e skip. |
| 16 | Menu e interface | Boot, novo jogo, continuar, seleção de mundos/fases e configurações. |
| 17 | HUD e controles touch | HUD responsiva, multitouch, safe areas e editor de controles. |
| 18 | Inventário e cosméticos | Inventário, nove skins, desbloqueios e persistência. |
| 19 | SaveSystem | Schema versionado, migração, validação, backup e recuperação. |
| 20 | Sistema de áudio | Web Audio API, buses, música, SFX, unlock e lifecycle. |
| 21 | Arte e animações | Pipeline, sprites, animações e integração após aprovação do asset exato. |
| 22 | Efeitos visuais | Partículas, impactos, efeitos de habilidades e budgets. |
| 23 | Integração Android | Capacitor, paisagem, barras, safe areas, lifecycle e build instalável. |
| 24 | Otimização mobile | Frame time, CPU/GPU, DPR, memória, loading e WebView. |
| 25 | QA integral e correções | Testes, browser, regressão, matriz 42 fases e validação física. |
| 26 | Release Android | Build reproduzível, package ID aprovado, assinatura e release candidate. |

## Critério transversal
Código presente = IMPLEMENTADA; testes nomeados executados = TESTADA; comportamento observado no ambiente-alvo = VERIFICADA. Não declarar APK, FPS, touch físico, lifecycle ou publicação sem evidência real.

## Estado inicial
Etapa 01: auditoria documental/estrutural executada sobre main em 27c34070a9ee1746076a1ca034833a577858b306. Etapas 02–06 parcialmente iniciadas pela fundação Canvas descrita no handoff. Demais etapas permanecem backlog.
