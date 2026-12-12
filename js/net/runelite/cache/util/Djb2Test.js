import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Djb2 } from './Djb2.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';

export class Djb2Test {
  static __clinitDone = false;
  static __clinit() {
    if (Djb2Test.__clinitDone) return;
    Djb2Test.__clinitDone = true;
  }

  testHash() {
    let hash = Djb2.hash("l49_52");
    assertEquals((-1153204821), hash);
  }

}

