import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class Rock {
  static ROCK = Object.assign(new Rock(), { __enumName: "ROCK" });
  static MLM_ORE_VEIN = Object.assign(new Rock(), { __enumName: "MLM_ORE_VEIN" });
  static ORE_VEIN = Object.assign(new Rock(), { __enumName: "ORE_VEIN" });
  static AMETHYST = Object.assign(new Rock(), { __enumName: "AMETHYST" });
  static DAEYALT_ESSENCE = Object.assign(new Rock(), { __enumName: "DAEYALT_ESSENCE" });
  static BARRONITE = Object.assign(new Rock(), { __enumName: "BARRONITE" });
  name() { return this.__enumName; }
  static values() { return [Rock.ROCK, Rock.MLM_ORE_VEIN, Rock.ORE_VEIN, Rock.AMETHYST, Rock.DAEYALT_ESSENCE, Rock.BARRONITE]; }

  zOffset = 0;

  static __fieldAnns = {
    zOffset: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(zOffset) {
    (this.zOffset = zOffset);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Rock.__clinitDone) return;
    Rock.__clinitDone = true;
  }

}

