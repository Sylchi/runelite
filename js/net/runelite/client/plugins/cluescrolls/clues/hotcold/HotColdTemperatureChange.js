import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class HotColdTemperatureChange {
  static WARMER = Object.assign(new HotColdTemperatureChange(), { __enumName: "WARMER" });
  static SAME = Object.assign(new HotColdTemperatureChange(), { __enumName: "SAME" });
  static COLDER = Object.assign(new HotColdTemperatureChange(), { __enumName: "COLDER" });
  name() { return this.__enumName; }
  static values() { return [HotColdTemperatureChange.WARMER, HotColdTemperatureChange.SAME, HotColdTemperatureChange.COLDER]; }

  text;

  constructor(a0) {
    this.text = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdTemperatureChange.__clinitDone) return;
    HotColdTemperatureChange.__clinitDone = true;
  }

  static of_(message) {
    HotColdTemperatureChange.__clinit();
    if ((!message.endsWith(" last time.")))
    {
      return null;
    }
    for (const change of values())
    {
      if (message.contains(change.text))
      {
        return change;
      }
    }
    return null;
  }

}

