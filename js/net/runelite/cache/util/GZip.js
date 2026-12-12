import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ByteArrayInputStream } from '../../../../../tools/runtime/java/io/ByteArrayInputStream.js';
import { ByteArrayOutputStream } from '../../../../../tools/runtime/java/io/ByteArrayOutputStream.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { OutputStream } from '../../../../../tools/runtime/java/io/OutputStream.js';
import { GZIPInputStream } from '../../../../../tools/runtime/java/util/zip/GZIPInputStream.js';
import { GZIPOutputStream } from '../../../../../tools/runtime/java/util/zip/GZIPOutputStream.js';

export class GZip {
  static __clinitDone = false;
  static __clinit() {
    if (GZip.__clinitDone) return;
    GZip.__clinitDone = true;
  }

  static compress(bytes) {
    GZip.__clinit();
    let bout = new ByteArrayOutputStream();
    {
      const is = new ByteArrayInputStream(bytes);
      const os = new GZIPOutputStream(bout);
      try {
        is.transferTo(os);
      }
      finally
      {
        is.close();
        os.close();
      }
    }
    let out = bout.toByteArray();
    (out[9] = 0);
    return out;
  }

  static decompress(bytes, len) {
    GZip.__clinit();
    let os = new ByteArrayOutputStream();
    {
      const is = new GZIPInputStream(new ByteArrayInputStream(bytes, 0, len));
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

