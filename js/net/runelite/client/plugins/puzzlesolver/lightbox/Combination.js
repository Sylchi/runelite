import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class Combination {
  static A = Object.assign(new Combination(), { __enumName: "A" });
  static B = Object.assign(new Combination(), { __enumName: "B" });
  static C = Object.assign(new Combination(), { __enumName: "C" });
  static D = Object.assign(new Combination(), { __enumName: "D" });
  static E = Object.assign(new Combination(), { __enumName: "E" });
  static F = Object.assign(new Combination(), { __enumName: "F" });
  static G = Object.assign(new Combination(), { __enumName: "G" });
  static H = Object.assign(new Combination(), { __enumName: "H" });
  name() { return this.__enumName; }
  static values() { return [Combination.A, Combination.B, Combination.C, Combination.D, Combination.E, Combination.F, Combination.G, Combination.H]; }

  static __clinitDone = false;
  static __clinit() {
    if (Combination.__clinitDone) return;
    Combination.__clinitDone = true;
  }

}

