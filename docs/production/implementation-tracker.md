# Rastreador operacional — stack HTML5

**Atualização:** 2026-11-28  
**Main baseline verificado:** `27c34070a9ee1746076a1ca034833a577858b306`.  
**Stack ativa:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Godot/GDScript, cenas, autoloads, exportações APK antigas e seus testes permanecem apenas como histórico, sem autoridade sobre a reconstrução atual.  
**Plano primário:** [32-stage-production-plan.md](32-stage-production-plan.md).  
**Regra:** estados abaixo se referem à stack HTML5 e às branches/PRs explicitamente citadas. CI não equivale a playtest manual, WebView ou validação Android física.

## Snapshot de execução HTML5

| Subsistema | Estado | Implementação/evidência atual | Pendência principal |
|---|---|---|---|
| Bootstrap e aplicação | IMPLEMENTADO (L2 parcial) | Vite, ES Modules, entrypoint `src/main.js`, menu e composição de fases na PR #165; loading de bootstrap W1-L1/W1-L2 na PR #169 | Pipeline de assets assíncronos, profiling e teste visual browser |
| Loop e renderização | IMPLEMENTADO (L2 parcial) | Fixed-step 60 Hz, CanvasSurface, viewport/câmera e renderers W1-L1/W1-L2 na PR #165 | Profiling em dispositivos reais e regressão visual |
| Loading de fase | IMPLEMENTADO parcialmente (CI automatizada verde) | `LoadingOverlay` em PR #169: estado indeterminado sem porcentagem, uma frame visível, cancelamento pré-bootstrap, falha/retry, cleanup e gate single-flight; Web CI 27 arquivos/201 testes, docs e CodeQL SUCCESS no código `6d8ba72` | Pipeline de manifesto/preload/decode/cache não existe; validar visualmente em browser/WebView/Android |
| Direção de arte global | PROPOSTA SUBMETIDA — NÃO APROVADA | PR #170 compara Pixel Art 2D, Ilustração 2D estilizada e Vetorial 2D; recomendação B é preliminar e não normativa | Aguardar decisão explícita do usuário antes de concepts, spritesheets, tilesets ou integração visual |
| Input e controles touch | IMPLEMENTADO (L2 parcial) | InputManager, ActionBuffer e TouchControls com Pointer Events/multitouch | Teste manual de combinações touch, interrupções e WebView |
| Movimento e física | IMPLEMENTADO (L2 parcial) | PlayerMotor, colisão AABB, salto variável/duplo, buffer/coyote e Dash | Tuning/feel, acessibilidade e playtest Android |
| W1-L1 — Despertar entre Ruínas | IMPLEMENTADO como blockout | Geometria, objetivos, segredo, patrulha, checkpoint/conclusão e transição para W1-L2 na PR #165 | Arte final, balanceamento, playtest e aceite de fase |
| Combate | IMPLEMENTADO (tuning provisório) | Pistola Crono, Tríplice Prisma, Laser Nexo, projéteis, dano, saúde, invulnerabilidade e limites de entidades na PR #165 | Balanceamento, feedback final, acessibilidade e playtest |
| W1-L2 — Ruas sem Sinal | IMPLEMENTADO como blockout | Avenida, estação, telhados, praça, repetidor, três arquétipos, projéteis, checkpoints e respawn na PR #165 | Arte final, ajuste de encontros, playtest e aceite de fase |
| Progresso de campanha | IMPLEMENTADO em domínio; integração de runtime EM VALIDAÇÃO | `CampaignProgress`, `CampaignSaveStore` e envelope versionado já existem; branch `agent/chatgpt/cybercore-persistent-progression` adiciona `CampaignSession`, Novo Jogo/Continuar e persistência de checkpoints | CI da branch, revisão de fluxo, browser/WebView e Android físico |
| Save e integridade | IMPLEMENTADO em módulo; integração parcial | Dois slots, read-back, recuperação e proteção de schema futuro; novos testes de domínio e sessão adicionados | Quota/permissões WebView, encerramento forçado e migração futura |
| Menu e UX | EM ANDAMENTO | Menu inicial, pausa, derrota, conclusão; Novo Jogo/Continuar em PR #168; overlay de loading/falha/retry em PR #169 | Menu completo, configurações, acessibilidade e safe areas |
| Inimigos e IA | EM ANDAMENTO | Patrulha e três arquétipos provisórios com telegraph/disparo em W1-L2 | Arquitetura reutilizável, variedade canônica, tuning e chefes |
| Narrativa | EM ANDAMENTO | Abertura de Cybercore e mensagens de NEXO em W1-L1/W1-L2 | Roteiro completo, flags globais, NPCs e cutscenes |
| Áudio | NÃO INICIADO | Nenhum pacote final de áudio integrado nesta slice | Pipeline, assets licenciados/originais, mix e lifecycle |
| Android/WebView | NÃO INICIADO | Android em paisagem é alvo; Capacitor ainda é candidato | ADR/prova técnica, instalação, touch, safe areas e aparelho identificado |
| Performance | NÃO INICIADO | Loop fixo e limites de entidades existem, mas não constituem profiling | Instrumentação e baselines CPU/GPU/memória/frame-time em aparelhos |
| QA de campanha | EM ANDAMENTO | Vitest, ESLint, Vite build, testes de subsistemas e validação documental via CI | Playthrough browser, WebView, regressão visual e matriz das 42 fases |

## Estado das entregas e PRs

- **PR #164:** Bíblia Mestre HTML5 e plano de 32 etapas; Web CI, documentação e CodeQL SUCCESS no HEAD `fdc15d0efd0634ea51640c23d79a2593b4a6e5f7`. Aberta, não mesclada.
- **PR #167:** governança/limpeza documental HTML5; os três checks SUCCESS no HEAD `9db9774e0b558329d7951069540e87025a5b023c`. Aberta, não mesclada.
- **PR #165:** vertical slice W1-L1/W1-L2; HEAD `0dfbbfb17acf87fdf24ab64076531222dbb62b1f`; Web CI, documentação e CodeQL SUCCESS. Aberta, não mesclada.
- **PR #168:** persistência HTML5 empilhada sobre #165. HEAD `1c1ab77c5beb996fff6523921bf0494bc4336edb` com Web CI, documentação e CodeQL SUCCESS; commit de código `a4351cf719dfa258683b80d86a24640db807a754` passou 196 testes, lint e build. Browser e Android físico não foram validados.
- **PR #169:** loading HTML5 empilhado sobre #168. HEAD `20800d320c9255c3e4e2c4e356c1ccd98b8433f9`; Web CI/docs/CodeQL SUCCESS; código `6d8ba72` validado com 27 arquivos/201 testes.
- **PR #170:** proposta documental de direção de arte global 2D empilhada sobre #169; Web CI e documentação SUCCESS, CodeQL em execução. Nenhuma arte final ou alteração de canon.
- **PR #166:** variante de conteúdo W1-L1 incompatível com #165 e bloqueada por erro ESLint `no-unused-vars` em `scripts/levels/validate-level-package.js:539`. Não integrar até correção, CI completa e decisão explícita de produto.

## Regras de classificação

- **IMPLEMENTADO** significa código presente; não significa validado.
- **VALIDADO** exige critérios e evidências da stack atual, branch e ambiente identificados.
- Blockout, placeholder e tuning provisório nunca são arte final aprovada.
- Não transferir status de Godot para HTML5 por equivalência de nome de sistema.
- Não declarar save global de campanha: a integração atual cobre apenas W1-L1/W1-L2.
- Não declarar Android exportado/instalado, FPS, memória ou temperatura sem artefato/medição correspondente.
- O usuário mantém autoridade de merge, canon, decisões materiais e aprovação de assets.

---

## Registro histórico — implementações e decisões da stack Godot (não normativo)

O conteúdo abaixo foi preservado para rastreabilidade histórica. Não descreve a arquitetura executável atual e não deve orientar novas implementações HTML5. Consulte `MASTER_DIRECTIVE.md`, a Bíblia Mestre HTML5 e o plano de 32 etapas para decisões vigentes.

---

