import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FairyRing } from './FairyRing.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { isSorted } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FairyRingTest {
  static __clinitDone = false;
  static __clinit() {
    if (FairyRingTest.__clinitDone) return;
    FairyRingTest.__clinitDone = true;
  }

  testFairyRingsAlphabetized() {
    assertTrue(isSorted(Stream.of_(FairyRing.values()).map(__mref(FairyRing, "name")).toArray(__mref(String, "new"))));
  }

}

