import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class FlashNotification {
  static DISABLED = Object.assign(new FlashNotification(), { __enumName: "DISABLED" });
  static FLASH_TWO_SECONDS = Object.assign(new FlashNotification(), { __enumName: "FLASH_TWO_SECONDS" });
  static SOLID_TWO_SECONDS = Object.assign(new FlashNotification(), { __enumName: "SOLID_TWO_SECONDS" });
  static FLASH_UNTIL_CANCELLED = Object.assign(new FlashNotification(), { __enumName: "FLASH_UNTIL_CANCELLED" });
  static SOLID_UNTIL_CANCELLED = Object.assign(new FlashNotification(), { __enumName: "SOLID_UNTIL_CANCELLED" });
  name() { return this.__enumName; }
  static values() { return [FlashNotification.DISABLED, FlashNotification.FLASH_TWO_SECONDS, FlashNotification.SOLID_TWO_SECONDS, FlashNotification.FLASH_UNTIL_CANCELLED, FlashNotification.SOLID_UNTIL_CANCELLED]; }

  type;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FlashNotification.__clinitDone) return;
    FlashNotification.__clinitDone = true;
  }

  toString() {
    return this.type;
  }

}

