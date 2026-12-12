import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { StatBoost } from './StatBoost.js';
import { DeltaCalculator } from './delta/DeltaCalculator.js';
import { Stat } from './stats/Stat.js';
import { Client } from '../../../api/Client.js';

export class BoostedStatBoost extends StatBoost {
  deltaCalculator;

  static __ctorParams = {
    3: [{ type: "Stat", ctor: () => Stat }, { type: "boolean" }, { type: "DeltaCalculator" }],
  };

  constructor(stat, boost, deltaCalculator) {
    super(stat, boost);
    (this.deltaCalculator = deltaCalculator);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BoostedStatBoost.__clinitDone) return;
    BoostedStatBoost.__clinitDone = true;
  }

  heals(client) {
    let value_ = getStat().getValue(client);
    return this.deltaCalculator.calculateDelta(value_);
  }

}

