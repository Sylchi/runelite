import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Preconditions } from '../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { ByteBuffer } from '../../../../../tools/runtime/java/nio/ByteBuffer.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { OutputStream as OutputStream_J } from '../../../../../tools/runtime/java/io/OutputStream.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class OutputStream extends OutputStream_J {
  buffer;

  static __ctorParams = {
    1: [{ type: "int" }],
    0: [],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number') {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args.length === 0) {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(capacity) {
    (this.buffer = ByteBuffer.allocate(capacity));
  }

  __ctor1() {
    this.__ctor0(16);
  }

  static __clinitDone = false;
  static __clinit() {
    if (OutputStream.__clinitDone) return;
    OutputStream.__clinitDone = true;
  }

  getArray() {
    this.buffer.hasArray();
    return this.buffer.array();
  }

  ensureRemaining(remaining) {
    while ((remaining > this.buffer.remaining()))
    {
      let newCapacity = (this.buffer.capacity() * 2);
      let old = this.buffer;
      old.flip();
      (this.buffer = ByteBuffer.allocate(newCapacity));
      this.buffer.put(old);
    }
  }

  skip(length) {
    let pos = this.buffer.position();
    (pos += length);
    this.buffer.position(pos);
  }

  getOffset() {
    return this.buffer.position();
  }

  setOffset(offset) {
    this.buffer.position(offset);
  }

  writeBytes(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.writeBytes$1(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.writeBytes$3(...__args);
    }
  }

  writeBytes$1(b) {
    this.writeBytes(b, 0, b.length);
  }

  writeBytes$3(b, offset, length) {
    this.ensureRemaining(length);
    this.buffer.put(b, offset, length);
  }

  writeByte(i) {
    this.ensureRemaining(1);
    this.buffer.put((((i) << 24) >> 24));
  }

  writeBigSmart(value_) {
    Preconditions.checkArgument((value_ >= 0));
    if ((value_ >= 32768))
    {
      this.ensureRemaining(4);
      this.writeInt(((1 << 31) | value_));
    }
    else
    {
      this.ensureRemaining(2);
      this.writeShort(value_);
    }
  }

  writeShort(i) {
    this.ensureRemaining(2);
    this.buffer.putShort((((i) << 16) >> 16));
  }

  writeShortSmart(value_) {
    Preconditions.checkArgument((value_ >= 0));
    if ((value_ < 128))
    {
      this.writeByte(value_);
    }
    else
    {
      this.writeShort((32768 | value_));
    }
  }

  write24BitInt(i) {
    this.ensureRemaining(3);
    this.buffer.put(((((i >>> 16)) << 24) >> 24));
    this.buffer.put(((((i >>> 8)) << 24) >> 24));
    this.buffer.put(((((i & 255)) << 24) >> 24));
  }

  writeInt(i) {
    this.ensureRemaining(4);
    this.buffer.putInt(i);
  }

  writeVarInt(var1) {
    if (((var1 & (-128)) != 0))
    {
      if (((var1 & (-16384)) != 0))
      {
        if (((var1 & (-2097152)) != 0))
        {
          if (((var1 & (-268435456)) != 0))
          {
            this.writeByte(((var1 >>> 28) | 128));
          }
          this.writeByte(((var1 >>> 21) | 128));
        }
        this.writeByte(((var1 >>> 14) | 128));
      }
      this.writeByte(((var1 >>> 7) | 128));
    }
    this.writeByte((var1 & 127));
  }

  writeLengthFromMark(var1) {
    (this.getArray()[((this.getOffset() - var1) - 4)] = ((((var1 >> 24)) << 24) >> 24));
    (this.getArray()[((this.getOffset() - var1) - 3)] = ((((var1 >> 16)) << 24) >> 24));
    (this.getArray()[((this.getOffset() - var1) - 2)] = ((((var1 >> 8)) << 24) >> 24));
    (this.getArray()[((this.getOffset() - var1) - 1)] = (((var1) << 24) >> 24));
  }

  writeLong(l) {
    this.ensureRemaining(8);
    this.buffer.putLong(l);
  }

  writeString(str) {
    this.writeBytes(__getBytes(str));
    this.writeByte(0);
  }

  flip() {
    this.buffer.flip();
    let b = new Int8Array(this.buffer.limit());
    this.buffer.get_(b);
    return b;
  }

  write(b) {
    this.buffer.put((((b) << 24) >> 24));
  }

}

