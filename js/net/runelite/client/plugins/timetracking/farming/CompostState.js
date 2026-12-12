import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class CompostState {
  static COMPOST = Object.assign(new CompostState(), { __enumName: "COMPOST" });
  static SUPERCOMPOST = Object.assign(new CompostState(), { __enumName: "SUPERCOMPOST" });
  static ULTRACOMPOST = Object.assign(new CompostState(), { __enumName: "ULTRACOMPOST" });
  name() { return this.__enumName; }
  static values() { return [CompostState.COMPOST, CompostState.SUPERCOMPOST, CompostState.ULTRACOMPOST]; }

  itemId = 0;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (CompostState.__clinitDone) return;
    CompostState.__clinitDone = true;
  }

}

