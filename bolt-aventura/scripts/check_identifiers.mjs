#!/usr/bin/env node
// Auditoria estática sem dependências externas de runtime (ES Modules):
// Verifica delimitadores balanceados, métodos chamados entre classes principais e regressões de escopo.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full));
    else if (e.name.endsWith('.js') || e.name.endsWith('.mjs')) out.push(full);
  }
  return out;
}

function stripCommentsAndStrings(code) {
  let out = '';
  for (let i = 0; i < code.length; i++) {
    const c = code[i];
    const n = code[i + 1] || '';
    if (c === '/' && n === '/') {
      while (i < code.length && code[i] !== '\n') i++;
      out += '\n';
    } else if (c === '/' && n === '*') {
      i += 2;
      while (i + 1 < code.length && !(code[i] === '*' && code[i + 1] === '/')) {
        if (code[i] === '\n') out += '\n';
        i++;
      }
      i++;
    } else if (c === '"' || c === "'" || c === '`') {
      const q = c;
      out += ' ';
      i++;
      while (i < code.length) {
        if (code[i] === '\\') { i += 2; continue; }
        if (code[i] === q) break;
        if (code[i] === '\n') out += '\n';
        i++;
      }
    } else {
      out += c;
    }
  }
  return out;
}

function collectClassMethods(srcFiles) {
  const classMethods = new Map();
  const classRe = new RegExp('class\\s+(\\w+)\\s*\\{', 'g');
  const methodRe = new RegExp('^\\s*(?:async\\s+|static\\s+|get\\s+|set\\s+)*(\\w+)\\s*\\(');
  for (const f of srcFiles) {
    if (f.includes(`${path.sep}levels${path.sep}data${path.sep}`)) continue;
    const raw = fs.readFileSync(f, 'utf8');
    const clean = stripCommentsAndStrings(raw);
    classRe.lastIndex = 0;
    let m;
    while ((m = classRe.exec(clean)) !== null) {
      const cls = m[1];
      const methods = new Set();
      let depth = 1;
      let idx = m.index + m[0].length;
      const start = idx;
      while (idx < clean.length && depth > 0) {
        if (clean[idx] === '{') depth++;
        else if (clean[idx] === '}') depth--;
        idx++;
      }
      const body = clean.slice(start, idx - 1);
      let d = 0;
      for (const line of body.split('\n')) {
        if (d === 0) {
          const mm = line.match(methodRe);
          if (mm && !['if', 'for', 'while', 'switch', 'catch', 'constructor'].includes(mm[1])) {
            methods.add(mm[1]);
          }
        }
        for (const ch of line) {
          if (ch === '{') d++;
          else if (ch === '}') d--;
        }
      }
      classMethods.set(cls, methods);
    }
  }
  return classMethods;
}

function main() {
  const srcFiles = walk(SRC).filter((f) => !f.includes(`${path.sep}levels${path.sep}data${path.sep}`));
  const classMethods = collectClassMethods(srcFiles);
  const errors = [];
  const ctorRe = new RegExp('this\\.(\\w+)\\s*=\\s*new\\s+(\\w+)\\s*\\(', 'g');
  const bareDefRe = new RegExp('(?<!\\.)\\bdef\\.passive\\b');

  for (const f of srcFiles) {
    const rel = path.relative(ROOT, f);
    const raw = fs.readFileSync(f, 'utf8');
    const clean = stripCommentsAndStrings(raw);

    for (const [o, c] of [['{', '}'], ['(', ')'], ['[', ']']]) {
      const co = (clean.match(new RegExp(`\\${o}`, 'g')) || []).length;
      const cc = (clean.match(new RegExp(`\\${c}`, 'g')) || []).length;
      if (co !== cc) errors.push(`${rel}: delimitadores desbalanceados ${o}=${co} vs ${c}=${cc}`);
    }

    const propTypes = new Map();
    ctorRe.lastIndex = 0;
    let cm;
    while ((cm = ctorRe.exec(clean)) !== null) {
      if (classMethods.has(cm[2])) propTypes.set(cm[1], cm[2]);
    }
    for (const [prop, cls] of propTypes.entries()) {
      const methods = classMethods.get(cls);
      const callRe = new RegExp(`this\\.${prop}(?:\\?\\.|\\.)(\\w+)\\s*\\(`, 'g');
      let callMatch;
      while ((callMatch = callRe.exec(clean)) !== null) {
        if (!methods.has(callMatch[1])) {
          errors.push(`${rel}: chamada a método inexistente this.${prop}.${callMatch[1]}() em ${cls}`);
        }
      }
    }

    if (rel.endsWith('EnemyBase.js')) {
      clean.split('\n').forEach((ln, idx) => {
        if (idx > 40 && bareDefRe.test(ln)) {
          errors.push(`${rel}:L${idx + 1}: uso suspeito de def.passive sem 'this.'`);
        }
      });
    }
  }

  console.log('=== BOLT · AVENTURA Static Identifier & Cross-Module Audit ===');
  console.log(`Módulos auditados: ${srcFiles.length} | Classes mapeadas: ${classMethods.size} | Erros: ${errors.length}`);
  if (errors.length) {
    for (const e of errors) console.error('  -', e);
    process.exit(1);
  }
  console.log('ALL STATIC IDENTIFIER & CROSS-MODULE METHOD CHECKS PASSED.');
}

main();
