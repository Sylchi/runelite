import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { InputStream } from './InputStream.js';
import { OutputStream } from './OutputStream.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class OutputStreamTest {
  static __clinitDone = false;
  static __clinit() {
    if (OutputStreamTest.__clinitDone) return;
    OutputStreamTest.__clinitDone = true;
  }

  testWriteBigSmart() {
    let os = new OutputStream();
    os.writeBigSmart(42);
    os.writeBigSmart(70000);
    os.writeBigSmart(65535);
    let is = new InputStream(os.getArray());
    assertEquals(42, is.readBigSmart());
    assertEquals(70000, is.readBigSmart());
    assertEquals(65535, is.readBigSmart());
  }

  testWriteString() {
    let c = [32, 160];
    let str = new String(c, 0, c.length);
    let os = new OutputStream();
    os.writeString(str);
    assertEquals(3, os.getOffset());
  }

}

