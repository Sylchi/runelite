import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { GZip } from './GZip.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { Deflater } from '../../../../../tools/runtime/java/util/zip/Deflater.js';
import { assertArrayEquals } from '../../../../../tools/runtime/org/junit/Assert.js';

export class GZipTest {
  static __f_GZIP_MAGIC_done = false;
  static get GZIP_MAGIC() {
    if (!GZipTest.__f_GZIP_MAGIC_done) { GZipTest.__f_GZIP_MAGIC_done = true; GZipTest.__f_GZIP_MAGIC = 35615; }
    return GZipTest.__f_GZIP_MAGIC;
  }
  static set GZIP_MAGIC(v) { GZipTest.__f_GZIP_MAGIC = v; GZipTest.__f_GZIP_MAGIC_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (GZipTest.__clinitDone) return;
    GZipTest.__clinitDone = true;
  }

  testCompress() {
    let data = GZip.compress(__getBytes("data"));
    let header = [(((GZipTest.GZIP_MAGIC) << 24) >> 24), ((((GZipTest.GZIP_MAGIC >> 8)) << 24) >> 24), Deflater.DEFLATED, 0, 0, 0, 0, 0, 0, 0];
    assertArrayEquals(header, Arrays.copyOfRange(data, 0, header.length));
  }

}

