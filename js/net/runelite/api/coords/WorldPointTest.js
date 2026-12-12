import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WorldPoint } from './WorldPoint.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotEquals } from '../../../../../tools/runtime/org/junit/Assert.js';

export class WorldPointTest {
  static __clinitDone = false;
  static __clinit() {
    if (WorldPointTest.__clinitDone) return;
    WorldPointTest.__clinitDone = true;
  }

  getGetMirrorPoint() {
    let point;
    let converted;
    (point = new WorldPoint(3282, 6058, 0));
    (converted = WorldPoint.getMirrorPoint(point, true));
    assertNotEquals(point, converted);
    (point = new WorldPoint(3273, 6082, 2));
    (converted = WorldPoint.getMirrorPoint(point, true));
    assertNotEquals(point, converted);
    (point = new WorldPoint(2185, 3280, 0));
    (converted = WorldPoint.getMirrorPoint(point, true));
    assertEquals(point, converted);
    (converted = WorldPoint.getMirrorPoint(point, false));
    assertNotEquals(point, converted);
    (point = new WorldPoint(3165, 3477, 0));
    (converted = WorldPoint.getMirrorPoint(point, false));
    assertEquals(point, converted);
  }

}

