/**
 * Synchronous VFS over MongoDB — "mongo is the fs".
 *
 * The Node twin of quickjs's node-mongo-fs.c: same collection (qjsfs.fs),
 * same document schema ({ _id: path, path, data, mode, size, mtimeMs,
 * ctimeMs, birthtimeMs, type }). Java-side io classes get a synchronous
 * API; writes are buffered in memory and flushed to Mongo write-behind.
 *
 * Usage:
 *   await init()            // connect + preload (call once, before tests)
 *   read/write/mkdir/...    // synchronous, in-memory mirror
 *   await flush()           // drain pending writes (call at exit)
 */
import { MongoClient, Binary } from 'mongodb';

/** @type {import('mongodb').Collection|null} */
let coll = null;
let client = null;

/** path -> { data: Uint8Array, mode, size, mtimeMs, ctimeMs, birthtimeMs, type } */
const files = new Map();
/** paths written since last flush */
const dirty = new Set();
/** paths deleted since last flush */
const deleted = new Set();

function toU8(v) {
  if (v == null) return new Uint8Array(0);
  if (v instanceof Uint8Array) return v;
  if (v instanceof ArrayBuffer) return new Uint8Array(v);
  // BSON Binary: the payload lives in a Buffer view over an ArrayBuffer.
  // NB: Binary#length is a method, not a property — always use the Buffer.
  if (v.buffer && v.buffer.buffer instanceof ArrayBuffer) {
    return new Uint8Array(v.buffer.buffer, v.buffer.byteOffset, v.buffer.length);
  }
  return new Uint8Array(0);
}

/** Normalize a path: collapse slashes, strip trailing (keep "/"). */
export function norm(p) {
  p = String(p);
  p = p.replace(/\/+/g, '/');
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p || '/';
}

function parentOf(p) {
  const i = p.lastIndexOf('/');
  return i <= 0 ? '/' : p.slice(0, i);
}

function ensureDirTree(p) {
  let d = parentOf(norm(p));
  const chain = [];
  while (!files.has(d) && d !== '/') { chain.push(d); d = parentOf(d); }
  const now = Date.now();
  for (const dir of chain.reverse()) {
    files.set(dir, { data: new Uint8Array(0), mode: 0o755, size: 0, mtimeMs: now, ctimeMs: now, birthtimeMs: now, type: 'dir' });
    dirty.add(dir); deleted.delete(dir);
  }
}

/** Children of a directory: direct children only. */
function childrenOf(dir) {
  const prefix = dir === '/' ? '/' : dir + '/';
  const out = [];
  for (const p of files.keys()) {
    if (!p.startsWith(prefix)) continue;
    const rest = p.slice(prefix.length);
    if (!rest.includes('/')) out.push(rest);
  }
  return out;
}

// -- synchronous API ---------------------------------------------------------

export function exists(p) { return files.has(norm(p)); }

export function stat(p) {
  const f = files.get(norm(p));
  if (!f) return null;
  return { ...f, isFile: () => f.type === 'file', isDirectory: () => f.type === 'dir' };
}

export function isFile(p) { const f = files.get(norm(p)); return !!f && f.type === 'file'; }
export function isDirectory(p) { const f = files.get(norm(p)); return !!f && f.type === 'dir'; }

/** Read whole file. Returns null when missing. */
export function read(p) {
  const f = files.get(norm(p));
  return f && f.type === 'file' ? f.data : null;
}

export function readText(p) {
  const d = read(p);
  return d === null ? null : new TextDecoder().decode(d);
}

/** Write (or create) a file. `data` is string | Uint8Array. */
export function write(p, data, { append = false } = {}) {
  p = norm(p);
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : new Uint8Array(data);
  let cur = files.get(p);
  if (cur && cur.type === 'file' && append) {
    const merged = new Uint8Array(cur.data.length + bytes.length);
    merged.set(cur.data, 0);
    merged.set(bytes, cur.data.length);
    cur.data = merged;
    cur.size = merged.length;
  } else {
    cur = { data: bytes, mode: 0o644, size: bytes.length, mtimeMs: Date.now(), ctimeMs: Date.now(), birthtimeMs: Date.now(), type: 'file' };
    files.set(p, cur);
  }
  ensureDirTree(p);
  dirty.add(p); deleted.delete(p);
  return p;
}

export function remove(p, { recursive = false } = {}) {
  p = norm(p);
  const f = files.get(p);
  if (!f) return false;
  if (f.type === 'dir') {
    const kids = childrenOf(p);
    if (kids.length && !recursive) return false;
    const prefix = p === '/' ? '/' : p + '/';
    for (const q of [...files.keys()]) {
      if (q.startsWith(prefix) && q !== p) remove(q, { recursive: true });
    }
  }
  files.delete(p);
  deleted.add(p); dirty.delete(p);
  return true;
}

export function mkdir(p) {
  p = norm(p);
  if (files.has(p)) return false;
  ensureDirTree(p + '/x');
  return true;
}

export function mkdirs(p) {
  p = norm(p);
  if (files.has(p) && files.get(p).type === 'dir') return true;
  ensureDirTree(p + '/x');
  return files.get(p) && files.get(p).type === 'dir';
}

export function readdir(p) {
  p = norm(p);
  const f = files.get(p);
  if (!f || f.type !== 'dir') return null;
  return childrenOf(p);
}

let tmpCounter = 0;
/** Create a unique temp dir under /tmp with the given prefix. */
export function mkdtemp(prefix) {
  const now = Date.now();
  let p;
  do {
    p = norm(`/tmp/${prefix}${(tmpCounter++).toString(36)}${now.toString(36)}`);
  } while (files.has(p));
  const t = Date.now();
  files.set(p, { data: new Uint8Array(0), mode: 0o700, size: 0, mtimeMs: t, ctimeMs: t, birthtimeMs: t, type: 'dir' });
  dirty.add(p);
  return p;
}

export const tmpdir = () => '/tmp';

// -- Mongo write-behind -------------------------------------------------------

/** Connect, preload qjsfs.fs into the mirror. Idempotent. */
export async function init(uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017') {
  if (coll) return;
  client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  coll = client.db('qjsfs').collection('fs');
  for (const d of await coll.find({}).toArray()) {
    files.set(d.path, {
      data: toU8(d.data), mode: d.mode, size: d.size,
      mtimeMs: d.mtimeMs, ctimeMs: d.ctimeMs, birthtimeMs: d.birthtimeMs, type: d.type,
    });
    dirty.delete(d.path);
  }
}

/** Drain pending writes/deletes to Mongo. Returns when acknowledged. */
export async function flush() {
  if (!coll) return;
  const ops = [];
  for (const p of deleted) ops.push({ deleteOne: { filter: { path: p } } });
  for (const p of dirty) {
    if (deleted.has(p)) continue;
    const f = files.get(p);
    if (!f) continue;
    const now = Date.now();
    ops.push({
      replaceOne: {
        filter: { path: p },
        replacement: {
          _id: p, path: p, data: new Binary(f.data), mode: f.mode, size: f.size,
          mtimeMs: f.mtimeMs ?? now, ctimeMs: f.ctimeMs ?? now, birthtimeMs: f.birthtimeMs ?? now,
          type: f.type,
        },
        upsert: true,
      },
    });
  }
  dirty.clear(); deleted.clear();
  if (ops.length) await coll.bulkWrite(ops);
}

/** Drop the connection (for clean exit). */
export async function close() {
  dirty.clear(); deleted.clear();
  const c = client; client = null; coll = null;
  if (c) await c.close();
}