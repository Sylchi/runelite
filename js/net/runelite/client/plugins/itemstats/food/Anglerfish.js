import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { FoodBase } from '../FoodBase.js';

export class Anglerfish extends FoodBase {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setBoost(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Anglerfish.__clinitDone) return;
    Anglerfish.__clinitDone = true;
  }

  heals(client) {
    let maxHP = getStat().getMaximum(client);
    let C;
    if ((maxHP <= 24))
    {
      (C = 2);
    }
    else
    if ((maxHP <= 49))
    {
      (C = 4);
    }
    else
    if ((maxHP <= 74))
    {
      (C = 6);
    }
    else
    if ((maxHP <= 92))
    {
      (C = 8);
    }
    else
    {
      (C = 13);
    }
    return ((Math.trunc(maxHP / 10)) + C);
  }

}

