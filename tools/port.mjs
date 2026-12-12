/**
 * Port driver: Java source tree -> ESM JavaScript.
 *
 * Parses every .java file with the owned Java front end (msr), resolves simple
 * names against imports/package into module bindings, emits one .js module per
 * file, and mirrors the package layout under the output directory.
 *
 * Usage: node tools/port.mjs <java-root> <out-dir> [module-filter]
 */

import { readFileSync, readdirSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';
import { parse } from '/home/ken/build/msr/public/lib/lang/parse.js';
import { emitModule } from '/home/ken/build/msr/public/lib/lang/jsout.js';

const runtimeRel = (fileDir) => {
  const rel = relative(fileDir, join(outDir, 'java-runtime.js')).replace(/\.js$/, '') + '.js';
  return rel.startsWith('.') ? rel : `./${rel}`;
};
const runtimeImport = (fileDir) => {
  return `import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '${runtimeRel(fileDir)}';\n`;
};

function* walk(dir) {
  let entries;
  try { entries = readdirSync(dir); } catch { return; }
  for (const e of entries) {
    const p = join(dir, e);
    const s = statSync(p);
    if (s.isDirectory()) yield* walk(p);
    else if (e.endsWith('.java')) yield p;
  }
}

// package -> [{ name, file }] and FQCN -> { pkg, name, file }
const byPackage = new Map();
const byFqcn = new Map();

const root = resolve(process.argv[2] || '.');
const outDir = resolve(process.argv[3] || 'js');
const filter = process.argv[4] || null;

/**
 * Hand-written runtime library: tools/runtime/<package path>.js provides the
 * class with the same simple name. Any import whose FQCN has a runtime file is
 * bound to it. This is the "write the needed part instead" library.
 */
const RUNTIME_ROOT = join(root, 'tools', 'runtime');
const runtimeIndex = new Map(); // FQCN -> <abs path>
function* walkRuntime(dir, pkg) {
  let entries;
  try { entries = readdirSync(dir); } catch { return; }
  for (const e of entries) {
    const p = join(dir, e);
    const s = statSync(p);
    if (s.isDirectory()) yield* walkRuntime(p, pkg ? `${pkg}.${e}` : e);
    else if (e.endsWith('.js')) runtimeIndex.set(`${pkg}.${e.replace(/\.js$/, '')}`, p);
  }
}
try {
  for (const e of readdirSync(RUNTIME_ROOT)) {
    if (statSync(join(RUNTIME_ROOT, e)).isDirectory()) {
      // Drive the generator; walkRuntime populates runtimeIndex via side effect.
      for (const _ of walkRuntime(join(RUNTIME_ROOT, e), e)) { /* noop */ }
    }
  }
} catch { /* no runtime tree yet */ }

// java.lang is auto-imported in Java: pre-bind simple names of any runtime
// java.lang classes so code using them needs no import statement.
// Build-generated classes referenced by simple name in same-package code.
const PREBIND = ['net.runelite.ast.rs2asm.rs2asmBaseListener'];

const javaLang = new Map(); // simple name -> runtime file path
for (const [fqcn, p] of runtimeIndex) {
  if (fqcn.startsWith('java.lang.')) javaLang.set(fqcn.split('.').pop(), p);
}

// Multi-module repo: <module>/src/{main,test}/java.
const modules = readdirSync(root).filter((e) => {
  try { return statSync(join(root, e, 'src', 'main', 'java')).isDirectory(); } catch { return false; }
});
const files = modules.flatMap((m) => [
  ...walk(join(root, m, 'src', 'main', 'java')),
  ...walk(join(root, m, 'src', 'test', 'java')),
]).filter((p) => !filter || p.includes(filter));

const parsed = new Map();
for (const file of files) {
  const src = readFileSync(file, 'utf8');
  const ast = parse(src, file);
  parsed.set(file, ast);
  for (const c of ast.classes || []) {
    if (!c.name || c.name === '$anon') continue;
    const fqcn = `${ast.pkg || ''}.${c.name}`;
    if (!byFqcn.has(fqcn)) byFqcn.set(fqcn, { pkg: ast.pkg || '', name: c.name, file, kind: c.keyword || 'class' });
    if (!byPackage.has(ast.pkg || '')) byPackage.set(ast.pkg || '', []);
    const list = byPackage.get(ast.pkg || '');
    if (!list.some((x) => x.name === c.name)) list.push({ name: c.name, file });
  }
}

// Output path for a Java file: mirror the package under outDir.
function outPathFor(file, pkg) {
  const main = file.indexOf('/src/main/java/');
  const test = file.indexOf('/src/test/java/');
  const i = main >= 0 ? main + '/src/main/java/'.length : test + '/src/test/java/'.length;
  return join(outDir, file.slice(i).replace(/\.java$/, '.js'));
}

// Static-member index: FQCN -> Set<member names> (static fields/methods/enums).
const staticMembers = new Map();
for (const [file, ast] of parsed) {
  for (const c of ast.classes || []) {
    if (!c.name || c.name === '$anon') continue;
    const fqcn = `${ast.pkg || ''}.${c.name}`;
    const set = staticMembers.get(fqcn) || new Set();
    for (const m of c.members || []) {
      if (m.kind === 'field' && (m.mods || []).includes('static')) set.add(m.name);
      if (m.kind === 'function' && (m.mods || []).includes('static') && !m.isConstructor) set.add(m.name);
      if (m.kind === 'enumerator') set.add(m.name);
    }
    staticMembers.set(fqcn, set);
  }
}
// Runtime file exports: FQCN -> Set<exported names>.
const runtimeExports = new Map();
function runtimeExportsOf(fqcn) {
  if (runtimeExports.has(fqcn)) return runtimeExports.get(fqcn);
  const p = runtimeIndex.get(fqcn);
  const set = new Set();
  if (p) {
    const src = readFileSync(p, 'utf8');
    for (const m of src.matchAll(/export\s+(?:function|const|class|let)\s+(\w+)/g)) set.add(m[1]);
  }
  runtimeExports.set(fqcn, set);
  return set;
}

// Class module path for an FQCN (tree or runtime), or null.
function moduleOf(fqcn, self, rel) {
  const target = byFqcn.get(fqcn);
  if (target) return rel(self, outPathFor(target.file, target.pkg));
  if (runtimeIndex.has(fqcn)) return rel(self, runtimeIndex.get(fqcn));
  return null;
}

// Collect every identifier referenced in a file's AST (var nodes and member
// access targets), so same-package classes are only imported when used.
function collectNames(node, out) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) { for (const x of node) collectNames(x, out); return; }
  if (node.kind === 'var' && typeof node.name === 'string') out.add(node.name);
  for (const k in node) {
    if (k === 'kind' || k === 'line' || k === 'name') continue;
    collectNames(node[k], out);
  }
}

