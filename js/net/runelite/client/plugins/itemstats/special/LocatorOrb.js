import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { StatBoost } from '../StatBoost.js';
import { HITPOINTS } from '../stats/Stats.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class LocatorOrb extends StatBoost {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(HITPOINTS, false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (LocatorOrb.__clinitDone) return;
    LocatorOrb.__clinitDone = true;
  }

  heals(client) {
    let current = getStat().getValue(client);
    return ((-1) * Math.max(0, Math.min((current - 1), 10)));
  }

}

