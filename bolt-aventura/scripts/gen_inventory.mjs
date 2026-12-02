#!/usr/bin/env node
// Gera docs/LEVEL_INVENTORY.md a partir dos dados REAIS das fases (nunca editar a tabela à mão).
// Uso: node scripts/gen_inventory.mjs   |   node scripts/gen_inventory.mjs --check  (exit 1 se o arquivo estiver desatualizado)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_LEVELS } from '../src/levels/LevelRegistry.js';
import { checkLevelReachability } from '../src/levels/LevelReach.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'docs', 'LEVEL_INVENTORY.md');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

const rows = ALL_LEVELS.map((l) => {
  const keys = (l.items || []).filter((i) => i.kind === 'key').length;
  const reach = checkLevelReachability(l);
  const special = (l.specialPlatforms || []).length;
  return `| \`${l.level_id}\` | ${l.world_id} | ${l.title} | ${l.par_time_sec} | ${l.bounds.width} | ${l.bounds.height} | ${(l.enemies || []).length} | ${(l.moving || []).length} | ${special} | ${(l.checkpoints || []).length} | ${keys}/${(l.lockedDoors || []).length} | ${l.boss ? `\`${l.boss.id}\`` : '—'} | ${reach.ok ? 'sim' : 'NÃO'} |`;
});
const total = ALL_LEVELS.length;
const text = `# Inventário de Fases — BOLT · AVENTURA (\`${pkg.version}\`)

> **Arquivo gerado** por \`node scripts/gen_inventory.mjs\` a partir de \`src/levels/data/*.js\`. Não edite à mão.
> ${total} fases registradas. A coluna "Alcançável" vem de \`src/levels/LevelReach.js\` (física real do BOLT, **sem Dash**).
> Status de evidência: alcançabilidade = **VALIDADO** (\`npm test\`); fluxo completo jogável por humano = **PENDENTE**.
> \`Meta (s)\` é um tempo-par **PROVISIONAL** (ainda não calibrado por playbot/humano).

| ID | Mundo | Título | Meta (s) | Largura (px) | Altura (px) | Inimigos | Móveis | Plat. especiais | Checkpoints | Chaves/Portas | Chefe | Alcançável |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
${rows.join('\n')}
`;
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (cur !== text) { console.error('docs/LEVEL_INVENTORY.md desatualizado: rode node scripts/gen_inventory.mjs'); process.exit(1); }
  console.log('LEVEL_INVENTORY.md em dia');
} else {
  fs.writeFileSync(OUT, text);
  console.log(`Escrito ${path.relative(ROOT, OUT)} (${total} fases)`);
}
