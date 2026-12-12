import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';

export class NightmareZoneConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NightmareZoneConfig.__clinitDone) return;
    NightmareZoneConfig.__clinitDone = true;
  }

  moveOverlay() {
    return true;
  }

  powerSurgeNotification() {
    return Notification.OFF;
  }

  recurrentDamageNotification() {
    return Notification.OFF;
  }

  zapperNotification() {
    return Notification.OFF;
  }

  ultimateForceNotification() {
    return Notification.OFF;
  }

  overloadNotification() {
    return Notification.ON;
  }

  overloadEarlyWarningSeconds() {
    return 10;
  }

  absorptionNotification() {
    return Notification.ON;
  }

  absorptionThreshold() {
    return 50;
  }

  absorptionColorAboveThreshold() {
    return Color.YELLOW;
  }

  absorptionColorBelowThreshold() {
    return Color.RED;
  }

}

