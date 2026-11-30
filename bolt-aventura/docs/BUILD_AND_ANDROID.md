# Guia de Build, Correção de Permissões Vite e Empacotamento Android (V5)

## 1. Resolução do Erro `vite: Permission denied` (V4 → V5)
Ao extrair arquivos ZIP em sistemas Linux, macOS, WSL ou Android/Termux, o bit executável (`+x`) de `node_modules/.bin/vite` pode ser perdido ou bloqueado pelo sistema de arquivos, causando `sh: 1: vite: Permission denied`.

**Correção permanente aplicada na V5 (`package.json`):**
Todos os scripts (`dev`, `build`, `preview`) agora executam diretamente `node ./node_modules/vite/bin/vite.js`, eliminando a dependência de permissão `+x` em `.bin/vite`.

## 2. Sequência Reproduzível em Ambiente Limpo (Node.js 18+)
```bash
cd bolt-aventura
node scripts/check-toolchain.mjs
npm install
npm test          # 11 suítes unitárias e de integração (node:test)
npm run validate  # validador Python v4 (módulos, binários PNG/WAV, IA, 42 fases)
npm run build     # gera dist/ com manifest.webmanifest, sw.js, icons/ e assets/
npm run preview   # valida o bundle final compilado
```

## 3. Empacotamento Android (Capacitor — requer Android Studio / SDK local)
```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
- No Android Studio, valide `AndroidManifest.xml` (`android:screenOrientation="sensorLandscape"`), gere o **APK debug** via *Build → Build Bundle(s) / APK(s) → Build APK(s)* e teste em dispositivo físico (referência Helio G99 / 4 GB RAM).
- **Assinatura / AAB:** nunca incluir keystores ou senhas no repositório; configurar assinatura release apenas localmente quando autorizado.
