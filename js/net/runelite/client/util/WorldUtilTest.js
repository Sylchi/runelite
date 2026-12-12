import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WorldUtil } from './WorldUtil.js';
import { EnumSet } from '../../../../../tools/runtime/java/util/EnumSet.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';

export class WorldUtilTest {
  static __clinitDone = false;
  static __clinit() {
    if (WorldUtilTest.__clinitDone) return;
    WorldUtilTest.__clinitDone = true;
  }

  testToWorldTypes() {
    assertEquals(WorldType.values().length, WorldUtil.toWorldTypes(EnumSet.allOf((WorldType).class)).size());
  }

}

