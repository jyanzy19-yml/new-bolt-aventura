#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const nodeMajor = Number(process.versions.node.split('.')[0]);
console.log(`Node.js: v${process.versions.node} (${nodeMajor >= 18 ? 'OK' : 'UPGRADE REQUIRED >=18'})`);

const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
if (fs.existsSync(viteBin)) {
  console.log('Vite JS entry point: FOUND (invoked directly via `node`, immune to +x permission loss).');
} else {
  console.log('Vite JS entry point: NOT INSTALLED yet. Run `npm install` first.');
}

const capBin = path.join(root, 'node_modules', '@capacitor', 'cli', 'bin', 'capacitor');
console.log(`Capacitor CLI: ${fs.existsSync(capBin) ? 'INSTALLED' : 'OPTIONAL (not installed)'}`);
