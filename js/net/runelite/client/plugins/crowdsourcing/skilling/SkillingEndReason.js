import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class SkillingEndReason {
  static DEPLETED = Object.assign(new SkillingEndReason(), { __enumName: "DEPLETED" });
  static INVENTORY_FULL = Object.assign(new SkillingEndReason(), { __enumName: "INVENTORY_FULL" });
  static INTERRUPTED = Object.assign(new SkillingEndReason(), { __enumName: "INTERRUPTED" });
  name() { return this.__enumName; }
  static values() { return [SkillingEndReason.DEPLETED, SkillingEndReason.INVENTORY_FULL, SkillingEndReason.INTERRUPTED]; }

  static __clinitDone = false;
  static __clinit() {
    if (SkillingEndReason.__clinitDone) return;
    SkillingEndReason.__clinitDone = true;
  }

}

