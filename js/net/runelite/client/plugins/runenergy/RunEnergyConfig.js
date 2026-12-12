import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class RunEnergyConfig extends Config {
  GROUP_NAME = "runenergy";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunEnergyConfig.__clinitDone) return;
    RunEnergyConfig.__clinitDone = true;
  }

  ringOfEnduranceChargeMessage() {
    return true;
  }

  replaceOrbText() {
    return false;
  }

}

