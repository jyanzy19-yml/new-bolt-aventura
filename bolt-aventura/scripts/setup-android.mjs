#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const hasDist = fs.existsSync(path.join(root, 'dist', 'index.html'));
const hasCap = fs.existsSync(path.join(root, 'node_modules', '@capacitor', 'cli'));
const androidSdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || '';

console.log('=== BOLT · AVENTURA — Verificação de Prontidão Android (Capacitor) ===');
console.log(`1. Bundle web (dist/index.html): ${hasDist ? 'OK' : 'AUSENTE -> rode `npm run build`'}`);
console.log(`2. Capacitor CLI instalado:      ${hasCap ? 'OK' : 'AUSENTE -> rode `npm install`'}`);
console.log(`3. Android SDK (ANDROID_HOME):   ${androidSdk ? androidSdk : 'NÃO DETECTADO no ambiente'}`);

if (!hasDist || !hasCap || !androidSdk) {
  console.log('\nPróximos passos manuais para gerar APK debug com segurança:');
  console.log('  npm install');
  console.log('  npm run build');
  console.log('  npx cap add android');
  console.log('  npx cap sync android');
  console.log('  npx cap open android  # Gerar APK debug e validar em aparelho físico');
  process.exit(0);
}

console.log('\nAmbiente pronto! Execute: npx cap sync android && npx cap open android');
