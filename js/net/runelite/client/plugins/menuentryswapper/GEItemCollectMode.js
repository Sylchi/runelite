import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GEItemCollectMode {
  static DEFAULT = Object.assign(new GEItemCollectMode(), { __enumName: "DEFAULT" });
  static ITEMS = Object.assign(new GEItemCollectMode(), { __enumName: "ITEMS" });
  static NOTES = Object.assign(new GEItemCollectMode(), { __enumName: "NOTES" });
  static BANK = Object.assign(new GEItemCollectMode(), { __enumName: "BANK" });
  name() { return this.__enumName; }
  static values() { return [GEItemCollectMode.DEFAULT, GEItemCollectMode.ITEMS, GEItemCollectMode.NOTES, GEItemCollectMode.BANK]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (GEItemCollectMode.__clinitDone) return;
    GEItemCollectMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