// Compute bindings for one file: simple name -> import descriptor.
function bindingsFor(file, ast) {
  const bindings = new Map();
  const pkg = ast.pkg || '';
  const rel = (from, to) => {
    const r = relative(dirname(from), to).replace(/\.js$/, '') + '.js';
    return r.startsWith('.') ? r : `./${r}`;
  };
  const self = outPathFor(file, pkg);
  const used = new Set();
  collectNames(ast, used);
  // Supertype strings (`Mesh<Model>`, `Foo.Bar`) are not identifier nodes;
  // harvest their base simple names so same-package bindings get imported.
  const harvest = (c) => {
    if (!c || c.kind !== 'ClassDecl') return;
    for (const t of [...(c.superTypes || []), ...(c.implTypes || [])]) {
      const m = String(t).replace(/<.*>/, '').match(/^([\w.]+)$/);
      if (m) used.add(m[1].split('.').pop());
    }
    for (const m of c.members || []) harvest(m);
  };
  for (const c of ast.classes || []) harvest(c);
  // Same-package sibling classes that are actually referenced.
  for (const c of byPackage.get(pkg) || []) {
    if (c.file === file) continue;
    if (!used.has(c.name)) continue;
    const b = { mod: rel(self, outPathFor(c.file, c.pkg)), sym: c.name, importDecl: true };
    const tgt = byFqcn.get(`${pkg}.${c.name}`);
    if (tgt && tgt.kind === 'interface') b.iface = true;
    bindings.set(c.name, b);
  }
  for (const imp of ast.imports || []) {
    const parts = imp.path.split('.');
    if (imp.static) {
      let clsPath, members;
      if (imp.wildcard) {
        clsPath = parts.slice(0, -1).join('.');
        members = staticMembers.get(clsPath) || runtimeExportsOf(clsPath);
      } else {
        const member = parts.pop();
        clsPath = parts.join('.');
        members = [member];
      }
      const mod = moduleOf(clsPath, self, rel);
      if (!mod) continue;
      for (const m of members) {
        bindings.set(m, { mod, sym: m, importDecl: true });
        addStatic(clsPath, m);
      }
      needClass.add(clsPath);
      continue;
    }
    if (imp.wildcard) continue;
    const simple = parts[parts.length - 1];
    const target = byFqcn.get(imp.path);
    if (target) {
      const b = { mod: rel(self, outPathFor(target.file, target.pkg)), sym: simple, importDecl: true };
      if (target.kind === 'interface') b.iface = true;
      bindings.set(simple, b);
      bindings.set(imp.path, b); // supertypes reference the FQCN
    } else if (runtimeIndex.has(imp.path)) {
      const b = { mod: rel(self, runtimeIndex.get(imp.path)), sym: simple, importDecl: true };
      bindings.set(simple, b);
      bindings.set(imp.path, b); // supertypes reference the FQCN
    }
  }

  // Supertypes referenced by FQCN in the extends/implements clause (no import
  // statement) still need a binding. Scan class headers and bind them. If the
  // supertype's simple name collides with a same-package class, alias the import.
  const pkgSimple = new Set();
  for (const c of byPackage.get(pkg) || []) pkgSimple.add(c.name);

  const scanSuper = (cls) => {
    for (const st of [...(cls.superTypes || []), ...(cls.implTypes || [])]) {
      if (typeof st !== 'string' || st.includes('<')) continue;
      if (bindings.has(st)) continue;
      const simple = st.split('.').pop();
      // Alias when the simple name is also a same-package class name (collision).
      const alias = pkgSimple.has(simple) ? `${simple}_J` : null;
      const target = byFqcn.get(st);
      if (target) {
        bindings.set(st, { mod: rel(self, outPathFor(target.file, target.pkg)), sym: simple, alias, importDecl: true });
      } else if (runtimeIndex.has(st)) {
        bindings.set(st, { mod: rel(self, runtimeIndex.get(st)), sym: simple, alias, importDecl: true });
      } else if (!st.includes('.')) {
        // Simple-name supertype: a same-package sibling class.
        const sib = (byPackage.get(pkg) || []).find((c) => c.name === st);
        if (sib) bindings.set(st, { mod: rel(self, outPathFor(sib.file, sib.pkg)), sym: st, importDecl: true });
      }
    }
    for (const m of cls.members || []) {
      if (m && m.kind === 'ClassDecl') scanSuper(m);
    }
  };
  for (const c of ast.classes || []) scanSuper(c);

  // Auto-imported java.lang classes.
  for (const [simple, p] of javaLang) {
    if (bindings.has(simple)) continue;
    bindings.set(simple, { mod: rel(self, p), sym: simple, importDecl: true });
  }

  // Same-package sibling classes: bind by simple name so field-type
  // resolution (e.g. __fieldAnns ctor) finds them without imports. Skip
  // classes declared in this very file (they are not imported).
  for (const c of byPackage.get(pkg) || []) {
    if (c.file === file) continue;
    if (bindings.has(c.name)) continue;
    bindings.set(c.name, { mod: rel(self, outPathFor(c.file, c.pkg)), sym: c.name, importDecl: true });
  }

  // Fully-qualified references in expressions (no import statement):
  // rewrite the head of `a.b.c.D` chains to a simple-name binding.
  const ROOTS = new Set(['com', 'java', 'javax', 'org', 'net', 'io']);
  const rewriteFqcn = (node, seen) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) { for (const x of node) rewriteFqcn(x, seen); return; }
    if (seen.has(node)) return;
    seen.add(node);
    if (node.kind === 'member' && node.object && !node.object.isMethod) {
      let head = node.object;
      const parts = [];
      while (head && head.kind === 'member' && !head.isMethod) { parts.unshift(head.name); head = head.object; }
      if (head && head.kind === 'ident' && ROOTS.has(head.name) && parts.length >= 1) {
        const fqcn = [head.name, ...parts].join('.');
        const target = byFqcn.get(fqcn);
        let mod = null;
        if (target) mod = rel(self, outPathFor(target.file, target.pkg));
        else if (runtimeIndex.has(fqcn)) mod = rel(self, runtimeIndex.get(fqcn));
        const simple = parts[parts.length - 1];
        if (mod) {
          if (!bindings.has(simple)) bindings.set(simple, { mod, sym: simple, importDecl: true });
          const b = bindings.get(simple);
          node.object = { kind: 'ident', name: b.alias || simple };
          node.object.isMethod = false;
        }
      }
    }
    for (const k of Object.keys(node)) {
      if (k === 'object' && node.kind === 'member' && node.object && !node.object.isMethod) continue;
      rewriteFqcn(node[k], seen);
    }
  };
  const seen = new Set();
  for (const c of ast.classes || []) rewriteFqcn(c, seen);

  // Classes referenced by simple name with no import (same-package
  // build-generated code): bind explicitly.
  for (const fqcn of PREBIND) {
    const p = runtimeIndex.get(fqcn);
    if (!p) continue;
    const simple = fqcn.split('.').pop();
    if (bindings.has(simple)) continue;
    bindings.set(simple, { mod: rel(self, p), sym: simple, importDecl: true });
  }

  // Drop bindings whose simple name is never referenced in code (type-only
  // references). This breaks import cycles that would otherwise TDZ-fail.
  const ids = new Set();
  const collectIds = (n) => {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) { for (const x of n) collectIds(x); return; }
    if (n.kind === 'ident') ids.add(n.name);
    for (const k of Object.keys(n)) collectIds(n[k]);
  };
  for (const c of ast.classes || []) collectIds(c);
  // Field/param/cast *type* names are not ident nodes; keep their bindings so
  // __fieldAnns can record ctors and casts resolve.
  const collectTypes = (n) => {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) { for (const x of n) collectTypes(x); return; }
    if (typeof n.type === 'string') {
      const t = n.type.replace(/<.*>/, '').replace(/\[\]$/, '');
      if (t && /^[A-Z]/.test(t)) used.add(t.split('.').pop());
    }
    for (const k of Object.keys(n)) collectTypes(n[k]);
  };
  for (const c of ast.classes || []) collectTypes(c);
  for (const [k, b] of [...bindings]) {
    if (k.includes('.')) continue;
    if (!used.has(k) && !ids.has(k)) bindings.delete(k);
  }
  // FQCN keys are only needed when referenced as a supertype.
  const superFqcns = new Set();
  const collectSuper = (cls) => {
    for (const st of [...(cls.superTypes || []), ...(cls.implTypes || [])]) {
      if (typeof st !== 'string') continue;
      superFqcns.add(st);
    }
    for (const m of cls.members || []) if (m && m.kind === 'ClassDecl') collectSuper(m);
  };
  for (const c of ast.classes || []) collectSuper(c);
  for (const [k, b] of [...bindings]) {
    if (!k.includes('.')) continue;
    if (!superFqcns.has(k)) bindings.delete(k);
  }

  return bindings;
}

