import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { FishingBonus } from './FishingBonus.js';
import { ItemSkillAction } from './ItemSkillAction.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { DIABOLIC_WORMS } from './FishingBonus.js';
import { SHARK_LURE_1 } from './FishingBonus.js';
import { SHARK_LURE_3 } from './FishingBonus.js';
import { SHARK_LURE_5 } from './FishingBonus.js';

export class FishingAction {
  static RAW_SHRIMPS = Object.assign(new FishingAction(), { __enumName: "RAW_SHRIMPS" });
  static RAW_KARAMBWANJI = Object.assign(new FishingAction(), { __enumName: "RAW_KARAMBWANJI" });
  static RAW_SARDINE = Object.assign(new FishingAction(), { __enumName: "RAW_SARDINE" });
  static RAW_GUPPY = Object.assign(new FishingAction(), { __enumName: "RAW_GUPPY" });
  static RAW_HERRING = Object.assign(new FishingAction(), { __enumName: "RAW_HERRING" });
  static RAW_ANCHOVIES = Object.assign(new FishingAction(), { __enumName: "RAW_ANCHOVIES" });
  static RAW_MACKEREL = Object.assign(new FishingAction(), { __enumName: "RAW_MACKEREL" });
  static RAW_CAVEFISH = Object.assign(new FishingAction(), { __enumName: "RAW_CAVEFISH" });
  static RAW_BREAM = Object.assign(new FishingAction(), { __enumName: "RAW_BREAM" });
  static RAW_TROUT = Object.assign(new FishingAction(), { __enumName: "RAW_TROUT" });
  static RAW_COD = Object.assign(new FishingAction(), { __enumName: "RAW_COD" });
  static RAW_PIKE = Object.assign(new FishingAction(), { __enumName: "RAW_PIKE" });
  static RAW_SLIMY_EEL = Object.assign(new FishingAction(), { __enumName: "RAW_SLIMY_EEL" });
  static RAW_SALMON = Object.assign(new FishingAction(), { __enumName: "RAW_SALMON" });
  static RAW_TETRA = Object.assign(new FishingAction(), { __enumName: "RAW_TETRA" });
  static RAW_TUNA = Object.assign(new FishingAction(), { __enumName: "RAW_TUNA" });
  static RAW_CAVE_EEL = Object.assign(new FishingAction(), { __enumName: "RAW_CAVE_EEL" });
  static RAW_RAINBOW_FISH = Object.assign(new FishingAction(), { __enumName: "RAW_RAINBOW_FISH" });
  static RAW_LOBSTER = Object.assign(new FishingAction(), { __enumName: "RAW_LOBSTER" });
  static RAW_CATFISH = Object.assign(new FishingAction(), { __enumName: "RAW_CATFISH" });
  static RAW_BASS = Object.assign(new FishingAction(), { __enumName: "RAW_BASS" });
  static LEAPING_TROUT = Object.assign(new FishingAction(), { __enumName: "LEAPING_TROUT" });
  static RAW_SWORDFISH = Object.assign(new FishingAction(), { __enumName: "RAW_SWORDFISH" });
  static RAW_SWORDTIP_SQUID = Object.assign(new FishingAction(), { __enumName: "RAW_SWORDTIP_SQUID" });
  static LEAPING_SALMON = Object.assign(new FishingAction(), { __enumName: "LEAPING_SALMON" });
  static RAW_MONKFISH = Object.assign(new FishingAction(), { __enumName: "RAW_MONKFISH" });
  static RAW_KARAMBWAN = Object.assign(new FishingAction(), { __enumName: "RAW_KARAMBWAN" });
  static RAW_JUMBO_SQUID = Object.assign(new FishingAction(), { __enumName: "RAW_JUMBO_SQUID" });
  static RAW_GIANT_KRILL = Object.assign(new FishingAction(), { __enumName: "RAW_GIANT_KRILL" });
  static LEAPING_STURGEON = Object.assign(new FishingAction(), { __enumName: "LEAPING_STURGEON" });
  static RAW_HADDOCK = Object.assign(new FishingAction(), { __enumName: "RAW_HADDOCK" });
  static RAW_SHARK = Object.assign(new FishingAction(), { __enumName: "RAW_SHARK" });
  static RAW_SEA_TURTLE = Object.assign(new FishingAction(), { __enumName: "RAW_SEA_TURTLE" });
  static RAW_YELLOWFIN = Object.assign(new FishingAction(), { __enumName: "RAW_YELLOWFIN" });
  static INFERNAL_EEL = Object.assign(new FishingAction(), { __enumName: "INFERNAL_EEL" });
  static RAW_MANTA_RAY = Object.assign(new FishingAction(), { __enumName: "RAW_MANTA_RAY" });
  static MINNOW = Object.assign(new FishingAction(), { __enumName: "MINNOW" });
  static RAW_ANGLERFISH = Object.assign(new FishingAction(), { __enumName: "RAW_ANGLERFISH" });
  static RAW_HALIBUT = Object.assign(new FishingAction(), { __enumName: "RAW_HALIBUT" });
  static RAW_DARK_CRAB = Object.assign(new FishingAction(), { __enumName: "RAW_DARK_CRAB" });
  static SACRED_EEL = Object.assign(new FishingAction(), { __enumName: "SACRED_EEL" });
  static RAW_BLUEFIN = Object.assign(new FishingAction(), { __enumName: "RAW_BLUEFIN" });
  static RAW_MARLIN = Object.assign(new FishingAction(), { __enumName: "RAW_MARLIN" });
  name() { return this.__enumName; }
  static values() { return [FishingAction.RAW_SHRIMPS, FishingAction.RAW_KARAMBWANJI, FishingAction.RAW_SARDINE, FishingAction.RAW_GUPPY, FishingAction.RAW_HERRING, FishingAction.RAW_ANCHOVIES, FishingAction.RAW_MACKEREL, FishingAction.RAW_CAVEFISH, FishingAction.RAW_BREAM, FishingAction.RAW_TROUT, FishingAction.RAW_COD, FishingAction.RAW_PIKE, FishingAction.RAW_SLIMY_EEL, FishingAction.RAW_SALMON, FishingAction.RAW_TETRA, FishingAction.RAW_TUNA, FishingAction.RAW_CAVE_EEL, FishingAction.RAW_RAINBOW_FISH, FishingAction.RAW_LOBSTER, FishingAction.RAW_CATFISH, FishingAction.RAW_BASS, FishingAction.LEAPING_TROUT, FishingAction.RAW_SWORDFISH, FishingAction.RAW_SWORDTIP_SQUID, FishingAction.LEAPING_SALMON, FishingAction.RAW_MONKFISH, FishingAction.RAW_KARAMBWAN, FishingAction.RAW_JUMBO_SQUID, FishingAction.RAW_GIANT_KRILL, FishingAction.LEAPING_STURGEON, FishingAction.RAW_HADDOCK, FishingAction.RAW_SHARK, FishingAction.RAW_SEA_TURTLE, FishingAction.RAW_YELLOWFIN, FishingAction.INFERNAL_EEL, FishingAction.RAW_MANTA_RAY, FishingAction.MINNOW, FishingAction.RAW_ANGLERFISH, FishingAction.RAW_HALIBUT, FishingAction.RAW_DARK_CRAB, FishingAction.SACRED_EEL, FishingAction.RAW_BLUEFIN, FishingAction.RAW_MARLIN]; }

  itemId = 0;
  level = 0;
  xp;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getXp() {
    return this.xp;
  }

  setXp(v) {
    this.xp = v;
  }

  constructor(a0, a1, a2) {
    this.itemId = a0;
    this.level = a1;
    this.xp = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FishingAction.__clinitDone) return;
    FishingAction.__clinitDone = true;
  }

  getExcludedSkillBonuses() {
    switch (this) {
      case (typeof RAW_SHARK === 'undefined' ? null : RAW_SHARK):
      case (typeof RAW_ANGLERFISH === 'undefined' ? null : RAW_ANGLERFISH):
      case (typeof RAW_GIANT_KRILL === 'undefined' ? null : RAW_GIANT_KRILL):
      case (typeof RAW_HADDOCK === 'undefined' ? null : RAW_HADDOCK):
      case (typeof RAW_YELLOWFIN === 'undefined' ? null : RAW_YELLOWFIN):
      case (typeof RAW_HALIBUT === 'undefined' ? null : RAW_HALIBUT):
      case (typeof RAW_BLUEFIN === 'undefined' ? null : RAW_BLUEFIN):
      case (typeof RAW_MARLIN === 'undefined' ? null : RAW_MARLIN):
      default:
    }
  }

}

