import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class SortOrder {
  static NONE = Object.assign(new SortOrder(), { __enumName: "NONE" });
  static ASC = Object.assign(new SortOrder(), { __enumName: "ASC" });
  static DESC = Object.assign(new SortOrder(), { __enumName: "DESC" });
  name() { return this.__enumName; }
  static values() { return [SortOrder.NONE, SortOrder.ASC, SortOrder.DESC]; }

  static __clinitDone = false;
  static __clinit() {
    if (SortOrder.__clinitDone) return;
    SortOrder.__clinitDone = true;
  }

}

