import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { StatBoost } from '../StatBoost.js';
import { HITPOINTS } from '../stats/Stats.js';

export class CaveNightshade extends StatBoost {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(HITPOINTS, false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CaveNightshade.__clinitDone) return;
    CaveNightshade.__clinitDone = true;
  }

  heals(client) {
    let currentHP = this.getStat().getValue(client);
    if ((currentHP < 20))
    {
      return (Math.trunc((-currentHP) / 2));
    }
    else
    {
      return (-15);
    }
  }

}

