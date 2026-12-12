import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { FaloTheBardClue } from './FaloTheBardClue.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';

export class FaloTheBardClueTest {
  static __clinitDone = false;
  static __clinit() {
    if (FaloTheBardClueTest.__clinitDone) return;
    FaloTheBardClueTest.__clinitDone = true;
  }

  forTextEmptyString() {
    assertNull(FaloTheBardClue.forText(""));
  }

}

