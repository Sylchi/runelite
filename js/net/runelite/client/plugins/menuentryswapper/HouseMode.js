import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class HouseMode {
  static ENTER = Object.assign(new HouseMode(), { __enumName: "ENTER" });
  static HOME = Object.assign(new HouseMode(), { __enumName: "HOME" });
  static BUILD_MODE = Object.assign(new HouseMode(), { __enumName: "BUILD_MODE" });
  static FRIENDS_HOUSE = Object.assign(new HouseMode(), { __enumName: "FRIENDS_HOUSE" });
  name() { return this.__enumName; }
  static values() { return [HouseMode.ENTER, HouseMode.HOME, HouseMode.BUILD_MODE, HouseMode.FRIENDS_HOUSE]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HouseMode.__clinitDone) return;
    HouseMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

