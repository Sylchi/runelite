import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Notification } from '../config/Notification.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class NotificationFired {
  notification;
  message;
  type;

  static __clinitDone = false;
  static __clinit() {
    if (NotificationFired.__clinitDone) return;
    NotificationFired.__clinitDone = true;
  }

}

