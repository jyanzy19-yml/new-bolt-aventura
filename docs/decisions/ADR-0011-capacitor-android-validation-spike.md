# ADR-0011 — Spike de validação Capacitor Android

- **Status:** SPIKE APROVADO PARA TESTE · ADOÇÃO PERMANENTE PENDENTE
- **Data:** 2026-11-29
- **Escopo:** verificar se o bundle Vite atual pode ser empacotado como app Android por Capacitor.

## Contexto
O repositório ainda não possui dependências Capacitor nem projeto Android. A diretriz mestre exige validar a tecnologia antes de adotá-la. A aplicação já usa Node 22+, Vite com `base: './'`, `dist` e `index.html` com `head`.

## Decisão
1. Testar Capacitor 8.6.3, versão estável latest verificada para core, CLI e Android em 29/11/2026.
2. Usar instalação temporária em CI, sem alterar package.json/package-lock.
3. Gerar o projeto Android efemeramente, sincronizar `dist`, aplicar orientação paisagem e compilar APK debug.
4. Manter `capacitor.config.json` como configuração candidata; appId `com.boltaventura.game` é reaproveitado do baseline RC27 e permanece provisório.
5. Não versionar `android/` nem declarar Capacitor integrado até o spike passar e o fluxo ser testado em aparelho físico.
6. Cleartext e mixed content permanecem desabilitados; scheme local Android é HTTPS.
7. Não configurar URL de servidor remoto em produção.

## Critérios de adoção
- Build Android debug verde e reproduzível.
- Confirmação de package ID.
- Validação de WebView, armazenamento, áudio, multitouch, orientação e lifecycle em dispositivo real.
- Revisão de segurança e atualização de documentação.

## Referências
- https://capacitorjs.com/docs/getting-started/environment-setup
- https://capacitorjs.com/docs/android
- https://capacitorjs.com/docs/config
