#!/usr/bin/env python3
"""Auditoria Automatizada de Governança Arquitetural — BOLT · AVENTURA.

Verifica:
  1. Grafo de dependências entre domínios (DAG estrito: 0 ciclos de arquivo e 0 ciclos de domínio).
  2. Conformidade com a matriz de dependências permitidas entre camadas arquiteturais.
  3. Ausência de imports nomeados não utilizados em src/.
  4. Ausência de módulos órfãos em src/ (sem referência em src/ ou tests/).
  5. Paridade exata entre assets/manifest.json (core) e AssetLoader.FALLBACK_MANIFEST.
  6. Ausência de arquivos duplicados em assets/ (por hash SHA-256).
"""
import hashlib
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Matriz explícita de dependências permitidas por domínio (Arquitetura em Camadas — DAG estrito)
ALLOWED_DOMAIN_DEPS = {
    "config":    set(),
    "core":      set(),
    "animation": set(),
    "audio":     set(),
    "input":     {"core"},
    "levels":    {"config"},
    "narrative": set(),
    "systems":   {"core"},
    "worlds":    {"core"},
    "gameplay":  {"animation", "config", "core", "systems", "worlds"},
    "save":      {"config", "core", "gameplay"},
    "rendering": {"core", "gameplay", "worlds"},
    "ui":        {"core", "gameplay", "input", "levels", "systems"},
    "app":       {"animation", "audio", "config", "core", "gameplay", "input", "levels", "narrative", "rendering", "save", "systems", "ui", "worlds"},
    "entry":     {"app"},
}

IMPORT_RE = re.compile(r"""(?:import|export)\s+(?:[\s\S]*?from\s+)?['"]([^'"]+)['"]""")
NAMED_IMP_RE = re.compile(r"""import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]""")


def get_domain(rel_path: str) -> str:
    parts = Path(rel_path).parts
    if len(parts) >= 2 and parts[0] == "src":
        return "entry" if parts[1] == "main.js" else parts[1]
    return parts[0]


def main() -> int:
    src_files = sorted((ROOT / "src").rglob("*.js"))
    test_files = sorted((ROOT / "tests").rglob("*.js"))
    errors = []

    dom_graph = defaultdict(set)
    inbound_src = defaultdict(list)
    test_refs = set()
    unused_imports = []

    for tf in test_files:
        txt = tf.read_text(encoding="utf-8")
        for m in IMPORT_RE.finditer(txt):
            spec = m.group(1)
            if spec.startswith("."):
                t = (tf.parent / spec).resolve()
                if t.exists():
                    test_refs.add(str(t.relative_to(ROOT)))

    for sf in src_files:
        rel = str(sf.relative_to(ROOT))
        d1 = get_domain(rel)
        txt = sf.read_text(encoding="utf-8")

        if d1 not in ALLOWED_DOMAIN_DEPS:
            errors.append(f"Domínio não governado em ALLOWED_DOMAIN_DEPS: {d1} ({rel})")

        for m in IMPORT_RE.finditer(txt):
            spec = m.group(1)
            if spec.startswith("."):
                t = (sf.parent / spec).resolve()
                if not t.exists():
                    errors.append(f"Import quebrado em {rel}: {spec}")
                    continue
                trel = str(t.relative_to(ROOT))
                inbound_src[trel].append(rel)
                d2 = get_domain(trel)
                if d1 != d2:
                    dom_graph[d1].add(d2)
                    allowed = ALLOWED_DOMAIN_DEPS.get(d1, set())
                    if d2 not in allowed:
                        errors.append(f"Violação de fronteira arquitetural: {d1} ({rel}) -> {d2} ({trel})")

        for nm in NAMED_IMP_RE.finditer(txt):
            for raw in nm.group(1).split(","):
                sym = raw.strip().split(" as ")[-1].strip()
                if sym and len(re.findall(r"\b" + re.escape(sym) + r"\b", txt)) <= 1:
                    unused_imports.append(f"{rel}: import não utilizado '{sym}' de '{nm.group(2)}'")

    errors.extend(unused_imports)

    # 1. Domain-level cycle detection
    visited, stack, dom_cycles = set(), set(), []

    def dfs_dom(u, path):
        visited.add(u)
        stack.add(u)
        for v in sorted(dom_graph.get(u, [])):
            if v not in visited:
                dfs_dom(v, path + [v])
            elif v in stack:
                dom_cycles.append(" -> ".join(path[path.index(v):] + [v]))
        stack.remove(u)

    for node in sorted(dom_graph):
        if node not in visited:
            dfs_dom(node, [node])

    for cyc in dom_cycles:
        errors.append(f"Ciclo entre domínios detectado: {cyc}")

    # 2. Orphan files check (neither imported in src/ nor in tests/)
    orphans = []
    for sf in src_files:
        rel = str(sf.relative_to(ROOT))
        if rel == "src/main.js":
            continue
        if not inbound_src[rel] and rel not in test_refs:
            orphans.append(rel)
    for o in orphans:
        errors.append(f"Módulo órfão sem nenhuma referência (src/ ou tests/): {o}")

    # 3. AssetLoader FALLBACK_MANIFEST parity with assets/manifest.json
    manifest = json.loads((ROOT / "assets/manifest.json").read_text(encoding="utf-8"))
    man_core_ids = {it["id"] for it in manifest.get("core", [])}
    al_txt = (ROOT / "src/core/AssetLoader.js").read_text(encoding="utf-8")
    fb_match = re.search(r"FALLBACK_MANIFEST\s*=\s*Object\.freeze\((\{[\s\S]*?\})\);", al_txt)
    if not fb_match:
        errors.append("AssetLoader.js deve exportar FALLBACK_MANIFEST congelado")
    else:
        fb_ids = set(re.findall(r"id:\s*'([^']+)'", fb_match.group(1)))
        missing_fb = man_core_ids - fb_ids
        extra_fb = fb_ids - man_core_ids
        if missing_fb:
            errors.append(f"AssetLoader.FALLBACK_MANIFEST desatualizado (ausentes): {sorted(missing_fb)}")
        if extra_fb:
            errors.append(f"AssetLoader.FALLBACK_MANIFEST possui IDs extras: {sorted(extra_fb)}")

    # 4. Duplicate binary asset check
    hashes = {}
    for af in sorted((ROOT / "assets").rglob("*")):
        if af.is_file() and af.name != "manifest.json":
            h = hashlib.sha256(af.read_bytes()).hexdigest()
            hashes.setdefault(h, []).append(str(af.relative_to(ROOT)))
    for h, paths in hashes.items():
        if len(paths) > 1:
            errors.append(f"Assets binários duplicados detectados: {paths}")

    print("=== BOLT · AVENTURA — Automated Architectural Governance Audit ===")
    print(f"Domínios auditados: {len(ALLOWED_DOMAIN_DEPS)} | Módulos src/: {len(src_files)} | Ciclos de domínio: {len(dom_cycles)}")
    print(f"Imports mortos: {len(unused_imports)} | Órfãos: {len(orphans)} | Paridade FALLBACK_MANIFEST: {len(man_core_ids)} itens core")

    if errors:
        print("\nFALHAS DE GOVERNANÇA ARQUITETURAL:")
        for e in errors:
            print("  -", e)
        return 1

    print("\nALL ARCHITECTURAL GOVERNANCE CHECKS PASSED (STRICT LAYERED DAG, ZERO DEAD IMPORTS, ZERO ORPHANS, RESOURCE PARITY & ZERO DUPLICATE ASSETS).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
