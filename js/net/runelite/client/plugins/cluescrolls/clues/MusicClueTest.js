import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { MusicClue } from './MusicClue.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';

export class MusicClueTest {
  static __clinitDone = false;
  static __clinit() {
    if (MusicClueTest.__clinitDone) return;
    MusicClueTest.__clinitDone = true;
  }

  forTextEmptyString() {
    assertNull(MusicClue.forText(""));
  }

  uniqueIds() {
    let clueIds = MusicClue.CLUES.stream().mapToInt(__mref(MusicClue, "getItemId")).boxed().collect(Collectors.toUnmodifiableSet());
    assertEquals(MusicClue.CLUES.size(), clueIds.size());
  }

}

