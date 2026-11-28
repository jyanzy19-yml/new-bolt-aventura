# Referência histórica — workflow de 26 etapas (não operacional)

**STATUS: HISTÓRICO / CROSSWALK — NÃO USAR COMO PLANO OPERACIONAL.** A sequência operacional vigente é `docs/production/32-stage-production-plan.md`. Este documento é preservado para rastrear a antiga decomposição de 26 etapas; não atribui tarefas, não determina a próxima etapa e não substitui o prompt mestre. Cada agente deve ler `MASTER_DIRECTIVE.md` e as fontes de design reais. As etapas históricas não autorizam inventar conteúdo nem iniciar frentes em paralelo.

1. Inventário completo do repositório e baseline.
2. Reconciliação de canon, requisitos e fontes de verdade.
3. Arquitetura HTML5 e ADRs.
4. Contratos de runtime e lifecycle.
5. Bootstrap Vite e tooling.
6. Input buffer e multitouch.
7. Clock e loop de simulação/render.
8. Renderização Canvas e viewport.
9. Física, colisão e plataformas.
10. BOLT: movimento, salto e Dash.
11. Combate, arsenal e projéteis.
12. Inimigos e IA.
13. Boss framework e encontros.
14. Level loading e transições.
15. Checkpoints e save schema.
16. Menus, HUD e UI.
17. Áudio e feedback audiovisual.
18. Asset manifest e pipeline de conteúdo.
19. Vertical slice W1 com critérios de aceite.
20. Ferramentas de level design e authoring.
21. Produção das fases e mundos restantes.
22. Narrativa, NPCs e cutscenes integradas.
23. QA automatizado e regressões.
24. Otimização e profiling Android.
25. Empacotamento Android e validação física.
26. Release candidate, documentação e auditoria final.

## Gate de avanço
Cada etapa exige objetivo, paths, escritor, revisor, dependências, critérios de aceite, testes, evidência, riscos e handoff. Não marcar etapa concluída por existência de arquivo ou texto.


> **Regra de precedência:** em caso de divergência de número, ordem, estado ou responsabilidade, prevalecem `MASTER_DIRECTIVE.md`, o plano operacional de 32 etapas e os trackers atuais. Esta lista de 26 itens é exclusivamente histórica.