## Snapshot histórico — 2026-11-27 (pré-adoção das 32 etapas)

- Main HEAD: `5e55fa1693d8ecf6d8a1d79bfffa1999824ad1ea`; PR #69/#70 integradas.
- SYS-020/SceneFlow: cancelamento lógico opt-in integrado; a thread ResourceLoader não é interrompida.
- PerformanceProbe: instrumentação debug-only integrada; 107 testes/1.933 verificações/0 falhas no CI da PR #70.
- Etapa 05: cancelamento e instrumentação implementados; política de preload/cache/liberação documentada na branch atual, aguardando revisão/CI. Baseline Android físico e medição de RSS/GPU/touch continuam pendentes.
- Política atual não adiciona preload global nem unload forçado: dependências estão declaradas nas PackedScenes e recursos devem ser liberados por ownership/refcount.
- Próximo passo: concluir PR de política de recursos; depois preparar procedimento de captura física e revisar necessidade real de preload/unload com evidência.

---

# BOLT · AVENTURA — Rastreador de implementação

## Snapshot histórico — 2026-11-27 (plano anterior de 26 etapas)

Main HEAD: `4544efc7082a17e7824ccf46c524db07486e3dc9`. PRs #59, #60, #63, #65, #66 e #67 integradas.
PR #59: recuperação de temporário íntegro e proteção contra downgrade de formatos futuros; schema v1 preservado.
PR #60: libera ações e ponteiros touch em notificação de suspensão Android; validação física permanece pendente.
PR #63: prewarm de main_menu.gd na thread principal, Boot fail-closed, 150 transições repetidas e 20 cold boots com mutation test.
PR #65: rejeita IDs de fases concluídas duplicados em saves carregados.
PR #66: valida em transição real que SceneFlow ativa/exibe e depois encerra/oculta LoadingOverlay.
PR #67: diferencia domínio ausente (campanha nova) de domínio presente vazio/parcial; exige os cinco campos do schema v1 e falha fechado.
Godot 4.7.2 pós-merge main: 102 testes/1.891 verificações/0 falhas; 20/20 cold boots; mutation test aprovado. CI: Docs 45920441923 SUCCESS; Godot 45920441898 SUCCESS; Android Export 45920441894 SUCCESS.
APK debug main: 28.465.153 bytes; assinatura v2/v3 válida; package ID provisório `com.example.boltaventura`; SHA-256 `cf6c96a48012a27d61db83354c777034ffe18c02fee8c2dd8c20e02acc1f0205`; artifact `bolt-aventura-android-debug-4544efc7082a17e7824ccf46c524db07486e3dc9` (ID 15164521585).
Etapas 01–04 concluídas; Etapa 05 em desenvolvimento. Gate 1 segue em andamento: W1-L1/W1-L2 blockouts e validação Android física pendentes.
PRs abertas: #57 (polimento visual, revisão independente); #58/#61/#62 (branches antigas/sobrepostas à PR #63, não integrar automaticamente); #1 (PR documental antiga e divergente).
Limites: APK debug exportado não foi instalado. Touch físico, safe area/barras, lifecycle OEM, FPS, memória, temperatura e sessão prolongada continuam sem validação em dispositivo.
Próxima unidade: Etapa 05 — auditoria de cancelamento, preload, descarregamento seletivo e medições de recursos/carregamento. Não alterar schema/canon ou física sem escopo aprovado.


