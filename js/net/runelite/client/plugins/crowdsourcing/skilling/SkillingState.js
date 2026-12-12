import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class SkillingState {
  static READY = Object.assign(new SkillingState(), { __enumName: "READY" });
  static CLICKED = Object.assign(new SkillingState(), { __enumName: "CLICKED" });
  static CUTTING = Object.assign(new SkillingState(), { __enumName: "CUTTING" });
  static RECOVERING = Object.assign(new SkillingState(), { __enumName: "RECOVERING" });
  name() { return this.__enumName; }
  static values() { return [SkillingState.READY, SkillingState.CLICKED, SkillingState.CUTTING, SkillingState.RECOVERING]; }

  static __clinitDone = false;
  static __clinit() {
    if (SkillingState.__clinitDone) return;
    SkillingState.__clinitDone = true;
  }

}