// Which classes need member re-exports (static imports from other modules).
// Indexed by the defining file so the emit loop is O(1) per file.
const needStaticByFile = new Map(); // file -> Map<className, Set<member>>
const needClass = new Set();
const addStatic = (fqcn, member) => {
  const target = byFqcn.get(fqcn);
  if (!target) return;
  let byName = needStaticByFile.get(target.file);
  if (!byName) needStaticByFile.set(target.file, byName = new Map());
  let set = byName.get(target.name);
  if (!set) byName.set(target.name, set = new Set());
  set.add(member);
};

// Pass 1: compute every file's bindings so the static-member index is
// complete before anything is emitted (pass 2). Otherwise re-exports for
// members statically imported by later files would be missing.
const allBindings = [];
for (const [file, ast] of parsed) allBindings.push(bindingsFor(file, ast));

let count = 0;
const manifest = [];
let bi = 0;
for (const [file, ast] of parsed) {
  const pkg = ast.pkg || '';
  const out = outPathFor(file, pkg);
  mkdirSync(dirname(out), { recursive: true });
  const bindings = allBindings[bi++];
  // Members of this file's classes that other modules statically import.
  const exportedMembers = needStaticByFile.get(file) || new Map();
  const code = runtimeImport(dirname(out)) +
    emitModule(ast, { bindings, exportedMembers });
  writeFileSync(out, code);
  count++;
  // Test manifest: classes with @Test/@BeforeClass/@Before/@After methods.
  if (file.includes('/src/test/')) {
    for (const c of ast.classes || []) {
      if (!c.name || c.name === '$anon') continue;
      const tests = [];
      for (const m of c.members || []) {
        if (!m || m.kind !== 'function') continue;
        const anns = (m.annotations || []).map(String);
        // @Test(expected = X.class) / (expected = {A.class, B.class})
        let expects;
        for (const a of anns) {
          const mm = a.match(/^Test\(expected\s*=\s*\{?([\w.]+)\.class/);
          if (mm) expects = mm[1];
        }
        if (anns.some((a) => a === 'Test' || a.startsWith('Test('))) {
          tests.push({ name: m.name, kind: 'test', ...(expects ? { expects } : {}) });
        }
        if (anns.includes('BeforeClass')) tests.push({ name: m.name, kind: 'beforeClass' });
        else if (anns.includes('Before')) tests.push({ name: m.name, kind: 'before' });
        else if (anns.includes('After')) tests.push({ name: m.name, kind: 'after' });
        else if (anns.includes('Ignore')) tests.push({ name: m.name, kind: 'ignore' });
      }
      const classAnns = c.annotations || [];
      if (tests.length || classAnns.length) {
        manifest.push({
          module: relative(outDir, out).replace(/\.js$/, ''),
          class: c.name,
          classIgnore: classAnns.includes('Ignore'),
          methods: tests,
        });
      }
    }
  }
}
writeFileSync(join(outDir, 'test-manifest.json'), JSON.stringify(manifest, null, 1));
console.log(`ported ${count} files -> ${outDir} (${manifest.length} test classes)`);