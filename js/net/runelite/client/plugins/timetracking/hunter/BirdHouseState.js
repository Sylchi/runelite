import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { BirdHouse } from './BirdHouse.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';

export class BirdHouseState {
  static SEEDED = Object.assign(new BirdHouseState(), { __enumName: "SEEDED" });
  static BUILT = Object.assign(new BirdHouseState(), { __enumName: "BUILT" });
  static EMPTY = Object.assign(new BirdHouseState(), { __enumName: "EMPTY" });
  static UNKNOWN = Object.assign(new BirdHouseState(), { __enumName: "UNKNOWN" });
  name() { return this.__enumName; }
  static values() { return [BirdHouseState.SEEDED, BirdHouseState.BUILT, BirdHouseState.EMPTY, BirdHouseState.UNKNOWN]; }

  color;

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  constructor(a0) {
    this.color = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (BirdHouseState.__clinitDone) return;
    BirdHouseState.__clinitDone = true;
  }

  static fromVarpValue(varp) {
    BirdHouseState.__clinit();
    if (((varp < 0) || (varp > (BirdHouse.values().length * 3))))
    {
      return BirdHouseState.UNKNOWN;
    }
    else
    if ((varp == 0))
    {
      return BirdHouseState.EMPTY;
    }
    else
    if (((varp % 3) == 0))
    {
      return BirdHouseState.SEEDED;
    }
    else
    {
      return BirdHouseState.BUILT;
    }
  }

}

