import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Effect } from './Effect.js';
import { StatsChanges } from './StatsChanges.js';
import { Client } from '../../../api/Client.js';
import { StatChange } from './StatChange.js';

export class SingleEffect {
  static __clinitDone = false;
  static __clinit() {
    if (SingleEffect.__clinitDone) return;
    SingleEffect.__clinitDone = true;
  }

  calculate(client) {
    let c = new StatsChanges(1);
    let statChanges = c.getStatChanges();
    (statChanges[0] = this.effect(client));
    c.setPositivity(statChanges[0].getPositivity());
    return c;
  }

  effect(client) {
  }

}

