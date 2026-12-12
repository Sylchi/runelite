import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Xtea } from './Xtea.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { assertArrayEquals } from '../../../../../tools/runtime/org/junit/Assert.js';

export class XteaTest {
  static __clinitDone = false;
  static __clinit() {
    if (XteaTest.__clinitDone) return;
    XteaTest.__clinitDone = true;
  }

  test() {
    let data = __getBytes("testtesttest1");
    let key = [4, 8, 15, 16];
    let encrypted = [121, (-18), 48, 64, 120, (-42), (-113), 77, 116, 101, 115, 116, 49];
    let xtea = new Xtea(key);
    let encData = xtea.encrypt(data, data.length);
    assertArrayEquals(encrypted, encData);
    (xtea = new Xtea(key));
    let decData = xtea.decrypt(encData, encData.length);
    assertArrayEquals(data, decData);
  }

}

