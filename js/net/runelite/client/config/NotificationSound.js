import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class NotificationSound {
  static NATIVE = Object.assign(new NotificationSound(), { __enumName: "NATIVE" });
  static CUSTOM = Object.assign(new NotificationSound(), { __enumName: "CUSTOM" });
  static OFF = Object.assign(new NotificationSound(), { __enumName: "OFF" });
  name() { return this.__enumName; }
  static values() { return [NotificationSound.NATIVE, NotificationSound.CUSTOM, NotificationSound.OFF]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (NotificationSound.__clinitDone) return;
    NotificationSound.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

