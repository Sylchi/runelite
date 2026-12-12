import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FarmingPatchLocation {
  static ALLOTMENT = Object.assign(new FarmingPatchLocation(), { __enumName: "ALLOTMENT" });
  static ALLOTMENT_FLOWER = Object.assign(new FarmingPatchLocation(), { __enumName: "ALLOTMENT_FLOWER" });
  static ALLOTMENT_HERB_FLOWER = Object.assign(new FarmingPatchLocation(), { __enumName: "ALLOTMENT_HERB_FLOWER" });
  static ANIMA_HERB = Object.assign(new FarmingPatchLocation(), { __enumName: "ANIMA_HERB" });
  static BELLADONNA = Object.assign(new FarmingPatchLocation(), { __enumName: "BELLADONNA" });
  static BUSH = Object.assign(new FarmingPatchLocation(), { __enumName: "BUSH" });
  static BUSH_FLOWER = Object.assign(new FarmingPatchLocation(), { __enumName: "BUSH_FLOWER" });
  static CACTUS = Object.assign(new FarmingPatchLocation(), { __enumName: "CACTUS" });
  static CALQUAT = Object.assign(new FarmingPatchLocation(), { __enumName: "CALQUAT" });
  static CELASTRUS_FRUIT_TREE = Object.assign(new FarmingPatchLocation(), { __enumName: "CELASTRUS_FRUIT_TREE" });
  static CORAL = Object.assign(new FarmingPatchLocation(), { __enumName: "CORAL" });
  static CRYSTAL_TREE = Object.assign(new FarmingPatchLocation(), { __enumName: "CRYSTAL_TREE" });
  static FLOWER = Object.assign(new FarmingPatchLocation(), { __enumName: "FLOWER" });
  static FRUIT_TREE = Object.assign(new FarmingPatchLocation(), { __enumName: "FRUIT_TREE" });
  static GRAPES = Object.assign(new FarmingPatchLocation(), { __enumName: "GRAPES" });
  static HARDWOOD = Object.assign(new FarmingPatchLocation(), { __enumName: "HARDWOOD" });
  static HERB = Object.assign(new FarmingPatchLocation(), { __enumName: "HERB" });
  static HESPORI = Object.assign(new FarmingPatchLocation(), { __enumName: "HESPORI" });
  static HOPS = Object.assign(new FarmingPatchLocation(), { __enumName: "HOPS" });
  static MUSHROOM = Object.assign(new FarmingPatchLocation(), { __enumName: "MUSHROOM" });
  static REDWOOD = Object.assign(new FarmingPatchLocation(), { __enumName: "REDWOOD" });
  static SEAWEED = Object.assign(new FarmingPatchLocation(), { __enumName: "SEAWEED" });
  static SPIRIT_TREE = Object.assign(new FarmingPatchLocation(), { __enumName: "SPIRIT_TREE" });
  static TREE = Object.assign(new FarmingPatchLocation(), { __enumName: "TREE" });
  name() { return this.__enumName; }
  static values() { return [FarmingPatchLocation.ALLOTMENT, FarmingPatchLocation.ALLOTMENT_FLOWER, FarmingPatchLocation.ALLOTMENT_HERB_FLOWER, FarmingPatchLocation.ANIMA_HERB, FarmingPatchLocation.BELLADONNA, FarmingPatchLocation.BUSH, FarmingPatchLocation.BUSH_FLOWER, FarmingPatchLocation.CACTUS, FarmingPatchLocation.CALQUAT, FarmingPatchLocation.CELASTRUS_FRUIT_TREE, FarmingPatchLocation.CORAL, FarmingPatchLocation.CRYSTAL_TREE, FarmingPatchLocation.FLOWER, FarmingPatchLocation.FRUIT_TREE, FarmingPatchLocation.GRAPES, FarmingPatchLocation.HARDWOOD, FarmingPatchLocation.HERB, FarmingPatchLocation.HESPORI, FarmingPatchLocation.HOPS, FarmingPatchLocation.MUSHROOM, FarmingPatchLocation.REDWOOD, FarmingPatchLocation.SEAWEED, FarmingPatchLocation.SPIRIT_TREE, FarmingPatchLocation.TREE]; }

  tooltip;
  locations;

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

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(description, locations) {
    (this.tooltip = ("Farming patch - " + description));
    (this.locations = locations);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FarmingPatchLocation.__clinitDone) return;
    FarmingPatchLocation.__clinitDone = true;
  }

}

