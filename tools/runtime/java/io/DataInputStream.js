/** java.io.DataInputStream — big-endian primitive reads. */
import { FilterInputStream } from './FilterInputStream.js';

export class DataInputStream extends FilterInputStream {
  readInt() {
    let v = 0;
    for (let i = 0; i < 4; i++) { const b = this.read(); if (b === -1) throw new Error('EOF'); v = (v << 8) | b; }
    return v | 0;
  }
  readUnsignedShort() {
    const hi = this.read(); const lo = this.read();
    return ((hi << 8) | lo) & 0xffff;
  }
  readShort() { const v = this.readUnsignedShort(); return v << 16 >> 16; }
  readByte() { return this.read() << 24 >> 24; }
  readLong() {
    let hi = 0, lo = 0;
    for (let i = 0; i < 8; i++) { const b = this.read(); if (b === -1) throw new Error('EOF'); if (i < 4) hi = (hi << 8) | b; else lo = (lo << 8) | b; }
    return hi * 4294967296 + lo;
  }
  readChar() { return this.readUnsignedShort(); }
  readBoolean() { return this.read() !== 0; }
  readDouble() { return Float64Bits(this.readLong()); }
  readFloat() { return Math.fround(Float32Bits(this.readInt())); }
  readUTF() {
    const len = this.readUnsignedShort();
    const bytes = [];
    for (let i = 0; i < len; i++) bytes.push(this.read());
    return Buffer.from(bytes).toString('utf8');
  }
  readLine() {
    const bytes = [];
    let b;
    while ((b = this.read()) !== -1 && b !== 10) bytes.push(b);
    if (!bytes.length && b === -1) return null;
    let s = Buffer.from(bytes).toString('utf8');
    if (s.endsWith('\r')) s = s.slice(0, -1);
    return s;
  }
}
function Float64Bits(bits) {
  const buf = Buffer.alloc(8);
  buf.writeBigInt64BE(BigInt.asIntN(64, BigInt(bits)));
  return buf.readDoubleBE(0);
}
function Float32Bits(bits) {
  const buf = Buffer.alloc(4);
  buf.writeInt32BE(bits | 0, 0);
  return buf.readFloatBE(0);
}
export default DataInputStream;
