/** java.io.OutputStream — hand-written abstract output stream. */

export class OutputStream {
  write(v) {
    if (typeof v === 'number') { throw new Error('abstract'); }
    throw new Error('abstract');
  }
  writeBytes(b, off, len) {
    for (let i = 0; i < len; i++) this.write(b[off + i]);
  }
  flush() {}
  close() {}
}