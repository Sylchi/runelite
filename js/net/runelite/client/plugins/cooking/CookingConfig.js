import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class CookingConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CookingConfig.__clinitDone) return;
    CookingConfig.__clinitDone = true;
  }

  statTimeout() {
    return 5;
  }

  fermentTimer() {
    return true;
  }

}

