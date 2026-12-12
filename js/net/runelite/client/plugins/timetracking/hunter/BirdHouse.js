import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class BirdHouse {
  static NORMAL = Object.assign(new BirdHouse(), { __enumName: "NORMAL" });
  static OAK = Object.assign(new BirdHouse(), { __enumName: "OAK" });
  static WILLOW = Object.assign(new BirdHouse(), { __enumName: "WILLOW" });
  static TEAK = Object.assign(new BirdHouse(), { __enumName: "TEAK" });
  static MAPLE = Object.assign(new BirdHouse(), { __enumName: "MAPLE" });
  static MAHOGANY = Object.assign(new BirdHouse(), { __enumName: "MAHOGANY" });
  static YEW = Object.assign(new BirdHouse(), { __enumName: "YEW" });
  static MAGIC = Object.assign(new BirdHouse(), { __enumName: "MAGIC" });
  static REDWOOD = Object.assign(new BirdHouse(), { __enumName: "REDWOOD" });
  name() { return this.__enumName; }
  static values() { return [BirdHouse.NORMAL, BirdHouse.OAK, BirdHouse.WILLOW, BirdHouse.TEAK, BirdHouse.MAPLE, BirdHouse.MAHOGANY, BirdHouse.YEW, BirdHouse.MAGIC, BirdHouse.REDWOOD]; }

  name;
  itemID = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getItemID() {
    return this.itemID;
  }

  setItemID(v) {
    this.itemID = v;
  }

  constructor(a0, a1) {
    this.name = a0;
    this.itemID = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (BirdHouse.__clinitDone) return;
    BirdHouse.__clinitDone = true;
  }

  static fromVarpValue(varp) {
    BirdHouse.__clinit();
    let index = (Math.trunc((varp - 1) / 3));
    if (((varp <= 0) || (index >= values().length)))
    {
      return null;
    }
    return values()[index];
  }

}

