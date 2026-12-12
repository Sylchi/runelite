import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { concat } from '../../../../../tools/runtime/com/google/common/primitives/Bytes.js';
import { Ints } from '../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { CompressionType } from './jagex/CompressionType.js';
import { InputStream } from '../io/InputStream.js';
import { OutputStream } from '../io/OutputStream.js';
import { BZip2 } from '../util/BZip2.js';
import { Crc32 } from '../util/Crc32.js';
import { GZip } from '../util/GZip.js';
import { Xtea } from '../util/Xtea.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';

export class Container {
  data;
  compression = 0;
  revision = 0;
  crc = 0;

  static __ctorParams = {
    2: [{ type: "int" }, { type: "int" }],
  };

  constructor(compression, revision) {
    (this.compression = compression);
    (this.revision = revision);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Container.__clinitDone) return;
    Container.__clinitDone = true;
  }

  compress(data, keys) {
    let stream = new OutputStream();
    let compressedData;
    let length;
    switch (this.compression) {
      case CompressionType.NONE:
      case CompressionType.BZ2:
      case CompressionType.GZ:
      default:
    }
    (compressedData = Container.encrypt(compressedData, compressedData.length, keys));
    stream.writeByte(this.compression);
    stream.writeInt(length);
    stream.writeBytes(compressedData);
    if ((this.revision != (-1)))
    {
      stream.writeShort(this.revision);
    }
    (this.data = stream.flip());
    let crc32 = new Crc32();
    crc32.update(this.data, 0, (this.data.length - ((this.revision != (-1)) ? 2 : 0)));
    (this.crc = crc32.getHash());
  }

  static decompress(b, keys) {
    Container.__clinit();
    let stream = new InputStream(b);
    let compression = stream.readUnsignedByte();
    let compressedLength = stream.readInt();
    if ((compressedLength < 0))
    {
      throw new RuntimeException("Invalid data");
    }
    let crc32 = new Crc32();
    crc32.update(b, 0, 5);
    let data;
    switch (compression) {
      case CompressionType.NONE:
      case CompressionType.BZ2:
      case CompressionType.GZ:
      default:
    }
    let revision = (-1);
    if ((stream.remaining() >= 4))
    {
      (revision = stream.readInt());
    }
    else
    if ((stream.remaining() >= 2))
    {
      (revision = stream.readUnsignedShort());
    }
    let container = new Container(compression, revision);
    (container.data = data);
    (container.crc = crc32.getHash());
    return container;
  }

  static decrypt(data, length, keys) {
    Container.__clinit();
    if ((keys == null))
    {
      return data;
    }
    let xtea = new Xtea(keys);
    return xtea.decrypt(data, length);
  }

  static encrypt(data, length, keys) {
    Container.__clinit();
    if ((keys == null))
    {
      return data;
    }
    let xtea = new Xtea(keys);
    return xtea.encrypt(data, length);
  }

}

