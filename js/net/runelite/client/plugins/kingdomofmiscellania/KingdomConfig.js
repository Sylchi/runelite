import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class KingdomConfig extends Config {
  CONFIG_GROUP_NAME = "kingdomofmiscellania";
  MAX_COFFER = 7500000;
  MAX_APPROVAL_PERCENT = 100;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (KingdomConfig.__clinitDone) return;
    KingdomConfig.__clinitDone = true;
  }

  shouldSendNotifications() {
    return false;
  }

  getCofferThreshold() {
    return this.MAX_COFFER;
  }

  getApprovalThreshold() {
    return this.MAX_APPROVAL_PERCENT;
  }

}

