import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Tab {
  static OVERVIEW = Object.assign(new Tab(), { __enumName: "OVERVIEW" });
  static CLOCK = Object.assign(new Tab(), { __enumName: "CLOCK" });
  static BIRD_HOUSE = Object.assign(new Tab(), { __enumName: "BIRD_HOUSE" });
  static ALLOTMENT = Object.assign(new Tab(), { __enumName: "ALLOTMENT" });
  static FLOWER = Object.assign(new Tab(), { __enumName: "FLOWER" });
  static HERB = Object.assign(new Tab(), { __enumName: "HERB" });
  static TREE = Object.assign(new Tab(), { __enumName: "TREE" });
  static FRUIT_TREE = Object.assign(new Tab(), { __enumName: "FRUIT_TREE" });
  static HOPS = Object.assign(new Tab(), { __enumName: "HOPS" });
  static BUSH = Object.assign(new Tab(), { __enumName: "BUSH" });
  static GRAPE = Object.assign(new Tab(), { __enumName: "GRAPE" });
  static SPECIAL = Object.assign(new Tab(), { __enumName: "SPECIAL" });
  static TIME_OFFSET = Object.assign(new Tab(), { __enumName: "TIME_OFFSET" });
  name() { return this.__enumName; }
  static values() { return [Tab.OVERVIEW, Tab.CLOCK, Tab.BIRD_HOUSE, Tab.ALLOTMENT, Tab.FLOWER, Tab.HERB, Tab.TREE, Tab.FRUIT_TREE, Tab.HOPS, Tab.BUSH, Tab.GRAPE, Tab.SPECIAL, Tab.TIME_OFFSET]; }

  static FARMING_TABS = [Tab.HERB, Tab.TREE, Tab.FRUIT_TREE, Tab.SPECIAL, Tab.FLOWER, Tab.ALLOTMENT, Tab.BUSH, Tab.GRAPE, Tab.HOPS];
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

  static __clinitDone = false;
  static __clinit() {
    if (Tab.__clinitDone) return;
    Tab.__clinitDone = true;
  }

}

