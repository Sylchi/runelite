import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FairyRingLocation } from './FairyRingLocation.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { FairyRing } from '../fairyring/FairyRing.js';
import { isSorted } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FairyRingLocationTest {
  static __clinitDone = false;
  static __clinit() {
    if (FairyRingLocationTest.__clinitDone) return;
    FairyRingLocationTest.__clinitDone = true;
  }

  testFairyRingsAlphabetized() {
    assertTrue(isSorted(Stream.of_(FairyRingLocation.values()).map(__mref(FairyRingLocation, "name")).toArray(__mref(String, "new"))));
  }

  testFairyRingsInFairyRingPlugin() {
    let fairyRings = Stream.of_(FairyRing.values()).map(__mref(FairyRing, "name")).collect(Collectors.toSet());
    for (const r of FairyRingLocation.values())
    {
      assertTrue((r.name() + " is not in fairy ring plugin's enum"), fairyRings.contains(r.getCode()));
    }
  }

}