**Objetivo:** impedir que sistemas ou fases sejam declarados concluídos apenas por terem arquivos ou cenas criados.  
**Atualização:** em toda entrega substancial e mudança de gate.\n\n**Snapshot 2026-11-26:** `main` HEAD `54fd48e5f49fba877740265aafa0d8f649c2b1e9` (PRs #57/#58 abertas, não integradas); PR #47 pós-merge Godot 88 testes/553 verificações/0 falhas, Docs e Android Export SUCCESS. APK debug exportado, não instalado em aparelho. Etapas 01–03 concluídas; Etapa 04 em desenvolvimento.  
**Regra:** estado precisa refletir evidência no branch atual.

## 1. Vocabulário de status

| Status | Significado |
|---|---|
| Não iniciado | Nenhuma implementação executável identificada |
| Em andamento | Implementação parcial; critérios ainda não atendidos |
| Implementado | Funcionalidade existe no projeto, mas validação não está completa |
| Validado | Critérios aplicáveis passaram e evidências estão registradas |
| Bloqueado | Dependência real impede avanço; bloqueio e responsável registrados |
| Não aplicável | Justificativa documentada e aprovada |

Não usar percentuais subjetivos. Não inferir "validado" a partir de arquivos existentes ou de uma revisão documental.

## 2. Baseline inicial

Este parágrafo registra somente o baseline histórico de pré-produção de 2026-11-25. Ele não descreve o estado atual: a fundação Godot e parte dos sistemas SYS-001 a SYS-007 e SYS-017/SYS-020/SYS-022 foram implementados parcialmente e estão descritos nas linhas atuais da tabela. A coluna Status deve sempre refletir evidência do branch atual, nunca o baseline histórico.

## 3. Sistemas globais

| ID | Sistema / entrega | Status | Evidência / observação |
|---|---|---|---|
| SYS-001 | Projeto Godot e versão fixada | Implementado | `project.godot`, `.godot-version` = 4.7.2. Evidência L2: `--headless --import` sem erros; `tests/test_runner.gd` 0 falhas (Godot 4.7.2 headless, Linux). Não validado em editor gráfico nem Android. Ver [06-godot-project-foundation.md](../technical/06-godot-project-foundation.md) |
| SYS-002 | Configuração Android, paisagem e renderer | Implementado | Orientação 4 (sensor landscape), viewport 960×540 (provisório), GL Compatibility (provisório), preset Android com `screen/immersive_mode=true` (ADR-0003); PR #47 pós-merge main exportou APK 28.461.057 bytes, assinatura v2/v3 válida, artifact `bolt-aventura-android-debug-2636226c4027625649e66c51ff64d7e2e56168a6`, SHA-256 `c3ca03958eecf120f1a9f5f1e4fae3851fb7560bca303c8eb5a930f987b58123`; package ID placeholder, instalação e validação física pendentes |
| SYS-003 | Arquitetura, cenas e recursos compartilhados | Em andamento | Boot, menu, `SceneFlow`, `SaveSystem`, `CampaignProgress`, `Actions`, `SafeAreaMargin`, `BoltTuning`, `PlatformBlock`, `MovingPlatform`, `OneWayPlatform` e HUD. Menu/retomada reconhece W1-L1 e W1-L2 na main após PR #34; demais contratos pendentes |
| SYS-004 | Input abstrato e multitouch | Em andamento | `TouchControls`/`TouchButton` rastreiam ponteiros independentes; `ActionBuffer` limpa edges em pausa/suspensão/perda de foco. PR #39/#42 integradas; PR #43 cobre restauração de pause state após falha. PR #43 CI: 78 testes/484 verificações/0 falhas. Teste físico pendente |
| SYS-005 | BOLT: controller, estados e animação | Em andamento | `BoltPlayer` (GROUNDED/RISING/FALLING/DASHING), vida/dano, knockback, invulnerabilidade e API de cura. Dash preservado. Placeholders e valores provisórios; sem validação física Android |
| SYS-006 | Movimento, salto, All Jump e dash | Em andamento | Corrida, pulo variável, pulo duplo, coyote, buffer, dash aéreo único (`BoltTuning` provisório). Bot headless completa a sandbox. **Feel não avaliado por humano**; semântica de "All Jump" não confirmada em fonte aprovada — não canonizada |
| SYS-007 | Câmera e limites de fase | Em andamento | `Camera2D` nativa com smoothing, drag margins, callback físico e limites W1-L1/W1-L2; PR #44 extrai `configure_camera()` e valida rig/limites (81 testes/508 verificações/0 falhas). Enquadramento, bordas e feel não avaliados visualmente/em aparelho |
| SYS-008 | Combate, dano e armas | Em andamento | `BoltHealth`, `BoltCombat`, `ChronoProjectile`, `BoltHealthPickup` e `CybercorePatrolEnemy`: Pistola Crono, dano/vida do jogador, invulnerabilidade, knockback, cura limitada, coletável de recuperação e flash de impacto. Tríplice Prisma, Laser Nexo, chefes e balanceamento final pendentes. PR #21: 53 testes, 276 verificações, 0 falhas em Godot 4.7.2 |
| SYS-009 | Habilidades e cooldowns | Não iniciado | Sem implementação do jogo |
| SYS-010 | IA e arquétipos de inimigos | Em andamento | `CybercorePatrolEnemy` é um inimigo-base provisório de patrulha e contato em W1-L1. Ainda não é arquétipo canônico; IA avançada, variedade e tuning final pendentes |
| SYS-011 | Chefes e arenas | Não iniciado | Sem implementação do jogo |
| SYS-012 | NPCs, interação, diálogo e flags | Não iniciado | Sem implementação do jogo |
| SYS-013 | Objetivos, colecionáveis e fragmentos | Não iniciado | Sem implementação do jogo |
| SYS-014 | Checkpoints, respawn e progressão | Em andamento | `CampaignProgress` v1 persiste entrada/checkpoint/conclusão; rejeita IDs duplicados (PR #65) e payload vazio/parcial (PR #67); W1-L1→W1-L2 e checkpoint de W1-L2 continuam parciais; 102 testes/1.891 verificações aprovados; campanha completa e validação física pendentes |
| SYS-015 | Save/load, versão e recuperação | Em andamento | `SaveSystem` JSON v1 + `CampaignProgress` v1; PR #59 cobre recuperação de temporário/backup e bloqueio de formatos futuros; PRs #65/#67 endurecem validação do domínio. CI pós-merge: 102 testes/1.891 verificações/0 falhas. Encerramento forçado em Android e QA físico ainda pendentes |
| SYS-016 | Inventário, moedas, melhorias e skins | Não iniciado | Sem implementação do jogo |
| SYS-017 | Menus, HUD, pausa e configurações | Em andamento | Nova Jornada/Continuar; retomada mapeia W1-L1 e W1-L2; HUD de resultado oferece PRÓXIMA FASE; overlay persistente de loading integrado pela PR #41 e lock de input em transição pela PR #42. Configurações completas e validação visual/Android ausentes |
| SYS-018 | Cutscenes, legendas e replay/pulo | Em andamento | Nova Jornada segue abertura/tutorial; Continuar retoma W1-L1 ou W1-L2 conforme o progresso persistido. PR #34 integrada; storyboard/tutorial provisórios, animação final, áudio e replay persistente pendentes |
| SYS-019 | Áudio, música, buses e opções | Não iniciado | Sem implementação do jogo |
| SYS-020 | Loading, transições e gestão de memória | Em andamento | PR #66 valida integração real SceneFlow→LoadingOverlay, incluindo exibição durante a transição e ocultação após sucesso; CI pós-merge 102 testes/1.891 verificações/0 falhas. Cancelamento explícito, preload, descarregamento seletivo e medições de memória/frame time pendentes |
| SYS-021 | Pipeline de assets e proveniência | Não iniciado | Pipeline do jogo a estabelecer |
| SYS-022 | Testes automatizados e regressão | Em andamento | Workflow Godot 4.7.2 executa import + `tests/test_runner.gd`; pós-merge main: 102 testes/1.891 verificações/0 falhas, 20/20 cold boots e mutation test aprovados; Docs e Android Export SUCCESS. Headless não equivale a QA visual ou Android físico |
| SYS-023 | Exportação, instalação e QA Android | Em andamento | CI pós-merge main `45920441894` exportou APK debug de 28.465.153 bytes, assinatura v2/v3 válida, package ID provisório `com.example.boltaventura`, SHA-256 `cf6c96a48012a27d61db83354c777034ffe18c02fee8c2dd8c20e02acc1f0205`; artifact ID 15164521585. Instalação, inicialização, touch, safe area e QA físico ainda não executados |
| SYS-024 | Créditos, encerramento e release candidate | Não iniciado | Sem campanha implementada |

## 4. Rastreador das 42 fases

A matriz define a estrutura planejada: seis fases por mundo; fases 1–5 de progressão/exploração e fase 6 como conclusão local com guardião/fragmento. Os nomes de fases são IDs provisórios, não títulos narrativos finais.

| ID | Mundo | Função planejada | Status inicial | Evidência |
|---|---|---|---|---|
| W1-L1 | Cybercore | Entrada e exploração | Em andamento | Blockout com BOLT, HUD/touch, combate, coletável, checkpoint persistente e objetivo; conclusão direciona W1-L2 após integração da PR #34. Placeholders, arte/áudio finais, playtest humano e QA Android pendentes |
| W1-L2 | Cybercore | Progressão | Em andamento | Blockout integrado pela PR #34 em `cybercore_w1_l2.tscn`, com campo energético cíclico, plataformas, checkpoint e objetivo; CI pré-merge passou, playtest humano/Android pendentes |
| W1-L3 | Cybercore | Progressão | Em andamento (PR #105; blockout provisório) | Cena/controlador e fluxo W1-L2 → W1-L3; regressões de composição, retomada efetiva, checkpoint com save corrompido e conclusão; CI Godot/Docs/Android SUCCESS (130 testes, 2.142 verificações, 0 falhas); playtest humano/Android físico pendentes |
| W1-L4 | Cybercore | Combinação de mecânicas | Não iniciado | Sem cena |
| W1-L5 | Cybercore | Domínio e preparação | Não iniciado | Sem cena |
| W1-L6 | Cybercore | Guardião Tecnológico / Origem | Não iniciado | Sem cena |
| W2-L1 | Egito Antigo Futurista | Entrada e exploração | Não iniciado | Sem cena |
| W2-L2 | Egito Antigo Futurista | Progressão | Não iniciado | Sem cena |
| W2-L3 | Egito Antigo Futurista | Progressão | Não iniciado | Sem cena |
| W2-L4 | Egito Antigo Futurista | Combinação de mecânicas | Não iniciado | Sem cena |
| W2-L5 | Egito Antigo Futurista | Domínio e preparação | Não iniciado | Sem cena |
| W2-L6 | Egito Antigo Futurista | Guardião Ancestral das Pirâmides / Memória | Não iniciado | Sem cena |
| W3-L1 | Speakeasy Aesthetic | Entrada e exploração | Não iniciado | Sem cena |
| W3-L2 | Speakeasy Aesthetic | Progressão | Não iniciado | Sem cena |
| W3-L3 | Speakeasy Aesthetic | Progressão | Não iniciado | Sem cena |
| W3-L4 | Speakeasy Aesthetic | Combinação de mecânicas | Não iniciado | Sem cena |
| W3-L5 | Speakeasy Aesthetic | Domínio e preparação | Não iniciado | Sem cena |
| W3-L6 | Speakeasy Aesthetic | Mestre das Sombras / Verdade | Não iniciado | Sem cena |
| W4-L1 | Dark Fantasy | Entrada e exploração | Não iniciado | Sem cena |
| W4-L2 | Dark Fantasy | Progressão | Não iniciado | Sem cena |
| W4-L3 | Dark Fantasy | Progressão | Não iniciado | Sem cena |
| W4-L4 | Dark Fantasy | Combinação de mecânicas | Não iniciado | Sem cena |
| W4-L5 | Dark Fantasy | Domínio e preparação | Não iniciado | Sem cena |
| W4-L6 | Dark Fantasy | Rei Esquecido / Sombra | Não iniciado | Sem cena |
| W5-L1 | Pôr do Sol em Cidade Medieval | Entrada e exploração | Não iniciado | Sem cena |
| W5-L2 | Pôr do Sol em Cidade Medieval | Progressão | Não iniciado | Sem cena |
| W5-L3 | Pôr do Sol em Cidade Medieval | Progressão | Não iniciado | Sem cena |
| W5-L4 | Pôr do Sol em Cidade Medieval | Combinação de mecânicas | Não iniciado | Sem cena |
| W5-L5 | Pôr do Sol em Cidade Medieval | Domínio e preparação | Não iniciado | Sem cena |
| W5-L6 | Pôr do Sol em Cidade Medieval | Guardião da Coroa / Luz | Não iniciado | Sem cena |
| W6-L1 | Vaporwave / Las Vegas | Entrada e exploração | Não iniciado | Sem cena |
| W6-L2 | Vaporwave / Las Vegas | Progressão | Não iniciado | Sem cena |
| W6-L3 | Vaporwave / Las Vegas | Progressão | Não iniciado | Sem cena |
| W6-L4 | Vaporwave / Las Vegas | Combinação de mecânicas | Não iniciado | Sem cena |
| W6-L5 | Vaporwave / Las Vegas | Domínio e preparação | Não iniciado | Sem cena |
| W6-L6 | Vaporwave / Las Vegas | Ilusionista Supremo / Ilusão | Não iniciado | Sem cena |
| W7-L1 | Natal / Nova York Futurista | Entrada e exploração | Não iniciado | Sem cena |
| W7-L2 | Natal / Nova York Futurista | Progressão | Não iniciado | Sem cena |
| W7-L3 | Natal / Nova York Futurista | Progressão | Não iniciado | Sem cena |
| W7-L4 | Natal / Nova York Futurista | Combinação de mecânicas | Não iniciado | Sem cena |
| W7-L5 | Natal / Nova York Futurista | Domínio e preparação | Não iniciado | Sem cena |
| W7-L6 | Natal / Nova York Futurista | Guardião do Inverno / Equilíbrio | Não iniciado | Sem cena |

## 5. Definition of Done por fase

Uma fase só muda para **Implementado** quando cena, layout jogável, objetivo, rota principal, inimigos/perigos, checkpoints/recompensas previstos, transições e integração de progressão existirem.

Só muda para **Validado** quando inicia e termina corretamente; não possui softlock na rota principal; checkpoint/respawn e save/load preservam estado; encontros e chefe (quando aplicável) são vencíveis e legíveis; controles touch funcionam; performance foi medida conforme o gate e o aparelho disponível; testes e bugs restantes estão registrados.

## 6. Como atualizar

- Alterar status somente com evidência do branch/commit atual.
- Em "Evidência", incluir caminho de cena/script/dados, teste e commit ou referência do relatório.
- Não marcar fase como implementada apenas porque existe uma cena vazia.
- Não usar "80%" ou "quase pronta"; registrar critérios que faltam.
- Se um mundo ou sistema for dividido em subtarefas, criar IDs filhos sem apagar o ID pai.
- Sincronizar este arquivo com stage-status.md, CONTINUITY.md e QA.


## 5. Nota de reconciliação de escopo — auditoria 2026-11-26

A auditoria estática confirmou que Dash está implementado e foi aprovado pelo usuário em decisão canônica registrada em `docs/production/ADR-001-DASH.md`; o `MASTER_DIRECTIVE.md` foi reconciliado pela PR #40. A PR #1 permanece aberta e não integrada, e não deve ser mesclada automaticamente. Não remover Dash. Estado e evidências completas: [auditoria de polimento](repository-polish-audit-2026-11-26.md).


## Entrada da campanha — branch `feat/campaign-opening-tutorial`

- Menu principal → storyboard funcional de abertura → tutorial guiado por robô mensageiro provisório → blockout W1-L1 Cybercore.
- A abertura usa fatos do canon aprovado, mas ainda não é cinemática final animada.
- Tutorial introduz movimento, salto e Dash com o player/HUD/touch existentes. Textos instrucionais são provisórios e não definem a personalidade do mensageiro.
- W1-L1 permanece Em andamento; inimigos, combate, assets/áudio finais, save/load e QA Android continuam pendentes.
- Teste de runtime novo: `tests/unit/test_campaign_entry.gd`; verifica storyboard, progressão de etapas do tutorial e contratos de W1-L1; PR #15 integrada em `783c1d2`; Godot CI #56 e Docs CI #175 SUCCESS (44 testes, 205 verificações, 0 falhas). CI pós-merge #57/#176 em execução.


## Combate básico — branch `feat/chrono-pistol-combat-core`

- `BoltHealth`: vida reutilizável com redução limitada a zero e sinal de esgotamento.
- `BoltCombat`: consome ATTACK pelo `ActionBuffer` e instancia `ChronoProjectile` da Pistola Crono.
- Botão touch TIRO adicionado ao HUD; ação ATTACK passa a ser bufferizada como salto/dash.
- `BoltTrainingTarget` é alvo estático de treino, não um arquétipo de inimigo da campanha.
- Tutorial agora ensina mover → saltar → Dash → acertar o alvo com TIRO antes de liberar Cybercore.
- Cadência, velocidade, dano e alcance são parâmetros de protótipo; não representam balanceamento aprovado. Tríplice Prisma, Laser Nexo, seleção de armas, IA inimiga e dano/vida de BOLT permanecem pendentes.
- Testes novos: `test_combat_core.gd`, regressão de buffer ATTACK e extensão de `test_campaign_entry.gd`; PR #17 integrada em `33fe452`; Godot CI #61 e Docs CI #182 SUCCESS (47 testes, 231 verificações, 0 falhas). CI pós-merge #62/#183 em execução.


## Pós-merge PR #21 — recuperação e feedback (2026-11-26)

- Main HEAD: `b2e66d9638d367cce29b266d75f230cb16ed1763`.
- `BoltHealth.restore(amount)` limita a cura à vida máxima e não restaura uma vida já esgotada.
- `BoltPlayer.heal(amount)` bloqueia cura para jogador derrotado ou sem necessidade de cura.
- `BoltHealthPickup` é consumido apenas após recuperação válida; colocado em W1-L1 como protótipo de gameplay.
- `CybercorePatrolEnemy` emite feedback visual temporário ao receber dano e restaura a cor-base no tick fixo.
- Godot CI run `45849915250` SUCCESS: Godot 4.7.2, 53 testes, 276 verificações, 0 falhas. Uma execução anterior falhou e foi corrigida antes do merge.
- Sem exportação APK, instalação, emulador, aparelho físico ou medições de desempenho.


## Correção de integração W1-L1 — branch `fix/w1-l1-layout-checkpoint-integration`

- Inimigo-base em `scenes/campaign/cybercore_w1_l1.tscn`: posição alinhada ao piso intermediário e patrulha limitada à plataforma.
- Área `Goal`: altura corrigida para cruzar a área de colisão do jogador sobre o piso final.
- `tests/unit/test_campaign_entry.gd`: cobertura de posição do inimigo/objetivo e fluxo checkpoint → dano → queda/respawn.
- A primeira execução Godot CI (`45851338093`) encontrou uma asserção excessivamente rígida: o inimigo já havia avançado no primeiro tick. Corrigida para verificar o intervalo de patrulha; nova CI pendente.
- Status W1-L1 permanece **Em andamento**. Não houve playtest humano nem validação Android.


## W1-L1 — feedback de progressão e gatilhos de integração (branch `feat/w1-l1-progression-feedback`)

- `Hud.show_progress_notification(message)`: feedback temporizado via Timer one-shot; não adiciona processamento por frame.
- `CybercoreW1L1`: conecta `BoltHealthPickup.collected` e apresenta mensagens de checkpoint/recuperação.
- `tests/unit/test_campaign_entry.gd`: exercita os eventos por sobreposição física real para checkpoint, kill zone, pickup e Goal; verifica vida restaurada e overlay de conclusão.
- A geometria não foi alterada: revisão confirmou que `PlatformBlock` interpreta `position` como canto superior esquerdo e o Goal está dentro do EndFloor. O teste protege essa relação.
- Status W1-L1 continua **Em andamento**; ainda faltam playtest humano, arte/áudio finais, save/load de campanha e QA Android.

- Checkpoint da W1-L1 agora em x=980; teste verifica folga entre o ponto de respawn e a área de contato do inimigo usando dimensões das CollisionShape2D.


## W1-L1 — integração do primeiro disparo no encontro real (branch `test/w1-l1-live-combat-encounter`)

- Novo teste em `tests/unit/test_campaign_entry.gd`: posiciona BOLT no piso do encontro, envia o evento lógico ATTACK pelo `Input.parse_input_event`, deixa o `ActionBuffer` e `BoltCombat` processarem o disparo e aguarda o sinal `CybercorePatrolEnemy.hit_received`.
- Verifica que o projétil real da Pistola Crono reduz a vida do inimigo real instanciado em W1-L1.
- Não altera dano, cadência, velocidade, tuning, IA ou comportamento de combate; apenas eleva a cobertura de integração do contrato já implementado.
- CI desta branch pendente. W1-L1 permanece **Em andamento** até critérios de fase, playtest e QA Android serem atendidos.


## W1-L1 — derrota e retry (branch `test/w1-l1-defeat-retry-flow`)

- Novo teste `test_campaign_defeat_exposes_retry_for_w1_l1`: aplica dano letal ao player real da cena, verifica overlay/título de derrota, conexão do botão `JOGAR DE NOVO` e destino de reinício para a própria W1-L1.
- Não altera política de vidas, checkpoint, respawn, dano, invulnerabilidade ou fluxo de cena; valida o contrato já implementado.
- CI Godot 4.7.2 e Docs desta branch pendentes.


## Pós-merge PR #26 — derrota e retry W1-L1

- Main HEAD: `3428851c774f989d3522da1ed0430e9d39f7a680`.
- `test_campaign_defeat_exposes_retry_for_w1_l1`: dano letal no player da cena, overlay/título de derrota, conexão do botão `JOGAR DE NOVO` e destino de reinício W1-L1.
- Godot CI pré-merge `45855625278` SUCCESS: 54 testes, 304 verificações, 0 falhas. Docs CI pré-merge `45855625442` SUCCESS.
- CI pós-merge main Godot `45855795164` SUCCESS: 54 testes, 304 verificações, 0 falhas; Docs `45855795173` SUCCESS.
- W1-L1 segue **Em andamento**; critérios pendentes incluem persistência de campanha/save-load, conteúdo final, playtest e QA Android.


## SYS-015 — armazenamento versionado (branch `feat/versioned-save-storage-foundation`)

- `scripts/core/save_system.gd`, autoload `SaveSystem`; arquivo principal `user://bolt_save.json`, temporário e backup.
- Envelope `format_version=1`, `payload` Dictionary JSON-safe e checksum SHA-256. Tipos runtime (Node/Resource) e chaves que não sejam String são rejeitados.
- Escrita com temporário e backup; leitura tenta backup após principal ausente/inválido. Versão desconhecida falha fechada. API síncrona deve ser chamada em marcos discretos, nunca por frame.
- `tests/unit/test_save_system.gd`: round-trip/sobrescrita/delete, backup recovery, versão futura e payload não serializável; CI pendente.
- Não há modelo de dados de campanha, migração de versão, autosave ou integração com `BoltCheckpoint`. `SYS-014` e W1-L1 permanecem Em andamento.


## Integração CampaignProgress — branch `feat/w1-l1-persistent-checkpoint-progress`

- Autoload `CampaignProgress` separado do `SaveSystem`; schema de domínio v1 dentro da chave `campaign_progress` do payload raiz.
- Persiste `campaign_id=main`, `current_level_id`, `active_checkpoint_id` e `completed_level_ids` com IDs estáveis.
- W1-L1 grava no evento de checkpoint, restaura indicador/respawn na reentrada e marca conclusão ao alcançar o objetivo; conclusão limpa o checkpoint ativo e não inventa transição para W1-L2.
- ADR-0004 e docs técnicos `08-campaign-progress.md` formalizam o contrato. Testes de serviço e integração adicionados; CI pendente.
- SYS-014/SYS-015 continuam **Em andamento** até validação Android, migrações e integração das demais fases.


## Pós-merge PR #29 — CampaignProgress em W1-L1

- Main HEAD: `44d9e0fcda68200579506b909c8920d4692cdc84`.
- Godot CI pré-merge `45859492456` SUCCESS: 62 testes, 369 verificações, 0 falhas; Docs CI `45859492355` SUCCESS.
- `SYS-014`: checkpoint de W1-L1 agora persiste e restaura em reentrada; demais níveis e sandbox continuam sem integração.
- `SYS-015`: SaveSystem v1 + CampaignProgress v1 implementados parcialmente; migrações futuras e outros domínios pendentes.
- W1-L1 segue **Em andamento**: falta conteúdo final, transição real para W1-L2, playtest humano e QA Android.


## Correção transversal de feedback — W1-L2 checkpoint (2026-11-26)

- `SYS-014` / W1-L2: corrigido na branch `fix/w1-l2-checkpoint-feedback` o caminho em que a notificação visual só aparecia quando o salvamento falhava.
- O caminho normal agora também deve informar `CHECKPOINT ATIVADO`; regressão verifica visibilidade e texto no HUD.
- **Estado:** implementado na branch, aguardando Godot CI e Docs CI. Não classificar como validado nem integrado até os checks e o merge serem confirmados.
- A correção não altera a persistência nem o comportamento do checkpoint.


## SYS-022 — regressão de contato físico do coletável (2026-11-26)

- Base: main após PR #36, commit `afea046b6a481d48299641c9d8e529f6288d5256`.
- Achado: o teste anterior de `BoltHealthPickup` invocava `_on_body_entered` diretamente; não exercitava a colisão real entre o player e a `Area2D`.
- Branch `test/health-pickup-physical-contact`: acrescentado teste de sobreposição física, cura, emissão única de `collected` e consumo do coletável.
- O workflow Godot passa a procurar também o erro de mutação de estado físico bloqueada durante sinais/flush de queries.
- **Estado:** PR #37 integrada em `39b6db8298542c5057c06f509b20d250a888e289`; Godot e Docs CI pré/pós-merge SUCCESS. A cobertura física isolada complementa o teste de integração já existente em `test_campaign_entry.gd`.
- Não altera cura, valores de gameplay, colisões, persistência ou canon.


## SYS-024 — pipeline de exportação Android debug (2026-11-26)

- Base: main após PR #37, commit `39b6db8298542c5057c06f509b20d250a888e289`.
- Preset existente: `Android (debug/teste)`, arm64-v8a, landscape e modo imersivo; package ID `com.example.boltaventura` permanece placeholder.
- Branch `ci/android-debug-export`: workflow baixa Godot e templates pareados, instala JDK 17/Android SDK, gera chave de debug efêmera, roda importação/testes, exporta APK, verifica assinatura/package ID/hash e publica artifact temporário.
- Nenhuma chave de release, segredo, package ID definitivo ou permissão nova foi introduzida.
- **Estado:** PR #38 integrada em `d08a2b203e525ccc98a4a0e45d1532b41e674fc5`; export Android debug SUCCESS no run `45879045098`, assinatura v2/v3 verificada e artifact publicado. Instalação e validação Android física pendentes.
- Mesmo após export, instalação, cold start, touch, safe area, lifecycle e performance Android físico permanecem pendentes.


## SYS-004 — limpeza do ActionBuffer no ciclo de vida Android (2026-11-26)

- Base: main após PR #38, commit `d08a2b203e525ccc98a4a0e45d1532b41e674fc5`.
- Achado: a liberação de ações físicas em perda de foco não garantia, por si só, a remoção dos edges ainda armazenados no `ActionBuffer`.
- PR #39 integrada por squash em `50c9bfdd997edf0cb5cb7cfb22d246bd4d0beca2`: limpeza em notificações de pausa, suspensão e perda de foco; regressões de JUMP e DASH passaram.
- A janela de buffer, a física, os valores de movimento e o Dash não foram alterados.
- Plano: `docs/production/plans/2026-11-26-action-buffer-lifecycle-clear.md`.
- **Estado:** integrada e validada em CI headless — 72 testes/451 verificações/0 falhas. Notificações simuladas em headless não substituem teste de background/foreground em Android físico.


## Pós-merge PR #39 — ActionBuffer lifecycle

- Main merge: `50c9bfdd997edf0cb5cb7cfb22d246bd4d0beca2`.
- `ActionBuffer` limpa edges pendentes em pausa, suspensão e perda de foco.
- Godot CI `45881320136`: 72 testes / 451 verificações / 0 falhas.
- Docs CI `45881320133`: SUCCESS.
- Android Debug Export `45881252046`: SUCCESS; artifact, assinatura, package ID e SHA-256 documentados em `CI_AND_VALIDATION_PIPELINE.md`.
- A lógica foi testada por notificações simuladas/headless; teste real de background/foreground e multitouch continua pendente em Android físico.


## SYS-020 — overlay persistente de carregamento (2026-11-26)

- Base: main após PR #40, commit `85412c3bdd5c6eefd27f25bf2a56af4b38fcdfed`.
- `SceneFlow` já fazia carregamento threaded; não existia UI persistente conectada aos sinais de transição.
- Branch `feat/scene-loading-overlay`: autoload `LoadingOverlay` e cena `scenes/ui/loading_overlay.tscn`; mostra texto sem porcentagem quando o engine não reporta progresso e barra somente quando há valor real.
- O overlay é ocultado em sucesso e falha. `SceneFlow` usa `PROCESS_MODE_ALWAYS` para concluir transições mesmo com a árvore pausada.
- Testes adicionados: autoload no project config, estado inicial, progresso real, conclusão, falha e processamento durante pausa.
- Plano: `docs/production/plans/2026-11-26-scene-loading-overlay.md`.
- **Estado:** aguardando CI; não há validação visual ou Android físico.


## SYS-020 — bloqueio integral de input durante carregamento (2026-11-26)

- Base: main após PR #41, commit `66b3c0e060762ebe1f3c4b6af84c84a79f0cd781`.
- Revisão da PR #41 identificou que `Control.MOUSE_FILTER_STOP` captura input GUI/touch, mas não bloqueia ações de teclado no InputMap.
- Branch `fix/scene-flow-input-lock`: SceneFlow pausa a SceneTree ao aceitar a transição, continua processando em `PROCESS_MODE_ALWAYS`, retoma após `scene_changed` e restaura a pausa anterior em falha; HUD oculta/libera TouchControls e ignora pause durante transição.
- Regressões: pausa/retomada da SceneTree na troca real; touch liberado/oculto e restaurado quando a transição falha.
- Plano: `docs/production/plans/2026-11-26-scene-flow-input-lock.md`.
- **Estado:** aguardando CI; teste Android físico pendente.


## SYS-007 — contratos da câmera 2D (2026-11-26)

- Base: main após PR #43, commit `22923228d2a58c0ee6d75b581d5a16aa70e1a7ef`.
- Implementação existente: Camera2D nativa, smoothing speed 10, drag margins horizontal/vertical, `limit_smoothed` e callback físico; W1-L1 bounds `(0,-360)-(2200,260)`, W1-L2 `(0,-360)-(1900,260)`.
- Branch `test/camera-contracts`: extração da aplicação de limites para `configure_camera()` e testes de propriedades do rig e limites por fase.
- Plano: `docs/production/plans/2026-11-26-camera-contracts.md`.
- **Estado:** aguardando CI. Headless valida propriedades, não o enquadramento visual ou o comportamento em hardware.


| SYS-025 | Plataformas móveis e transporte de personagem | Implementado (componente) | PR #45 integrou `MovingPlatform` (`AnimatableBody2D`, sync_to_physics, ping-pong, espera em endpoints). CI pós-merge Godot 87 testes/548 verificações/0 falhas, Docs e Android Export SUCCESS. Sem integração em fase; playtest Android pendente |

## SYS-025 — plataforma móvel reutilizável (2026-11-26)

- Base: main após PR #44, commit `88b753f3b28d6591642a044b76d2d1ec21ad0d73`.
- Motivação: plataformas móveis aparecem no sistema de gameplay e no blueprint de W1-L3; nenhuma implementação reutilizável existia.
- Abordagem: `AnimatableBody2D` com `sync_to_physics`, movimento ping-pong determinístico e transporte nativo de CharacterBody2D.
- Não adicionar ao W1-L1/W1-L2 até validar comportamento e obter decisão de level design para fase apropriada.
- **Estado:** em desenvolvimento.


| SYS-026 | Plataformas unidirecionais | Integrado (componente) | PR #46 integrada em `8ecfe0aa11eb911745bbe5e8e1b2211c03010702`; CI pós-merge Godot 87 testes/548 verificações/0 falhas, Docs e Android Export SUCCESS. Sem integração em fase/playtest Android |


## SYS-025 — resultado da plataforma móvel (2026-11-26)

- PR #45 integrada por squash em `b24c8624a8ed64816d0131070f440a47f525ba47`.
- Godot CI pré-merge `45886680875` e pós-merge `45886997248`: 85 testes/533 verificações/0 falhas.
- Docs CI pós-merge `45886997138` SUCCESS.
- Android Debug Export pós-merge `45886997220` SUCCESS; artifact e hash registrados em `CI_AND_VALIDATION_PIPELINE.md`.
- Transporte do BOLT por AnimatableBody2D confirmado headless. Não integrado em fase; dimensões/percurso continuam provisórios.


## SYS-026 — plataforma unidirecional (2026-11-26)

- Base: main após PR #45, commit `b24c8624a8ed64816d0131070f440a47f525ba47`.
- Implementação: `OneWayPlatform` reutiliza `PlatformBlock` e configura o sentido de colisão no `CollisionShape2D`; não altera o controller do player.
- Testes: passagem de baixo para cima e aterrissagem de cima para baixo.
- Plano: `docs/production/plans/2026-11-26-one-way-platform.md`.
- **Estado:** PR #46 integrada por squash em `8ecfe0aa11eb911745bbe5e8e1b2211c03010702`. Godot CI pré-merge `45887805114`: 87 testes/548 verificações/0 falhas; Docs `45887805097` SUCCESS; Android Debug Export `45887805269` SUCCESS. Workflow runs pós-merge consultados sem execuções. Sem integração em fase, playtest visual ou Android físico.
\n\n## Snapshot pós-PR #47/#48 — 2026-11-26\n\n- PR #47 corrigiu a inicialização de `TimedEnergyGate` quando `initial_active=false`; Godot pós-merge 88 testes/553 verificações/0 falhas, Docs e Android export SUCCESS.\n- PR #48 integrou a matriz operacional das 26 etapas; Docs CI pós-merge `45895074739` SUCCESS.\n- `SYS-025` e `SYS-026` continuam componentes reutilizáveis implementados, ainda sem inserção em fase aprovada.\n- `SYS-023` permanece Em andamento: exportação debug automatizada comprovada, mas package ID é placeholder e não há instalação/QA em aparelho.\n\n\n## Snapshot documental após PR #49 — 2026-11-26\n\n- Main HEAD `d03cd744b2354bd9711894eab431dbc6912ca9d3`; PR #49 reconciliou snapshots, prioridade técnica e referências canônicas.\n- A matriz de 26 etapas foi integrada pela PR #48. O registro GAP-001…GAP-022 está em elaboração na branch `docs/requirements-gap-register`.\n- Etapa 01: auditoria estática concluída. Etapa 02: em desenvolvimento; revisão de requisitos, decisões/owners e critérios P0 do Gate 1 pendentes.\n\n\n## Atualização de planejamento — Etapas 01–03\n\n- Etapa 01 concluída como auditoria estática, conforme `repository-audit-2026-11-26.md`.\n- Etapa 02 concluída: matriz de 26 etapas, 22 GAPs classificados, 11 conflitos documentais reconciliados, owners/dependências e critérios P0 registrados.\n- Etapa 03 em desenvolvimento: mapa de arquitetura atual em `technical/09-current-architecture-map.md`; ainda falta revisar grafo de dependências, sinais e lifecycle em profundidade.\n\n\n## Atualização arquitetural — PR #51\n\n- Mapa de runtime integrado em `technical/09-current-architecture-map.md`; documenta autoloads, ownership, fluxo de boot, player/combat, campanha, plataformas e lacunas.\n- Acoplamento de tipo BoltPlayer↔BoltCombat identificado; mantido por enquanto como composição local, sem refatoração estética.\n- Etapa 03 segue em desenvolvimento até concluir revisão do grafo, sinais e lifecycle.\n\n\n## Atualização — Etapa 03 concluída / Etapa 04 iniciada\n\n- Etapa 03: mapa arquitetural estático integrado; quatro autoloads e fluxos documentados; nenhum ciclo entre serviços/autoloads; acoplamento de tipo local BoltPlayer↔BoltCombat registrado como exceção consciente.\n- Etapa 04: próxima auditoria técnica de Boot, SceneFlow, SaveSystem, CampaignProgress e LoadingOverlay, incluindo erros, concorrência, pause/lifecycle, backup e progressão.\n

## SYS-015 — recuperação de temporário e proteção de versão futura

- Branch: `fix/save-system-temp-recovery-2026-11-26`, base `54fd48e5f49fba877740265aafa0d8f649c2b1e9`.
- `load_payload()` passa a tentar `.tmp` completo após principal ausente/inválido e antes do backup; promove o temporário validado ao principal.
- `save_payload()` verifica principal, temporário e backup antes de qualquer limpeza/rotação e recusa escrita se encontrar versão não suportada. `load_payload()` também evita downgrade silencioso quando qualquer slot (principal, temporário ou backup) é de versão não suportada.
- `CampaignProgress` aceita os estados de recuperação do armazenamento (`recovered_temp`, `recovered_temp_unpromoted:*`) sem tratar erro de schema como recuperação válida.
- Testes novos cobrem temporário interrompido, preservação dos três slots de formato futuro e continuidade do checkpoint de campanha após recuperação.
- Godot Validation `45913709017`: SUCCESS — 95 testes/652 verificações/0 falhas; Docs Validation `45913709173`: SUCCESS.
- Android Debug Export `45913709027`: SUCCESS; APK 28.465.153 bytes, SHA-256 `2f9ae799db84dbcf648566c8953c5fede9bcb91800417edb9586005092ad358f`, assinatura v2/v3 válida; package ID provisório `com.example.boltaventura`; artifact registrado no stage-status.
- **Estado:** implementação validada em CI headless e exportação debug; PR #59 aberta, sem merge. Não altera schema v1, API pública, CampaignProgress, IDs de fase/checkpoint ou payload de domínio. Sem instalação Android física.


## Etapa 12 — contrato de transições de estado do jogador (2026-11-27)

- PR #91 aberta: teste headless do sinal `BoltPlayer.state_changed` durante salto e aterrissagem.
- Exige exatamente `RISING → FALLING → GROUNDED`, sem duplicação; runtime, física e assets não foram alterados.
- CI no commit `0019ac9b0ac1bf813c4bcc874d9017fa69bf0295`: Godot run `46027916866` SUCCESS; Docs `46027916827` SUCCESS; Android Debug Export `46027916828` SUCCESS.
- **Estado:** regressão automatizada aprovada em CI; PR #91 aberta e não integrada. Etapa 12 continua EM ANDAMENTO, sem validação visual ou Android físico.


## Etapa 14 — pacote integrado de contratos de respawn, checkpoint e derrota (27/11/2026)

- Branch de integração: `integration/stage14-respawn-checkpoint-defeat-contracts-2026-11-27`; reúne as unidades anteriormente propostas nas PRs #93, #94, #95 e #96, integradas por squash na PR #97 em `63bbc92d1223d922021f3f209f469d29b4899285`.
- `tests/unit/test_player_respawn_movement_contract.gd`: quatro regressões para interrupção/retomada de Dash terrestre e aéreo, orçamento de salto aéreo e descarte de edges antigos no `ActionBuffer`.
- `tests/unit/test_stage14_player_defeat_feedback_contract.gd`: integração de vida esgotada até o estado terminal da W1-L1, emissão única de `defeated`, HUD, controles touch, pausa e retry.
- `tests/unit/test_stage14_w1_l1_killzone_recovery_contract.gd`: ativação física, persistência e retorno à posição do checkpoint pela KillZone, com exatamente um respawn.
- `tests/unit/test_stage14_w1_l1_checkpoint_persistence_failure_contract.gd`: domínio de campanha incompatível (schema 999), preservação dos dados desconhecidos e fallback de checkpoint local durante a sessão.
- A cobertura de reentrada bem-sucedida já existente em `test_w1_l1_restores_persisted_checkpoint_on_scene_reentry` foi preservada; não duplicada.
- Quatro planos técnicos correspondentes em `docs/production/plans/2026-11-27-stage14-*.md`.
- Ajuste único em `.github/workflows/android-debug-export.yml`: remove instalação redundante de `cmdline-tools;latest`, já preparada pelo setup do SDK.
- Sem alteração de runtime, cenas, colisões, tuning, física, Dash, InputMap, ActionBuffer, schema v1, IDs persistentes, progressão, canon ou assets.
- **Estado:** PR #97 integrada por squash em `63bbc92d1223d922021f3f209f469d29b4899285`; quatro contratos e ajuste de workflow estão em `main`. Etapa 14 permanece EM ANDAMENTO; W1-L1 continua blockout provisório.
- CI no HEAD final pré-merge `781db1d9edff479b79163eab6746929d0c3c8bbc`: Godot Validation `46046351715`, Documentation Validation `46046351848` e Android Debug Export `46046351864` — **todos SUCCESS**.
- Godot 4.7.2: **115 testes / 2.015 verificações / 0 falhas**; 20/20 cold boots e mutation check do prewarm aprovados.
- Android Debug Export repetiu a suíte: **115 testes / 2.015 verificações / 0 falhas**. APK **28.469.428 bytes**, package ID placeholder `com.example.boltaventura`, SHA-256 `47141db58ac0e11247727e1c3c5822092afd3807d6b80d1e71e20b7a4de1ed98`; assinatura v2/v3 verificada.
- Artifact ID `15222507024`; ZIP SHA-256 `eff4379737417cbda1b9e73dfb26475dc09ab3a93f029bb1391ee1ffa0e8311f`; [artefato Android Debug](https://github.com/jyanzy19-yml/new-bolt-aventura/actions/runs/46046351864/artifacts/15222507024).
- Evidência L2/CI somente: APK não foi instalado nem executado em Android físico; touch, safe areas/barras, FPS, frame pacing, memória, temperatura e lifecycle OEM continuam sem validação.


## Etapa 14 — integração de saúde, checkpoints e recuperação do combate (27/11/2026)

- Branch: `integration/stage14-health-checkpoint-respawn-2026-11-27`; consolida o conteúdo das PRs #78, #79, #82 e #85, todas baseadas no mesmo commit ancestral `71463b5a1f27d7499943858ac86392a3933c58f2`.
- Runtime: `BoltCombat.reset_for_respawn()` limpa somente o cooldown transitório e `BoltPlayer.respawn()` passa a usar esse contrato explícito.
- Regressões: reset de cooldown/ataque pendente; restauração idempotente do checkpoint; reentrada e fallback local W1-L2; eventos de `BoltHealth`; callback duplicado do `BoltHealthPickup`.
- W1-L1 reentrada/fallback e derrota/KillZone continuam cobertos pela PR #97 já integrada; esta unidade complementa com W1-L2 e lifecycle de componentes.
- Plano: `docs/production/plans/2026-11-27-stage14-health-checkpoint-respawn-integration.md`.
- Nenhum valor de tuning, Dash, InputMap, schema de save, ID persistente, progressão, canon, geometria, arte ou asset é alterado.
- **Estado:** PR #99 integrada por squash em `f3be8395352847ee0527dd9bc07ac32cc2867f05`; PRs de origem #78, #79, #82 e #85 encerradas como supersedidas. Etapa 14 permanece EM ANDAMENTO.
- CI no HEAD de implementação `12d741c3ce1a17d00f8227ecbe9dfefc3d417e29`: Godot Validation `46047470577`, Documentation Validation `46047470585` e Android Debug Export `46047470530` — **todos SUCCESS**.
- Godot 4.7.2: **122 testes / 2.074 verificações / 0 falhas**; 20/20 cold boots e mutation check do prewarm aprovados.
- Android Debug Export repetiu a suíte: **122 testes / 2.074 verificações / 0 falhas**. APK **28.469.428 bytes**, package ID placeholder `com.example.boltaventura`, SHA-256 `4ec82202e1286f6e9b1379a20d3fadc648cf0eec5fd56374617e909a247e5e77`; assinatura v2/v3 verificada.
- Artifact ID `15222278861`; ZIP SHA-256 `fbaaf44d95c55f9a7c6b6873fff5cb46a83b50b5f9a6cde32bcb9f1f72e8d31d`; [artefato Android Debug](https://github.com/jyanzy19-yml/new-bolt-aventura/actions/runs/46047470530/artifacts/15222278861).
- Evidência L2/CI somente; APK não foi instalado nem executado em Android físico. Touch, safe areas/barras, FPS, frame pacing, memória, temperatura e lifecycle OEM continuam pendentes.


## Etapa 15 — integração de lifecycle de inimigos e projéteis (27/11/2026)

- Branch: `integration/stage15-enemy-projectile-lifecycle-2026-11-27`; consolida PRs #80 e #81, baseadas no ancestral `71463b5a1f27d7499943858ac86392a3933c58f2`.
- `CybercorePatrolEnemy`: callback de contato tardio após derrota é ignorado quando `_active` já terminou; último passo de patrulha é limitado ao endpoint declarado para evitar overshoot.
- `ChronoProjectile`: estado terminal `_spent` impede impacto duplicado e colisão tardia após expiração, antes da remoção deferred.
- Testes: `test_enemy_lifecycle.gd` cobre contato pós-derrota e limites de patrulha; `test_chrono_projectile.gd` cobre impacto único e expiração.
- `docs/technical/05-system-contracts.md` amplia os contratos e delimita claramente o que continua não implementado (percepção, navegação por plataformas, telegraphs, pooling e arquétipos adicionais).
- Plano: `docs/production/plans/2026-11-27-stage15-enemy-projectile-lifecycle-integration.md`.
- Sem alteração de dano, velocidade configurada, distância de patrulha, cooldown, duração, Dash, InputMap, save, IDs, campanha, canon, arte ou assets.
- **Estado:** PR #101 integrada por squash em `5a5a09d79dae55fd194fcfee7422c740bfda87d2`; PRs de origem #80 e #81 encerradas como supersedidas. Etapa 15 permanece EM ANDAMENTO e inimigo-base continua provisório.
- CI no HEAD de implementação `e360d88c1b7e120c02132a0ade04bbd6be86f76c`: Godot Validation `46048527182`, Documentation Validation `46048527246` e Android Debug Export `46048527207` — **todos SUCCESS**.
- Godot 4.7.2: **126 testes / 2.093 verificações / 0 falhas**; 20/20 cold boots e mutation check do prewarm aprovados.
- Android Debug Export repetiu a suíte: **126 testes / 2.093 verificações / 0 falhas**. APK **28.469.428 bytes**, package ID placeholder `com.example.boltaventura`, SHA-256 `2601a0baa6451735bd1e2749a5e22f5a87692ed262e9c4093e64754f890f56d2`; assinatura v2/v3 verificada.
- Artifact ID `15222219353`; ZIP SHA-256 `a88baa791a8ac06d6e3f5af5fb9a093b08064215984696a33125a5d4909c8fb2`; [artefato Android Debug](https://github.com/jyanzy19-yml/new-bolt-aventura/actions/runs/46048527207/artifacts/15222219353).
- Evidência L2/CI somente; APK não foi instalado nem executado em Android físico. Percepção, navegação por plataformas, telegraphs, pooling, FPS, memória, temperatura e playtest permanecem fora do escopo validado.


## Etapa 13 — regressão de plataforma unidirecional (27/11/2026)

- Branch de implementação `test/stage13-one-way-platform-physics-integration-2026-11-27`; PR #103 integrada por squash em `8d55fa26c23bde2a2e362648d8befab304cac2a4`; PR #83 encerrada como supersedida.
- Amplia `tests/unit/test_one_way_platform.gd`: verifica geometria retangular, dimensões/posição da CollisionShape2D, direção de bloqueio e margem; simula BOLT apoiado em piso sólido, salto através da plataforma e aterrissagem na face superior usando InputMap/ActionBuffer reais.
- Somente testes e plano técnico (`docs/production/plans/2026-11-27-stage13-one-way-platform-physics-integration.md`); nenhum runtime, Player, física, tuning, Dash, InputMap, cena de produção, arte ou asset é alterado.
- **Estado:** PR #103 integrada; regressão de plataforma unidirecional está em `main`. Etapa 13 permanece EM ANDAMENTO; teste headless não substitui playtest visual/Android.
- CI do HEAD pré-merge `ebd4dc07888769ab3bbd432150e7898b9cff6414`: Godot `46049432501`, Docs `46049432551`, Android Debug Export `46049432531` — todos SUCCESS; **126 testes / 2.097 verificações / 0 falhas**; 20/20 cold boots e mutation check aprovados.
- APK Debug: 28.469.428 bytes, package ID provisório `com.example.boltaventura`, SHA-256 `d8b268ceffb34ecf45f08c1d606a98e4381364aace07cfde634286f17657fe84`; assinatura v2/v3 verificada. Artifact `15223234577`; ZIP SHA-256 `a4c4f7021315fc4602207586c780721b57f434285e6dbe2c57c4b1c954cf3ad9`.
- Sem validação visual ou Android físico; câmera/clipping, resposta touch, FPS e estabilidade real continuam pendentes.


## Correção de alinhamento canônico W1-L3 — 27/11/2026

- Branch `fix/cybercore-w1-l3-atlas-alignment-2026-11-27`, baseada no main após PRs #107 e #105.
- A auditoria do Atlas Mestre encontrou divergência: o título e a ficha anterior de W1-L3 não correspondiam integralmente à entrada oficial **Fábrica de Ecos**.
- Corrigidos nomes de W1-L1 a W1-L4 no catálogo; W1-L4 agora é **Laboratório de Memórias** e permanece indisponível até existir a cena correta.
- Adicionados `ConveyorBelt` (velocidade de superfície bidirecional) e `IndustrialPress` (aviso → golpe → recuperação), integrados ao blockout W1-L3.
- Testes novos cobrem transporte de BOLT pela esteira, janela de dano da prensa e nomes oficiais. Tríplice/Laser, inimigos canônicos, segredo com item de lore e interação de desativação continuam pendentes.
- **Estado: EM VALIDAÇÃO.** Sem playtest humano ou Android físico; W1-L3 continua BLOCKOUT PROVISÓRIO.


## W1-L4 — Laboratório de Memórias — 27/11/2026

- Branch `feat/cybercore-w1-l4-memory-lab-2026-11-27`, baseada na main após W1-L3 Fábrica de Ecos.
- Implementa blockout vertical com três elevadores, plataformas alternantes com avisos, dois lasers cíclicos, arquivo holográfico, dois checkpoints e observatório.
- Registro central é condição de conclusão. Memória secreta emite beat ID one-shot; sem persistência ou diálogo global.
- MainMenu Continue inclui W1-L4; catálogo já usa título oficial e a cena passa a existir.
- Guardião W1 corrigido para Sentinela do Fragmento conforme Atlas.
- Arquétipos Projeção Defensiva/Drone Vigia, armas Tríplice/Laser, lore persistente e narrativa global continuam pendentes. Inimigo atual é placeholder genérico.
- **Estado: EM VALIDAÇÃO.** Sem playtest humano ou Android físico.


## Regressão E2E da seleção de campanha — 27/11/2026

- Branch `test/campaign-selection-end-to-end-main-2026-11-27`, baseada no main após integração das correções canônicas W1-L3 e W1-L4.
- Adiciona teste ponta a ponta do fluxo Menu → Mundos → Fases → W1-L1 usando botões reais, SceneFlow threaded e save isolado.
- Confirma Cybercore disponível em campanha nova, W1-L1 disponível, W1-L2 bloqueada antes de concluir W1-L1 e persistência do nível atual.
- Escopo de testes/documentação; nenhum runtime ou contrato persistente alterado.
- Estado: EM VALIDAÇÃO; aguardando CI.
