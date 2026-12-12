import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class RareTreeLocation {
  static WILLOW = Object.assign(new RareTreeLocation(), { __enumName: "WILLOW" });
  static TEAK = Object.assign(new RareTreeLocation(), { __enumName: "TEAK" });
  static SWAYING = Object.assign(new RareTreeLocation(), { __enumName: "SWAYING" });
  static MATURE_JUNIPER = Object.assign(new RareTreeLocation(), { __enumName: "MATURE_JUNIPER" });
  static MAPLE = Object.assign(new RareTreeLocation(), { __enumName: "MAPLE" });
  static MAHOGANY = Object.assign(new RareTreeLocation(), { __enumName: "MAHOGANY" });
  static TEAK_MAHOGANY = Object.assign(new RareTreeLocation(), { __enumName: "TEAK_MAHOGANY" });
  static YEW = Object.assign(new RareTreeLocation(), { __enumName: "YEW" });
  static YEW_JATOBA = Object.assign(new RareTreeLocation(), { __enumName: "YEW_JATOBA" });
  static WILLOW_YEW = Object.assign(new RareTreeLocation(), { __enumName: "WILLOW_YEW" });
  static MAPLE_YEW = Object.assign(new RareTreeLocation(), { __enumName: "MAPLE_YEW" });
  static BLISTERWOOD = Object.assign(new RareTreeLocation(), { __enumName: "BLISTERWOOD" });
  static SULLIUSCEP = Object.assign(new RareTreeLocation(), { __enumName: "SULLIUSCEP" });
  static CAMPHOR = Object.assign(new RareTreeLocation(), { __enumName: "CAMPHOR" });
  static CAMPHOR_MAHOGANY = Object.assign(new RareTreeLocation(), { __enumName: "CAMPHOR_MAHOGANY" });
  static CAMPHOR_JATOBA = Object.assign(new RareTreeLocation(), { __enumName: "CAMPHOR_JATOBA" });
  static MAGIC = Object.assign(new RareTreeLocation(), { __enumName: "MAGIC" });
  static BLOODWOOD = Object.assign(new RareTreeLocation(), { __enumName: "BLOODWOOD" });
  static IRONWOOD = Object.assign(new RareTreeLocation(), { __enumName: "IRONWOOD" });
  static REDWOOD = Object.assign(new RareTreeLocation(), { __enumName: "REDWOOD" });
  static ROSEWOOD = Object.assign(new RareTreeLocation(), { __enumName: "ROSEWOOD" });
  name() { return this.__enumName; }
  static values() { return [RareTreeLocation.WILLOW, RareTreeLocation.TEAK, RareTreeLocation.SWAYING, RareTreeLocation.MATURE_JUNIPER, RareTreeLocation.MAPLE, RareTreeLocation.MAHOGANY, RareTreeLocation.TEAK_MAHOGANY, RareTreeLocation.YEW, RareTreeLocation.YEW_JATOBA, RareTreeLocation.WILLOW_YEW, RareTreeLocation.MAPLE_YEW, RareTreeLocation.BLISTERWOOD, RareTreeLocation.SULLIUSCEP, RareTreeLocation.CAMPHOR, RareTreeLocation.CAMPHOR_MAHOGANY, RareTreeLocation.CAMPHOR_JATOBA, RareTreeLocation.MAGIC, RareTreeLocation.BLOODWOOD, RareTreeLocation.IRONWOOD, RareTreeLocation.REDWOOD, RareTreeLocation.ROSEWOOD]; }

  tooltip;
  locations;
  levelReq = 0;

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  getLocations() {
    return this.locations;
  }

  setLocations(v) {
    this.locations = v;
  }

  getLevelReq() {
    return this.levelReq;
  }

  setLevelReq(v) {
    this.levelReq = v;
  }

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(description, level, locations) {
    (this.tooltip = ((description + " - Level ") + level));
    (this.locations = locations);
    (this.levelReq = level);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RareTreeLocation.__clinitDone) return;
    RareTreeLocation.__clinitDone = true;
  }

}

