import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ImplingType {
  static BABY = Object.assign(new ImplingType(), { __enumName: "BABY" });
  static YOUNG = Object.assign(new ImplingType(), { __enumName: "YOUNG" });
  static GOURMET = Object.assign(new ImplingType(), { __enumName: "GOURMET" });
  static EARTH = Object.assign(new ImplingType(), { __enumName: "EARTH" });
  static ESSENCE = Object.assign(new ImplingType(), { __enumName: "ESSENCE" });
  static ECLECTIC = Object.assign(new ImplingType(), { __enumName: "ECLECTIC" });
  static NATURE = Object.assign(new ImplingType(), { __enumName: "NATURE" });
  static MAGPIE = Object.assign(new ImplingType(), { __enumName: "MAGPIE" });
  static NINJA = Object.assign(new ImplingType(), { __enumName: "NINJA" });
  static CRYSTAL = Object.assign(new ImplingType(), { __enumName: "CRYSTAL" });
  static DRAGON = Object.assign(new ImplingType(), { __enumName: "DRAGON" });
  static LUCKY = Object.assign(new ImplingType(), { __enumName: "LUCKY" });
  name() { return this.__enumName; }
  static values() { return [ImplingType.BABY, ImplingType.YOUNG, ImplingType.GOURMET, ImplingType.EARTH, ImplingType.ESSENCE, ImplingType.ECLECTIC, ImplingType.NATURE, ImplingType.MAGPIE, ImplingType.NINJA, ImplingType.CRYSTAL, ImplingType.DRAGON, ImplingType.LUCKY]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  constructor(a0) {
    this.name = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ImplingType.__clinitDone) return;
    ImplingType.__clinitDone = true;
  }

}

