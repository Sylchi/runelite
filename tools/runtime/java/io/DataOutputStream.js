/** java.io.DataOutputStream — big-endian primitive writes. */
import { FilterWriter } from './FilterWriter.js';

export class DataOutputStream extends FilterWriter {
  constructor(out) { super(out); }
  writeByte(b) { this.out.write(String.fromCharCode(b & 0xff)); }
  writeInt(v) {
    for (let i = 3; i >= 0; i--) this.writeByte((v >> i) & 0xff);
  }
  writeShort(v) { this.writeByte((v >> 8) & 0xff); this.writeByte(v & 0xff); }
  writeLong(v) {
    const hi = Math.floor(v / 4294967296);
    const lo = v - hi * 4294967296;
    for (let i = 3; i >= 0; i--) this.writeByte((Math.floor(hi / Math.pow(2, i * 8))) & 0xff);
    for (let i = 3; i >= 0; i--) this.writeByte((Math.floor(lo / Math.pow(2, i * 8))) & 0xff);
  }
  writeChar(c) { this.writeShort(c); }
  writeBoolean(b) { this.writeByte(b ? 1 : 0); }
  writeDouble(d) { this.writeLong(bits64(d)); }
  writeFloat(f) { this.writeInt(bits32(f)); }
  writeUTF(s) {
    const bytes = Buffer.from(String(s), 'utf8');
    this.writeShort(bytes.length);
    for (const b of bytes) this.writeByte(b);
  }
  write(s) {
    if (typeof s === 'string') { this.out.write(s); return this; }
    for (const b of s) this.writeByte(b);
    return this;
  }
}
function bits64(d) {
  const buf = Buffer.alloc(8);
  buf.writeDoubleBE(d);
  return buf.readBigInt64BE(0);
}
function bits32(f) {
  const buf = Buffer.alloc(4);
  buf.writeFloatBE(f);
  return buf.readInt32BE(0);
}
export default DataOutputStream;
