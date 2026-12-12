import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class FishingSpot {
  static SHRIMP = Object.assign(new FishingSpot(), { __enumName: "SHRIMP" });
  static LOBSTER = Object.assign(new FishingSpot(), { __enumName: "LOBSTER" });
  static SHARK = Object.assign(new FishingSpot(), { __enumName: "SHARK" });
  static MONKFISH = Object.assign(new FishingSpot(), { __enumName: "MONKFISH" });
  static SALMON = Object.assign(new FishingSpot(), { __enumName: "SALMON" });
  static LAVA_EEL = Object.assign(new FishingSpot(), { __enumName: "LAVA_EEL" });
  static BARB_FISH = Object.assign(new FishingSpot(), { __enumName: "BARB_FISH" });
  static ANGLERFISH = Object.assign(new FishingSpot(), { __enumName: "ANGLERFISH" });
  static MINNOW = Object.assign(new FishingSpot(), { __enumName: "MINNOW" });
  static HARPOONFISH = Object.assign(new FishingSpot(), { __enumName: "HARPOONFISH" });
  static INFERNAL_EEL = Object.assign(new FishingSpot(), { __enumName: "INFERNAL_EEL" });
  static KARAMBWAN = Object.assign(new FishingSpot(), { __enumName: "KARAMBWAN" });
  static KARAMBWANJI = Object.assign(new FishingSpot(), { __enumName: "KARAMBWANJI" });
  static SACRED_EEL = Object.assign(new FishingSpot(), { __enumName: "SACRED_EEL" });
  static CAVE_EEL = Object.assign(new FishingSpot(), { __enumName: "CAVE_EEL" });
  static SLIMY_EEL = Object.assign(new FishingSpot(), { __enumName: "SLIMY_EEL" });
  static DARK_CRAB = Object.assign(new FishingSpot(), { __enumName: "DARK_CRAB" });
  static COMMON_TENCH = Object.assign(new FishingSpot(), { __enumName: "COMMON_TENCH" });
  static CAMDOZAAL_TETRA = Object.assign(new FishingSpot(), { __enumName: "CAMDOZAAL_TETRA" });
  static CAMDOZAAL_CAVE_EEL = Object.assign(new FishingSpot(), { __enumName: "CAMDOZAAL_CAVE_EEL" });
  static TUTORIAL_SHRIMP = Object.assign(new FishingSpot(), { __enumName: "TUTORIAL_SHRIMP" });
  static ETCETERIA_LOBSTER = Object.assign(new FishingSpot(), { __enumName: "ETCETERIA_LOBSTER" });
  static QUEST_RUM_DEAL = Object.assign(new FishingSpot(), { __enumName: "QUEST_RUM_DEAL" });
  static QUEST_TAI_BWO_WANNAI_TRIO = Object.assign(new FishingSpot(), { __enumName: "QUEST_TAI_BWO_WANNAI_TRIO" });
  static QUEST_FISHING_CONTEST = Object.assign(new FishingSpot(), { __enumName: "QUEST_FISHING_CONTEST" });
  static CIVITAS_ILLA_FORTIS_PARK = Object.assign(new FishingSpot(), { __enumName: "CIVITAS_ILLA_FORTIS_PARK" });
  static SQUID = Object.assign(new FishingSpot(), { __enumName: "SQUID" });
  name() { return this.__enumName; }
  static values() { return [FishingSpot.SHRIMP, FishingSpot.LOBSTER, FishingSpot.SHARK, FishingSpot.MONKFISH, FishingSpot.SALMON, FishingSpot.LAVA_EEL, FishingSpot.BARB_FISH, FishingSpot.ANGLERFISH, FishingSpot.MINNOW, FishingSpot.HARPOONFISH, FishingSpot.INFERNAL_EEL, FishingSpot.KARAMBWAN, FishingSpot.KARAMBWANJI, FishingSpot.SACRED_EEL, FishingSpot.CAVE_EEL, FishingSpot.SLIMY_EEL, FishingSpot.DARK_CRAB, FishingSpot.COMMON_TENCH, FishingSpot.CAMDOZAAL_TETRA, FishingSpot.CAMDOZAAL_CAVE_EEL, FishingSpot.TUTORIAL_SHRIMP, FishingSpot.ETCETERIA_LOBSTER, FishingSpot.QUEST_RUM_DEAL, FishingSpot.QUEST_TAI_BWO_WANNAI_TRIO, FishingSpot.QUEST_FISHING_CONTEST, FishingSpot.CIVITAS_ILLA_FORTIS_PARK, FishingSpot.SQUID]; }

  static SPOTS;
  name;
  worldMapTooltip;
  fishSpriteId = 0;
  ids = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getWorldMapTooltip() {
    return this.worldMapTooltip;
  }

  setWorldMapTooltip(v) {
    this.worldMapTooltip = v;
  }

  getFishSpriteId() {
    return this.fishSpriteId;
  }

  setFishSpriteId(v) {
    this.fishSpriteId = v;
  }

  getIds() {
    return this.ids;
  }

  setIds(v) {
    this.ids = v;
  }

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "int" }],
    4: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'number' && typeof __args[3] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(spot, fishSpriteId, ids) {
    this.__ctor1(spot, spot, fishSpriteId, ids);
  }

  __ctor1(spot, worldMapTooltip, fishSpriteId, ids) {
    (this.name = spot);
    (this.worldMapTooltip = worldMapTooltip);
    (this.fishSpriteId = fishSpriteId);
    (this.ids = ids);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FishingSpot.__clinitDone) return;
    FishingSpot.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const spot of values())
    {
      for (const spotId of spot.getIds())
      {
        builder.put(spotId, spot);
      }
    }
    (FishingSpot.SPOTS = builder.build());
  }

  static findSpot(id) {
    FishingSpot.__clinit();
    return FishingSpot.SPOTS.get_(id);
  }

}

