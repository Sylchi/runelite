import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { FairyRingClue } from './FairyRingClue.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';

export class FairyRingClueTest {
  static __clinitDone = false;
  static __clinit() {
    if (FairyRingClueTest.__clinitDone) return;
    FairyRingClueTest.__clinitDone = true;
  }

  forTextEmptyString() {
    assertNull(FairyRingClue.forText(""));
  }

  uniqueIds() {
    let clueIds = FairyRingClue.CLUES.stream().mapToInt(__mref(FairyRingClue, "getItemId")).boxed().collect(Collectors.toUnmodifiableSet());
    assertEquals(FairyRingClue.CLUES.size(), clueIds.size());
  }

}

