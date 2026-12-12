import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class BirdHouseSpace {
  static MEADOW_NORTH = Object.assign(new BirdHouseSpace(), { __enumName: "MEADOW_NORTH" });
  static MEADOW_SOUTH = Object.assign(new BirdHouseSpace(), { __enumName: "MEADOW_SOUTH" });
  static VALLEY_NORTH = Object.assign(new BirdHouseSpace(), { __enumName: "VALLEY_NORTH" });
  static VALLEY_SOUTH = Object.assign(new BirdHouseSpace(), { __enumName: "VALLEY_SOUTH" });
  name() { return this.__enumName; }
  static values() { return [BirdHouseSpace.MEADOW_NORTH, BirdHouseSpace.MEADOW_SOUTH, BirdHouseSpace.VALLEY_NORTH, BirdHouseSpace.VALLEY_SOUTH]; }

  name;
  varp = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getVarp() {
    return this.varp;
  }

  setVarp(v) {
    this.varp = v;
  }

  static __fieldAnns = {
    varp: { type: "int", anns: ["Varp"] },
  };

  constructor(a0, a1) {
    this.name = a0;
    this.varp = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (BirdHouseSpace.__clinitDone) return;
    BirdHouseSpace.__clinitDone = true;
  }

}

