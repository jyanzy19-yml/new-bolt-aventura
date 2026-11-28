# BOLT · AVENTURA — Continuity Log

## Snapshot operacional — 2026-11-28 (reconciliação HTML5)

- **Stack ativa:** HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite; Web Audio API e Pointer Events.
- **Plataforma-alvo:** Android em paisagem. Capacitor permanece candidato de empacotamento, condicionado a ADR/prova técnica; não há APK/instalação Android declarados nesta entrega.
- **Main baseline da PR #165:** `27c34070a9ee1746076a1ca034833a577858b306`.
- **Branch agregadora de gameplay:** `agent/chatgpt/w1-l2-combat-integration`.
- **HEAD desta atualização:** `90d510d594574af9092881458259a0ea054b5e65`.
- **PR #165:** integra runtime HTML5, W1-L1, fundação de combate e W1-L2. A branch acumula o trabalho-base de #162 e #163; se #165 for escolhida para integração, não mesclar #162/#163 separadamente.
- **W1-L1:** blockout jogável com câmara de despertar, corredor, pátio, abrigo, objetivos, segredo opcional, patrulha, checkpoint/conclusão e fluxo para W1-L2.
- **W1-L2:** blockout com avenida, estação, telhados, praça, repetidor, três arquétipos de inimigos, projéteis, armas, dano, checkpoints e respawn. Balanceamento e arte permanecem provisórios.
- **Correção recente:** mensagem de conclusão W1-L1 foi atualizada para não afirmar que W1-L2 está em produção quando a fase já está disponível nesta branch.
- **CI de referência anterior:** no HEAD anterior `9e7f70eefd1f00e4425d36190d950cb7b4d30d32`, Web CI, validação documental e CodeQL passaram. O HEAD atual contém correções documentais/UI posteriores e aguarda nova execução de CI; não herda automaticamente a aprovação anterior.
- **PR #167:** limpeza de governança HTML5; Web CI, documentação e CodeQL SUCCESS no HEAD `9db9774e0b558329d7951069540e87025a5b023c`. Continua aberta.
- **PR #164:** Bíblia Mestre HTML5 e plano de 32 etapas; a branch foi atualizada para retirar instruções operacionais Godot e marcar o workflow de 26 etapas como histórico. Validação documental/Web CI passaram no commit `0bd5024505ebc80cefebb02ded19bf9713c99147`; o último commit posterior é somente atualização do relatório de entrega e ainda precisa de checks próprios.
- **PR #166:** pacote alternativo W1-L1, incompatível com a variante acumulada em #165. Web CI falhou no ESLint por variável `events` não utilizada em `scripts/levels/validate-level-package.js:539`; testes e build foram ignorados. Não integrar até corrigir e revalidar.
- **Conflitos de produto:** a variante #166 não deve ser combinada com W1-L1/#162/#165 sem decisão explícita sobre layout, dimensões e tutorialização.
- **Limites de evidência:** CI não comprova playtest manual, WebView, Android físico, FPS, memória, acessibilidade touch ou estabilidade térmica. Nenhuma dessas validações é alegada.

## Próximas ações verificáveis

1. Aguardar CI do HEAD atual da PR #165 após a correção da mensagem W1-L1 e a reconciliação dos READMEs.
2. Revisar os diffs finais de gameplay por subsistema e corrigir findings reproduzíveis.
3. Executar playtest browser completo de W1-L1 → W1-L2; validar rota principal, softlocks, combate, troca de armas, dano, respawn e conclusão.
4. Validar touch/multitouch, pausa, blur, visibilitychange, resize e disposal em navegador mobile/WebView.
5. Resolver a ordem de integração documental entre #164/#167 e a PR de gameplay, preservando os índices HTML5 e removendo referências legadas.
6. Só depois do merge autorizado, registrar o SHA real de main e reavaliar as PRs acumuladas/supersedidas.
7. Planejar a prova Capacitor/WebView e Android físico como gates separados; não declarar release ou performance validada antes das medições.

## Registro histórico — BOLT-001 W1-L1 (snapshot anterior à integração de W1-L2)

- **Primary writer:** ChatGPT. **Branch:** agent/chatgpt/w1-l1-production-playable.
- **Base:** PR #161, commit 3ef82158aa45c21af51e2eea793b0ebbdfc44570. A PR #161 é uma integração agregada ainda aberta; contém o runtime HTML5, input multitouch, física, câmera e uma fixture de debug.
- Implementação criada nesta branch: dados reais de conteúdo W1-L1 em src/levels/w1-l1.js; runtime de objetivos/segredo/patrulha/sincronização; renderer vetorial de blockout; boot/menu de início, pause/resume e controles touch de movimento, salto, Dash e interação; testes específicos de dados e runtime.
- O conteúdo respeita o percurso da fonte de campanha: câmara de despertar → corredor desmoronado → pátio aberto → abrigo de manutenção. A ativação do primeiro ponto de sincronização conclui W1-L1.
- **Status:** implementação submetida à validação CI; blockout jogável pretendido, não arte final. Sem áudio final, save persistente, W1-L2, combate ou validação Android física nesta unidade.
- **Não confundir:** PR #161 continua sendo dependência técnica da branch e a main não recebeu estes arquivos. A nova PR deve deixar clara a estratégia de integração para evitar mesclar componentes #145–#158 em duplicidade.
- Próxima ação: executar lint, Vitest, Vite build e revisão de diff após abrir PR; corrigir falhas observadas. Depois, avançar para integração de combate/feedback e W1-L2, sem declarar campanha completa.
