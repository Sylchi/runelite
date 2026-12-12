/**
 * JUnit 4 test runner for the ported JavaScript.
 *
 * Reads the manifest emitted by tools/port.mjs (classes with @Test, @BeforeClass,
 * @Before, @After methods), imports each module, and runs the methods in order.
 *
 * Usage: node tools/run-tests.mjs [out-dir] [filter]
 */

import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { init as initVfs, flush as flushVfs, close as closeVfs } from './runtime/java/io/vfs.js';
import { mock } from './runtime/org/mockito/Mockito.js';

const outDir = resolve(process.argv[2] || 'js');
const filter = process.argv[3] || null;

const manifest = JSON.parse(readFileSync(join(outDir, 'test-manifest.json'), 'utf8'));

// The VFS is Mongo-backed: connect and preload before any test runs.
await initVfs();

// Preload test resources (classpath files like /cache.properties) into the
// VFS so `X.class.getResourceAsStream("/...")` resolves.
{
  const { write: vfsWrite } = await import('./runtime/java/io/vfs.js');
  const { readdirSync, statSync, readFileSync: rdFs } = await import('node:fs');
  const root = resolve('.');
  const mods = [];
  try {
    for (const e of readdirSync(root)) {
      const p = join(root, e, 'src', 'test', 'resources');
      try { if (statSync(p).isDirectory()) mods.push(p); } catch { /* none */ }
    }
  } catch { /* no modules */ }
  // Gradle filters ${cache.version} in cache.properties against
  // libs.versions.toml; replicate that substitution here.
  const toml = rdFs(join(root, 'libs.versions.toml'), 'utf8');
  const cacheVer = (toml.match(/^cache\s*=\s*"([^"]+)"/m) || [])[1];
  const walkRes = (dir, base) => {
    for (const e of readdirSync(dir)) {
      const p = join(dir, e);
      if (statSync(p).isDirectory()) walkRes(p, `${base}${e}/`);
      else {
        let data = rdFs(p);
        if (e === 'cache.properties' && cacheVer) {
          data = Buffer.from(String(data).replaceAll('${cache.version}', cacheVer));
        }
        vfsWrite(`/${base}${e}`, data);
      }
    }
  };
  for (const p of mods) walkRes(p, '');
}

let passed = 0;
let failed = 0;
let skipped = 0;
const failures = [];

for (const entry of manifest) {
  if (filter && !entry.module.includes(filter) && !entry.class.includes(filter)) continue;
  let mod;
  try {
    mod = await import(pathToFileURL(join(outDir, `${entry.module}.js`)).href);
  } catch (e) {
    failed++;
    failures.push(`${entry.class}: module load failed: ${e.message}`);
    continue;
  }
  const Cls = mod[entry.class];
  if (!Cls) {
    failed++;
    failures.push(`${entry.class}: class not exported`);
    continue;
  }
  if (entry.classIgnore) { skipped++; continue; }
  const beforeClass = entry.methods.filter((m) => m.kind === 'beforeClass');
  const befores = entry.methods.filter((m) => m.kind === 'before');
  const afters = entry.methods.filter((m) => m.kind === 'after');
  const tests = entry.methods.filter((m) => m.kind === 'test');
  const ignored = new Set(entry.methods.filter((m) => m.kind === 'ignore').map((m) => m.name));

  // Run static @BeforeClass once. A failed assumption skips the whole class.
  let classSkipped = false;
  for (const m of beforeClass) {
    try { await Cls[m.name](); } catch (e) {
      if (e && e.isAssumeError) { skipped++; classSkipped = true; break; }
      failed++;
      failures.push(`${entry.class}.${m.name} (@BeforeClass): ${e.message}`);
    }
  }
  if (classSkipped) continue;

  for (const t of tests) {
    if (ignored.has(t.name)) { skipped++; continue; }
    let inst;
    try {
      inst = new Cls();
      // Initialize @Mock fields the way MockitoJUnitRunner would: the port
      // records field annotations in a static __fieldAnns table.
      const anns = Cls.__fieldAnns || {};
      for (const [name, info] of Object.entries(anns)) {
        if (info.anns.includes('Mock') && inst[name] == null) {
          inst[name] = mock(info.ctor ? info.ctor() : undefined);
        }
      }
      // @Inject fields: construct the target, resolving ctor params against
      // the already-initialized mock fields (Guice stand-in).
      const byType = new Map();
      for (const [fn, fi] of Object.entries(anns)) {
        if (inst[fn] != null) byType.set(fi.type, inst[fn]);
      }
      const injectFields = (obj, depth) => {
        if (depth > 3 || !obj) return;
        const oanns = obj.constructor.__fieldAnns || {};
        for (const [fn, fi] of Object.entries(oanns)) {
          if (!fi.anns.includes('Inject') || obj[fn] != null) continue;
          const v = byType.get(fi.type);
          if (v != null) { obj[fn] = v; continue; }
          if (fi.ctor) {
            try { obj[fn] = new fi.ctor(); injectFields(obj[fn], depth + 1); } catch { /* unresolvable */ }
          } else {
            // Unresolvable @Inject field: fall back to a generic mock so field
            // reads/method calls don't throw "reading of undefined".
            obj[fn] = mock();
          }
        }
      };
      for (const [name, info] of Object.entries(anns)) {
        if (!info.anns.includes('Inject') || inst[name] != null || !info.ctor) continue;
        const T = info.ctor();
        let built = null;
        for (const arity of Object.keys(Cls.__ctorParams || {})) {
          const args = [];
          let ok = true;
          for (const p of (Cls.__ctorParams || {})[arity]) {
            let v = null;
            for (const [fn, fi] of Object.entries(anns)) {
              if (fi.type === p.type && inst[fn] != null) { v = inst[fn]; break; }
            }
            if (v == null && p.ctor) { try { v = p.ctor(); } catch { ok = false; } }
            if (v == null) { ok = false; break; }
            args.push(v);
          }
          if (ok) { built = new T(...args); break; }
        }
        inst[name] = built != null ? built : new T();
        injectFields(inst[name], 0);
      }
      for (const m of befores) await inst[m.name]();
    } catch (e) {
      failed++;
      failures.push(`${entry.class}.${t.name} (setup): ${e.message}`);
      continue;
    }
    try {
      await inst[t.name]();
      if (t.expects) failures.push(`${entry.class}.${t.name}: expected ${t.expects}`);
      else passed++;
    } catch (e) {
      if (e && e.isAssumeError) { skipped++; }
      else if (t.expects && e && e.name === t.expects.split('.').pop()) passed++;
      else { failed++; failures.push(`${entry.class}.${t.name}: ${e.message}${e.stack ? ' @ ' + e.stack.split('\n').slice(1, 4).map((s) => s.trim()).join(' | ') : ''}`); }
    }
    for (const m of afters) {
      try { await inst[m.name](); } catch { /* best effort */ }
    }
  }
}

console.log(`\n${passed} passed, ${failed} failed, ${skipped} skipped`);
for (const f of failures) console.log(`  FAIL ${f}`);
await flushVfs();
await closeVfs();
process.exit(failed ? 1 : 0);