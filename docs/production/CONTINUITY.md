# BOLT · AVENTURA — Continuity Log

## Snapshot operacional — 2026-11-28 (reconciliação HTML5)

- **Stack ativa:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite; Web Audio API e Pointer Events.
- **Plataforma-alvo:** Android em paisagem. Capacitor permanece candidato de empacotamento, condicionado a ADR/prova técnica; não há APK/instalação Android declarados nesta entrega.
- **Main baseline das PRs de gameplay/documentação:** `27c34070a9ee1746076a1ca034833a577858b306`. A `main` permanece como fonte de verdade; consultar SHA atual antes de qualquer nova integração.
- **Branch agregadora de gameplay:** `agent/chatgpt/w1-l2-combat-integration`; PR #165.
- **HEAD verificado da PR #165:** `a7ab026060e740b0015ff272c46f3f122fcc99f8`.
- **PR #165:** integra runtime HTML5, W1-L1, fundação de combate e W1-L2. A branch acumula o trabalho-base de #162 e #163; se #165 for escolhida para integração, não mesclar #162/#163 separadamente.
- **W1-L1:** blockout jogável com câmara de despertar, corredor, pátio, abrigo, objetivos, segredo opcional, patrulha, checkpoint/conclusão e fluxo para W1-L2.
- **W1-L2:** blockout com avenida, estação, telhados, praça, repetidor, três arquétipos de inimigos, projéteis, armas, dano, checkpoints e respawn. Balanceamento e arte permanecem provisórios.
- **Correção de interface:** a conclusão de W1-L1 informa que a rota para W1-L2 está liberada; W1-L2 está integrada nesta branch. W1-L3 permanece fora do escopo implementado.
- **Correção de replay:** os botões REJOGAR W1-L1 e REJOGAR W1-L2 agora reinicializam runtime, jogador, câmera, overlays e input na própria fase, em vez de recarregar a página e devolver o jogador ao menu. W1-L1 recebeu método `reset()` e teste de regressão; W1-L2 reutiliza seu reset já coberto pela suíte.
- **Teste de composição da aplicação:** `tests/integration/main-flow.test.js` percorre menu → W1-L1 → replay → transição W1-L2 → replay, usando DOM mínimo controlado e serviços de browser/runtime mockados. É cobertura automatizada dos handlers reais de `src/main.js`, não um browser E2E real.
- **CI da PR #165 no HEAD `a7ab026`:** Web CI SUCCESS (lint, suíte Vitest e build), BOLT documentation validation SUCCESS e CodeQL SUCCESS. Isso valida automação e análise estática conforme os workflows, não uma sessão de jogo manual.
- **PR #167 — governança HTML5:** Web CI, validação documental e CodeQL SUCCESS no HEAD `9db9774e0b558329d7951069540e87025a5b023c`. Continua aberta; não integrada.
- **PR #164 — Bíblia Mestre HTML5 e plano de 32 etapas:** Web CI, validação documental e CodeQL SUCCESS no HEAD `fdc15d0efd0634ea51640c23d79a2593b4a6e5f7`. Além da reconciliação do plano, a antiga diretiva operacional Godot foi substituída por um mandato HTML5/Canvas 2D e a tabela de fontes técnicas foi corrigida. Continua aberta; não integrada.
- **PR #166 — pacote alternativo W1-L1:** continua incompatível com a variante acumulada em #165. Web CI falhou no HEAD `82eb6e9c2c41950c297e61c212caa8bfe1b207be`, no ESLint: `scripts/levels/validate-level-package.js:539:9`, variável `events` atribuída e nunca utilizada (`no-unused-vars`). Testes e build não foram executados após a falha de lint; documentação e CodeQL passaram. O comentário de revisão já identifica a remoção da declaração como correção mínima. Não integrar até nova execução completa verde e decisão explícita sobre qual variante W1-L1 será mantida.
- **Ordem documental sugerida, ainda sujeita à autorização do proprietário:** #167 → #164 → #165. A ordem evita que a integração da gameplay reverta os pontos de entrada e os padrões de governança. Não mesclar automaticamente.
- **Conflitos de produto:** a variante #166 não deve ser combinada com W1-L1/#162/#165 sem decisão explícita sobre layout, dimensões e tutorialização.
- **Limites de evidência:** o teste de composição usa DOM mínimo e mocks; não comprova renderização, timing ou comportamento em navegador real. Ainda faltam playtest browser visual, WebView, Android físico, FPS, memória, acessibilidade touch e estabilidade térmica. Nenhuma dessas validações é alegada.
- **Estado de integração:** as PRs #164, #165, #166 e #167 permanecem abertas e não mescladas na última verificação. A autorização de merge continua pertencendo ao proprietário do repositório.
- **Nova unidade — persistência HTML5:** branch `agent/chatgpt/cybercore-persistent-progression`, baseada no HEAD da PR #165. Adiciona `CampaignSession`, integração de `CampaignProgress`/`CampaignSaveStore` com o menu Novo Jogo/Continuar, gravação em marcos, desbloqueio W1-L1→W1-L2 e restauração do checkpoint W1-L2. Inclui testes de domínio, integridade e recuperação. HEAD desta unidade: `80d0bae520124b45de3c08414a87db1b57ca5c24`.
- **Documentação operacional reconciliada:** `stage-status.md` agora separa estado HTML5 de evidências Godot históricas; `implementation-tracker.md` apresenta o inventário HTML5 ativo e preserva o ledger Godot sob marcador não normativo.
- **Validação da unidade de persistência:** ainda não executada por CI; nenhuma aprovação L2 deve ser atribuída até abrir a PR empilhada e observar os workflows. Browser, WebView e Android físico continuam gates independentes.

