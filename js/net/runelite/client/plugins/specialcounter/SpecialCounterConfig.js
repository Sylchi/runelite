import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';

export class SpecialCounterConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpecialCounterConfig.__clinitDone) return;
    SpecialCounterConfig.__clinitDone = true;
  }

  thresholdNotification() {
    return Notification.OFF;
  }

  specDrops() {
    return true;
  }

  specDropMisses() {
    return false;
  }

  specDropColor() {
    return Color.WHITE;
  }

  infobox() {
    return true;
  }

  defenceDrainInfobox() {
    return true;
  }

  dragonWarhammerThreshold() {
    return 0;
  }

  elderMaulThreshold() {
    return 0;
  }

  arclightThreshold() {
    return 0;
  }

  darklightThreshold() {
    return 0;
  }

  emberlightThreshold() {
    return 0;
  }

  bandosGodswordThreshold() {
    return 0;
  }

  bulwarkThreshold() {
    return 0;
  }

  ayakThreshold() {
    return 0;
  }

}

