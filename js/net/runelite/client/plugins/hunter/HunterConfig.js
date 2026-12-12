import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';

export class HunterConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (HunterConfig.__clinitDone) return;
    HunterConfig.__clinitDone = true;
  }

  getOpenTrapColor() {
    return Color.YELLOW;
  }

  getFullTrapColor() {
    return Color.GREEN;
  }

  getEmptyTrapColor() {
    return Color.RED;
  }

  getTransTrapColor() {
    return Color.ORANGE;
  }

  maniacalMonkeyNotify() {
    return Notification.OFF;
  }

}

