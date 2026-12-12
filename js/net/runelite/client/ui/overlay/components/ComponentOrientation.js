import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class ComponentOrientation {
  static HORIZONTAL = Object.assign(new ComponentOrientation(), { __enumName: "HORIZONTAL" });
  static VERTICAL = Object.assign(new ComponentOrientation(), { __enumName: "VERTICAL" });
  name() { return this.__enumName; }
  static values() { return [ComponentOrientation.HORIZONTAL, ComponentOrientation.VERTICAL]; }

  static __clinitDone = false;
  static __clinit() {
    if (ComponentOrientation.__clinitDone) return;
    ComponentOrientation.__clinitDone = true;
  }

}

