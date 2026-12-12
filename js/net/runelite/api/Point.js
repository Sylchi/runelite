import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Math } from '../../../../tools/runtime/java/lang/Math.js';

export class Point {
  x = 0;
  y = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Point.__clinitDone) return;
    Point.__clinitDone = true;
  }

  distanceTo(other) {
    return ((Math.hypot((getX() - other.getX()), (getY() - other.getY()))) | 0);
  }

}

