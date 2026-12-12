import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class HouseAdvertisementMode {
  static VIEW = Object.assign(new HouseAdvertisementMode(), { __enumName: "VIEW" });
  static ADD_HOUSE = Object.assign(new HouseAdvertisementMode(), { __enumName: "ADD_HOUSE" });
  static VISIT_LAST = Object.assign(new HouseAdvertisementMode(), { __enumName: "VISIT_LAST" });
  name() { return this.__enumName; }
  static values() { return [HouseAdvertisementMode.VIEW, HouseAdvertisementMode.ADD_HOUSE, HouseAdvertisementMode.VISIT_LAST]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HouseAdvertisementMode.__clinitDone) return;
    HouseAdvertisementMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

