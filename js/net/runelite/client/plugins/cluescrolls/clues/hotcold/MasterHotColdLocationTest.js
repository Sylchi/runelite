import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { HotColdLocation } from './HotColdLocation.js';
import { Arrays } from '../../../../../../../../tools/runtime/java/util/Arrays.js';
import { Collectors } from '../../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { assertEquals } from '../../../../../../../../tools/runtime/org/junit/Assert.js';

export class MasterHotColdLocationTest {
  static __f_MASTER_HOT_COLD_LOCATIONS_done = false;
  static get MASTER_HOT_COLD_LOCATIONS() {
    if (!MasterHotColdLocationTest.__f_MASTER_HOT_COLD_LOCATIONS_done) { MasterHotColdLocationTest.__f_MASTER_HOT_COLD_LOCATIONS_done = true; MasterHotColdLocationTest.__f_MASTER_HOT_COLD_LOCATIONS = Arrays.stream(HotColdLocation.values()).filter((l) => (!l.isBeginnerClue())).collect(Collectors.toSet()); }
    return MasterHotColdLocationTest.__f_MASTER_HOT_COLD_LOCATIONS;
  }
  static set MASTER_HOT_COLD_LOCATIONS(v) { MasterHotColdLocationTest.__f_MASTER_HOT_COLD_LOCATIONS = v; MasterHotColdLocationTest.__f_MASTER_HOT_COLD_LOCATIONS_done = true; }
  static __f_EXPECTED_DIMENSION_SIZE_done = false;
  static get EXPECTED_DIMENSION_SIZE() {
    if (!MasterHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE_done) { MasterHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE_done = true; MasterHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE = 9; }
    return MasterHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE;
  }
  static set EXPECTED_DIMENSION_SIZE(v) { MasterHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE = v; MasterHotColdLocationTest.__f_EXPECTED_DIMENSION_SIZE_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (MasterHotColdLocationTest.__clinitDone) return;
    MasterHotColdLocationTest.__clinitDone = true;
  }

  beginnerHotColdLocationAreaTest() {
    for (const location of MasterHotColdLocationTest.MASTER_HOT_COLD_LOCATIONS)
    {
      assertEquals(MasterHotColdLocationTest.EXPECTED_DIMENSION_SIZE, location.getRect().height);
      assertEquals(MasterHotColdLocationTest.EXPECTED_DIMENSION_SIZE, location.getRect().width);
    }
  }

}

