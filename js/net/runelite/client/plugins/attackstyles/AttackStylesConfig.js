import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';

export class AttackStylesConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AttackStylesConfig.__clinitDone) return;
    AttackStylesConfig.__clinitDone = true;
  }

  alwaysShowStyle() {
    return true;
  }

  warnForDefence() {
    return false;
  }

  warnForAttack() {
    return false;
  }

  warnForStrength() {
    return false;
  }

  warnForRanged() {
    return false;
  }

  warnForMagic() {
    return false;
  }

  hideAutoRetaliate() {
    return false;
  }

  removeWarnedStyles() {
    return false;
  }

  showChatWarnings() {
    return true;
  }

  warningNotification() {
    return Notification.OFF;
  }

}

