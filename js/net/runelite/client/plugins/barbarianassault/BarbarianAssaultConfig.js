import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class BarbarianAssaultConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BarbarianAssaultConfig.__clinitDone) return;
    BarbarianAssaultConfig.__clinitDone = true;
  }

  showTimer() {
    return true;
  }

  showHealerBars() {
    return true;
  }

  waveTimes() {
    return true;
  }

}

