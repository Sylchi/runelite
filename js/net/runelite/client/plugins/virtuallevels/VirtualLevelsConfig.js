import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class VirtualLevelsConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (VirtualLevelsConfig.__clinitDone) return;
    VirtualLevelsConfig.__clinitDone = true;
  }

  virtualTotalLevel() {
    return true;
  }

}

