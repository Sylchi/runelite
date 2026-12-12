/**
 * java.nio.ByteBuffer — hand-written, faithful to Java semantics.
 *
 * Supports heap buffers over byte[]/Int32Array/etc. with position/limit/
 * capacity, relative and absolute reads/writes, big- and little-endian, and
 * the view operations the cache decoder relies on (wrap, array, hasArray,
 * flip, clear, rewind, remaining, slice/duplicate).
 */

const LITTLE = false;

export class ByteBuffer {
  constructor(array, bigEndian = true) {
    this.buf = array;
    this.pos = 0;
    this.limit = array.length;
    this.mark = -1;
    this.bigEndian = bigEndian;
  }

  static wrap(a) { return new ByteBuffer(a, true); }
  static allocate(n) { return new ByteBuffer(new Int8Array(n), true); }
  static allocateDirect(n) { return new ByteBuffer(new Int8Array(n), true); }

  array() {
    if (!this.hasArray()) throw new Error('ByteBuffer does not support array()');
    // Return a copy of the underlying bytes as a signed byte array.
    const out = new Int8Array(this.buf.length);
    out.set(this.buf);
    return out;
  }

  hasArray() { return this.buf instanceof Int8Array || this.buf instanceof Uint8Array || ArrayBuffer.isView(this.buf); }

  position(p) {
    if (p === undefined) return this.pos;
    if (p < 0 || p > this.limit) throw new Error('invalid position ' + p);
    this.pos = p;
    return this;
  }

  limit(l) {
    if (l === undefined) return this.limit;
    if (l < 0 || l > this.capacity()) throw new Error('invalid limit ' + l);
    this.limit = l;
    if (this.pos > l) this.pos = l;
    return this;
  }

  capacity() { return this.buf.length; }

  remaining() { return this.limit - this.pos; }

  flip() { this.limit = this.pos; this.pos = 0; return this; }
  clear() { this.pos = 0; this.limit = this.capacity(); this.mark = -1; return this; }
  rewind() { this.pos = 0; this.mark = -1; return this; }
  mark() { this.mark = this.pos; return this; }
  reset() { if (this.mark >= 0) this.pos = this.mark; return this; }

  rewindOrFlip() { return this.pos === 0 ? this.flip() : this.rewind(); }

  hasRemaining() { return this.pos < this.limit; }

  // --- byte reads/writes (signed) ---
  // Java's ByteBuffer.get is overloaded: get(), get(int), get(byte[]),
  // get(byte[], int, int). The port renames `get` to `get_` (reserved word).
  get_(a, b, c) {
    if (a === undefined) {
      if (this.pos >= this.limit) throw new Error('buffer underflow');
      return this.buf[this.pos++];
    }
    if (typeof a === 'number') return this.buf[a];
    // get(byte[] dst) / get(byte[] dst, off, len)
    const dst = a;
    const len = c === undefined ? dst.length : c;
    const off = b || 0;
    for (let i = 0; i < len; i++) {
      if (this.pos >= this.limit) throw new Error('buffer underflow');
      dst[off + i] = this.buf[this.pos++];
    }
    return dst;
  }

  put(v) {
    if (v === undefined) { return this; }
    if (v instanceof ByteBuffer) {
      // put(ByteBuffer) — copy its remaining bytes into this buffer.
      const p = v.pos;
      for (let i = 0; i < v.remaining(); i++) this.putByte(v.buf[p + i]);
      return this;
    }
    if (typeof v === 'object' && v.length !== undefined) {
      for (let i = 0; i < v.length; i++) this.putByte(v[i]);
      return this;
    }
    return this.putByte(v);
  }

  putByte(v) {
    if (this.pos >= this.limit) throw new Error('buffer overflow');
    this.buf[this.pos] = v;
    this.pos++;
    return this;
  }

  putBytes(b, off, len) {
    for (let i = 0; i < len; i++) this.putByte(b[off + i]);
    return this;
  }

  // --- multi-byte reads (big/little endian) ---
  getShort() { return this.get16(2, true); }
  getUnsignedShort() { return this.get16(2, false); }
  getInt() { return this.get32(true); }
  getUnsignedInt() { return this.get32(false) >>> 0; }
  getLong() { return this.get64(true); }
  getChar() { return this.get16(2, false); }

  get16(n, signed) {
    let v = 0;
    for (let i = 0; i < n; i++) {
      const b = this.buf[this.pos + (this.bigEndian ? i : n - 1 - i)];
      v = (v << 8) | (b & 0xff);
    }
    this.pos += n;
    if (signed && n === 2) return (v << 16) >> 16;
    return v;
  }

  get32(signed) {
    let v = 0;
    for (let i = 0; i < 4; i++) {
      const b = this.buf[this.pos + (this.bigEndian ? i : 3 - i)];
      v = ((v << 8) | (b & 0xff)) >>> 0;
    }
    this.pos += 4;
    return signed ? (v | 0) : v;
  }

  get64(signed) {
    // 64-bit: use two 32-bit halves combined as a Number (loses precision
    // beyond 2^53, acceptable for cache timestamps).
    const hi = this.get32(signed);
    const lo = this.get32(false);
    this.pos -= 0;
    return hi * 0x100000000 + (lo >>> 0);
  }

  putShort(v) { return this.put16(v, 2); }
  putInt(v) { return this.put32(v); }
  putLong(v) { return this.put32(Math.floor(v / 0x100000000)) .put32(v >>> 0); }
  putChar(v) { return this.put16(v, 2); }

  put16(v, n) {
    for (let i = 0; i < n; i++) {
      const shift = this.bigEndian ? (n - 1 - i) * 8 : i * 8;
      this.putByte((v >>> shift) & 0xff);
    }
    return this;
  }

  put32(v) {
    for (let i = 0; i < 4; i++) {
      const shift = this.bigEndian ? (3 - i) * 8 : i * 8;
      this.putByte((v >>> shift) & 0xff);
    }
    return this;
  }

  // --- absolute reads ---
  absoluteGet(i) { const p = this.pos; this.pos = i; const v = this.get16(1, true); this.pos = p; return v; }

  duplicate() {
    const c = new ByteBuffer(this.buf.slice ? this.buf.slice(0) : this.buf, this.bigEndian);
    c.pos = this.pos; c.limit = this.limit; c.mark = this.mark;
    return c;
  }

  slice() {
    const c = new ByteBuffer(this.buf, this.bigEndian);
    c.pos = 0; c.limit = this.remaining();
    return c;
  }

  asReadOnlyBuffer() { return this.duplicate(); }

  order(bigEndian) {
    if (bigEndian === undefined) return this;
    this.bigEndian = bigEndian === java.nio.ByteOrder.BIG_ENDIAN;
    return this;
  }

  equals(o) {
    if (this === o) return true;
    if (!(o instanceof ByteBuffer)) return false;
    if (this.remaining() !== o.remaining()) return false;
    const p = this.pos, q = o.pos;
    for (let i = 0; i < this.remaining(); i++) {
      if (this.buf[p + i] !== o.buf[q + i]) return false;
    }
    this.pos = p; o.pos = q;
    return true;
  }

  toString() { return `ByteBuffer{pos=${this.pos}, limit=${this.limit}, cap=${this.capacity()}}`; }
}

export const ByteOrder = {
  BIG_ENDIAN: { name: 'BIG_ENDIAN' },
  LITTLE_ENDIAN: { name: 'LITTLE_ENDIAN' },
};