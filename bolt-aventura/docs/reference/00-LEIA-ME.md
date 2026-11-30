# Pacote de desenvolvimento do BOLT · AVENTURA para Gemini

Este pacote contém os documentos que devem ser enviados ao Gemini para orientar a criação do jogo no próprio ambiente dele.

## Arquivos

1. `01-PROMPT-MESTRE-GEMINI-CRIACAO-INTEGRAL.md` — instrução operacional principal. Envie este arquivo primeiro ou cole seu conteúdo como mensagem inicial.
2. `02-ADENDO-DE-ATUALIZACAO-TECNOLOGICA-HTML5.md` — atualização explícita da stack e das regras de adaptação do dossiê original.
3. `03-DOSSIE-MESTRE-ORIGINAL.md` — cópia integral do dossiê recebido, preservada sem alterações como fonte histórica do contexto e das decisões de design.

## Ordem de autoridade para o Gemini

1. Instruções explícitas mais recentes do usuário.
2. `01-PROMPT-MESTRE-GEMINI-CRIACAO-INTEGRAL.md`.
3. `02-ADENDO-DE-ATUALIZACAO-TECNOLOGICA-HTML5.md`.
4. `03-DOSSIE-MESTRE-ORIGINAL.md`, especialmente para identidade, canon, gameplay, requisitos e decisões de produto.

**Atenção:** o dossiê original foi escrito para uma versão Godot do projeto e contém referências técnicas, caminhos e estado de repositório dessa época. O usuário agora determinou que o Gemini construa uma implementação HTML5. Portanto, as referências Godot/repositório são históricas e não devem ser tratadas como stack ou código disponível. A atualização HTML5 é uma decisão explícita mais recente.

## Como usar

Envie os três arquivos ao Gemini e, em seguida, envie uma mensagem curta: “Leia integralmente os três arquivos. Siga a ordem de autoridade descrita no README. Comece a construir o jogo no seu próprio ambiente, criando os arquivos reais. Não dependa do GitHub e não pare no planejamento.”

O pacote não contém um jogo já implementado nem afirma que o Gemini executou testes. Ele contém o contexto e a diretiva de produção para orientar essa implementação.
