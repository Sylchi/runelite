import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Portal } from './Portal.js';

export class Rotation {
  static PBYR = Object.assign(new Rotation(), { __enumName: "PBYR" });
  static PYBR = Object.assign(new Rotation(), { __enumName: "PYBR" });
  static BRYP = Object.assign(new Rotation(), { __enumName: "BRYP" });
  static BPRY = Object.assign(new Rotation(), { __enumName: "BPRY" });
  static YRPB = Object.assign(new Rotation(), { __enumName: "YRPB" });
  static YPRB = Object.assign(new Rotation(), { __enumName: "YPRB" });
  name() { return this.__enumName; }
  static values() { return [Rotation.PBYR, Rotation.PYBR, Rotation.BRYP, Rotation.BPRY, Rotation.YRPB, Rotation.YPRB]; }

  portals;

  static __ctorParams = {
    4: [{ type: "Portal", ctor: () => Portal }, { type: "Portal", ctor: () => Portal }, { type: "Portal", ctor: () => Portal }, { type: "Portal", ctor: () => Portal }],
  };

  constructor(first, second, third, fourth) {
    (this.portals = [first, second, third, fourth]);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Rotation.__clinitDone) return;
    Rotation.__clinitDone = true;
  }

  getPortal(index) {
    if (((index < 0) || (index >= this.portals.length)))
    {
      return null;
    }
    return this.portals[index];
  }

}

