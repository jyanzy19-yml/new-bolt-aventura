# Princípios de arquitetura — BOLT · AVENTURA (HTML5)

## Autoridade técnica
A implementação ativa é um clean-start em HTML5, CSS3, JavaScript ES Modules, Canvas 2D e Vite. Web Audio API e Pointer Events atendem áudio e input. Capacitor é candidato de empacotamento, não integração concluída. Instruções Godot/GDScript antigas estão superadas.

## Limites de responsabilidade
- Bootstrap/UI shell: inicialização, montagem do DOM, menus e navegação.
- Core/clock: tempo monotônico, timestep, catch-up e utilitários puros.
- Engine/runtime: ciclo de execução, pausa, retomada e lifecycle.
- Input: ações, edges, pointer IDs, teclado, multitouch e cancelamento.
- Gameplay: player, inimigos, combate, dano, progressão e regras determinísticas.
- Physics: geometria, integração e resolução de colisões.
- Rendering: Canvas, câmera, camadas, DPR e apresentação sem alterar gameplay.
- Campaign/content: dados de mundos, fases, encontros, diálogos e IDs estáveis.
- Persistence: schema, migrações, validação e recuperação.
- Audio/assets: manifesto, decodificação, Web Audio e ciclo de vida.
- Platform adapters: APIs de browser/WebView/Capacitor isoladas do domínio.

## Regras de dependência
1. Gameplay não depende do DOM nem de Canvas.
2. Renderização lê estado de gameplay; não o modifica.
3. Input traduz dispositivos em ações sem implementar movimento.
4. Core não importa gameplay, UI ou plataforma.
5. Persistência recebe dados serializáveis, nunca referências runtime.
6. Platform adapters dependem de contratos internos; domínio não depende de Capacitor.
7. Evitar estado global mutável, ciclos e micro-módulos sem responsabilidade.

## Simulação e input
Usar relógio monotônico e timestep fixo quando apropriado. Limitar frame delta e catch-up para evitar espiral de morte após suspensão. Input edges devem sobreviver até o próximo tick. Renderização pode interpolar, mas não altera estado autoritativo. Pointer Events devem tratar pointerup/cancel/lostpointercapture e lifecycle.

## Testabilidade
Lógica determinística deve ser testável sem DOM. Tempo, aleatoriedade e I/O devem ter seams quando necessário. Testes unitários não comprovam game feel, WebView ou desempenho físico.
