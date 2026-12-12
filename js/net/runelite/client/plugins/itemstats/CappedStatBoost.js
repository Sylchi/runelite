import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { StatBoost } from './StatBoost.js';
import { Client } from '../../../api/Client.js';
import { DeltaCalculator } from './delta/DeltaCalculator.js';
import { Stat } from './stats/Stat.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class CappedStatBoost extends StatBoost {
  deltaCalculator;
  capCalculator;

  static __ctorParams = {
    3: [{ type: "Stat", ctor: () => Stat }, { type: "DeltaCalculator" }, { type: "DeltaCalculator" }],
  };

  constructor(stat, deltaCalculator, capCalculator) {
    super(stat, true);
    (this.deltaCalculator = deltaCalculator);
    (this.capCalculator = capCalculator);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CappedStatBoost.__clinitDone) return;
    CappedStatBoost.__clinitDone = true;
  }

  heals(client) {
    let max = getStat().getMaximum(client);
    let current = Math.min(getStat().getValue(client), max);
    let delta = this.deltaCalculator.calculateDelta(max);
    let cap = this.capCalculator.calculateDelta(max);
    if (((delta + current) <= (max + cap)))
    {
      return delta;
    }
    return ((max + cap) - current);
  }

}

