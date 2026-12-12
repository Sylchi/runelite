import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Stat } from './Stat.js';
import { Client } from '../../../../api/Client.js';

export class EnergyStat extends Stat {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super("Run Energy");
  }

  static __clinitDone = false;
  static __clinit() {
    if (EnergyStat.__clinitDone) return;
    EnergyStat.__clinitDone = true;
  }

  getValue(client) {
    return (Math.trunc(client.getEnergy() / 100));
  }

  getMaximum(client) {
    return 100;
  }

}

