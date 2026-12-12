import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class RegenMeterConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RegenMeterConfig.__clinitDone) return;
    RegenMeterConfig.__clinitDone = true;
  }

  showHitpoints() {
    return true;
  }

  showSpecial() {
    return true;
  }

  showWhenNoChange() {
    return false;
  }

  getNotifyBeforeHpRegenSeconds() {
    return 0;
  }

}

