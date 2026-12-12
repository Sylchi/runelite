/** java.nio.file.Files — NIO file operations over the VFS. */
import { read, write, readText, exists, stat, readdir, mkdirs, remove } from '../../io/vfs.js';

export const Files = {
  readAllBytes: (path) => new Uint8Array(read(String(path)) || new Uint8Array(0)),
  readString: (path, charset) => readText(String(path)),
  readAllLines: (path) => (readText(String(path)) || '').split('\n'),
  lines: (path) => (readText(String(path)) || '').split('\n')[Symbol.iterator](),
  write: (path, data) => { write(String(path), Buffer.from(typeof data === 'string' ? data : String(data), 'utf8')); },
  writeString: (path, data) => { write(String(path), Buffer.from(String(data), 'utf8')); },
  copy: (from, to) => { write(String(to), Buffer.from(readText(String(from)) || '', 'utf8')); return String(to); },
  move: (from, to) => { write(String(to), Buffer.from(readText(String(from)) || '', 'utf8')); remove(String(from)); return String(to); },
  delete: (path) => { remove(String(path)); },
  deleteIfExists: (path) => { remove(String(path)); },
  exists: (path) => exists(String(path)),
  size: (path) => { const s = stat(String(path)); return s ? s.size : 0; },
  isDirectory: (path) => { const s = stat(String(path)); return !!(s && s.type === 'dir'); },
  isRegularFile: (path) => exists(String(path)),
  createDirectory: (path) => { mkdirs(String(path)); return String(path); },
  createDirectories: (path) => { mkdirs(String(path)); return String(path); },
  createTempFile: (prefix, suffix) => `/tmp/jnio-${Math.random().toString(36).slice(2)}${suffix || ''}`,
  createTempDirectory: (prefix) => `/tmp/jnio-${Math.random().toString(36).slice(2)}`,
  newOutputStream: (path) => { const buf = []; return { write(b) { buf.push(b); }, close() { write(String(path), Buffer.from(buf)); }, path: String(path) }; },
  newInputStream: (path) => { const d = read(String(path)) || new Uint8Array(0); let i = 0; return { read() { return i < d.length ? d[i++] : -1; }, close() {} }; },
  newBufferedWriter: (path) => { const parts = []; return { write(s) { parts.push(s); }, close() { write(String(path), Buffer.from(parts.join(''), 'utf8')); } }; },
  list: (path) => readdir(String(path))[Symbol.iterator](),
  walk: (path) => [][Symbol.iterator](),
  walkFileTree: (path, visitor) => 0,
  readAttributes: (path) => ({}),
  getLastModifiedTime: (path) => ({ toMillis: () => 0 }),
  setLastModifiedTime: () => {},
};
export default Files;
