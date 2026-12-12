import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Positivity } from './Positivity.js';
import { RangeStatChange } from './RangeStatChange.js';
import { SingleEffect } from './SingleEffect.js';
import { Client } from '../../../api/Client.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { StatBoost } from './StatBoost.js';
import { StatChange } from './StatChange.js';

export class RangeStatBoost extends SingleEffect {
  a;
  b;

  static __ctorParams = {
    2: [{ type: "StatBoost", ctor: () => StatBoost }, { type: "StatBoost", ctor: () => StatBoost }],
  };

  constructor(a, b) {
    super(...arguments);
    (a.getStat() == b.getStat());
    (this.a = a);
    (this.b = b);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RangeStatBoost.__clinitDone) return;
    RangeStatBoost.__clinitDone = true;
  }

  effect(client) {
    let changeA = this.a.effect(client);
    let changeB = this.b.effect(client);
    let r = new RangeStatChange();
    r.setMinAbsolute(Math.min(changeA.getAbsolute(), changeB.getAbsolute()));
    r.setAbsolute(Math.max(changeA.getAbsolute(), changeB.getAbsolute()));
    r.setMinRelative(Math.min(changeA.getRelative(), changeB.getRelative()));
    r.setRelative(Math.max(changeA.getRelative(), changeB.getRelative()));
    r.setMinTheoretical(Math.min(changeA.getTheoretical(), changeB.getTheoretical()));
    r.setTheoretical(Math.max(changeA.getTheoretical(), changeB.getTheoretical()));
    r.setStat(changeA.getStat());
    let avg = (Math.trunc((changeA.getPositivity().ordinal() + changeB.getPositivity().ordinal()) / 2));
    r.setPositivity(Positivity.values()[avg]);
    return r;
  }

}

