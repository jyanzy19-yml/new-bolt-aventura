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


## Estado de execução verificado — 2026-11-29
| Etapa | Estado real | Evidência/limite |
|---:|---|---|
| 01 | Baseline auditado | Inventário e reconciliação GitHub/HTML5 documentados; auditoria do conteúdo total continua. |
| 02 | Parcial | PhaseRegistry, schema, ownership e mapa; arquitetura completa pendente. |
| 03 | Protótipo implementado | Fixed-step clock/GameLoop; falta integração global de estados/recursos. |
| 04 | Protótipo implementado | Canvas, viewport lógico, DPR, câmera; camadas/assets finais pendentes. |
| 05 | Protótipo implementado | AABB swept e one-way; slopes/moving platforms/hazards pendentes. |
| 06 | Protótipo implementado | Aceleração, salto variável, um pulo aéreo adicional, buffer/coyote e Dash. |
| 07 | Parcial | Pistola Crono apenas; demais armas aguardam contratos de design/progressão. |
| 08 | Parcial | Um patrulheiro genérico; arquétipos finais e IA ainda pendentes. |
| 11 | Parcial | Registry, definição de W1-L1 e checkpoint in-memory. |
| 12 | Blockout parcial | W1-L1 jogável como blockout; 41 fases restantes e validação final pendentes. |
| 16–17 | Protótipo | Menu, HUD básico e controles touch; UI final/editor de controles pendentes. |
| Demais | Pendente | Ver status técnico e handoff; não inferir conclusão pela ausência de linhas nesta tabela. |

Nenhuma etapa está declarada concluída em qualidade de produção. A aprovação CI do protótipo não substitui playtest visual, Android físico ou validação de conteúdo.

| 15 | Narrativa e cutscenes | Parcial: trigger de sinal fragmentado de NEXO em W1-L1; diálogo, cutscene e sistema narrativo completo pendentes. |

| 14 | NPCs e interações | Parcial: InteractionSystem genérico e âncora placeholder em W1-L1; NPCs e conteúdo canônico pendentes. |
| 17 | HUD e controles touch | Parcial: botões mover/pular/Dash/atacar/interagir e prompts de tutorial; editor de controles pendente. |


## Incremento de gerenciamento de fases — 29/11/2026
- Etapa 11 avançou: PhaseManager integrado ao bootstrap W1-L1; ativa somente fases registradas e permite aplicar uma política de desbloqueio antes da troca.
- Ordem de campanha é derivada do PhaseRegistry e exclui fases de QA/protótipo por padrão.
- Transições assíncronas, carregamento de assets, rollback de recursos e transição visual continuam pendentes; o manager atual gerencia definições, não bundles de assets.


| 11 | Parcial ampliada | PhaseManager integrado ao bootstrap; ativa definição registrada e aplica gate de desbloqueio. Loading assíncrono de assets, transição visual e rollback ainda pendentes. |
| 13 | Parcial | CampaignProgress persiste conclusão de W1-L1 e desbloqueia somente a próxima fase registrada; não existe ainda catálogo de fragmentos/recompensas completo. |

- Etapa 11 avançou: PhaseManager agora oferece transição transacional assíncrona com preparação, cancelamento lógico, descarte de resultados superados e liberação de recursos anteriores; testes determinísticos cobrem falha e concorrência. O runtime ainda usa ativação imediata do blockout W1-L1, sem AssetLoader ou fade.

- Etapa 13 avançou: saves concluídos são reconciliados com o catálogo de fases da versão atual; sucessoras recém-registradas podem ser desbloqueadas sem apagar progresso antigo, e IDs desconhecidos são preservados.

- Etapa 15 avançou: DialogueSystem de W1-L1 apresenta a fala aprovada de NEXO com IDs estáveis, avanço, skip e persistência da flag após conclusão; cutscene, voz, retrato e sequenciamento completo ainda pendentes.

| 16–17 | Parcial ampliada | Menu Novo Jogo/Continuar/Personalizar Controles; editor de botões touch com posição, tamanho, opacidade, salvar, reset e descarte. UI final, configurações completas e joystick analógico permanecem pendentes. |

- Etapa 17 avançou: joystick virtual com knob móvel, deadzone horizontal, cancelamento seguro e posição editável; o eixo Y/velocidade analógica contínua e ergonomia em dispositivo físico continuam pendentes.

| 18 | Parcial | Catálogo de nove paletas, condições de desbloqueio por fragmento/pós-jogo, seleção persistida e tint no CanvasRenderer; sprites finais, preview animado e integração com coleta de fragmentos pendentes. |

| 20 | Parcial | AudioSystem Web Audio com lazy unlock, SFX procedurais, master/SFX volume, mute, persistência local e integração com eventos W1-L1; música, assets finais, mixagem e opções avançadas pendentes. |

| 23 | Spike em validação | Capacitor 8.6.3 candidato: config JSON, geração efêmera Android, sync de dist, orientação paisagem e build APK debug via CI. Dependências permanentes, projeto android versionado, assinatura e teste físico dependem do resultado do spike. |
