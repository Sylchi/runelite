import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MinigameLocation } from './MinigameLocation.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { isSorted } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MinigameLocationTest {
  static __clinitDone = false;
  static __clinit() {
    if (MinigameLocationTest.__clinitDone) return;
    MinigameLocationTest.__clinitDone = true;
  }

  testMinigameLocationsAlphabetized() {
    assertTrue("Minigame location entries must be in alphabetical order", isSorted(Stream.of_(MinigameLocation.values()).map(__mref(Enum, "name")).toArray(__mref(String, "new"))));
  }

  testUniqueWorldPoints() {
    assertEquals("Minigame location entries must have unique world points", Stream.of_(MinigameLocation.values()).map(__mref(MinigameLocation, "getLocation")).distinct().count(), MinigameLocation.values().length);
  }

}

