import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Regressão rc54: um `const dir` duplicado em WorldArt.js (SyntaxError) fazia o jogo inteiro não iniciar (tela preta),
// e só testes que por acaso importavam o renderer acusavam. Aqui TODO módulo do src precisa ao menos carregar.
const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../src');
function walk(d) { return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.js') ? [path.join(d, e.name)] : []); }

test('todos os módulos de src/ carregam sem SyntaxError/ReferenceError de topo', async () => {
  const files = walk(SRC).filter((f) => !f.includes(`${path.sep}levels${path.sep}data${path.sep}`) && !f.endsWith(`${path.sep}main.js`));
  assert.ok(files.length >= 60, `poucos módulos encontrados: ${files.length}`);
  const failures = [];
  for (const f of files) {
    try { await import(pathToFileURL(f).href); } catch (e) { failures.push(`${path.relative(SRC, f)}: ${e.message}`); }
  }
  assert.deepEqual(failures, []);
});
