import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { FoodBase } from '../FoodBase.js';
import { COOKING } from '../stats/Stats.js';
import { FISHING } from '../stats/Stats.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class CookedBream extends FoodBase {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CookedBream.__clinitDone) return;
    CookedBream.__clinitDone = true;
  }

  heals(client) {
    let cooking = (Math.trunc(COOKING.getValue(client) / 3));
    let fishing = (Math.trunc(FISHING.getValue(client) / 3));
    return Math.max(7, Math.min(cooking, fishing));
  }

}

