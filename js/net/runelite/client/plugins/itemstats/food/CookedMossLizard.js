import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { FoodBase } from '../FoodBase.js';
import { COOKING } from '../stats/Stats.js';
import { HUNTER } from '../stats/Stats.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class CookedMossLizard extends FoodBase {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CookedMossLizard.__clinitDone) return;
    CookedMossLizard.__clinitDone = true;
  }

  heals(client) {
    let cooking = (Math.trunc(COOKING.getValue(client) / 3));
    let hunter = (Math.trunc(HUNTER.getValue(client) / 2));
    return Math.min(cooking, hunter);
  }

}

