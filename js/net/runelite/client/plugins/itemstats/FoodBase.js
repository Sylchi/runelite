import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { StatBoost } from './StatBoost.js';
import { Stats } from './stats/Stats.js';

export class FoodBase extends StatBoost {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(Stats.HITPOINTS, false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FoodBase.__clinitDone) return;
    FoodBase.__clinitDone = true;
  }

}

