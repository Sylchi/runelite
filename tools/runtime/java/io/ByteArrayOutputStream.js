/** java.io.ByteArrayOutputStream — hand-written. */
export class ByteArrayOutputStream {
  constructor() { this.parts = []; this.count = 0; }
  write(b) {
    if (typeof b === 'number') { this.parts.push(new Uint8Array([b & 0xff])); this.count++; }
    else if (b && b.length !== undefined) { this.parts.push(b instanceof Uint8Array ? b : Uint8Array.from(b)); this.count += b.length; }
  }
  writeBytes(b, off, len) { const s = b.slice(off, off + len); this.parts.push(s); this.count += len; }
  size() { return this.count; }
  toByteArray() {
    const out = new Uint8Array(this.count);
    let o = 0;
    for (const p of this.parts) { out.set(p, o); o += p.length; }
    return out;
  }
  reset() { this.parts = []; this.count = 0; }
  close() {}
}
export default ByteArrayOutputStream;
