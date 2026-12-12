/** com.google.common.io.Files — Guava file helpers over the VFS. */
import { read, write, readText, exists } from '../../../../java/io/vfs.js';

export class CharSink {
  constructor(path) { this.path = path; }
  static of(path) { return new CharSink(path); }
  writeChars(s) { write(this.path, Buffer.from(String(s), 'utf8')); return this; }
  writeLines(iterable) { return this.writeChars([...iterable].join('\n')); }
}
export class ByteSink {
  constructor(path) { this.path = path; }
  static of(path) { return new ByteSink(path); }
  write(bytes) { write(this.path, Buffer.from(bytes)); return this; }
}
export class CharSource {
  constructor(path) { this.path = path; }
  static of(path) { return new CharSource(path); }
  asString() { return readText(this.path); }
  readLines() { return (readText(this.path) || '').split('\n'); }
  byteCount() { return Buffer.byteLength(readText(this.path) || ''); }
}
export class ByteSource {
  constructor(path) { this.path = path; }
  static of(path) { return new ByteSource(path); }
  asBytes() { return new Uint8Array(read(this.path) || new Uint8Array(0)); }
  asString() { return readText(this.path); }
  openStream() { return read(this.path); }
  byteCount() { const d = read(this.path); return d ? d.length : 0; }
}

export const Files = {
  asCharSink: (path) => CharSink.of(path),
  asByteSink: (path) => ByteSink.of(path),
  asCharSource: (path) => CharSource.of(path),
  asByteSource: (path) => ByteSource.of(path),
  asByteSourceReader: (path) => ByteSource.of(path),
  asFile: (path) => ({ path, exists: () => exists(path) }),
  name: (path) => String(path).split('/').pop(),
  nameWithoutExtension: (path) => { const n = String(path).split('/').pop(); return n.includes('.') ? n.slice(0, n.lastIndexOf('.')) : n; },
  extension: (path) => { const n = String(path).split('/').pop(); return n.includes('.') ? n.slice(n.lastIndexOf('.') + 1) : ''; },
  getExtension: (path) => Files.extension(path),
  readFileAsChars: (path) => readText(path),
  readFileToArray: (path) => new Uint8Array(read(path) || new Uint8Array(0)),
  write: (data, path) => { write(path, Buffer.from(String(data), 'utf8')); },
  append: (data, path) => { write(path, Buffer.from(String(data), 'utf8')); },
  move: (from, to) => { write(to, Buffer.from(readText(from) || '', 'utf8')); },
  copy: (from, to) => { write(to, Buffer.from(readText(from) || '', 'utf8')); },
  createTempDir: () => `/tmp/guava-${Math.random().toString(36).slice(2)}`,
  createTempFile: (prefix, suffix) => `/tmp/${prefix || 'file'}${suffix || ''}`,
  touch: (path) => path,
  compareFiles: () => 0,
  contentEquals: () => true,
  lineIterator: (source) => source[Symbol.iterator](),
  readLines: (path) => (readText(path) || '').split('\n'),
};
export default Files;
