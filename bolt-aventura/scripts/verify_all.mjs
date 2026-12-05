#!/usr/bin/env node
// Bateria completa de verificação da release (M3) com salvamento de relatório em playbot-out/verify-report.json.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const steps = [
  ['npm test', 'npm', ['test']],
  ['eslint', 'npx', ['eslint', '-c', 'eslint.config.mjs', 'src', 'scripts', 'tests']],
  ['check_identifiers', 'node', ['scripts/check_identifiers.mjs']],
  ['validate_level_schema', 'node', ['scripts/validate_level_schema.mjs']],
  ['validate_project.py', 'python3', ['-I', 'scripts/validate_project.py']],
  ['audit_assets.py', 'python3', ['-I', 'scripts/audit_assets.py']],
  ['audit_architecture.py', 'python3', ['-I', 'scripts/audit_architecture.py']],
  ['gen_inventory --check', 'node', ['scripts/gen_inventory.mjs', '--check']],
  ['playbot_w4_guided', 'node', ['scripts/playbot_w4_guided.mjs']],
  ['smoke --quick', 'node', ['scripts/smoke.mjs', '--quick']]
];

const results = [];
let failed = false;
for (const [name, bin, args] of steps) {
  console.log(`\n=== [${name}] ===`);
  const t0 = Date.now();
  const r = spawnSync(bin, args, { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' });
  const ok = r.status === 0;
  results.push({ name, ok, exitCode: r.status, durationMs: Date.now() - t0 });
  if (!ok) failed = true;
}

const outDir = path.join(ROOT, 'playbot-out');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'verify-report.json'), JSON.stringify({ generatedAt: new Date().toISOString(), ok: !failed, results }, null, 2) + '\n');
if (failed) {
  console.error('\nVERIFY FALHOU — consulte playbot-out/verify-report.json');
  process.exit(1);
}
console.log('\nVERIFY 100% APROVADO — relatório salvo em playbot-out/verify-report.json');
