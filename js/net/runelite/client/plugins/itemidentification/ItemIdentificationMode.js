import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class ItemIdentificationMode {
  static SHORT = Object.assign(new ItemIdentificationMode(), { __enumName: "SHORT" });
  static MEDIUM = Object.assign(new ItemIdentificationMode(), { __enumName: "MEDIUM" });
  name() { return this.__enumName; }
  static values() { return [ItemIdentificationMode.SHORT, ItemIdentificationMode.MEDIUM]; }

  static __clinitDone = false;
  static __clinit() {
    if (ItemIdentificationMode.__clinitDone) return;
    ItemIdentificationMode.__clinitDone = true;
  }

}

