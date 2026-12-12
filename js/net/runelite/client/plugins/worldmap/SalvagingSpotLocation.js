import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class SalvagingSpotLocation {
  static SMALL_SHIPWRECK = Object.assign(new SalvagingSpotLocation(), { __enumName: "SMALL_SHIPWRECK" });
  static FISHERMANS_SHIPWRECK = Object.assign(new SalvagingSpotLocation(), { __enumName: "FISHERMANS_SHIPWRECK" });
  static BARRACUDA_SHIPWRECK = Object.assign(new SalvagingSpotLocation(), { __enumName: "BARRACUDA_SHIPWRECK" });
  static LARGE_SHIPWRECK = Object.assign(new SalvagingSpotLocation(), { __enumName: "LARGE_SHIPWRECK" });
  static PIRATE_SHIPWRECK = Object.assign(new SalvagingSpotLocation(), { __enumName: "PIRATE_SHIPWRECK" });
  static MERCENARY_SHIPWRECK = Object.assign(new SalvagingSpotLocation(), { __enumName: "MERCENARY_SHIPWRECK" });
  static FREMENNIK_SHIPWRECK = Object.assign(new SalvagingSpotLocation(), { __enumName: "FREMENNIK_SHIPWRECK" });
  static MERCHANT_SHIPWRECK = Object.assign(new SalvagingSpotLocation(), { __enumName: "MERCHANT_SHIPWRECK" });
  name() { return this.__enumName; }
  static values() { return [SalvagingSpotLocation.SMALL_SHIPWRECK, SalvagingSpotLocation.FISHERMANS_SHIPWRECK, SalvagingSpotLocation.BARRACUDA_SHIPWRECK, SalvagingSpotLocation.LARGE_SHIPWRECK, SalvagingSpotLocation.PIRATE_SHIPWRECK, SalvagingSpotLocation.MERCENARY_SHIPWRECK, SalvagingSpotLocation.FREMENNIK_SHIPWRECK, SalvagingSpotLocation.MERCHANT_SHIPWRECK]; }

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
    if (SalvagingSpotLocation.__clinitDone) return;
    SalvagingSpotLocation.__clinitDone = true;
  }

}

