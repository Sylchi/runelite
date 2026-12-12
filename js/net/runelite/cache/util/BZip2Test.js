import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BZip2 } from './BZip2.js';
import { LibBZip2 } from './LibBZip2.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Random } from '../../../../../tools/runtime/java/util/Random.js';
import { assertArrayEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assumeNoException } from '../../../../../tools/runtime/org/junit/Assume.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class BZip2Test {
  static __clinitDone = false;
  static __clinit() {
    if (BZip2Test.__clinitDone) return;
    BZip2Test.__clinitDone = true;
  }

  static beforeClass() {
    BZip2Test.__clinit();
    try {
      let l = LibBZip2.INSTANCE;
    }
    catch (ex)
    {
      assumeNoException(ex);
    }
  }

  testLibBZip2Small() {
    let data = __getBytes("runelite");
    let ddata = BZip2.compressLibBZip2(data);
    let idata = BZip2.decompress(ddata, ddata.length);
    assertEquals("runelite", new String(idata));
  }

  testLibBZipLarge() {
    let data = new Int8Array((1024 * 1024));
    let r = new Random(42);
    r.nextBytes(data);
    let ddata = BZip2.compressLibBZip2(data);
    let idata = BZip2.decompress(ddata, ddata.length);
    assertArrayEquals(data, idata);
  }

}

