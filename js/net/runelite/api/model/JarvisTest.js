import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Jarvis } from './Jarvis.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Point } from '../Point.js';
import { Assert } from '../../../../../tools/runtime/org/junit/Assert.js';

export class JarvisTest {
  static __clinitDone = false;
  static __clinit() {
    if (JarvisTest.__clinitDone) return;
    JarvisTest.__clinitDone = true;
  }

  test() {
    let points = [new Point(0, 3), new Point(1, 1), new Point(2, 2), new Point(4, 4), new Point(0, 0), new Point(1, 2), new Point(3, 1), new Point(3, 3)];
    let result = Jarvis.convexHull(Arrays.asList(points));
    Assert.assertEquals(4, result.size());
    Assert.assertEquals(new Point(0, 0), result.get_(0));
    Assert.assertEquals(new Point(0, 3), result.get_(1));
    Assert.assertEquals(new Point(4, 4), result.get_(2));
    Assert.assertEquals(new Point(3, 1), result.get_(3));
  }

  test2() {
    let points = [new Point(0, 3), new Point(4, 2), new Point(3, 5), new Point(5, 3), new Point(3, 0), new Point(1, 1), new Point(1, 2), new Point(2, 2)];
    let result = Jarvis.convexHull(Arrays.asList(points));
    Assert.assertEquals(5, result.size());
    Assert.assertEquals(new Point(0, 3), result.get_(0));
    Assert.assertEquals(new Point(3, 5), result.get_(1));
    Assert.assertEquals(new Point(5, 3), result.get_(2));
    Assert.assertEquals(new Point(3, 0), result.get_(3));
    Assert.assertEquals(new Point(1, 1), result.get_(4));
  }

  testCollinear() {
    let points = [new Point(604, 76), new Point(609, 81), new Point(606, 78), new Point(602, 74), new Point(610, 74), new Point(609, 77), new Point(602, 72), new Point(606, 77), new Point(611, 77), new Point(607, 72), new Point(616, 74), new Point(611, 70), new Point(611, 71), new Point(610, 73), new Point(614, 82), new Point(615, 79), new Point(615, 77), new Point(615, 76), new Point(634, 71), new Point(604, 76)];
    Jarvis.convexHull(Arrays.asList(points));
  }

}

