import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Positivity } from './Positivity.js';
import { StatChange } from './StatChange.js';

export class StatsChanges {
  positivity;
  statChanges;

  static __fieldAnns = {
    positivity: { type: "Positivity", anns: ["Getter","Setter"], ctor: () => Positivity },
    statChanges: { type: "StatChange", anns: ["Getter","Setter"], ctor: () => StatChange },
  };

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(len) {
    (this.statChanges = new Array(len));
    (this.positivity = Positivity.NO_CHANGE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (StatsChanges.__clinitDone) return;
    StatsChanges.__clinitDone = true;
  }

}

