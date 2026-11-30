import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

function copyRuntimeAssetsPlugin() {
  return {
    name: 'bolt-copy-runtime-assets',
    closeBundle() {
      const root = process.cwd();
      const outDir = path.resolve(root, 'dist');
      if (!fs.existsSync(outDir)) return;

      for (const file of ['manifest.webmanifest', 'sw.js']) {
        const src = path.join(root, file);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, path.join(outDir, file));
        }
      }

      copyDirRecursive(path.join(root, 'icons'), path.join(outDir, 'icons'));
      copyDirRecursive(path.join(root, 'assets'), path.join(outDir, 'assets'));
    }
  };
}

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [copyRuntimeAssetsPlugin()],
  server: {
    host: true,
    port: 5173
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    sourcemap: true
  }
});
