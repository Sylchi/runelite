import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Angle } from './Angle.js';
import { NORTH } from './Direction.js';
import { WEST } from './Direction.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';

export class AngleTest {
  static __clinitDone = false;
  static __clinit() {
    if (AngleTest.__clinitDone) return;
    AngleTest.__clinitDone = true;
  }

  getNearestDirection() {
    let angle = new Angle((512 + 10));
    assertEquals(WEST, angle.getNearestDirection());
    (angle = new Angle(((512 + 256) + 1)));
    assertEquals(NORTH, angle.getNearestDirection());
  }

}

