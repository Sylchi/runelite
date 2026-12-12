import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { DeltaCalculator } from './DeltaCalculator.js';

export class DeltaPercentage {
  perc;
  delta = 0;

  static __clinitDone = false;
  static __clinit() {
    if (DeltaPercentage.__clinitDone) return;
    DeltaPercentage.__clinitDone = true;
  }

  calculateDelta(max) {
    return (((((max * this.perc)) | 0) * ((this.delta >= 0) ? 1 : (-1))) + this.delta);
  }

}

