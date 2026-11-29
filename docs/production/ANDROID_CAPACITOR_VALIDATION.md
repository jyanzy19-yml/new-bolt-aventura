# Validação técnica — Capacitor Android

**Estado:** SPIKE EM CI · NÃO ADOTADO COMO DEPENDÊNCIA PERMANENTE

## Evidência atual do repositório
- Vite compila para `dist`.
- `vite.config.js` usa `base: './'`, compatível com assets relativos no bundle local.
- `index.html` contém `<head>`, requisito indicado pelo guia oficial.
- Node engine atual: `>=22`.
- Antes deste spike, não havia `@capacitor/*`, `capacitor.config` ou `android/`.

## Versão candidata
- `@capacitor/core@8.6.3`
- `@capacitor/cli@8.6.3`
- `@capacitor/android@8.6.3`

Capacitor 8 requer Node 22+, Android Studio 2025.2.1+ para desenvolvimento local e Android SDK API 24+. A documentação lista Android 16/API 36 como plataforma estável atual. Capacitor 9 ainda está em RC/next e exige Node 24+, por isso não é a opção do spike.

## Pipeline
1. Instalar dependências web com `npm ci`.
2. Instalar os três pacotes Capacitor 8.6.3 temporariamente, sem alterar package.json/package-lock.
3. Executar `npm run build`.
4. Executar `npx cap add android` e `npx cap sync android`.
5. Aplicar `android:screenOrientation="landscape"` ao MainActivity gerado.
6. Executar `./gradlew assembleDebug`.
7. Publicar APK debug como artifact temporário de CI.

## Segurança e configuração
- `webDir=dist`.
- `server.androidScheme=https`.
- Cleartext e mixed content permanecem desabilitados.
- Não configurar `server.url` em produção.
- App ID candidato `com.boltaventura.game` reaproveita o baseline RC27, mas não está aprovado para publicação.
- O diretório `android/` gerado no workflow não é persistido no repositório.

## Critérios para adoção
- Workflow de build Android passa de forma reproduzível.
- Confirmar package ID e nome de app.
- Verificar orientação paisagem e safe areas.
- Testar IndexedDB, LocalStorage, Web Audio, multitouch, pause/resume e ciclo de vida em WebView real.
- Testar em aparelho Android físico representativo do hardware-alvo.
- Só então adicionar dependências permanentes, sincronizar e versionar `android/`.

## Referências oficiais
- https://capacitorjs.com/docs/getting-started/environment-setup
- https://capacitorjs.com/docs/getting-started
- https://capacitorjs.com/docs/android
- https://capacitorjs.com/docs/config
- https://www.npmjs.com/package/@capacitor/core
- https://www.npmjs.com/package/@capacitor/cli
- https://www.npmjs.com/package/@capacitor/android
