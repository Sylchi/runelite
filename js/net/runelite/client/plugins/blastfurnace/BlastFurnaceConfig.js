import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class BlastFurnaceConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastFurnaceConfig.__clinitDone) return;
    BlastFurnaceConfig.__clinitDone = true;
  }

  showConveyorBelt() {
    return false;
  }

  showBarDispenser() {
    return false;
  }

  showCofferTime() {
    return true;
  }

}

