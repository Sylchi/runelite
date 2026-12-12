import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { EAST } from './Direction.js';
import { NORTH } from './Direction.js';
import { SOUTH } from './Direction.js';
import { WEST } from './Direction.js';
import { IllegalStateException } from '../../../../../tools/runtime/java/lang/IllegalStateException.js';

export class Angle {
  angle = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Angle.__clinitDone) return;
    Angle.__clinitDone = true;
  }

  getNearestDirection() {
    let round = (this.angle >>> 9);
    let up = (this.angle & 256);
    if ((up != 0))
    {
      (round++);
    }
    switch ((round & 3)) {
      case 0:
      case 1:
      case 2:
      case 3:
      default:
    }
  }

}

