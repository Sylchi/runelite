import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class IdleNotifierConfig extends Config {
  GROUP = "idlenotifier";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (IdleNotifierConfig.__clinitDone) return;
    IdleNotifierConfig.__clinitDone = true;
  }

  animationIdle() {
    return Notification.ON;
  }

  interactionIdle() {
    return Notification.ON;
  }

  movementIdle() {
    return Notification.OFF;
  }

  logoutIdle() {
    return Notification.ON;
  }

  sixHourLogout() {
    return Notification.ON;
  }

  getIdleNotificationDelay() {
    return 5000;
  }

  getHitpointsNotification() {
    return Notification.OFF;
  }

  getHitpointsThreshold() {
    return 1;
  }

  getPrayerNotification() {
    return Notification.OFF;
  }

  getPrayerThreshold() {
    return 1;
  }

  getLowEnergyNotification() {
    return Notification.OFF;
  }

  getLowEnergyThreshold() {
    return 0;
  }

  getHighEnergyNotification() {
    return Notification.OFF;
  }

  getHighEnergyThreshold() {
    return 100;
  }

  getOxygenNotification() {
    return Notification.OFF;
  }

  getOxygenThreshold() {
    return 1;
  }

  getSpecNotification() {
    return Notification.OFF;
  }

  getSpecEnergyThreshold() {
    return 1;
  }

}

