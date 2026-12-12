/** java.io.File — hand-written, backed by the Mongo VFS (tools/runtime/java/io/vfs.js). */
import { exists, stat, read as vfsRead, write as vfsWrite, remove as vfsRemove, mkdirs as vfsMkdirs, mkdir as vfsMkdir, readdir as vfsReaddir, mkdtemp, tmpdir } from './vfs.js';
import { join, dirname, basename, sep } from 'node:path';

export class File {
  constructor(...args) {
    if (args.length >= 2 && args[0] != null) {
      this.path = join(String(args[0]), String(args[1]));
    } else {
      this.path = String(args[0] ?? '');
    }
    this.path = this.path.replace(/\/+$/, '') || sep;
    if (!this.path.startsWith('/')) this.path = '/' + this.path; // VFS paths are absolute
  }

  getName() { return basename(this.path); }
  getParent() { const d = dirname(this.path); return d === this.path ? null : d; }
  getParentFile() { const p = this.getParent(); return p === null ? null : new File(p); }
  getPath() { return this.path; }
  getAbsolutePath() { return this.path; }
  getCanonicalPath() { return this.path; }
  exists() { return exists(this.path); }
  isDirectory() { const s = stat(this.path); return !!s && s.isDirectory(); }
  isFile() { const s = stat(this.path); return !!s && s.isFile(); }
  isHidden() { return basename(this.path).startsWith('.'); }
  length() { const s = stat(this.path); return s ? s.size : 0; }
  lastModified() { const s = stat(this.path); return s ? s.mtimeMs : 0; }
  canWrite() { return exists(this.path); }
  setWritable(w) { return false; }
  setReadable(r) { return false; }
  canRead() { return true; }
  absolute() { return this.path; }

  mkdirs() { return vfsMkdirs(this.path); }
  mkdir() { return vfsMkdir(this.path); }
  createNewFile() {
    if (exists(this.path)) return false;
    vfsWrite(this.path, '');
    return true;
  }
  // Generated code reaches java.io.File#delete via the reserved-word-safe name.
  delete_() { return vfsRemove(this.path, { recursive: true }); }
  delete() { return this.delete_(); }
  deleteOnExit() { /* no-op */ }

  list() { return vfsReaddir(this.path); }
  listFiles(filter) {
    const l = vfsReaddir(this.path);
    if (l === null) return null;
    const kept = filter ? l.filter((n) => filter.accept(n)) : l;
    return kept.map((n) => new File(join(this.path, n)));
  }
  listRoots() { return [new File(sep)]; }

  toURI() { return { path: this.path, toString() { return 'file:' + this.path; } }; }
  toPath() {
    const p = this.path;
    const self = this;
    return {
      toString: () => p,
      getFileName: () => basename(p),
      getNameCount: () => p.split('/').filter(Boolean).length,
      getName: (i) => p.split('/').filter(Boolean)[i],
      toFile: () => new File(p),
      resolve: (other) => new File(join(p, String(other))),
      resolveSibling: (other) => new File(join(dirname(p), String(other))),
      getParent: () => (dirname(p) === p ? null : new File(dirname(p))),
      sibling: (other) => new File(join(dirname(p), String(other))),
      relativize: () => new File(p),
      startsWith: (pre) => p.startsWith(String(pre)),
      endsWith: (suf) => p.endsWith(String(suf)),
      subpath: () => new File(p),
      file: self,
    };
  }
  toAbsolutePath() { return this; }
  getCanonicalFile() { return this; }
  getAbsoluteFile() { return this; }
  compareTo(other) { return this.path < other.path ? -1 : this.path > other.path ? 1 : 0; }
  equals(other) { return other instanceof File && other.path === this.path; }
  hashCode() { let h = 0; for (const c of this.path) h = (h * 31 + c.charCodeAt(0)) | 0; return h; }
  toString() { return this.path; }
  startsWith(prefix) { return this.path.startsWith(prefix.getPath ? prefix.getPath() : prefix); }
  endsWith(suffix) { return this.path.endsWith(suffix.getPath ? suffix.getPath() : suffix); }
  relTo() { return this; }

  // Content helpers used by the port.
  readString() { const d = vfsRead(this.path); return d === null ? '' : new TextDecoder().decode(d); }
  readAllBytes() { const d = vfsRead(this.path); return d === null ? new Uint8Array(0) : d; }
  writeString(s) { vfsWrite(this.path, s); }
}
File.separator = sep;
File.pathSeparator = ':';
File.createTempFile = (prefix, suffix) => new File(join(tmpdir(), (prefix || 'tmp') + (suffix || '')));
File.createTempDirectory = (prefix) => new File(mkdtemp(prefix || 'tmp'));
export default File;
