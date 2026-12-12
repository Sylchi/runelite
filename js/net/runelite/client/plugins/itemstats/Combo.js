import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Effect } from './Effect.js';
import { Positivity } from './Positivity.js';
import { StatsChanges } from './StatsChanges.js';
import { Client } from '../../../api/Client.js';
import { SingleEffect } from './SingleEffect.js';
import { StatChange } from './StatChange.js';

export class Combo {
  calcs;

  constructor(a0) {
    this.calcs = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Combo.__clinitDone) return;
    Combo.__clinitDone = true;
  }

  calculate(client) {
    let out = new StatsChanges(this.calcs.length);
    let statChanges = out.getStatChanges();
    let positivity = Positivity.NO_CHANGE;
    for (let i = 0; (i < this.calcs.length); (i++))
    {
      (statChanges[i] = this.calcs[i].effect(client));
      if ((positivity.ordinal() < statChanges[i].getPositivity().ordinal()))
      {
        (positivity = statChanges[i].getPositivity());
      }
    }
    out.setPositivity(positivity);
    return out;
  }

}

