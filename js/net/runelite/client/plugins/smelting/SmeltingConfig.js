import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class SmeltingConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SmeltingConfig.__clinitDone) return;
    SmeltingConfig.__clinitDone = true;
  }

  statTimeout() {
    return 5;
  }

}

