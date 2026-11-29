# Registro de decisões de arquitetura e produto

Registre decisões que afetam canon, escopo, tecnologia, arquitetura, plataformas, dados, performance ou fluxo de produção. Os arquivos históricos não devem ser interpretados como autorização para reativar a stack Godot.

## Decisões vigentes
- [ADR-0001 — Reconstrução clean-start em HTML5](ADR-0001-HTML5-CLEAN-START.md): stack ativa HTML5/CSS3/ES Modules/Canvas 2D/Vite; Capacitor condicionado à validação.
- [ADR-0001 — Android como plataforma-alvo](ADR-0001-android-target.md): Android, orientação paisagem e touch-first. A numeração duplicada é histórica; não renumerar sem migração de referências.
- [ADR-0003 — Política imersiva das barras Android](ADR-0003-android-system-bars.md): requisito de produto permanece; implementação nativa HTML5/Capacitor precisa ser validada.

## Decisões supersedidas ou de referência histórica
- [ADR-0002 — Godot como direção de engine](ADR-0002-godot-direction.md): SUPERSEDIDA pela ADR-0001 HTML5 e pela instrução explícita mais recente do usuário. Não usar Godot/GDScript.
- [ADR-0004 — Schema de progresso da campanha](ADR-0004-campaign-progress-schema.md): contrato histórico originalmente implementado sobre SaveSystem Godot; campos/IDs podem servir de referência de domínio, mas exigem implementação e testes HTML5.
- [ADR-0005 — Nova Jornada e Continuar](ADR-0005-main-menu-campaign-entry.md): fluxo histórico ligado ao runtime Godot; adaptar ao shell HTML5 antes de tratar como implementado.
- [ADR-0006 — W1-L1 → W1-L2](ADR-0006-campaign-progress-w1-l2.md): contrato histórico de progressão para blockouts Godot; não comprova fases existentes na implementação HTML5.

## Lacunas de rastreabilidade
- O prompt mestre menciona `ADR-001-DASH`, mas não foi localizado arquivo correspondente em `docs/decisions/`. A aprovação de Dash permanece indicada como invariante na ADR-0001 HTML5; não inventar conteúdo para o ADR ausente.
- Não foi localizado `ADR-0005-html5-android-system-bars.md` no HEAD atual. A política de produto continua definida pela ADR-0003; a implementação nativa ainda precisa de ADR/mapeamento HTML5 quando Capacitor for integrado.

## Como usar
1. Criar o próximo número sequencial disponível usando o template em ../templates/decision-record.md.
2. Descrever contexto, opções, decisão, consequências e status.
3. Só marcar como aprovada após confirmação explícita do usuário ou autoridade de projeto.
4. Não reescrever decisões históricas; criar nova ADR para substituição.

- [ADR-0007 — SaveSystem HTML5 e compatibilidade](ADR-0007-html5-save-system.md)

- [ADR-0008 — Layout touch HTML5](ADR-0008-html5-touch-layout.md)

- [ADR-0009 — Catálogo de cosméticos e persistência](ADR-0009-cosmetic-catalog.md)

- [ADR-0010 — Audio HTML5 e efeitos sintetizados](ADR-0010-html5-audio-system.md)

- [ADR-0011 — Spike de validação Capacitor Android](ADR-0011-capacitor-android-validation-spike.md)
