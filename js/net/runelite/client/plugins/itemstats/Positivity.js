import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ItemStatConfig } from './ItemStatConfig.js';

export class Positivity {
  static WORSE = Object.assign(new Positivity(), { __enumName: "WORSE" });
  static NO_CHANGE = Object.assign(new Positivity(), { __enumName: "NO_CHANGE" });
  static BETTER_CAPPED = Object.assign(new Positivity(), { __enumName: "BETTER_CAPPED" });
  static BETTER_SOMECAPPED = Object.assign(new Positivity(), { __enumName: "BETTER_SOMECAPPED" });
  static BETTER_UNCAPPED = Object.assign(new Positivity(), { __enumName: "BETTER_UNCAPPED" });
  name() { return this.__enumName; }
  static values() { return [Positivity.WORSE, Positivity.NO_CHANGE, Positivity.BETTER_CAPPED, Positivity.BETTER_SOMECAPPED, Positivity.BETTER_UNCAPPED]; }

  static __clinitDone = false;
  static __clinit() {
    if (Positivity.__clinitDone) return;
    Positivity.__clinitDone = true;
  }

  static getColor(config, positivity) {
    Positivity.__clinit();
    switch (positivity) {
      case (typeof BETTER_UNCAPPED === 'undefined' ? null : BETTER_UNCAPPED):
      case (typeof BETTER_SOMECAPPED === 'undefined' ? null : BETTER_SOMECAPPED):
      case (typeof BETTER_CAPPED === 'undefined' ? null : BETTER_CAPPED):
      case (typeof NO_CHANGE === 'undefined' ? null : NO_CHANGE):
      case (typeof WORSE === 'undefined' ? null : WORSE):
      default:
    }
  }

}

