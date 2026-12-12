import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { WintertodtNotifyDamage } from './config/WintertodtNotifyDamage.js';

export class WintertodtConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WintertodtConfig.__clinitDone) return;
    WintertodtConfig.__clinitDone = true;
  }

  showOverlay() {
    return true;
  }

  damageNotificationColor() {
    return Color.CYAN;
  }

  roundNotification() {
    return 5;
  }

  notifyCold() {
    return WintertodtNotifyDamage.INTERRUPT;
  }

  notifySnowfall() {
    return WintertodtNotifyDamage.INTERRUPT;
  }

  notifyBrazierDamage() {
    return WintertodtNotifyDamage.INTERRUPT;
  }

  notifyFullInv() {
    return true;
  }

  notifyEmptyInv() {
    return true;
  }

  notifyBrazierOut() {
    return true;
  }

}