## Próximas ações verificáveis

1. **Gate manual da vertical slice:** executar no navegador a jornada menu → W1-L1 → transição → W1-L2; validar rota principal, interação com objetivos, combate, troca de armas, dano, checkpoint, respawn, derrota, conclusão e replay de ambas as fases. Registrar ambiente, passos, resultados e defeitos reproduzíveis.
2. **Gate mobile separado:** validar controles multitouch, hit targets, pausa, blur, visibilitychange, resize, orientação e disposal em navegador Android/WebView; medir FPS, frame time, memória e comportamento térmico em dispositivos-alvo.
3. **Revisão técnica final da PR #165:** conferir os contratos entre input, motor do jogador, colisão, combate, runtime de fase, renderer e ciclo de vida; corrigir somente findings reproduzíveis e cobertos por testes.
4. **Resolver PR #166:** aguardar a correção do autor na branch Claude, exigir CI completa verde e obter decisão de produto sobre a variante W1-L1. Não editar a branch do outro escritor nem combinar os dois layouts por conveniência.
5. **Integração documental:** após autorização explícita, integrar #167 e #164 na ordem aprovada; então atualizar a base da PR #165 e revalidar todos os workflows antes de qualquer merge.
6. **Próximo escopo de produção:** validar a branch de persistência por CI e revisar o fluxo menu → retomada → checkpoint. Depois, completar o loading HTML5 e especificar áudio com base nos contratos da Bíblia Mestre; não inventar comportamento divergente do documento normativo.
7. **Plataforma:** produzir ADR e prova técnica para decidir Capacitor/WebView; APK, instalação e teste físico Android são gates separados. Não declarar release ou performance validada antes das medições.

## Registro histórico — BOLT-001 W1-L1 (snapshot anterior à integração de W1-L2)

- **Primary writer:** ChatGPT. **Branch:** agent/chatgpt/w1-l1-production-playable.
- **Base:** PR #161, commit 3ef82158aa45c21af51e2eea793b0ebbdfc44570. A PR #161 é uma integração agregada ainda aberta; contém o runtime HTML5, input multitouch, física, câmera e uma fixture de debug.
- Implementação criada nesta branch: dados reais de conteúdo W1-L1 em src/levels/w1-l1.js; runtime de objetivos/segredo/patrulha/sincronização; renderer vetorial de blockout; boot/menu de início, pause/resume e controles touch de movimento, salto, Dash e interação; testes específicos de dados e runtime.
- O conteúdo respeita o percurso da fonte de campanha: câmara de despertar → corredor desmoronado → pátio aberto → abrigo de manutenção. A ativação do primeiro ponto de sincronização conclui W1-L1.
- **Status histórico:** implementação submetida à validação CI; blockout jogável pretendido, não arte final. Sem áudio final, save persistente, W1-L2, combate ou validação Android física naquela unidade.
- **Não confundir:** PR #161 continua sendo uma dependência histórica da branch e a main não recebeu automaticamente aqueles arquivos. A integração agregada posterior em #165 concentra o runtime, W1-L1, combate e W1-L2; evitar mesclar componentes #145–#158 em duplicidade.
- Próxima ação histórica: executar lint, Vitest, Vite build e revisão de diff após abrir PR; corrigir falhas observadas. Depois, avançar para integração de combate/feedback e W1-L2, sem declarar campanha completa.
