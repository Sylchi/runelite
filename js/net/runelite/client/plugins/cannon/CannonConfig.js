import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';

export class CannonConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CannonConfig.__clinitDone) return;
    CannonConfig.__clinitDone = true;
  }

  showCannonNotifications() {
    return Notification.ON;
  }

  lowWarningThreshold() {
    return 0;
  }

  showInfobox() {
    return false;
  }

  showDoubleHitSpot() {
    return false;
  }

  highlightDoubleHitColor() {
    return Color.RED;
  }

  showCannonSpots() {
    return true;
  }

}

