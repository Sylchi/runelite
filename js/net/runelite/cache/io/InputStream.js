import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ByteBuffer } from '../../../../../tools/runtime/java/nio/ByteBuffer.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { InputStream as InputStream_J } from '../../../../../tools/runtime/java/io/InputStream.js';
import { IllegalStateException } from '../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { StringBuilder } from '../../../../../tools/runtime/java/lang/StringBuilder.js';

export class InputStream extends InputStream_J {
  static __f_CHARACTERS_done = false;
  static get CHARACTERS() {
    if (!InputStream.__f_CHARACTERS_done) { InputStream.__f_CHARACTERS_done = true; InputStream.__f_CHARACTERS = [8364, 0, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, 0, 381, 0, 0, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, 0, 382, 376]; }
    return InputStream.__f_CHARACTERS;
  }
  static set CHARACTERS(v) { InputStream.__f_CHARACTERS = v; InputStream.__f_CHARACTERS_done = true; }
  buffer;

  static __ctorParams = {
    1: [{ type: "byte" }],
  };

  constructor(buffer) {
    super(...arguments);
    (this.buffer = ByteBuffer.wrap(buffer));
  }

  static __clinitDone = false;
  static __clinit() {
    if (InputStream.__clinitDone) return;
    InputStream.__clinitDone = true;
  }

  getArray() {
    this.buffer.hasArray();
    return this.buffer.array();
  }

  toString() {
    return (("InputStream{buffer=" + this.buffer) + 125);
  }

  skip(length) {
    let pos = this.buffer.position();
    (pos += length);
    this.buffer.position(pos);
  }

  setOffset(offset) {
    this.buffer.position(offset);
  }

  getOffset() {
    return this.buffer.position();
  }

  getLength() {
    return this.buffer.limit();
  }

  remaining() {
    return this.buffer.remaining();
  }

  readByte() {
    return this.buffer.get_();
  }

  readBytes(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.readBytes$3(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.readBytes$1(...__args);
    }
  }

  readBytes$3(buffer, off, len) {
    this.buffer.get_(buffer, off, len);
  }

  readBytes$1(buffer) {
    this.buffer.get_(buffer);
  }

  readUnsignedByte() {
    return (this.readByte() & 255);
  }

  readUnsignedShort() {
    return (this.buffer.getShort() & 65535);
  }

  readShort() {
    return this.buffer.getShort();
  }

  readUnsigned24BitInt() {
    return (((this.readUnsignedByte() << 16) + (this.readUnsignedByte() << 8)) + this.readUnsignedByte());
  }

  readSigned24BitInt() {
    let i = this.readUnsigned24BitInt();
    if ((i > 8388607))
    {
      (i -= 16777216);
    }
    return i;
  }

  readInt() {
    return this.buffer.getInt();
  }

  readLong() {
    return this.buffer.getLong();
  }

  peek() {
    return this.buffer.get_(this.buffer.position());
  }

  readBigSmart() {
    return ((this.peek() >= 0) ? (this.readUnsignedShort() & 65535) : (this.readInt() & Integer.MAX_VALUE));
  }

  readBigSmart2() {
    if ((this.peek() < 0))
    {
      return (this.readInt() & Integer.MAX_VALUE);
    }
    let value_ = this.readUnsignedShort();
    return ((value_ == 32767) ? (-1) : value_);
  }

  readShortSmart() {
    let peek = (this.peek() & 255);
    return ((peek < 128) ? (this.readUnsignedByte() - 64) : (this.readUnsignedShort() - 49152));
  }

  readUnsignedShortSmartMinusOne() {
    let peek = (this.peek() & 255);
    return ((peek < 128) ? (this.readUnsignedByte() - 1) : (this.readUnsignedShort() - 32769));
  }

  readUnsignedShortSmart() {
    let peek = (this.peek() & 255);
    return ((peek < 128) ? this.readUnsignedByte() : (this.readUnsignedShort() - 32768));
  }

  readUnsignedIntSmartShortCompat() {
    let var1 = 0;
    let var2;
    for ((var2 = this.readUnsignedShortSmart()); (var2 == 32767); (var2 = this.readUnsignedShortSmart()))
    {
      (var1 += 32767);
    }
    (var1 += var2);
    return var1;
  }

  readString() {
    let sb = new StringBuilder();
    for (; ; )
    {
      let ch = this.readUnsignedByte();
      if ((ch == 0))
      {
        break;
      }
      if (((ch >= 128) && (ch < 160)))
      {
        let var7 = InputStream.CHARACTERS[(ch - 128)];
        if ((0 == var7))
        {
          (var7 = 63);
        }
        (ch = var7);
      }
      sb.append(((ch) & 0xffff));
    }
    return sb.toString();
  }

  readString2() {
    if ((this.readByte() != 0))
    {
      throw new IllegalStateException("Invalid jstr2");
    }
    else
    {
      return this.readString();
    }
  }

  readStringOrNull() {
    if ((this.peek() != 0))
    {
      return this.readString();
    }
    else
    {
      this.readByte();
      return null;
    }
  }

  readVarInt() {
    let var1 = this.readByte();
    let var2;
    for ((var2 = 0); (var1 < 0); (var1 = this.readByte()))
    {
      (var2 = ((var2 | (var1 & 127)) << 7));
    }
    return (var2 | var1);
  }

  readVarInt2() {
    let value_ = 0;
    let bits = 0;
    let read;
    do
    {
      (read = this.readUnsignedByte());
      (value_ |= ((read & 127) << bits));
      (bits += 7);
    }
    while ((read > 127));
    return value_;
  }

  readParams() {
    let out = new HashMap();
    let size = this.readUnsignedByte();
    for (let i = 0; (i < size); (i++))
    {
      let var4 = this.readUnsignedByte();
      let paramID = this.readUnsigned24BitInt();
      let value_;
      if ((var4 == 1))
      {
        (value_ = this.readString());
      }
      else
      if ((var4 == 2))
      {
        (value_ = this.readLong());
      }
      else
      {
        (value_ = this.readInt());
      }
      out.put(paramID, value_);
    }
    return out;
  }

  getRemaining() {
    let b = new Int8Array(this.buffer.remaining());
    this.buffer.get_(b);
    return b;
  }

  read() {
    return this.readUnsignedByte();
  }

}

