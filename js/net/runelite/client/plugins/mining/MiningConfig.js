import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class MiningConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MiningConfig.__clinitDone) return;
    MiningConfig.__clinitDone = true;
  }

  statTimeout() {
    return 5;
  }

  showMiningStats() {
    return true;
  }

}

