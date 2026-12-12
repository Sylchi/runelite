import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class SolvedState {
  static NO_DATA = Object.assign(new SolvedState(), { __enumName: "NO_DATA" });
  static INCOMPLETE = Object.assign(new SolvedState(), { __enumName: "INCOMPLETE" });
  static COMPLETE = Object.assign(new SolvedState(), { __enumName: "COMPLETE" });
  name() { return this.__enumName; }
  static values() { return [SolvedState.NO_DATA, SolvedState.INCOMPLETE, SolvedState.COMPLETE]; }

  static __clinitDone = false;
  static __clinit() {
    if (SolvedState.__clinitDone) return;
    SolvedState.__clinitDone = true;
  }

}

