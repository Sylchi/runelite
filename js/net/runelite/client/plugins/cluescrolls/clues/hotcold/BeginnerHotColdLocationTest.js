import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { HotColdLocation } from './HotColdLocation.js';
import { Arrays } from '../../../../../../../../tools/runtime/java/util/Arrays.js';
import { Collectors } from '../../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { assertEquals } from '../../../../../../../../tools/runtime/org/junit/Assert.js';

export class BeginnerHotColdLocationTest {
  static __f_BEGINNER_HOT_COLD_LOCATIONS_done = false;
  static get BEGINNER_HOT_COLD_LOCATIONS() {
    if (!BeginnerHotColdLocationTest.__f_BEGINNER_HOT_COLD_LOCATIONS_done) { BeginnerHotColdLocationTest.__f_BEGINNER_HOT_COLD_LOCATIONS_done = true; BeginnerHotColdLocationTest.__f_BEGINNER_HOT_COLD_LOCATIONS = Arrays.stream(HotColdLocation.values()).filter(__mref(HotColdLocation, "isBeginnerClue")).collect(Collectors.toSet()); }
    return BeginnerHotColdLocationTest.__f_BEGINNER_HOT_COLD_LOCATIONS;
  }
  static set BEGINNER_HOT_COLD_LOCATIONS(v) { BeginnerHotColdLocationTest.__f_BEGINNER_HOT_COLD_LOCATIONS = v; BeginnerHotColdLocationTest.__f_BEGINNER_HOT_COLD_LOCATIONS_done = true; }
  static __f_EXPECTED_DIMENSION_SIZE_done = false;
  static get EXPECTED_DIMENSION_SIZE() {
    if (!BeginnerHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE_done) { BeginnerHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE_done = true; BeginnerHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE = 7; }
    return BeginnerHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE;
  }
  static set EXPECTED_DIMENSION_SIZE(v) { BeginnerHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE = v; BeginnerHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (BeginnerHotColdLocationTest.__clinitDone) return;
    BeginnerHotColdLocationTest.__clinitDone = true;
  }

  beginnerHotColdLocationAreaTest() {
    for (const location of BeginnerHotColdLocationTest.BEGINNER_HOT_COLD_LOCATIONS)
    {
      assertEquals(BeginnerHotColdLocationTest.EXPECTED_DIMENSION_SIZE, location.getRect().height);
      assertEquals(BeginnerHotColdLocationTest.EXPECTED_DIMENSION_SIZE, location.getRect().width);
    }
  }

}

