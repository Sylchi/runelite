import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { MapClue } from './MapClue.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';

export class MapClueTest {
  static __clinitDone = false;
  static __clinit() {
    if (MapClueTest.__clinitDone) return;
    MapClueTest.__clinitDone = true;
  }

  uniqueIds() {
    let clueIds = MapClue.CLUES.stream().mapToInt(__mref(MapClue, "getItemId")).boxed().collect(Collectors.toUnmodifiableSet());
    assertEquals(MapClue.CLUES.size(), clueIds.size());
  }

}

