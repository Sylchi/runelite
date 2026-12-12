import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FoodBase } from './FoodBase.js';
import { DeltaCalculator } from './delta/DeltaCalculator.js';
import { Client } from '../../../api/Client.js';

export class Food extends FoodBase {
  p;

  static __ctorParams = {
    1: [{ type: "DeltaCalculator" }],
  };

  constructor(p) {
    super(...arguments);
    (this.p = p);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Food.__clinitDone) return;
    Food.__clinitDone = true;
  }

  heals(client) {
    return this.p.calculateDelta(getStat().getMaximum(client));
  }

}

