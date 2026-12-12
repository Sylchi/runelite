import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BzStream } from './BzStream.js';
import { LibBZip2 } from './LibBZip2.js';
import { Memory } from '../../../../../tools/runtime/com/sun/jna/Memory.js';
import { ByteArrayInputStream } from '../../../../../tools/runtime/java/io/ByteArrayInputStream.js';
import { ByteArrayOutputStream } from '../../../../../tools/runtime/java/io/ByteArrayOutputStream.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { OutputStream } from '../../../../../tools/runtime/java/io/OutputStream.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { BZ_FINISH_OK } from './LibBZip2.js';
import { BZ_OK } from './LibBZip2.js';
import { BZ_STREAM_END } from './LibBZip2.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class BZip2 {
  static __f_USE_NATIVE_BZIP2_done = false;
  static get USE_NATIVE_BZIP2() {
    if (!BZip2.__f_USE_NATIVE_BZIP2_done) { BZip2.__f_USE_NATIVE_BZIP2_done = true; BZip2.__f_USE_NATIVE_BZIP2 = __eqIgnoreCase("true", System.getProperty("runelite.useNativeBzip")); }
    return BZip2.__f_USE_NATIVE_BZIP2;
  }
  static set USE_NATIVE_BZIP2(v) { BZip2.__f_USE_NATIVE_BZIP2 = v; BZip2.__f_USE_NATIVE_BZIP2_done = true; }
  static __f_BZIP_HEADER_done = false;
  static get BZIP_HEADER() {
    if (!BZip2.__f_BZIP_HEADER_done) { BZip2.__f_BZIP_HEADER_done = true; BZip2.__f_BZIP_HEADER = [66, 90, 104, 49]; }
    return BZip2.__f_BZIP_HEADER;
  }
  static set BZIP_HEADER(v) { BZip2.__f_BZIP_HEADER = v; BZip2.__f_BZIP_HEADER_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (BZip2.__clinitDone) return;
    BZip2.__clinitDone = true;
  }

  static compress(bytes) {
    BZip2.__clinit();
    return (BZip2.USE_NATIVE_BZIP2 ? BZip2.compressLibBZip2(bytes) : BZip2.compressApache(bytes));
  }

  static compressApache(bytes) {
    BZip2.__clinit();
    let is = new ByteArrayInputStream(bytes);
    let bout = new ByteArrayOutputStream();
    {
      const os = new BZip2CompressorOutputStream(bout, 1);
      try {
        is.transferTo(os);
      }
      finally
      {
        os.close();
      }
    }
    let out = bout.toByteArray();
    (BZip2.BZIP_HEADER[0] == out[0]);
    (BZip2.BZIP_HEADER[1] == out[1]);
    (BZip2.BZIP_HEADER[2] == out[2]);
    (BZip2.BZIP_HEADER[3] == out[3]);
    return Arrays.copyOfRange(out, BZip2.BZIP_HEADER.length, out.length);
  }

  static compressLibBZip2(data) {
    BZip2.__clinit();
    let libBZip2 = LibBZip2.INSTANCE;
    let stream = new BzStream();
    (stream.next_in = new Memory(data.length));
    (stream.avail_in = data.length);
    stream.next_in.write(0, data, 0, data.length);
    let outsz = 65536;
    let out = new Memory(outsz);
    (stream.next_out = out);
    (stream.avail_out = outsz);
    let buffer = new ByteArrayOutputStream();
    if ((libBZip2.BZ2_bzCompressInit(stream, 1, 0, 0) != BZ_OK))
    {
      throw new IOException("BZ2_bzCompressInit() error");
    }
    try {
      let offset = BZip2.BZIP_HEADER.length;
      let i;
      do
      {
        (i = libBZip2.BZ2_bzCompress(stream, LibBZip2.BZ_FINISH));
        if (((i == BZ_FINISH_OK) || (i == BZ_STREAM_END)))
        {
          let wrote = (outsz - stream.avail_out);
          buffer.write(out.getByteArray(offset, (wrote - offset)));
          (offset = 0);
          (stream.next_out = out);
          (stream.avail_out = outsz);
        }
        else
        {
          throw new IOException("BZ2_bzCompress() error");
        }
      }
      while ((i != BZ_STREAM_END));
    }
    finally
    {
      if ((libBZip2.BZ2_bzCompressEnd(stream) != BZ_OK))
      {
        throw new IOException("BZ2_bzCompressEnd() error");
      }
    }
    return buffer.toByteArray();
  }

  static decompress(bytes, len) {
    BZip2.__clinit();
    let data = new Int8Array((len + BZip2.BZIP_HEADER.length));
    System.arraycopy(BZip2.BZIP_HEADER, 0, data, 0, BZip2.BZIP_HEADER.length);
    System.arraycopy(bytes, 0, data, BZip2.BZIP_HEADER.length, len);
    let os = new ByteArrayOutputStream();
    {
      const is = new BZip2CompressorInputStream(new ByteArrayInputStream(data));
      try {
        is.transferTo(os);
      }
      finally
      {
        is.close();
      }
    }
    return os.toByteArray();
  }

}

