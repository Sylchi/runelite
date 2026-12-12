import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';

export class MinnowSpot {
  loc;
  time;

  constructor(a0, a1) {
    this.loc = a0;
    this.time = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MinnowSpot.__clinitDone) return;
    MinnowSpot.__clinitDone = true;
  }

}

