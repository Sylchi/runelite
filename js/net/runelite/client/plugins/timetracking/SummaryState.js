import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class SummaryState {
  static COMPLETED = Object.assign(new SummaryState(), { __enumName: "COMPLETED" });
  static IN_PROGRESS = Object.assign(new SummaryState(), { __enumName: "IN_PROGRESS" });
  static OCCUPIED = Object.assign(new SummaryState(), { __enumName: "OCCUPIED" });
  static EMPTY = Object.assign(new SummaryState(), { __enumName: "EMPTY" });
  static UNKNOWN = Object.assign(new SummaryState(), { __enumName: "UNKNOWN" });
  name() { return this.__enumName; }
  static values() { return [SummaryState.COMPLETED, SummaryState.IN_PROGRESS, SummaryState.OCCUPIED, SummaryState.EMPTY, SummaryState.UNKNOWN]; }

  static __clinitDone = false;
  static __clinit() {
    if (SummaryState.__clinitDone) return;
    SummaryState.__clinitDone = true;
  }

}

