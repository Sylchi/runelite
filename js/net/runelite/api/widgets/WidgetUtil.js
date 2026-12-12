import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class WidgetUtil {
  static __clinitDone = false;
  static __clinit() {
    if (WidgetUtil.__clinitDone) return;
    WidgetUtil.__clinitDone = true;
  }

  static componentToInterface(c) {
    WidgetUtil.__clinit();
    return (c >>> 16);
  }

  static componentToId(c) {
    WidgetUtil.__clinit();
    return (c & 65535);
  }

  static packComponentId(interfaceId, childId) {
    WidgetUtil.__clinit();
    return ((interfaceId << 16) | childId);
  }

}

