import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class RequestFocusType {
  static OFF = Object.assign(new RequestFocusType(), { __enumName: "OFF" });
  static REQUEST = Object.assign(new RequestFocusType(), { __enumName: "REQUEST" });
  static TASKBAR = Object.assign(new RequestFocusType(), { __enumName: "TASKBAR" });
  static FORCE = Object.assign(new RequestFocusType(), { __enumName: "FORCE" });
  name() { return this.__enumName; }
  static values() { return [RequestFocusType.OFF, RequestFocusType.REQUEST, RequestFocusType.TASKBAR, RequestFocusType.FORCE]; }

  static __clinitDone = false;
  static __clinit() {
    if (RequestFocusType.__clinitDone) return;
    RequestFocusType.__clinitDone = true;
  }

}

